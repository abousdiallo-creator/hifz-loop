import * as ort from "onnxruntime-web/all";
import { ortBackend, createV6Verifier, defaultV6GateConfig, MODEL_REGISTRY } from "@tilawa/core";
export async function tiny(paths) {
  ort.env.wasm.wasmPaths = paths; ort.env.wasm.numThreads = 1;
  const j = (u) => fetch("tiny/" + u).then((r) => r.json()), b = async (u) => new Uint8Array(await (await fetch("tiny/" + u)).arrayBuffer());
  const m = await j("manifest.json"), v = await j("verifier-manifest.json"), o = { executionProviders: ["wasm"] };
  const vb = await ortBackend(ort, await b("verifier.onnx"), "wasm", o);
  return { manifest: m, backend: await ortBackend(ort, await b("model.onnx"), "wasm", o), supported: ["wrong_word", "omitted_word", "added_word", "skipped_passage"], verifier: createV6Verifier(v, vb), gate: defaultV6GateConfig(), shift10ms: m.shift10ms };
}
