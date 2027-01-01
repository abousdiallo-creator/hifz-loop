// The microphone and the Tilawa engine. One microphone stays open across rounds; each round is its own session.
import { createTilawa } from "@tilawa/core/web";
import { ref } from "./data.js";

let ready;
export function loadEngine(onProgress) {
  if (TEST) return (ready ??= import("./testmodel.js").then(async (t) => createTilawa({ reference: ref, telemetry: false, model: await t.tiny(new URL("ort/", location.href).href) })));
  ready ??= createTilawa({
    reference: ref, telemetry: false, wasmPaths: new URL("ort/", location.href).href,
    onProgress: (p) => onProgress?.(p),
  }).catch((e) => { ready = null; throw e; });
  return ready;
}
const TAP = `registerProcessor("tap",class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(1024);this.n=0}process(i){const c=i[0]&&i[0][0];if(c){for(const x of c){this.b[this.n++]=x;if(this.n===1024){this.port.postMessage(this.b.slice(0));this.n=0}}}return true}})`;

/** Must be called straight from a tap: iPhones only start audio created during one. */
export function openMic(deviceId) {
  if (!navigator.mediaDevices?.getUserMedia || !window.AudioWorkletNode) throw new Error("nomic");
  try { if (navigator.audioSession) navigator.audioSession.type = "play-and-record"; } catch {}
  const ctx = new AudioContext(); ctx.resume();
  const stream = navigator.mediaDevices.getUserMedia({ audio: { ...(deviceId ? { deviceId: { ideal: deviceId } } : {}), channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  const mic = { onAudio: null, onLevel: null, closed: false, rate: ctx.sampleRate, label: "" };
  mic.ready = (async () => {
    const st = await stream;
    if (mic.closed) return st.getTracks().forEach((t) => t.stop());
    mic.label = st.getAudioTracks()[0]?.label || "Default microphone";
    for (const k of ["ended", "mute"]) st.getAudioTracks()[0]?.addEventListener(k, () => setTimeout(() => { const t = st.getAudioTracks()[0]; if (!mic.closed && (t.muted || t.readyState === "ended")) mic.onCut?.(); }, 700)); // a phone call took the mic
    const url = URL.createObjectURL(new Blob([TAP], { type: "application/javascript" }));
    await ctx.audioWorklet.addModule(url); URL.revokeObjectURL(url);
    const src = ctx.createMediaStreamSource(st), node = new AudioWorkletNode(ctx, "tap"), mute = ctx.createGain();
    mute.gain.value = 0; src.connect(node).connect(mute).connect(ctx.destination);
    node.port.onmessage = ({ data }) => {
      if (mic.closed) return;
      let e = 0; for (const x of data) e += x * x;
      mic.onLevel?.(Math.sqrt(e / data.length)); mic.onAudio?.(data, ctx.sampleRate);
    };
    if (ctx.state !== "running") await ctx.resume();
  })();
  mic.close = () => {
    if (mic.closed) return; mic.closed = true;
    stream.then((s) => s.getTracks().forEach((t) => t.stop()), () => {}); ctx.close().catch(() => {});
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}
  };
  return mic;
}
/** 16 kHz chunks -> a WAV the audio tag can play */
export function wav(chunks, rate = 16000) {
  const n = chunks.reduce((a, c) => a + c.length, 0), b = new DataView(new ArrayBuffer(44)), s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  s(0, "RIFF"); b.setUint32(4, 36 + n * 2, true); s(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, rate, true); b.setUint32(28, rate * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, "data"); b.setUint32(40, n * 2, true);
  return URL.createObjectURL(new Blob([b.buffer, ...chunks], { type: "audio/wav" }));
}
