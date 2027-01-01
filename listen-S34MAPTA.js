import {
  __export,
  __require,
  ref
} from "./chunk-OZEWFRQW.js";

// node_modules/onnxruntime-web/dist/ort.wasm.bundle.min.mjs
var ort_wasm_bundle_min_exports = {};
__export(ort_wasm_bundle_min_exports, {
  InferenceSession: () => rs,
  TRACE: () => Cr,
  TRACE_EVENT_BEGIN: () => Pe,
  TRACE_EVENT_END: () => Ue,
  TRACE_FUNC_BEGIN: () => _e,
  TRACE_FUNC_END: () => De,
  Tensor: () => de,
  default: () => iu,
  env: () => Y,
  registerBackend: () => Je
});
var qt = Object.defineProperty, Qa = Object.getOwnPropertyDescriptor, Ka = Object.getOwnPropertyNames, es = Object.prototype.hasOwnProperty, Jt = ((n) => typeof __require < "u" ? __require : typeof Proxy < "u" ? new Proxy(n, { get: (t, a) => (typeof __require < "u" ? __require : t)[a] }) : n)(function(n) {
  if (typeof __require < "u") return __require.apply(this, arguments);
  throw Error('Dynamic require of "' + n + '" is not supported');
}), N = (n, t, a) => () => {
  if (a) throw a[0];
  try {
    return n && (t = n(n = 0)), t;
  } catch (u) {
    throw a = [u], u;
  }
}, ut = (n, t) => {
  for (var a in t) qt(n, a, { get: t[a], enumerable: !0 });
}, ts = (n, t, a, u) => {
  if (t && typeof t == "object" || typeof t == "function") for (let o of Ka(t)) !es.call(n, o) && o !== a && qt(n, o, { get: () => t[o], enumerable: !(u = Qa(t, o)) || u.enumerable });
  return n;
}, Xt = (n) => ts(qt({}, "__esModule", { value: !0 }), n), ft, Be, Je, ns, pr, Zt = N(() => {
  "use strict";
  ft = /* @__PURE__ */ new Map(), Be = [], Je = (n, t, a) => {
    if (t && typeof t.init == "function" && typeof t.createInferenceSessionHandler == "function") {
      let u = ft.get(n);
      if (u === void 0) ft.set(n, { backend: t, priority: a });
      else {
        if (u.priority > a) return;
        if (u.priority === a && u.backend !== t) throw new Error(`cannot register backend "${n}" using priority ${a}`);
      }
      if (a >= 0) {
        let o = Be.indexOf(n);
        o !== -1 && Be.splice(o, 1);
        for (let d = 0; d < Be.length; d++) if (ft.get(Be[d]).priority <= a) {
          Be.splice(d, 0, n);
          return;
        }
        Be.push(n);
      }
      return;
    }
    throw new TypeError("not a valid backend");
  }, ns = async (n) => {
    let t = ft.get(n);
    if (!t) return "backend not found.";
    if (t.initialized) return t.backend;
    if (t.aborted) return t.error;
    {
      let a = !!t.initPromise;
      try {
        return a || (t.initPromise = t.backend.init(n)), await t.initPromise, t.initialized = !0, t.backend;
      } catch (u) {
        return a || (t.error = `${u}`, t.aborted = !0), t.error;
      } finally {
        delete t.initPromise;
      }
    }
  }, pr = async (n) => {
    let t = n.executionProviders || [], a = t.map((m) => typeof m == "string" ? m : m.name), u = a.length === 0 ? Be : a, o, d = [], c = /* @__PURE__ */ new Set();
    for (let m of u) {
      let h = await ns(m);
      typeof h == "string" ? d.push({ name: m, err: h }) : (o || (o = h), o === h && c.add(m));
    }
    if (!o) throw new Error(`no available backend found. ERR: ${d.map((m) => `[${m.name}] ${m.err}`).join(", ")}`);
    for (let { name: m, err: h } of d) a.includes(m) && console.warn(`removing requested execution provider "${m}" from session options because it is not available: ${h}`);
    let l = t.filter((m) => c.has(typeof m == "string" ? m : m.name));
    return [o, new Proxy(n, { get: (m, h) => h === "executionProviders" ? l : Reflect.get(m, h) })];
  };
}), mr = N(() => {
  "use strict";
  Zt();
}), hr, wr = N(() => {
  "use strict";
  hr = "1.30.0";
}), br, q, Qt = N(() => {
  "use strict";
  wr(), br = "warning", q = { wasm: {}, webgl: {}, webgpu: {}, versions: { common: hr }, set logLevel(n) {
    if (n !== void 0) {
      if (typeof n != "string" || ["verbose", "info", "warning", "error", "fatal"].indexOf(n) === -1) throw new Error(`Unsupported logging level: ${n}`);
      br = n;
    }
  }, get logLevel() {
    return br;
  } }, Object.defineProperty(q, "logLevel", { enumerable: !0 });
}), Y, yr = N(() => {
  "use strict";
  Qt(), Y = q;
}), gr, Er, Tr = N(() => {
  "use strict";
  gr = (n, t) => {
    let a = typeof document < "u" ? document.createElement("canvas") : new OffscreenCanvas(1, 1);
    a.width = n.dims[3], a.height = n.dims[2];
    let u = a.getContext("2d");
    if (u != null) {
      let o, d;
      t?.tensorLayout !== void 0 && t.tensorLayout === "NHWC" ? (o = n.dims[2], d = n.dims[3]) : (o = n.dims[3], d = n.dims[2]);
      let c = t?.format !== void 0 ? t.format : "RGB", l = t?.norm, m, h;
      l === void 0 || l.mean === void 0 ? m = [255, 255, 255, 255] : typeof l.mean == "number" ? m = [l.mean, l.mean, l.mean, l.mean] : (m = [l.mean[0], l.mean[1], l.mean[2], 0], l.mean[3] !== void 0 && (m[3] = l.mean[3])), l === void 0 || l.bias === void 0 ? h = [0, 0, 0, 0] : typeof l.bias == "number" ? h = [l.bias, l.bias, l.bias, l.bias] : (h = [l.bias[0], l.bias[1], l.bias[2], 0], l.bias[3] !== void 0 && (h[3] = l.bias[3]));
      let g = d * o, b = 0, y = g, T = g * 2, I = -1;
      c === "RGBA" ? (b = 0, y = g, T = g * 2, I = g * 3) : c === "RGB" ? (b = 0, y = g, T = g * 2) : c === "RBG" && (b = 0, T = g, y = g * 2);
      for (let D = 0; D < d; D++) for (let $ = 0; $ < o; $++) {
        let v = (n.data[b++] - h[0]) * m[0], A = (n.data[y++] - h[1]) * m[1], F = (n.data[T++] - h[2]) * m[2], P = I === -1 ? 255 : (n.data[I++] - h[3]) * m[3];
        u.fillStyle = "rgba(" + v + "," + A + "," + F + "," + P + ")", u.fillRect($, D, 1, 1);
      }
      if ("toDataURL" in a) return a.toDataURL();
      throw new Error("toDataURL is not supported");
    } else throw new Error("Can not access image data");
  }, Er = (n, t) => {
    let a = typeof document < "u" ? document.createElement("canvas").getContext("2d") : new OffscreenCanvas(1, 1).getContext("2d"), u;
    if (a != null) {
      let o, d, c;
      t?.tensorLayout !== void 0 && t.tensorLayout === "NHWC" ? (o = n.dims[2], d = n.dims[1], c = n.dims[3]) : (o = n.dims[3], d = n.dims[2], c = n.dims[1]);
      let l = t !== void 0 && t.format !== void 0 ? t.format : "RGB", m = t?.norm, h, g;
      m === void 0 || m.mean === void 0 ? h = [255, 255, 255, 255] : typeof m.mean == "number" ? h = [m.mean, m.mean, m.mean, m.mean] : (h = [m.mean[0], m.mean[1], m.mean[2], 255], m.mean[3] !== void 0 && (h[3] = m.mean[3])), m === void 0 || m.bias === void 0 ? g = [0, 0, 0, 0] : typeof m.bias == "number" ? g = [m.bias, m.bias, m.bias, m.bias] : (g = [m.bias[0], m.bias[1], m.bias[2], 0], m.bias[3] !== void 0 && (g[3] = m.bias[3]));
      let b = d * o;
      if (t !== void 0 && (t.format !== void 0 && c === 4 && t.format !== "RGBA" || c === 3 && t.format !== "RGB" && t.format !== "BGR")) throw new Error("Tensor format doesn't match input tensor dims");
      let y = 4, T = 0, I = 1, D = 2, $ = 3, v = 0, A = b, F = b * 2, P = -1;
      l === "RGBA" ? (v = 0, A = b, F = b * 2, P = b * 3) : l === "RGB" ? (v = 0, A = b, F = b * 2) : l === "RBG" && (v = 0, F = b, A = b * 2), u = a.createImageData(o, d);
      for (let k = 0; k < d * o; T += y, I += y, D += y, $ += y, k++) u.data[T] = (n.data[v++] - g[0]) * h[0], u.data[I] = (n.data[A++] - g[1]) * h[1], u.data[D] = (n.data[F++] - g[2]) * h[2], u.data[$] = P === -1 ? 255 : (n.data[P++] - g[3]) * h[3];
    } else throw new Error("Can not access image data");
    return u;
  };
}), Kt, Sr, vr, Ar, Or, Ir, Br = N(() => {
  "use strict";
  ct(), Kt = (n, t) => {
    if (n === void 0) throw new Error("Image buffer must be defined");
    if (t.height === void 0 || t.width === void 0) throw new Error("Image height and width must be defined");
    if (t.tensorLayout === "NHWC") throw new Error("NHWC Tensor layout is not supported yet");
    let { height: a, width: u } = t, o = t.norm ?? { mean: 255, bias: 0 }, d, c;
    typeof o.mean == "number" ? d = [o.mean, o.mean, o.mean, o.mean] : d = [o.mean[0], o.mean[1], o.mean[2], o.mean[3] ?? 255], typeof o.bias == "number" ? c = [o.bias, o.bias, o.bias, o.bias] : c = [o.bias[0], o.bias[1], o.bias[2], o.bias[3] ?? 0];
    let l = t.format !== void 0 ? t.format : "RGBA", m = t.tensorFormat !== void 0 && t.tensorFormat !== void 0 ? t.tensorFormat : "RGB", h = a * u, g = m === "RGBA" ? new Float32Array(h * 4) : new Float32Array(h * 3), b = 4, y = 0, T = 1, I = 2, D = 3, $ = 0, v = h, A = h * 2, F = -1;
    l === "RGB" && (b = 3, y = 0, T = 1, I = 2, D = -1), m === "RGBA" ? F = h * 3 : m === "RBG" ? ($ = 0, A = h, v = h * 2) : m === "BGR" && (A = 0, v = h, $ = h * 2);
    for (let k = 0; k < h; k++, y += b, I += b, T += b, D += b) g[$++] = (n[y] + c[0]) / d[0], g[v++] = (n[T] + c[1]) / d[1], g[A++] = (n[I] + c[2]) / d[2], F !== -1 && D !== -1 && (g[F++] = (n[D] + c[3]) / d[3]);
    return m === "RGBA" ? new Z("float32", g, [1, 4, a, u]) : new Z("float32", g, [1, 3, a, u]);
  }, Sr = async (n, t) => {
    let a = typeof HTMLImageElement < "u" && n instanceof HTMLImageElement, u = typeof ImageData < "u" && n instanceof ImageData, o = typeof ImageBitmap < "u" && n instanceof ImageBitmap, d = typeof n == "string", c, l = t ?? {}, m = () => {
      if (typeof document < "u") return document.createElement("canvas");
      if (typeof OffscreenCanvas < "u") return new OffscreenCanvas(1, 1);
      throw new Error("Canvas is not supported");
    }, h = (g) => typeof HTMLCanvasElement < "u" && g instanceof HTMLCanvasElement || g instanceof OffscreenCanvas ? g.getContext("2d") : null;
    if (a) {
      let g = m();
      g.width = n.width, g.height = n.height;
      let b = h(g);
      if (b != null) {
        let y = n.height, T = n.width;
        if (t !== void 0 && t.resizedHeight !== void 0 && t.resizedWidth !== void 0 && (y = t.resizedHeight, T = t.resizedWidth), t !== void 0) {
          if (l = t, t.tensorFormat !== void 0) throw new Error("Image input config format must be RGBA for HTMLImageElement");
          l.tensorFormat = "RGBA", l.height = y, l.width = T;
        } else l.tensorFormat = "RGBA", l.height = y, l.width = T;
        b.drawImage(n, 0, 0), c = b.getImageData(0, 0, T, y).data;
      } else throw new Error("Can not access image data");
    } else if (u) {
      let g, b;
      if (t !== void 0 && t.resizedWidth !== void 0 && t.resizedHeight !== void 0 ? (g = t.resizedHeight, b = t.resizedWidth) : (g = n.height, b = n.width), t !== void 0 && (l = t), l.format = "RGBA", l.height = g, l.width = b, t !== void 0) {
        let y = m();
        y.width = b, y.height = g;
        let T = h(y);
        if (T != null) T.putImageData(n, 0, 0), c = T.getImageData(0, 0, b, g).data;
        else throw new Error("Can not access image data");
      } else c = n.data;
    } else if (o) {
      if (t === void 0) throw new Error("Please provide image config with format for Imagebitmap");
      let g = m();
      g.width = n.width, g.height = n.height;
      let b = h(g);
      if (b != null) {
        let y = n.height, T = n.width;
        return b.drawImage(n, 0, 0, T, y), c = b.getImageData(0, 0, T, y).data, l.height = y, l.width = T, Kt(c, l);
      } else throw new Error("Can not access image data");
    } else {
      if (d) return new Promise((g, b) => {
        let y = m(), T = h(y);
        if (!n || !T) return b();
        let I = new Image();
        I.crossOrigin = "Anonymous", I.src = n, I.onload = () => {
          y.width = I.width, y.height = I.height, T.drawImage(I, 0, 0, y.width, y.height);
          let D = T.getImageData(0, 0, y.width, y.height);
          l.height = y.height, l.width = y.width, g(Kt(D.data, l));
        };
      });
      throw new Error("Input data provided is not supported - aborted tensor creation");
    }
    if (c !== void 0) return Kt(c, l);
    throw new Error("Input data provided is not supported - aborted tensor creation");
  }, vr = (n, t) => {
    let { width: a, height: u, download: o, dispose: d } = t, c = [1, u, a, 4];
    return new Z({ location: "texture", type: "float32", texture: n, dims: c, download: o, dispose: d });
  }, Ar = (n, t) => {
    let { dataType: a, dims: u, download: o, dispose: d } = t;
    return new Z({ location: "gpu-buffer", type: a ?? "float32", gpuBuffer: n, dims: u, download: o, dispose: d });
  }, Or = (n, t) => {
    let { dataType: a, dims: u, download: o, dispose: d } = t;
    return new Z({ location: "ml-tensor", type: a ?? "float32", mlTensor: n, dims: u, download: o, dispose: d });
  }, Ir = (n, t, a) => new Z({ location: "cpu-pinned", type: n, data: t, dims: a ?? [t.length] });
}), Le, Xe, Lr, _r, Dr = N(() => {
  "use strict";
  Le = /* @__PURE__ */ new Map([["float32", Float32Array], ["uint8", Uint8Array], ["int8", Int8Array], ["uint16", Uint16Array], ["int16", Int16Array], ["int32", Int32Array], ["bool", Uint8Array], ["float64", Float64Array], ["uint32", Uint32Array], ["int4", Uint8Array], ["uint4", Uint8Array]]), Xe = /* @__PURE__ */ new Map([[Float32Array, "float32"], [Uint8Array, "uint8"], [Int8Array, "int8"], [Uint16Array, "uint16"], [Int16Array, "int16"], [Int32Array, "int32"], [Float64Array, "float64"], [Uint32Array, "uint32"]]), Lr = !1, _r = () => {
    if (!Lr) {
      Lr = !0;
      let n = typeof BigInt64Array < "u" && BigInt64Array.from, t = typeof BigUint64Array < "u" && BigUint64Array.from, a = globalThis.Float16Array, u = typeof a < "u" && a.from;
      n && (Le.set("int64", BigInt64Array), Xe.set(BigInt64Array, "int64")), t && (Le.set("uint64", BigUint64Array), Xe.set(BigUint64Array, "uint64")), u ? (Le.set("float16", a), Xe.set(a, "float16")) : Le.set("float16", Uint16Array);
    }
  };
}), Pr, Ur, xr = N(() => {
  "use strict";
  ct(), Pr = (n) => {
    let t = 1;
    for (let a = 0; a < n.length; a++) {
      let u = n[a];
      if (typeof u != "number" || !Number.isSafeInteger(u)) throw new TypeError(`dims[${a}] must be an integer, got: ${u}`);
      if (u < 0) throw new RangeError(`dims[${a}] must be a non-negative integer, got: ${u}`);
      t *= u;
    }
    return t;
  }, Ur = (n, t) => {
    switch (n.location) {
      case "cpu":
        return new Z(n.type, n.data, t);
      case "cpu-pinned":
        return new Z({ location: "cpu-pinned", data: n.data, type: n.type, dims: t });
      case "texture":
        return new Z({ location: "texture", texture: n.texture, type: n.type, dims: t });
      case "gpu-buffer":
        return new Z({ location: "gpu-buffer", gpuBuffer: n.gpuBuffer, type: n.type, dims: t });
      case "ml-tensor":
        return new Z({ location: "ml-tensor", mlTensor: n.mlTensor, type: n.type, dims: t });
      default:
        throw new Error(`tensorReshape: tensor location ${n.location} is not supported`);
    }
  };
}), Z, ct = N(() => {
  "use strict";
  Tr(), Br(), Dr(), xr(), Z = class {
    constructor(t, a, u) {
      _r();
      let o, d;
      if (typeof t == "object" && "location" in t) switch (this.dataLocation = t.location, o = t.type, d = t.dims, t.location) {
        case "cpu-pinned": {
          let l = Le.get(o);
          if (!l) throw new TypeError(`unsupported type "${o}" to create tensor from pinned buffer`);
          if (!(t.data instanceof l)) throw new TypeError(`buffer should be of type ${l.name}`);
          this.cpuData = t.data;
          break;
        }
        case "texture": {
          if (o !== "float32") throw new TypeError(`unsupported type "${o}" to create tensor from texture`);
          this.gpuTextureData = t.texture, this.downloader = t.download, this.disposer = t.dispose;
          break;
        }
        case "gpu-buffer": {
          if (o !== "float32" && o !== "float16" && o !== "int32" && o !== "int64" && o !== "uint32" && o !== "uint8" && o !== "bool" && o !== "uint4" && o !== "int4") throw new TypeError(`unsupported type "${o}" to create tensor from gpu buffer`);
          this.gpuBufferData = t.gpuBuffer, this.downloader = t.download, this.disposer = t.dispose;
          break;
        }
        case "ml-tensor": {
          if (o !== "float32" && o !== "float16" && o !== "int32" && o !== "int64" && o !== "uint32" && o !== "uint64" && o !== "int8" && o !== "uint8" && o !== "bool" && o !== "uint4" && o !== "int4") throw new TypeError(`unsupported type "${o}" to create tensor from MLTensor`);
          this.mlTensorData = t.mlTensor, this.downloader = t.download, this.disposer = t.dispose;
          break;
        }
        default:
          throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`);
      }
      else {
        let l, m;
        if (typeof t == "string") if (o = t, m = u, t === "string") {
          if (!Array.isArray(a)) throw new TypeError("A string tensor's data must be a string array.");
          l = a;
        } else {
          let h = Le.get(t);
          if (h === void 0) throw new TypeError(`Unsupported tensor type: ${t}.`);
          if (Array.isArray(a)) {
            if (t === "float16" && h === Uint16Array || t === "uint4" || t === "int4") throw new TypeError(`Creating a ${t} tensor from number array is not supported. Please use ${h.name} as data.`);
            t === "uint64" || t === "int64" ? l = h.from(a, BigInt) : l = h.from(a);
          } else if (a instanceof h) l = a;
          else if (a instanceof Uint8ClampedArray) if (t === "uint8") l = Uint8Array.from(a);
          else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");
          else if (t === "float16" && a instanceof Uint16Array && h !== Uint16Array) l = new globalThis.Float16Array(a.buffer, a.byteOffset, a.length);
          else throw new TypeError(`A ${o} tensor's data must be type of ${h}`);
        }
        else if (m = a, Array.isArray(t)) {
          if (t.length === 0) throw new TypeError("Tensor type cannot be inferred from an empty array.");
          let h = typeof t[0];
          if (h === "string") o = "string", l = t;
          else if (h === "boolean") o = "bool", l = Uint8Array.from(t);
          else throw new TypeError(`Invalid element type of data array: ${h}.`);
        } else if (t instanceof Uint8ClampedArray) o = "uint8", l = Uint8Array.from(t);
        else {
          let h = Xe.get(t.constructor);
          if (h === void 0) throw new TypeError(`Unsupported type for tensor data: ${t.constructor}.`);
          o = h, l = t;
        }
        if (m === void 0) m = [l.length];
        else if (!Array.isArray(m)) throw new TypeError("A tensor's dims must be a number array");
        d = m, this.cpuData = l, this.dataLocation = "cpu";
      }
      let c = Pr(d);
      if (this.cpuData && c !== this.cpuData.length && !((o === "uint4" || o === "int4") && Math.ceil(c / 2) === this.cpuData.length)) throw new Error(`Tensor's size(${c}) does not match data length(${this.cpuData.length}).`);
      this.type = o, this.dims = d, this.size = c;
    }
    static async fromImage(t, a) {
      return Sr(t, a);
    }
    static fromTexture(t, a) {
      return vr(t, a);
    }
    static fromGpuBuffer(t, a) {
      return Ar(t, a);
    }
    static fromMLTensor(t, a) {
      return Or(t, a);
    }
    static fromPinnedBuffer(t, a, u) {
      return Ir(t, a, u);
    }
    toDataURL(t) {
      return gr(this, t);
    }
    toImageData(t) {
      return Er(this, t);
    }
    get data() {
      if (this.ensureValid(), !this.cpuData) throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");
      return this.cpuData;
    }
    get location() {
      return this.dataLocation;
    }
    get texture() {
      if (this.ensureValid(), !this.gpuTextureData) throw new Error("The data is not stored as a WebGL texture.");
      return this.gpuTextureData;
    }
    get gpuBuffer() {
      if (this.ensureValid(), !this.gpuBufferData) throw new Error("The data is not stored as a WebGPU buffer.");
      return this.gpuBufferData;
    }
    get mlTensor() {
      if (this.ensureValid(), !this.mlTensorData) throw new Error("The data is not stored as a WebNN MLTensor.");
      return this.mlTensorData;
    }
    async getData(t) {
      switch (this.ensureValid(), this.dataLocation) {
        case "cpu":
        case "cpu-pinned":
          return this.data;
        case "texture":
        case "gpu-buffer":
        case "ml-tensor": {
          if (!this.downloader) throw new Error("The current tensor is not created with a specified data downloader.");
          if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
          try {
            this.isDownloading = !0;
            let a = await this.downloader();
            return this.downloader = void 0, this.dataLocation = "cpu", this.cpuData = a, t && this.disposer && (this.disposer(), this.disposer = void 0), a;
          } finally {
            this.isDownloading = !1;
          }
        }
        default:
          throw new Error(`cannot get data from location: ${this.dataLocation}`);
      }
    }
    dispose() {
      if (this.isDownloading) throw new Error("The current tensor is being downloaded.");
      this.disposer && (this.disposer(), this.disposer = void 0), this.cpuData = void 0, this.gpuTextureData = void 0, this.gpuBufferData = void 0, this.mlTensorData = void 0, this.downloader = void 0, this.isDownloading = void 0, this.dataLocation = "none";
    }
    ensureValid() {
      if (this.dataLocation === "none") throw new Error("The tensor is disposed.");
    }
    reshape(t) {
      if (this.ensureValid(), this.downloader || this.disposer) throw new Error("Cannot reshape a tensor that owns GPU resource.");
      return Ur(this, t);
    }
  };
}), de, en = N(() => {
  "use strict";
  ct(), de = Z;
}), Cr, Mr, _e, De, Pe, Ue, tn = N(() => {
  "use strict";
  Qt(), Cr = (n, t) => {
    (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || console.timeStamp(`${n}::ORT::${t}`);
  }, Mr = (n, t) => {
    let a = new Error().stack?.split(/\r\n|\r|\n/g) || [], u = !1;
    for (let o = 0; o < a.length; o++) {
      if (u && !a[o].includes("TRACE_FUNC")) {
        let d = `FUNC_${n}::${a[o].trim().split(" ")[1]}`;
        t && (d += `::${t}`), Cr("CPU", d);
        return;
      }
      a[o].includes("TRACE_FUNC") && (u = !0);
    }
  }, _e = (n) => {
    (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || Mr("BEGIN", n);
  }, De = (n) => {
    (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || Mr("END", n);
  }, Pe = (n) => {
    (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || console.time(`ORT::${n}`);
  }, Ue = (n) => {
    (typeof q.trace > "u" ? !q.wasm.trace : !q.trace) || console.timeEnd(`ORT::${n}`);
  };
}), lt, Rr = N(() => {
  "use strict";
  Zt(), en(), tn(), lt = class n {
    constructor(t) {
      this.handler = t;
    }
    async run(t, a, u) {
      _e(), Pe("InferenceSession.run");
      let o = {}, d = {};
      if (typeof t != "object" || t === null || t instanceof de || Array.isArray(t)) throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");
      let c = !0;
      if (typeof a == "object") {
        if (a === null) throw new TypeError("Unexpected argument[1]: cannot be null.");
        if (a instanceof de) throw new TypeError("'fetches' cannot be a Tensor");
        if (Array.isArray(a)) {
          if (a.length === 0) throw new TypeError("'fetches' cannot be an empty array.");
          c = !1;
          for (let h of a) {
            if (typeof h != "string") throw new TypeError("'fetches' must be a string array or an object.");
            if (this.outputNames.indexOf(h) === -1) throw new RangeError(`'fetches' contains invalid output name: ${h}.`);
            o[h] = null;
          }
          if (typeof u == "object" && u !== null) d = u;
          else if (typeof u < "u") throw new TypeError("'options' must be an object.");
        } else {
          let h = !1, g = Object.getOwnPropertyNames(a);
          for (let b of this.outputNames) if (g.indexOf(b) !== -1) {
            let y = a[b];
            (y === null || y instanceof de) && (h = !0, c = !1, o[b] = y);
          }
          if (h) {
            if (typeof u == "object" && u !== null) d = u;
            else if (typeof u < "u") throw new TypeError("'options' must be an object.");
          } else d = a;
        }
      } else if (typeof a < "u") throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");
      for (let h of this.inputNames) if (typeof t[h] > "u") throw new Error(`input '${h}' is missing in 'feeds'.`);
      if (c) for (let h of this.outputNames) o[h] = null;
      let l = await this.handler.run(t, o, d), m = {};
      for (let h in l) if (Object.hasOwnProperty.call(l, h)) {
        let g = l[h];
        g instanceof de ? m[h] = g : m[h] = new de(g.type, g.data, g.dims);
      }
      return Ue("InferenceSession.run"), De(), m;
    }
    async release() {
      return this.handler.dispose();
    }
    static async create(t, a, u, o) {
      _e(), Pe("InferenceSession.create");
      let d, c = {};
      if (typeof t == "string") {
        if (d = t, typeof a == "object" && a !== null) c = a;
        else if (typeof a < "u") throw new TypeError("'options' must be an object.");
      } else if (t instanceof Uint8Array) {
        if (d = t, typeof a == "object" && a !== null) c = a;
        else if (typeof a < "u") throw new TypeError("'options' must be an object.");
      } else if (t instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && t instanceof SharedArrayBuffer) {
        let g = t, b = 0, y = t.byteLength;
        if (typeof a == "object" && a !== null) c = a;
        else if (typeof a == "number") {
          if (b = a, !Number.isSafeInteger(b)) throw new RangeError("'byteOffset' must be an integer.");
          if (b < 0 || b >= g.byteLength) throw new RangeError(`'byteOffset' is out of range [0, ${g.byteLength}).`);
          if (y = t.byteLength - b, typeof u == "number") {
            if (y = u, !Number.isSafeInteger(y)) throw new RangeError("'byteLength' must be an integer.");
            if (y <= 0 || b + y > g.byteLength) throw new RangeError(`'byteLength' is out of range (0, ${g.byteLength - b}].`);
            if (typeof o == "object" && o !== null) c = o;
            else if (typeof o < "u") throw new TypeError("'options' must be an object.");
          } else if (typeof u < "u") throw new TypeError("'byteLength' must be a number.");
        } else if (typeof a < "u") throw new TypeError("'options' must be an object.");
        d = new Uint8Array(g, b, y);
      } else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");
      let [l, m] = await pr(c), h = await l.createInferenceSessionHandler(d, m);
      return Ue("InferenceSession.create"), De(), new n(h);
    }
    startProfiling() {
      this.handler.startProfiling();
    }
    endProfiling() {
      this.handler.endProfiling();
    }
    get inputNames() {
      return this.handler.inputNames;
    }
    get outputNames() {
      return this.handler.outputNames;
    }
    get inputMetadata() {
      return this.handler.inputMetadata;
    }
    get outputMetadata() {
      return this.handler.outputMetadata;
    }
  };
}), rs, Fr = N(() => {
  "use strict";
  Rr(), rs = lt;
}), Nr = N(() => {
  "use strict";
}), kr = N(() => {
  "use strict";
}), Wr = N(() => {
  "use strict";
}), Gr = N(() => {
  "use strict";
}), nn = {};
ut(nn, { InferenceSession: () => rs, TRACE: () => Cr, TRACE_EVENT_BEGIN: () => Pe, TRACE_EVENT_END: () => Ue, TRACE_FUNC_BEGIN: () => _e, TRACE_FUNC_END: () => De, Tensor: () => de, env: () => Y, registerBackend: () => Je });
var Te = N(() => {
  "use strict";
  mr(), yr(), Fr(), en(), Nr(), kr(), tn(), Wr(), Gr();
}), dt = N(() => {
  "use strict";
}), jr = {};
ut(jr, { default: () => os });
var zr, Hr, os, Vr = N(() => {
  "use strict";
  rn(), xe(), pt(), zr = "ort-wasm-proxy-worker", Hr = globalThis.self?.name === zr, Hr && (self.onmessage = (n) => {
    let { type: t, in: a } = n.data;
    try {
      switch (t) {
        case "init-wasm":
          mt(a.wasm).then(() => {
            ht(a).then(() => {
              postMessage({ type: t });
            }, (u) => {
              postMessage({ type: t, err: u });
            });
          }, (u) => {
            postMessage({ type: t, err: u });
          });
          break;
        case "init-ep": {
          let { epName: u, env: o } = a;
          wt(o, u).then(() => {
            postMessage({ type: t });
          }, (d) => {
            postMessage({ type: t, err: d });
          });
          break;
        }
        case "copy-from": {
          let { buffer: u } = a, o = Ze(u);
          postMessage({ type: t, out: o });
          break;
        }
        case "create": {
          let { model: u, options: o } = a;
          bt(u, o).then((d) => {
            postMessage({ type: t, out: d });
          }, (d) => {
            postMessage({ type: t, err: d });
          });
          break;
        }
        case "release":
          yt(a), postMessage({ type: t });
          break;
        case "run": {
          let { sessionId: u, inputIndices: o, inputs: d, outputIndices: c, options: l } = a;
          gt(u, o, d, c, new Array(c.length).fill(null), l).then((m) => {
            m.some((h) => h[3] !== "cpu") ? postMessage({ type: t, err: "Proxy does not support non-cpu tensor location." }) : postMessage({ type: t, out: m }, Tt([...d, ...m]));
          }, (m) => {
            postMessage({ type: t, err: m });
          });
          break;
        }
        case "end-profiling":
          Et(a), postMessage({ type: t });
          break;
        default:
      }
    } catch (u) {
      postMessage({ type: t, err: u });
    }
  }), os = Hr ? null : (n) => new Worker(n ?? oe, { type: "module", name: zr });
}), qr = {};
ut(qr, { default: () => as });
async function Yr(n = {}) {
  var t = n, a = !!globalThis.window, u = !!globalThis.WorkerGlobalScope, o = u && self.name?.startsWith("em-pthread");
  t.mountExternalData = (e, r) => {
    e.startsWith("./") && (e = e.substring(2)), (t.Tb || (t.Tb = /* @__PURE__ */ new Map())).set(e, r);
  }, t.unmountExternalData = () => {
    delete t.Tb, delete t.mc, delete t.lc, delete t.nc;
  }, globalThis.SharedArrayBuffer ?? new WebAssembly.Memory({ initial: 0, maximum: 0, shared: !0 }).buffer.constructor;
  var d, c, l = (e, r) => {
    throw r;
  }, m = import.meta.url, h = "";
  if (a || u) {
    try {
      h = new URL(".", m).href;
    } catch {
    }
    u && (c = (e) => {
      var r = new XMLHttpRequest();
      return r.open("GET", e, !1), r.responseType = "arraybuffer", r.send(null), new Uint8Array(r.response);
    }), d = async (e) => {
      if (k(e)) return new Promise((i, s) => {
        var f = new XMLHttpRequest();
        f.open("GET", e, !0), f.responseType = "arraybuffer", f.onload = () => {
          f.status == 200 || f.status == 0 && f.response ? i(f.response) : s(f.status);
        }, f.onerror = s, f.send(null);
      });
      var r = await fetch(e, { credentials: "same-origin" });
      if (r.ok) return r.arrayBuffer();
      throw Error(r.status + " : " + r.url);
    };
  }
  var g, b, y, T, I, D, $ = console.log.bind(console), v = console.error.bind(console), A = $, F = v, P = !1, k = (e) => e.startsWith("file://");
  function w() {
    ge.buffer != H.buffer && ee();
  }
  if (o) {
    let e = function(r) {
      try {
        var i = r.data, s = i.Rb;
        if (s === "load") {
          let f = [];
          self.onmessage = (p) => f.push(p), D = () => {
            postMessage({ Rb: "loaded" });
            for (let p of f) e(p);
            self.onmessage = e;
          };
          for (let p of i.ac) t[p] && !t[p].proxy || (t[p] = (...E) => {
            postMessage({ Rb: "callHandler", $b: p, args: E });
          }, p == "print" && (A = t[p]), p == "printErr" && (F = t[p]));
          ge = i.fc, ee(), b = i.hc, Ut(), it();
        } else if (s === "run") {
          (function(f) {
            var p = (w(), W)[f + 52 >>> 2 >>> 0];
            f = (w(), W)[f + 56 >>> 2 >>> 0], ir(p, p - f), _(p);
          })(i.Qb), zt(i.Qb, 0, 0, 1, 0, 0), wn(), Ft(i.Qb), Q ||= !0;
          try {
            Io(i.dc, i.Vb);
          } catch (f) {
            if (f != "unwind") throw f;
          }
        } else i.target !== "setimmediate" && (s === "checkMailbox" ? Q && rt() : s && (F(`worker: received unknown command ${s}`), F(i)));
      } catch (f) {
        throw nr(), f;
      }
    };
    var As = e, Q = !1;
    self.onunhandledrejection = (r) => {
      throw r.reason || r;
    }, self.onmessage = e;
  }
  var H, ne, pe, B, W, re, me, O, K, je = !1;
  function ee() {
    var e = ge.buffer;
    t.HEAP8 = H = new Int8Array(e), pe = new Int16Array(e), t.HEAPU8 = ne = new Uint8Array(e), new Uint16Array(e), t.HEAP32 = B = new Int32Array(e), t.HEAPU32 = W = new Uint32Array(e), re = new Float32Array(e), me = new Float64Array(e), O = new BigInt64Array(e), new BigUint64Array(e);
  }
  function he() {
    je = !0, o ? D() : Ee.Va();
  }
  function j(e) {
    throw F(e = "Aborted(" + e + ")"), P = !0, e = new WebAssembly.RuntimeError(e + ". Build with -sASSERTIONS for more info."), I?.(e), e;
  }
  function J() {
    return { a: { T: ca, f: Bo, w: Lo, e: _o, k: Do, h: Po, L: Uo, b: xo, G: Co, ua: vn, j: Mo, M: In, La: Bn, qa: Ln, sa: _n, Ma: Dn, Ja: Pn, Ca: Un, Ia: xn, Z: Cn, ra: Mn, oa: Rn, Ka: Fn, pa: Nn, Ra: Ro, Fa: Fo, ma: ko, va: Wo, ja: Go, U: $o, Ea: Ft, Oa: zo, za: Ho, Aa: jo, Ba: Vo, xa: $n, ya: zn, ka: Hn, Ta: qo, Qa: Zo, W: Qo, V: Ko, Pa: Jo, F: ea, Na: ta, na, u: Yo, H: ra, S: at, la: aa, ba: oa, Ua: sa, Ga: Yn, Ha: qn, ta: ye, I: Jn, wa: Xn, Y: Zn, Da: Qn, X: Kn, $: Ya, N: $a, aa: Va, O: Ga, v: Da, d: ma, m: da, n: la, r: Aa, ca: Na, E: Fa, o: ba, P: ka, C: za, J: Ra, da: Ma, ea: Ca, z: Oa, fa: Ua, Q: xa, ga: Pa, y: La, D: Wa, c: pa, q: wa, i: ha, _: qa, l: ga, p: Ea, s: ya, t: Ta, x: Ia, R: _a, A: Ha, K: Ba, B: ja, ha: va, ia: Sa, g: ua, a: ge, Sa: V } };
  }
  async function Ut() {
    function e(s, f) {
      return Ee = s.exports, Ee = (function() {
        var p = Ee, E = (C) => () => C() >>> 0, S = (C) => (R) => C(R) >>> 0;
        return (p = Object.assign({}, p)).ub = E(p.ub), p.wb = S(p.wb), p.Kb = S(p.Kb), p.Lb = E(p.Lb), p.Pb = S(p.Pb), p;
      })(), mn.push(Ee.xb), s = Ee, t._OrtInit = s.Wa, t._OrtGetLastError = s.Xa, t._OrtCreateSessionOptions = s.Ya, t._OrtAppendExecutionProvider = s.Za, t._OrtAddFreeDimensionOverride = s._a, t._OrtAddSessionConfigEntry = s.$a, t._OrtReleaseSessionOptions = s.ab, t._OrtCreateSession = s.bb, t._OrtReleaseSession = s.cb, t._OrtGetInputOutputCount = s.db, t._OrtGetInputOutputMetadata = s.eb, t._OrtFree = s.fb, t._OrtCreateTensor = s.gb, t._OrtGetTensorData = s.hb, t._OrtReleaseTensor = s.ib, t._OrtCreateRunOptions = s.jb, t._OrtAddRunConfigEntry = s.kb, t._OrtReleaseRunOptions = s.lb, t._OrtCreateBinding = s.mb, t._OrtBindInput = s.nb, t._OrtBindOutput = s.ob, t._OrtClearBoundOutputs = s.pb, t._OrtReleaseBinding = s.qb, t._OrtRunWithBinding = s.rb, t._OrtRun = s.sb, t._OrtEndProfiling = s.tb, st = s.ub, er = t._free = s.vb, tr = t._malloc = s.wb, zt = s.zb, nr = s.Ab, rr = s.Bb, or = s.Cb, Ht = s.Db, ar = s.Eb, sr = s.Fb, x = s.Gb, qe = s.Hb, ir = s.Ib, _ = s.Jb, jt = s.Kb, U = s.Lb, ur = s.Mb, Vt = s.Nb, fr = s.Ob, cr = s.Pb, lr = s.yb, b = f, Ee;
    }
    var r, i = J();
    return t.instantiateWasm ? new Promise((s) => {
      t.instantiateWasm(i, (f, p) => {
        s(e(f, p));
      });
    }) : o ? e(new WebAssembly.Instance(b, J()), b) : (K ??= t.locateFile ? t.locateFile ? t.locateFile("ort-wasm-simd-threaded.wasm", h) : h + "ort-wasm-simd-threaded.wasm" : new URL("ort-wasm-simd-threaded.wasm", import.meta.url).href, r = await (async function(s) {
      var f = K;
      if (!g && !k(f)) try {
        var p = fetch(f, { credentials: "same-origin" });
        return await WebAssembly.instantiateStreaming(p, s);
      } catch (E) {
        F(`wasm streaming compile failed: ${E}`), F("falling back to ArrayBuffer instantiation");
      }
      return (async function(E, S) {
        try {
          var C = await (async function(R) {
            if (!g) try {
              var X = await d(R);
              return new Uint8Array(X);
            } catch {
            }
            if (R == K && g) R = new Uint8Array(g);
            else {
              if (!c) throw "both async and sync fetching of the wasm failed";
              R = c(R);
            }
            return R;
          })(E);
          return await WebAssembly.instantiate(C, S);
        } catch (R) {
          F(`failed to asynchronously prepare wasm: ${R}`), j(R);
        }
      })(f, s);
    })(i), e(r.instance, r.module));
  }
  class Se {
    name = "ExitStatus";
    constructor(r) {
      this.message = `Program terminated with exit(${r})`, this.status = r;
    }
  }
  var ve = (e) => {
    e.terminate(), e.onmessage = () => {
    };
  }, Ve = [], Re = 0, te = null, ue = (e) => {
    ce.length == 0 && (yn(), bn(ce[0]));
    var r = ce.pop();
    if (!r) return 6;
    Fe.push(r), Ae[e.Qb] = r, r.Qb = e.Qb;
    var i = { Rb: "run", dc: e.cc, Vb: e.Vb, Qb: e.Qb };
    return r.postMessage(i, e.Zb), 0;
  }, se = 0, L = (e, r, ...i) => {
    var s, f = 16 * i.length, p = U(), E = jt(f), S = E >>> 3;
    for (s of i) typeof s == "bigint" ? ((w(), O)[S++ >>> 0] = 1n, (w(), O)[S++ >>> 0] = s) : ((w(), O)[S++ >>> 0] = 0n, (w(), me)[S++ >>> 0] = s);
    return e = rr(e, 0, f, E, r), _(p), e;
  };
  function V(e) {
    if (o) return L(0, 1, e);
    if (y = e, !(0 < se)) {
      for (var r of Fe) ve(r);
      for (r of ce) ve(r);
      ce = [], Fe = [], Ae = {}, P = !0;
    }
    l(0, new Se(e));
  }
  function fe(e) {
    if (o) return L(1, 0, e);
    ye(e);
  }
  var ye = (e) => {
    if (y = e, o) throw fe(e), "unwind";
    V(e);
  }, ce = [], Fe = [], mn = [], Ae = {}, hn = (e) => {
    var r = e.Qb;
    delete Ae[r], ce.push(e), Fe.splice(Fe.indexOf(e), 1), e.Qb = 0, or(r);
  };
  function wn() {
    mn.forEach((e) => e());
  }
  var bn = (e) => new Promise((r) => {
    e.onmessage = (f) => {
      var p = f.data;
      if (f = p.Rb, p.Ub && p.Ub != st()) {
        var E = Ae[p.Ub];
        E ? E.postMessage(p, p.Zb) : F(`Internal error! Worker sent a message "${f}" to target pthread ${p.Ub}, but that thread no longer exists!`);
      } else f === "checkMailbox" ? rt() : f === "spawnThread" ? ue(p) : f === "cleanupThread" ? Rt(() => {
        hn(Ae[p.ec]);
      }) : f === "loaded" ? (e.loaded = !0, r(e)) : p.target === "setimmediate" ? e.postMessage(p) : f === "uncaughtException" ? e.onerror(p.error) : f === "callHandler" ? t[p.$b](...p.args) : f && F(`worker sent an unknown command ${f}`);
    }, e.onerror = (f) => {
      throw F(`worker sent an error! ${f.filename}:${f.lineno}: ${f.message}`), f;
    };
    var i, s = [];
    for (i of []) t.propertyIsEnumerable(i) && s.push(i);
    e.postMessage({ Rb: "load", ac: s, fc: ge, hc: b });
  });
  function yn() {
    var e = new Worker((() => {
      let r = URL;
      return import.meta.url > "file:" && import.meta.url < "file;" ? new r("ort.wasm.bundle.min.mjs", import.meta.url) : new URL(import.meta.url);
    })(), { type: "module", workerData: "em-pthread", name: "em-pthread" });
    ce.push(e);
  }
  var ge, gn = [], M = (e) => {
    var r = gn[e];
    return r || (gn[e] = r = lr.get(e)), r;
  }, Io = (e, r) => {
    se = 0, e = M(e)(r), 0 < se ? y = e : Ht(e);
  }, tt = [], nt = 0;
  function Bo(e) {
    var r = new xt(e >>>= 0);
    return (w(), H)[r.Sb + 12 >>> 0] == 0 && (En(r, !0), nt--), Tn(r, !1), tt.push(r), cr(e);
  }
  var Ne = 0, Lo = () => {
    x(0, 0);
    var e = tt.pop();
    ur(e.Wb), Ne = 0;
  };
  function En(e, r) {
    r = r ? 1 : 0, (w(), H)[e.Sb + 12 >>> 0] = r;
  }
  function Tn(e, r) {
    r = r ? 1 : 0, (w(), H)[e.Sb + 13 >>> 0] = r;
  }
  class xt {
    constructor(r) {
      this.Wb = r, this.Sb = r - 24;
    }
  }
  var Ct = (e) => {
    var r = Ne;
    if (!r) return qe(0), 0;
    var i = new xt(r);
    (w(), W)[i.Sb + 16 >>> 2 >>> 0] = r;
    var s = (w(), W)[i.Sb + 4 >>> 2 >>> 0];
    if (!s) return qe(0), r;
    for (var f of e) {
      if (f === 0 || f === s) break;
      if (fr(f, s, i.Sb + 16)) return qe(f), r;
    }
    return qe(s), r;
  };
  function _o() {
    return Ct([]);
  }
  function Do(e) {
    return Ct([e >>> 0]);
  }
  function Po(e, r, i, s) {
    return Ct([e >>> 0, r >>> 0, i >>> 0, s >>> 0]);
  }
  var Uo = () => {
    var e = tt.pop();
    e || j("no exception to throw");
    var r = e.Wb;
    throw (w(), H)[e.Sb + 13 >>> 0] == 0 && (tt.push(e), Tn(e, !0), En(e, !1), nt++), Vt(r), Ne = r;
  };
  function xo(e, r, i) {
    var s = new xt(e >>>= 0);
    throw r >>>= 0, i >>>= 0, (w(), W)[s.Sb + 16 >>> 2 >>> 0] = 0, (w(), W)[s.Sb + 4 >>> 2 >>> 0] = r, (w(), W)[s.Sb + 8 >>> 2 >>> 0] = i, Vt(e), nt++, Ne = e;
  }
  var Co = () => nt;
  function Sn(e, r, i, s) {
    return o ? L(2, 1, e, r, i, s) : vn(e, r, i, s);
  }
  function vn(e, r, i, s) {
    if (e >>>= 0, r >>>= 0, i >>>= 0, s >>>= 0, !globalThis.SharedArrayBuffer) return 6;
    var f = [];
    return o && f.length === 0 ? Sn(e, r, i, s) : (e = { cc: i, Qb: e, Vb: s, Zb: f }, o ? (e.Rb = "spawnThread", postMessage(e, f), 0) : ue(e));
  }
  function Mo(e) {
    throw Ne ||= e >>> 0, Ne;
  }
  var An = globalThis.TextDecoder && new TextDecoder(), On = (e, r = 0, i, s) => {
    var f = r >>>= 0;
    if (i = f + i, s) s = i;
    else {
      for (; e[f] && !(f >= i); ) ++f;
      s = f;
    }
    if (16 < s - r && e.buffer && An) return An.decode(e.buffer instanceof ArrayBuffer ? e.subarray(r, s) : e.slice(r, s));
    for (f = ""; r < s; ) if (128 & (i = e[r++])) {
      var p = 63 & e[r++];
      if ((224 & i) == 192) f += String.fromCharCode((31 & i) << 6 | p);
      else {
        var E = 63 & e[r++];
        65536 > (i = (240 & i) == 224 ? (15 & i) << 12 | p << 6 | E : (7 & i) << 18 | p << 12 | E << 6 | 63 & e[r++]) ? f += String.fromCharCode(i) : (i -= 65536, f += String.fromCharCode(55296 | i >> 10, 56320 | 1023 & i));
      }
    } else f += String.fromCharCode(i);
    return f;
  }, Mt = (e, r, i) => (e >>>= 0) ? On((w(), ne), e, r, i) : "";
  function In(e, r, i) {
    return o ? L(3, 1, e, r, i) : 0;
  }
  function Bn(e, r) {
    if (o) return L(4, 1, e, r);
  }
  function Ln(e, r) {
    if (o) return L(5, 1, e, r);
  }
  function _n(e, r, i) {
    if (o) return L(6, 1, e, r, i);
  }
  function Dn(e, r, i) {
    return o ? L(7, 1, e, r, i) : 0;
  }
  function Pn(e, r) {
    if (o) return L(8, 1, e, r);
  }
  function Un(e, r, i) {
    if (o) return L(9, 1, e, r, i);
  }
  function xn(e, r, i, s) {
    if (o) return L(10, 1, e, r, i, s);
  }
  function Cn(e, r, i, s) {
    if (o) return L(11, 1, e, r, i, s);
  }
  function Mn(e, r, i, s) {
    if (o) return L(12, 1, e, r, i, s);
  }
  function Rn(e) {
    if (o) return L(13, 1, e);
  }
  function Fn(e, r) {
    if (o) return L(14, 1, e, r);
  }
  function Nn(e, r, i) {
    if (o) return L(15, 1, e, r, i);
  }
  var Ro = () => j("");
  function Fo(e) {
    zt(e >>> 0, !u, 1, !a, 131072, !1), wn();
  }
  var Rt = (e) => {
    if (!P) try {
      if (e(), !(0 < se)) try {
        o ? st() && Ht(y) : ye(y);
      } catch (r) {
        r instanceof Se || r == "unwind" || l(0, r);
      }
    } catch (r) {
      r instanceof Se || r == "unwind" || l(0, r);
    }
  }, No = !Atomics.waitAsync || globalThis.navigator?.userAgent && 91 > Number((navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./) || [])[2]);
  function Ft(e) {
    e >>>= 0, No || (Atomics.waitAsync((w(), B), e >>> 2, e).value.then(rt), e += 128, Atomics.store((w(), B), e >>> 2, 1));
  }
  var rt = () => Rt(() => {
    var e = st();
    e && (Ft(e), sr());
  });
  function ko(e, r) {
    (e >>>= 0) == r >>> 0 ? setTimeout(rt) : o ? postMessage({ Ub: e, Rb: "checkMailbox" }) : (e = Ae[e]) && e.postMessage({ Rb: "checkMailbox" });
  }
  var Nt = [];
  function Wo(e, r, i, s, f) {
    for (r >>>= 0, f >>>= 0, Nt.length = 0, i = f >>> 3, s = f + s >>> 3; i < s; ) {
      var p;
      p = (w(), O)[i++ >>> 0] ? (w(), O)[i++ >>> 0] : (w(), me)[i++ >>> 0], Nt.push(p);
    }
    return (r ? dr[r] : fa[e])(...Nt);
  }
  var Go = () => {
    se = 0;
  };
  function $o(e) {
    e >>>= 0, o ? postMessage({ Rb: "cleanupThread", ec: e }) : hn(Ae[e]);
  }
  function zo(e) {
  }
  function Ho(e, r) {
    e = -9007199254740992 > e || 9007199254740992 < e ? NaN : Number(e), r >>>= 0, e = new Date(1e3 * e), (w(), B)[r >>> 2 >>> 0] = e.getUTCSeconds(), (w(), B)[r + 4 >>> 2 >>> 0] = e.getUTCMinutes(), (w(), B)[r + 8 >>> 2 >>> 0] = e.getUTCHours(), (w(), B)[r + 12 >>> 2 >>> 0] = e.getUTCDate(), (w(), B)[r + 16 >>> 2 >>> 0] = e.getUTCMonth(), (w(), B)[r + 20 >>> 2 >>> 0] = e.getUTCFullYear() - 1900, (w(), B)[r + 24 >>> 2 >>> 0] = e.getUTCDay(), e = (e.getTime() - Date.UTC(e.getUTCFullYear(), 0, 1, 0, 0, 0, 0)) / 864e5 | 0, (w(), B)[r + 28 >>> 2 >>> 0] = e;
  }
  var kn = (e) => e % 4 == 0 && (e % 100 != 0 || e % 400 == 0), Wn = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], Gn = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  function jo(e, r) {
    e = -9007199254740992 > e || 9007199254740992 < e ? NaN : Number(e), r >>>= 0, e = new Date(1e3 * e), (w(), B)[r >>> 2 >>> 0] = e.getSeconds(), (w(), B)[r + 4 >>> 2 >>> 0] = e.getMinutes(), (w(), B)[r + 8 >>> 2 >>> 0] = e.getHours(), (w(), B)[r + 12 >>> 2 >>> 0] = e.getDate(), (w(), B)[r + 16 >>> 2 >>> 0] = e.getMonth(), (w(), B)[r + 20 >>> 2 >>> 0] = e.getFullYear() - 1900, (w(), B)[r + 24 >>> 2 >>> 0] = e.getDay();
    var i = (kn(e.getFullYear()) ? Wn : Gn)[e.getMonth()] + e.getDate() - 1 | 0;
    (w(), B)[r + 28 >>> 2 >>> 0] = i, (w(), B)[r + 36 >>> 2 >>> 0] = -60 * e.getTimezoneOffset(), i = new Date(e.getFullYear(), 6, 1).getTimezoneOffset();
    var s = new Date(e.getFullYear(), 0, 1).getTimezoneOffset();
    e = 0 | (i != s && e.getTimezoneOffset() == Math.min(s, i)), (w(), B)[r + 32 >>> 2 >>> 0] = e;
  }
  function Vo(e) {
    e >>>= 0;
    var r = new Date((w(), B)[e + 20 >>> 2 >>> 0] + 1900, (w(), B)[e + 16 >>> 2 >>> 0], (w(), B)[e + 12 >>> 2 >>> 0], (w(), B)[e + 8 >>> 2 >>> 0], (w(), B)[e + 4 >>> 2 >>> 0], (w(), B)[e >>> 2 >>> 0], 0), i = (w(), B)[e + 32 >>> 2 >>> 0], s = r.getTimezoneOffset(), f = new Date(r.getFullYear(), 6, 1).getTimezoneOffset(), p = new Date(r.getFullYear(), 0, 1).getTimezoneOffset(), E = Math.min(p, f);
    return 0 > i ? (w(), B)[e + 32 >>> 2 >>> 0] = +(f != p && E == s) : 0 < i != (E == s) && (f = Math.max(p, f), r.setTime(r.getTime() + 6e4 * ((0 < i ? E : f) - s))), (w(), B)[e + 24 >>> 2 >>> 0] = r.getDay(), i = (kn(r.getFullYear()) ? Wn : Gn)[r.getMonth()] + r.getDate() - 1 | 0, (w(), B)[e + 28 >>> 2 >>> 0] = i, (w(), B)[e >>> 2 >>> 0] = r.getSeconds(), (w(), B)[e + 4 >>> 2 >>> 0] = r.getMinutes(), (w(), B)[e + 8 >>> 2 >>> 0] = r.getHours(), (w(), B)[e + 12 >>> 2 >>> 0] = r.getDate(), (w(), B)[e + 16 >>> 2 >>> 0] = r.getMonth(), (w(), B)[e + 20 >>> 2 >>> 0] = r.getYear(), e = r.getTime(), BigInt(isNaN(e) ? -1 : e / 1e3);
  }
  function $n(e, r, i, s, f, p, E) {
    return o ? L(16, 1, e, r, i, s, f, p, E) : -52;
  }
  function zn(e, r, i, s, f, p) {
    if (o) return L(17, 1, e, r, i, s, f, p);
  }
  var Ye = {}, Yo = () => performance.timeOrigin + performance.now();
  function Hn(e, r) {
    if (o) return L(18, 1, e, r);
    if (Ye[e] && (clearTimeout(Ye[e].id), delete Ye[e]), !r) return 0;
    var i = setTimeout(() => {
      delete Ye[e], Rt(() => ar(e, performance.timeOrigin + performance.now()));
    }, r);
    return Ye[e] = { id: i, oc: r }, 0;
  }
  var Oe = (e, r, i) => {
    var s = (w(), ne);
    if (r >>>= 0, 0 < i) {
      var f = r;
      i = r + i - 1;
      for (var p = 0; p < e.length; ++p) {
        var E = e.codePointAt(p);
        if (127 >= E) {
          if (r >= i) break;
          s[r++ >>> 0] = E;
        } else if (2047 >= E) {
          if (r + 1 >= i) break;
          s[r++ >>> 0] = 192 | E >> 6, s[r++ >>> 0] = 128 | 63 & E;
        } else if (65535 >= E) {
          if (r + 2 >= i) break;
          s[r++ >>> 0] = 224 | E >> 12, s[r++ >>> 0] = 128 | E >> 6 & 63, s[r++ >>> 0] = 128 | 63 & E;
        } else {
          if (r + 3 >= i) break;
          s[r++ >>> 0] = 240 | E >> 18, s[r++ >>> 0] = 128 | E >> 12 & 63, s[r++ >>> 0] = 128 | E >> 6 & 63, s[r++ >>> 0] = 128 | 63 & E, p++;
        }
      }
      s[r >>> 0] = 0, e = r - f;
    } else e = 0;
    return e;
  };
  function qo(e, r, i, s) {
    e >>>= 0, r >>>= 0, i >>>= 0, s >>>= 0;
    var f = (/* @__PURE__ */ new Date()).getFullYear(), p = new Date(f, 0, 1).getTimezoneOffset();
    f = new Date(f, 6, 1).getTimezoneOffset();
    var E = Math.max(p, f);
    (w(), W)[e >>> 2 >>> 0] = 60 * E, (w(), B)[r >>> 2 >>> 0] = +(p != f), e = (r = (S) => {
      var C = Math.abs(S);
      return `UTC${0 <= S ? "-" : "+"}${String(Math.floor(C / 60)).padStart(2, "0")}${String(C % 60).padStart(2, "0")}`;
    })(p), r = r(f), f < p ? (Oe(e, i, 17), Oe(r, s, 17)) : (Oe(e, s, 17), Oe(r, i, 17));
  }
  var Jo = () => Date.now(), Xo = 1;
  function Zo(e, r, i) {
    if (i >>>= 0, !(0 <= e && 3 >= e)) return 28;
    if (e === 0) e = Date.now();
    else {
      if (!Xo) return 52;
      e = performance.timeOrigin + performance.now();
    }
    return e = Math.round(1e6 * e), (w(), O)[i >>> 3 >>> 0] = BigInt(e), 0;
  }
  var kt = [];
  function Qo(e, r, i) {
    e >>>= 0, r >>>= 0, i >>>= 0, kt.length = 0;
    for (var s; s = (w(), ne)[r++ >>> 0]; ) {
      var f = s != 105;
      i += (f &= s != 112) && i % 8 ? 4 : 0, kt.push(s == 112 ? (w(), W)[i >>> 2 >>> 0] : s == 106 ? (w(), O)[i >>> 3 >>> 0] : s == 105 ? (w(), B)[i >>> 2 >>> 0] : (w(), me)[i >>> 3 >>> 0]), i += f ? 8 : 4;
    }
    return dr[e](...kt);
  }
  var Ko = () => {
  };
  function ea(e, r) {
    return F(Mt(e >>> 0, r >>> 0));
  }
  var ta = () => {
    throw se += 1, "unwind";
  };
  function na() {
    return 4294901760;
  }
  var ra = () => navigator.hardwareConcurrency, Ie = {}, Wt = (e) => {
    for (var r = 0, i = 0; i < e.length; ++i) {
      var s = e.charCodeAt(i);
      127 >= s ? r++ : 2047 >= s ? r += 2 : 55296 <= s && 57343 >= s ? (r += 4, ++i) : r += 3;
    }
    return r;
  }, ot = (e) => {
    var r;
    return (r = /\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(e)) ? +r[1] : (r = /:(\d+):\d+(?:\)|$)/.exec(e)) ? 2147483648 | +r[1] : 0;
  }, jn = (e) => {
    for (var r of e) (e = ot(r)) && (Ie[e] = r);
  };
  function oa() {
    var e = Error().stack.toString().split(`
`);
    return e[0] == "Error" && e.shift(), jn(e), Ie.Xb = ot(e[3]), Ie.bc = e, Ie.Xb;
  }
  function at(e) {
    if (!(e = Ie[e >>> 0])) return 0;
    var r;
    if (r = /^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(e)) e = r[1];
    else if (r = /^\s+at (.*) \(.*\)$/.exec(e)) e = r[1];
    else {
      if (!(r = /^(.+?)@/.exec(e))) return 0;
      e = r[1];
    }
    er(at.Yb ?? 0), r = Wt(e) + 1;
    var i = tr(r);
    return i && Oe(e, i, r), at.Yb = i, at.Yb;
  }
  function aa(e) {
    e >>>= 0;
    var r = (w(), ne).length;
    if (e <= r || 4294901760 < e) return !1;
    for (var i = 1; 4 >= i; i *= 2) {
      var s = r * (1 + 0.2 / i);
      s = Math.min(s, e + 100663296);
      e: {
        s = (Math.min(4294901760, 65536 * Math.ceil(Math.max(e, s) / 65536)) - ge.buffer.byteLength + 65535) / 65536 | 0;
        try {
          ge.grow(s), ee();
          var f = 1;
          break e;
        } catch {
        }
        f = void 0;
      }
      if (f) return !0;
    }
    return !1;
  }
  function sa(e, r, i) {
    if (e >>>= 0, r >>>= 0, Ie.Xb == e) var s = Ie.bc;
    else (s = Error().stack.toString().split(`
`))[0] == "Error" && s.shift(), jn(s);
    for (var f = 3; s[f] && ot(s[f]) != e; ) ++f;
    for (e = 0; e < i && s[e + f]; ++e) (w(), B)[r + 4 * e >>> 2 >>> 0] = ot(s[e + f]);
    return e;
  }
  var Gt, $t = {}, Vn = () => {
    if (!Gt) {
      var e, r = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8", _: "./this.program" };
      for (e in $t) $t[e] === void 0 ? delete r[e] : r[e] = $t[e];
      var i = [];
      for (e in r) i.push(`${e}=${r[e]}`);
      Gt = i;
    }
    return Gt;
  };
  function Yn(e, r) {
    if (o) return L(19, 1, e, r);
    e >>>= 0, r >>>= 0;
    var i, s = 0, f = 0;
    for (i of Vn()) {
      var p = r + s;
      (w(), W)[e + f >>> 2 >>> 0] = p, s += Oe(i, p, 1 / 0) + 1, f += 4;
    }
    return 0;
  }
  function qn(e, r) {
    if (o) return L(20, 1, e, r);
    e >>>= 0, r >>>= 0;
    var i = Vn();
    for (var s of ((w(), W)[e >>> 2 >>> 0] = i.length, e = 0, i)) e += Wt(s) + 1;
    return (w(), W)[r >>> 2 >>> 0] = e, 0;
  }
  function Jn(e) {
    return o ? L(21, 1, e) : 52;
  }
  function Xn(e, r, i, s, f) {
    return o ? L(22, 1, e, r, i, s, f) : 52;
  }
  function Zn(e, r, i, s) {
    return o ? L(23, 1, e, r, i, s) : 52;
  }
  function Qn(e, r, i, s) {
    return o ? L(24, 1, e, r, i, s) : 70;
  }
  var ia = [null, [], []];
  function Kn(e, r, i, s) {
    if (o) return L(25, 1, e, r, i, s);
    r >>>= 0, i >>>= 0, s >>>= 0;
    for (var f = 0, p = 0; p < i; p++) {
      var E = (w(), W)[r >>> 2 >>> 0], S = (w(), W)[r + 4 >>> 2 >>> 0];
      r += 8;
      for (var C = 0; C < S; C++) {
        var R = e, X = (w(), ne)[E + C >>> 0], le = ia[R];
        X === 0 || X === 10 ? ((R === 1 ? A : F)(On(le)), le.length = 0) : le.push(X);
      }
      f += S;
    }
    return (w(), W)[s >>> 2 >>> 0] = f, 0;
  }
  function ua(e) {
    return e >>> 0;
  }
  o || (function() {
    for (var e = t.numThreads - 1; e--; ) yn();
    Ve.push(async () => {
      var r = (async function() {
        if (!o) return Promise.all(ce.map(bn));
      })();
      Re++, await r, --Re == 0 && te && (r = te, te = null, r());
    });
  })(), o || (ge = new WebAssembly.Memory({ initial: 256, maximum: 65536, shared: !0 }), ee()), t.wasmBinary && (g = t.wasmBinary), t.stackSave = () => U(), t.stackRestore = (e) => _(e), t.stackAlloc = (e) => jt(e), t.setValue = function(e, r, i = "i8") {
    switch (i.endsWith("*") && (i = "*"), i) {
      case "i1":
      case "i8":
        (w(), H)[e >>> 0] = r;
        break;
      case "i16":
        (w(), pe)[e >>> 1 >>> 0] = r;
        break;
      case "i32":
        (w(), B)[e >>> 2 >>> 0] = r;
        break;
      case "i64":
        (w(), O)[e >>> 3 >>> 0] = BigInt(r);
        break;
      case "float":
        (w(), re)[e >>> 2 >>> 0] = r;
        break;
      case "double":
        (w(), me)[e >>> 3 >>> 0] = r;
        break;
      case "*":
        (w(), W)[e >>> 2 >>> 0] = r;
        break;
      default:
        j(`invalid type for setValue: ${i}`);
    }
  }, t.getValue = function(e, r = "i8") {
    switch (r.endsWith("*") && (r = "*"), r) {
      case "i1":
      case "i8":
        return (w(), H)[e >>> 0];
      case "i16":
        return (w(), pe)[e >>> 1 >>> 0];
      case "i32":
        return (w(), B)[e >>> 2 >>> 0];
      case "i64":
        return (w(), O)[e >>> 3 >>> 0];
      case "float":
        return (w(), re)[e >>> 2 >>> 0];
      case "double":
        return (w(), me)[e >>> 3 >>> 0];
      case "*":
        return (w(), W)[e >>> 2 >>> 0];
      default:
        j(`invalid type for getValue: ${r}`);
    }
  }, t.UTF8ToString = Mt, t.stringToUTF8 = Oe, t.lengthBytesUTF8 = Wt;
  var st, er, tr, zt, nr, rr, or, Ht, ar, sr, x, qe, ir, _, jt, U, ur, Vt, fr, cr, lr, Ee, fa = [V, fe, Sn, In, Bn, Ln, _n, Dn, Pn, Un, xn, Cn, Mn, Rn, Fn, Nn, $n, zn, Hn, Yn, qn, Jn, Xn, Zn, Qn, Kn], dr = { 1042604: (e, r, i, s, f) => {
    if (t === void 0 || !t.Tb) return 1;
    if ((e = Mt(Number(e >>> 0))).startsWith("./") && (e = e.substring(2)), !(e = t.Tb.get(e))) return 2;
    if (r = Number(r >>> 0), i = Number(i >>> 0), s = Number(s >>> 0), r + i > e.byteLength) return 3;
    try {
      let p = e.subarray(r, r + i);
      switch (f) {
        case 0:
          (w(), ne).set(p, s >>> 0);
          break;
        case 1:
          t.ic ? t.ic(s, p) : t.kc(s, p);
          break;
        default:
          return 4;
      }
      return 0;
    } catch {
      return 4;
    }
  }, 1043428: () => typeof wasmOffsetConverter < "u" };
  function ca() {
    return typeof wasmOffsetConverter < "u";
  }
  function la(e, r, i, s) {
    var f = U();
    try {
      return M(e)(r, i, s);
    } catch (p) {
      if (_(f), p !== p + 0) throw p;
      x(1, 0);
    }
  }
  function da(e, r, i) {
    var s = U();
    try {
      return M(e)(r, i);
    } catch (f) {
      if (_(s), f !== f + 0) throw f;
      x(1, 0);
    }
  }
  function pa(e) {
    var r = U();
    try {
      M(e)();
    } catch (i) {
      if (_(r), i !== i + 0) throw i;
      x(1, 0);
    }
  }
  function ma(e, r) {
    var i = U();
    try {
      return M(e)(r);
    } catch (s) {
      if (_(i), s !== s + 0) throw s;
      x(1, 0);
    }
  }
  function ha(e, r, i) {
    var s = U();
    try {
      M(e)(r, i);
    } catch (f) {
      if (_(s), f !== f + 0) throw f;
      x(1, 0);
    }
  }
  function wa(e, r) {
    var i = U();
    try {
      M(e)(r);
    } catch (s) {
      if (_(i), s !== s + 0) throw s;
      x(1, 0);
    }
  }
  function ba(e, r, i, s, f, p, E) {
    var S = U();
    try {
      return M(e)(r, i, s, f, p, E);
    } catch (C) {
      if (_(S), C !== C + 0) throw C;
      x(1, 0);
    }
  }
  function ya(e, r, i, s, f, p) {
    var E = U();
    try {
      M(e)(r, i, s, f, p);
    } catch (S) {
      if (_(E), S !== S + 0) throw S;
      x(1, 0);
    }
  }
  function ga(e, r, i, s) {
    var f = U();
    try {
      M(e)(r, i, s);
    } catch (p) {
      if (_(f), p !== p + 0) throw p;
      x(1, 0);
    }
  }
  function Ea(e, r, i, s, f) {
    var p = U();
    try {
      M(e)(r, i, s, f);
    } catch (E) {
      if (_(p), E !== E + 0) throw E;
      x(1, 0);
    }
  }
  function Ta(e, r, i, s, f, p, E) {
    var S = U();
    try {
      M(e)(r, i, s, f, p, E);
    } catch (C) {
      if (_(S), C !== C + 0) throw C;
      x(1, 0);
    }
  }
  function Sa(e, r, i, s, f, p, E) {
    var S = U();
    try {
      M(e)(r, i, s, f, p, E);
    } catch (C) {
      if (_(S), C !== C + 0) throw C;
      x(1, 0);
    }
  }
  function va(e, r, i, s, f, p, E, S) {
    var C = U();
    try {
      M(e)(r, i, s, f, p, E, S);
    } catch (R) {
      if (_(C), R !== R + 0) throw R;
      x(1, 0);
    }
  }
  function Aa(e, r, i, s, f) {
    var p = U();
    try {
      return M(e)(r, i, s, f);
    } catch (E) {
      if (_(p), E !== E + 0) throw E;
      x(1, 0);
    }
  }
  function Oa(e, r, i) {
    var s = U();
    try {
      return M(e)(r, i);
    } catch (f) {
      if (_(s), f !== f + 0) throw f;
      x(1, 0);
    }
  }
  function Ia(e, r, i, s, f, p, E, S) {
    var C = U();
    try {
      M(e)(r, i, s, f, p, E, S);
    } catch (R) {
      if (_(C), R !== R + 0) throw R;
      x(1, 0);
    }
  }
  function Ba(e, r, i, s, f, p, E, S, C, R, X, le) {
    var we = U();
    try {
      M(e)(r, i, s, f, p, E, S, C, R, X, le);
    } catch (be) {
      if (_(we), be !== be + 0) throw be;
      x(1, 0);
    }
  }
  function La(e, r, i) {
    var s = U();
    try {
      return M(e)(r, i);
    } catch (f) {
      if (_(s), f !== f + 0) throw f;
      return x(1, 0), 0n;
    }
  }
  function _a(e, r, i, s, f, p, E, S, C) {
    var R = U();
    try {
      M(e)(r, i, s, f, p, E, S, C);
    } catch (X) {
      if (_(R), X !== X + 0) throw X;
      x(1, 0);
    }
  }
  function Da(e) {
    var r = U();
    try {
      return M(e)();
    } catch (i) {
      if (_(r), i !== i + 0) throw i;
      x(1, 0);
    }
  }
  function Pa(e, r) {
    var i = U();
    try {
      return M(e)(r);
    } catch (s) {
      if (_(i), s !== s + 0) throw s;
      return x(1, 0), 0n;
    }
  }
  function Ua(e, r, i, s) {
    var f = U();
    try {
      return M(e)(r, i, s);
    } catch (p) {
      if (_(f), p !== p + 0) throw p;
      x(1, 0);
    }
  }
  function xa(e) {
    var r = U();
    try {
      return M(e)();
    } catch (i) {
      if (_(r), i !== i + 0) throw i;
      return x(1, 0), 0n;
    }
  }
  function Ca(e, r, i, s) {
    var f = U();
    try {
      return M(e)(r, i, s);
    } catch (p) {
      if (_(f), p !== p + 0) throw p;
      x(1, 0);
    }
  }
  function Ma(e, r, i, s, f) {
    var p = U();
    try {
      return M(e)(r, i, s, f);
    } catch (E) {
      if (_(p), E !== E + 0) throw E;
      x(1, 0);
    }
  }
  function Ra(e, r, i, s, f, p) {
    var E = U();
    try {
      return M(e)(r, i, s, f, p);
    } catch (S) {
      if (_(E), S !== S + 0) throw S;
      x(1, 0);
    }
  }
  function Fa(e, r, i, s, f, p) {
    var E = U();
    try {
      return M(e)(r, i, s, f, p);
    } catch (S) {
      if (_(E), S !== S + 0) throw S;
      x(1, 0);
    }
  }
  function Na(e, r, i, s, f, p) {
    var E = U();
    try {
      return M(e)(r, i, s, f, p);
    } catch (S) {
      if (_(E), S !== S + 0) throw S;
      x(1, 0);
    }
  }
  function ka(e, r, i, s, f, p, E, S) {
    var C = U();
    try {
      return M(e)(r, i, s, f, p, E, S);
    } catch (R) {
      if (_(C), R !== R + 0) throw R;
      x(1, 0);
    }
  }
  function Wa(e, r, i, s, f) {
    var p = U();
    try {
      return M(e)(r, i, s, f);
    } catch (E) {
      if (_(p), E !== E + 0) throw E;
      return x(1, 0), 0n;
    }
  }
  function Ga(e, r, i, s) {
    var f = U();
    try {
      return M(e)(r, i, s);
    } catch (p) {
      if (_(f), p !== p + 0) throw p;
      x(1, 0);
    }
  }
  function $a(e, r, i, s) {
    var f = U();
    try {
      return M(e)(r, i, s);
    } catch (p) {
      if (_(f), p !== p + 0) throw p;
      x(1, 0);
    }
  }
  function za(e, r, i, s, f, p, E, S, C, R, X, le) {
    var we = U();
    try {
      return M(e)(r, i, s, f, p, E, S, C, R, X, le);
    } catch (be) {
      if (_(we), be !== be + 0) throw be;
      x(1, 0);
    }
  }
  function Ha(e, r, i, s, f, p, E, S, C, R, X) {
    var le = U();
    try {
      M(e)(r, i, s, f, p, E, S, C, R, X);
    } catch (we) {
      if (_(le), we !== we + 0) throw we;
      x(1, 0);
    }
  }
  function ja(e, r, i, s, f, p, E, S, C, R, X, le, we, be, Ja, Xa) {
    var Za = U();
    try {
      M(e)(r, i, s, f, p, E, S, C, R, X, le, we, be, Ja, Xa);
    } catch (Yt) {
      if (_(Za), Yt !== Yt + 0) throw Yt;
      x(1, 0);
    }
  }
  function Va(e, r, i) {
    var s = U();
    try {
      return M(e)(r, i);
    } catch (f) {
      if (_(s), f !== f + 0) throw f;
      x(1, 0);
    }
  }
  function Ya(e, r, i) {
    var s = U();
    try {
      return M(e)(r, i);
    } catch (f) {
      if (_(s), f !== f + 0) throw f;
      x(1, 0);
    }
  }
  function qa(e, r, i, s) {
    var f = U();
    try {
      M(e)(r, i, s);
    } catch (p) {
      if (_(f), p !== p + 0) throw p;
      x(1, 0);
    }
  }
  function it() {
    if (0 < Re) te = it;
    else if (o) T?.(t), he();
    else {
      for (var e = Ve; 0 < e.length; ) e.shift()(t);
      0 < Re ? te = it : (t.calledRun = !0, P || (he(), T?.(t)));
    }
  }
  return o || (Ee = await Ut(), it()), t.PTR_SIZE = 4, je ? t : new Promise((e, r) => {
    T = e, I = r;
  });
}
var as, ss, Jr = N(() => {
  "use strict";
  as = Yr, ss = globalThis.self?.name?.startsWith("em-pthread"), ss && Yr();
}), Qr, an, is, oe, Kr, on, us, fs, eo, cs, Xr, to, Zr, no, pt = N(() => {
  "use strict";
  dt(), Qr = typeof location > "u" ? void 0 : location.origin, an = import.meta.url > "file:" && import.meta.url < "file;", is = () => {
    if (an) {
      let n = URL;
      return new URL(new n("ort.wasm.bundle.min.mjs", import.meta.url).href, Qr).href;
    }
    return import.meta.url;
  }, oe = is(), Kr = () => {
    if (oe && !oe.startsWith("blob:")) return oe.substring(0, oe.lastIndexOf("/") + 1);
  }, on = (n, t) => {
    try {
      let a = t ?? oe;
      return (a ? new URL(n, a) : new URL(n)).origin === Qr;
    } catch {
      return !1;
    }
  }, us = (n, t) => {
    let a = t ?? oe;
    try {
      return (a ? new URL(n, a) : new URL(n)).href;
    } catch {
      return;
    }
  }, fs = (n, t) => `${t ?? "./"}${n}`, eo = async (n) => {
    let a = await (await fetch(n, { credentials: "same-origin" })).blob();
    return URL.createObjectURL(a);
  }, cs = async (n) => (await import(
    /*webpackIgnore:true*/
    /*@vite-ignore*/
    n
  )).default, Xr = (Vr(), Xt(jr)).default, to = async () => {
    if (!oe) throw new Error("Failed to load proxy worker: cannot determine the script source URL.");
    if (on(oe)) return [void 0, Xr()];
    let n = await eo(oe);
    return [n, Xr(n)];
  }, Zr = (Jr(), Xt(qr)).default, no = async (n, t, a, u) => {
    let o = Zr && !(n || t);
    if (o) if (oe) o = on(oe) || u && !a;
    else if (u && !a) o = !0;
    else throw new Error("cannot determine the script source URL.");
    if (o) return [void 0, Zr];
    {
      let d = "ort-wasm-simd-threaded.mjs", c = n ?? us(d, t), l = a && c && !on(c, t), m = l ? await eo(c) : c ?? fs(d, t);
      return [l ? m : void 0, await cs(m)];
    }
  };
}), sn, un, St, ro, ls, ds, ps, mt, z, xe = N(() => {
  "use strict";
  pt(), un = !1, St = !1, ro = !1, ls = () => {
    if (typeof SharedArrayBuffer > "u") return !1;
    try {
      return typeof MessageChannel < "u" && new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)), WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 5, 4, 1, 3, 1, 1, 10, 11, 1, 9, 0, 65, 0, 254, 16, 2, 0, 26, 11]));
    } catch {
      return !1;
    }
  }, ds = () => {
    try {
      return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 30, 1, 28, 0, 65, 0, 253, 15, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 186, 1, 26, 11]));
    } catch {
      return !1;
    }
  }, ps = () => {
    try {
      return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 19, 1, 17, 0, 65, 1, 253, 15, 65, 2, 253, 15, 65, 3, 253, 15, 253, 147, 2, 11]));
    } catch {
      return !1;
    }
  }, mt = async (n) => {
    if (un) return Promise.resolve();
    if (St) throw new Error("multiple calls to 'initializeWebAssembly()' detected.");
    if (ro) throw new Error("previous call to 'initializeWebAssembly()' failed.");
    St = !0;
    let t = n.initTimeout, a = n.numThreads;
    if (n.simd !== !1) {
      if (n.simd === "relaxed") {
        if (!ps()) throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.");
      } else if (!ds()) throw new Error("WebAssembly SIMD is not supported in the current environment.");
    }
    let u = ls();
    a > 1 && !u && (typeof self < "u" && !self.crossOriginIsolated && console.warn("env.wasm.numThreads is set to " + a + ", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."), console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."), n.numThreads = a = 1);
    let o = n.wasmPaths, d = typeof o == "string" ? o : void 0, c = o?.mjs, l = c?.href ?? c, m = o?.wasm, h = m?.href ?? m, g = n.wasmBinary, [b, y] = await no(l, d, a > 1, !!g || !!h), T = !1, I = [];
    if (t > 0 && I.push(new Promise((D) => {
      setTimeout(() => {
        T = !0, D();
      }, t);
    })), I.push(new Promise((D, $) => {
      let v = { numThreads: a };
      if (g) v.wasmBinary = g, v.locateFile = (A) => A;
      else if (h || d) v.locateFile = (A) => h ?? d + A;
      else if (l && l.indexOf("blob:") !== 0) v.locateFile = (A) => new URL(A, l).href;
      else if (b) {
        let A = Kr();
        A && (v.locateFile = (F) => A + F);
      }
      y(v).then((A) => {
        St = !1, un = !0, sn = A, D(), b && URL.revokeObjectURL(b);
      }, (A) => {
        St = !1, ro = !0, $(A);
      });
    })), await Promise.race(I), T) throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`);
  }, z = () => {
    if (un && sn) return sn;
    throw new Error("WebAssembly is not initialized yet.");
  };
}), ae, Qe, G, vt = N(() => {
  "use strict";
  xe(), ae = (n, t) => {
    let a = z(), u = a.lengthBytesUTF8(n) + 1, o = a._malloc(u);
    return a.stringToUTF8(n, o, u), t.push(o), o;
  }, Qe = (n, t, a, u) => {
    if (typeof n == "object" && n !== null) {
      if (a.has(n)) throw new Error("Circular reference in options");
      a.add(n);
    }
    Object.entries(n).forEach(([o, d]) => {
      let c = t ? t + o : o;
      if (typeof d == "object") Qe(d, c + ".", a, u);
      else if (typeof d == "string" || typeof d == "number") u(c, d.toString());
      else if (typeof d == "boolean") u(c, d ? "1" : "0");
      else throw new Error(`Can't handle extra config type: ${typeof d}`);
    });
  }, G = (n) => {
    let t = z(), a = t.stackSave();
    try {
      let u = t.PTR_SIZE, o = t.stackAlloc(2 * u);
      t._OrtGetLastError(o, o + u);
      let d = Number(t.getValue(o, u === 4 ? "i32" : "i64")), c = t.getValue(o + u, "*"), l = c ? t.UTF8ToString(c) : "";
      throw new Error(`${n} ERROR_CODE: ${d}, ERROR_MESSAGE: ${l}`);
    } finally {
      t.stackRestore(a);
    }
  };
}), oo, ao = N(() => {
  "use strict";
  xe(), vt(), oo = (n) => {
    let t = z(), a = 0, u = [], o = n || {};
    try {
      if (n?.logSeverityLevel === void 0) o.logSeverityLevel = 2;
      else if (typeof n.logSeverityLevel != "number" || !Number.isInteger(n.logSeverityLevel) || n.logSeverityLevel < 0 || n.logSeverityLevel > 4) throw new Error(`log severity level is not valid: ${n.logSeverityLevel}`);
      if (n?.logVerbosityLevel === void 0) o.logVerbosityLevel = 0;
      else if (typeof n.logVerbosityLevel != "number" || !Number.isInteger(n.logVerbosityLevel)) throw new Error(`log verbosity level is not valid: ${n.logVerbosityLevel}`);
      n?.terminate === void 0 && (o.terminate = !1);
      let d = 0;
      return n?.tag !== void 0 && (d = ae(n.tag, u)), a = t._OrtCreateRunOptions(o.logSeverityLevel, o.logVerbosityLevel, !!o.terminate, d), a === 0 && G("Can't create run options."), n?.extra !== void 0 && Qe(n.extra, "", /* @__PURE__ */ new WeakSet(), (c, l) => {
        let m = ae(c, u), h = ae(l, u);
        t._OrtAddRunConfigEntry(a, m, h) !== 0 && G(`Can't set a run config entry: ${c} - ${l}.`);
      }), [a, u];
    } catch (d) {
      throw a !== 0 && t._OrtReleaseRunOptions(a), u.forEach((c) => t._free(c)), d;
    }
  };
}), ms, hs, ws, ke, bs, so, io = N(() => {
  "use strict";
  xe(), vt(), ms = (n) => {
    switch (n) {
      case "disabled":
        return 0;
      case "basic":
        return 1;
      case "extended":
        return 2;
      case "layout":
        return 3;
      case "all":
        return 99;
      default:
        throw new Error(`unsupported graph optimization level: ${n}`);
    }
  }, hs = (n) => {
    switch (n) {
      case "sequential":
        return 0;
      case "parallel":
        return 1;
      default:
        throw new Error(`unsupported execution mode: ${n}`);
    }
  }, ws = (n) => {
    n.extra || (n.extra = {}), n.extra.session || (n.extra.session = {});
    let t = n.extra.session;
    t.use_ort_model_bytes_directly || (t.use_ort_model_bytes_directly = "1"), n.executionProviders && n.executionProviders.some((a) => (typeof a == "string" ? a : a.name) === "webgpu") && (n.enableMemPattern = !1);
  }, ke = (n, t, a, u) => {
    let o = ae(t, u), d = ae(a, u);
    z()._OrtAddSessionConfigEntry(n, o, d) !== 0 && G(`Can't set a session config entry: ${t} - ${a}.`);
  }, bs = async (n, t, a) => {
    let u = t.executionProviders;
    for (let o of u) {
      let d = typeof o == "string" ? o : o.name, c = [];
      switch (d) {
        case "webnn":
          if (d = "WEBNN", ke(n, "session.disable_quant_qdq", "1", a), ke(n, "session.disable_qdq_constant_folding", "1", a), typeof o != "string") {
            let y = o?.deviceType;
            y && ke(n, "deviceType", y, a);
          }
          break;
        case "webgpu":
          if (d = "JS", typeof o != "string") {
            let b = o;
            if (b?.preferredLayout) {
              if (b.preferredLayout !== "NCHW" && b.preferredLayout !== "NHWC") throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${b.preferredLayout}`);
              ke(n, "preferredLayout", b.preferredLayout, a);
            }
          }
          break;
        case "wasm":
        case "cpu":
          continue;
        default:
          throw new Error(`not supported execution provider: ${d}`);
      }
      let l = ae(d, a), m = c.length, h = 0, g = 0;
      if (m > 0) {
        h = z()._malloc(m * z().PTR_SIZE), a.push(h), g = z()._malloc(m * z().PTR_SIZE), a.push(g);
        for (let b = 0; b < m; b++) z().setValue(h + b * z().PTR_SIZE, c[b][0], "*"), z().setValue(g + b * z().PTR_SIZE, c[b][1], "*");
      }
      await z()._OrtAppendExecutionProvider(n, l, h, g, m) !== 0 && G(`Can't append execution provider: ${d}.`);
    }
  }, so = async (n) => {
    let t = z(), a = 0, u = [], o = n || {};
    ws(o);
    try {
      let d = ms(o.graphOptimizationLevel ?? "all"), c = hs(o.executionMode ?? "sequential"), l = typeof o.logId == "string" ? ae(o.logId, u) : 0, m = o.logSeverityLevel ?? 2;
      if (!Number.isInteger(m) || m < 0 || m > 4) throw new Error(`log severity level is not valid: ${m}`);
      let h = o.logVerbosityLevel ?? 0;
      if (!Number.isInteger(h) || h < 0 || h > 4) throw new Error(`log verbosity level is not valid: ${h}`);
      let g = typeof o.optimizedModelFilePath == "string" ? ae(o.optimizedModelFilePath, u) : 0;
      if (a = t._OrtCreateSessionOptions(d, !!o.enableCpuMemArena, !!o.enableMemPattern, c, !!o.enableProfiling, 0, l, m, h, g), a === 0 && G("Can't create session options."), o.executionProviders && await bs(a, o, u), o.enableGraphCapture !== void 0) {
        if (typeof o.enableGraphCapture != "boolean") throw new Error(`enableGraphCapture must be a boolean value: ${o.enableGraphCapture}`);
        ke(a, "enableGraphCapture", o.enableGraphCapture.toString(), u);
      }
      if (o.freeDimensionOverrides) for (let [b, y] of Object.entries(o.freeDimensionOverrides)) {
        if (typeof b != "string") throw new Error(`free dimension override name must be a string: ${b}`);
        if (typeof y != "number" || !Number.isInteger(y) || y < 0) throw new Error(`free dimension override value must be a non-negative integer: ${y}`);
        let T = ae(b, u);
        t._OrtAddFreeDimensionOverride(a, T, y) !== 0 && G(`Can't set a free dimension override: ${b} - ${y}.`);
      }
      return o.extra !== void 0 && Qe(o.extra, "", /* @__PURE__ */ new WeakSet(), (b, y) => {
        ke(a, b, y, u);
      }), [a, u];
    } catch (d) {
      throw a !== 0 && t._OrtReleaseSessionOptions(a) !== 0 && G("Can't release session options."), u.forEach((c) => t._free(c)), d;
    }
  };
}), We, At, Ge, uo, fo, Ot, It, co, fn = N(() => {
  "use strict";
  We = (n) => {
    switch (n) {
      case "int8":
        return 3;
      case "uint8":
        return 2;
      case "bool":
        return 9;
      case "int16":
        return 5;
      case "uint16":
        return 4;
      case "int32":
        return 6;
      case "uint32":
        return 12;
      case "float16":
        return 10;
      case "float32":
        return 1;
      case "float64":
        return 11;
      case "string":
        return 8;
      case "int64":
        return 7;
      case "uint64":
        return 13;
      case "int4":
        return 22;
      case "uint4":
        return 21;
      default:
        throw new Error(`unsupported data type: ${n}`);
    }
  }, At = (n) => {
    switch (n) {
      case 3:
        return "int8";
      case 2:
        return "uint8";
      case 9:
        return "bool";
      case 5:
        return "int16";
      case 4:
        return "uint16";
      case 6:
        return "int32";
      case 12:
        return "uint32";
      case 10:
        return "float16";
      case 1:
        return "float32";
      case 11:
        return "float64";
      case 8:
        return "string";
      case 7:
        return "int64";
      case 13:
        return "uint64";
      case 22:
        return "int4";
      case 21:
        return "uint4";
      default:
        throw new Error(`unsupported data type: ${n}`);
    }
  }, Ge = (n, t) => {
    let a = [-1, 4, 1, 1, 2, 2, 4, 8, -1, 1, 2, 8, 4, 8, -1, -1, -1, -1, -1, -1, -1, 0.5, 0.5][n], u = typeof t == "number" ? t : t.reduce((o, d) => o * d, 1);
    return a > 0 ? Math.ceil(u * a) : void 0;
  }, uo = (n) => {
    switch (n) {
      case "float16":
        return typeof Float16Array < "u" ? Float16Array : Uint16Array;
      case "float32":
        return Float32Array;
      case "uint8":
        return Uint8Array;
      case "int8":
        return Int8Array;
      case "uint16":
        return Uint16Array;
      case "int16":
        return Int16Array;
      case "int32":
        return Int32Array;
      case "bool":
        return Uint8Array;
      case "float64":
        return Float64Array;
      case "uint32":
        return Uint32Array;
      case "int64":
        return BigInt64Array;
      case "uint64":
        return BigUint64Array;
      default:
        throw new Error(`unsupported type: ${n}`);
    }
  }, fo = (n) => {
    switch (n) {
      case "verbose":
        return 0;
      case "info":
        return 1;
      case "warning":
        return 2;
      case "error":
        return 3;
      case "fatal":
        return 4;
      default:
        throw new Error(`unsupported logging level: ${n}`);
    }
  }, Ot = (n) => n === "float32" || n === "float16" || n === "int32" || n === "int64" || n === "uint32" || n === "uint8" || n === "bool" || n === "uint4" || n === "int4", It = (n) => n === "float32" || n === "float16" || n === "int32" || n === "int64" || n === "uint32" || n === "uint64" || n === "int8" || n === "uint8" || n === "bool" || n === "uint4" || n === "int4", co = (n) => {
    switch (n) {
      case "none":
        return 0;
      case "cpu":
        return 1;
      case "cpu-pinned":
        return 2;
      case "texture":
        return 3;
      case "gpu-buffer":
        return 4;
      case "ml-tensor":
        return 5;
      default:
        throw new Error(`unsupported data location: ${n}`);
    }
  };
}), Ke, cn = N(() => {
  "use strict";
  dt(), Ke = async (n) => {
    if (typeof n == "string") {
      let t = await fetch(n);
      if (!t.ok) throw new Error(`failed to load external data file: ${n}`);
      let a = t.headers.get("Content-Length"), u = a ? parseInt(a, 10) : 0;
      if (u < 1073741824) return new Uint8Array(await t.arrayBuffer());
      {
        if (!t.body) throw new Error(`failed to load external data file: ${n}, no response body.`);
        let o = t.body.getReader(), d;
        try {
          d = new ArrayBuffer(u);
        } catch (l) {
          if (l instanceof RangeError) {
            let m = Math.ceil(u / 65536);
            d = new WebAssembly.Memory({ initial: m, maximum: m }).buffer;
          } else throw l;
        }
        let c = 0;
        for (; ; ) {
          let { done: l, value: m } = await o.read();
          if (l) break;
          let h = m.byteLength;
          new Uint8Array(d, c, h).set(m), c += h;
        }
        return new Uint8Array(d, 0, u);
      }
    } else return n instanceof Blob ? new Uint8Array(await n.arrayBuffer()) : n instanceof Uint8Array ? n : new Uint8Array(n);
  };
}), ys, ht, wt, $e, gs, lo, Ze, bt, yt, po, gt, Et, Tt, rn = N(() => {
  "use strict";
  Te(), ao(), io(), fn(), xe(), vt(), cn(), ys = (n, t) => {
    z()._OrtInit(n, t) !== 0 && G("Can't initialize onnxruntime.");
  }, ht = async (n) => {
    ys(n.wasm.numThreads, fo(n.logLevel));
  }, wt = async (n, t) => {
    z().asyncInit?.();
    let a = n.webgpu.adapter;
    if (t === "webgpu") {
      if (typeof navigator > "u" || !navigator.gpu) throw new Error("WebGPU is not supported in current environment");
      if (a) {
        if (typeof a.limits != "object" || typeof a.features != "object" || typeof a.requestDevice != "function") throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.");
      } else {
        let u = n.webgpu.powerPreference;
        if (u !== void 0 && u !== "low-power" && u !== "high-performance") throw new Error(`Invalid powerPreference setting: "${u}"`);
        let o = n.webgpu.forceFallbackAdapter;
        if (o !== void 0 && typeof o != "boolean") throw new Error(`Invalid forceFallbackAdapter setting: "${o}"`);
        if (a = await navigator.gpu.requestAdapter({ powerPreference: u, forceFallbackAdapter: o }), !a) throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.');
      }
    }
    if (t === "webnn" && (typeof navigator > "u" || !navigator.ml)) throw new Error("WebNN is not supported in current environment");
  }, $e = /* @__PURE__ */ new Map(), gs = (n) => {
    let t = z(), a = t.stackSave();
    try {
      let u = t.PTR_SIZE, o = t.stackAlloc(2 * u);
      t._OrtGetInputOutputCount(n, o, o + u) !== 0 && G("Can't get session input/output count.");
      let c = u === 4 ? "i32" : "i64";
      return [Number(t.getValue(o, c)), Number(t.getValue(o + u, c))];
    } finally {
      t.stackRestore(a);
    }
  }, lo = (n, t) => {
    let a = z(), u = a.stackSave(), o = 0;
    try {
      let d = a.PTR_SIZE, c = a.stackAlloc(2 * d);
      a._OrtGetInputOutputMetadata(n, t, c, c + d) !== 0 && G("Can't get session input/output metadata.");
      let m = Number(a.getValue(c, "*"));
      o = Number(a.getValue(c + d, "*"));
      let h = a.HEAP32[o / 4];
      if (h === 0) return [m, 0];
      let g = a.HEAPU32[o / 4 + 1], b = [];
      for (let y = 0; y < g; y++) {
        let T = Number(a.getValue(o + 8 + y * d, "*"));
        b.push(T !== 0 ? a.UTF8ToString(T) : Number(a.getValue(o + 8 + (y + g) * d, "*")));
      }
      return [m, h, b];
    } finally {
      a.stackRestore(u), o !== 0 && a._OrtFree(o);
    }
  }, Ze = (n) => {
    let t = z(), a = t._malloc(n.byteLength);
    if (a === 0) throw new Error(`Can't create a session. failed to allocate a buffer of size ${n.byteLength}.`);
    return t.HEAPU8.set(n, a), [a, n.byteLength];
  }, bt = async (n, t) => {
    let a, u, o = z();
    Array.isArray(n) ? [a, u] = n : n.buffer === o.HEAPU8.buffer ? [a, u] = [n.byteOffset, n.byteLength] : [a, u] = Ze(n);
    let d = 0, c = 0, l = 0, m = [], h = [], g = [];
    try {
      if ([c, m] = await so(t), t?.externalData && o.mountExternalData) {
        let P = [];
        for (let k of t.externalData) {
          let w = typeof k == "string" ? k : k.path, Q = typeof k == "string" ? k : k.data;
          P.push(Ke(Q).then((H) => {
            o.mountExternalData(w, H);
          }));
        }
        await Promise.all(P);
      }
      for (let P of t?.executionProviders ?? []) if ((typeof P == "string" ? P : P.name) === "webnn") {
        if (o.shouldTransferToMLTensor = !1, typeof P != "string") {
          let w = P, Q = w?.context, H = w?.gpuDevice, ne = w?.deviceType, pe = w?.powerPreference;
          Q ? o.currentContext = Q : H ? o.currentContext = await o.webnnCreateMLContext(H) : o.currentContext = await o.webnnCreateMLContext({ deviceType: ne, powerPreference: pe });
        } else o.currentContext = await o.webnnCreateMLContext();
        break;
      }
      d = await o._OrtCreateSession(a, u, c), o.webgpuOnCreateSession?.(d), d === 0 && G("Can't create a session."), o.jsepOnCreateSession?.(), o.currentContext && (o.webnnRegisterMLContext(d, o.currentContext), o.currentContext = void 0, o.shouldTransferToMLTensor = !0);
      let [b, y] = gs(d), T = !!t?.enableGraphCapture, I = [], D = [], $ = [], v = [], A = [];
      for (let P = 0; P < b; P++) {
        let [k, w, Q] = lo(d, P);
        k === 0 && G("Can't get an input name."), h.push(k);
        let H = o.UTF8ToString(k);
        I.push(H), $.push(w === 0 ? { name: H, isTensor: !1 } : { name: H, isTensor: !0, type: At(w), shape: Q });
      }
      for (let P = 0; P < y; P++) {
        let [k, w, Q] = lo(d, P + b);
        k === 0 && G("Can't get an output name."), g.push(k);
        let H = o.UTF8ToString(k);
        D.push(H), v.push(w === 0 ? { name: H, isTensor: !1 } : { name: H, isTensor: !0, type: At(w), shape: Q });
      }
      return $e.set(d, [d, h, g, null, T, !1]), [d, I, D, $, v];
    } catch (b) {
      throw h.forEach((y) => o._OrtFree(y)), g.forEach((y) => o._OrtFree(y)), l !== 0 && o._OrtReleaseBinding(l) !== 0 && G("Can't release IO binding."), d !== 0 && o._OrtReleaseSession(d) !== 0 && G("Can't release session."), b;
    } finally {
      o._free(a), c !== 0 && o._OrtReleaseSessionOptions(c) !== 0 && G("Can't release session options."), m.forEach((b) => o._free(b)), o.unmountExternalData?.();
    }
  }, yt = (n) => {
    let t = z(), a = $e.get(n);
    if (!a) throw new Error(`cannot release session. invalid session id: ${n}`);
    let [u, o, d, c, l] = a;
    c && (l && t._OrtClearBoundOutputs(c.handle) !== 0 && G("Can't clear bound outputs."), t._OrtReleaseBinding(c.handle) !== 0 && G("Can't release IO binding.")), t.jsepOnReleaseSession?.(n), t.webnnOnReleaseSession?.(n), t.webgpuOnReleaseSession?.(n), o.forEach((m) => t._OrtFree(m)), d.forEach((m) => t._OrtFree(m)), t._OrtReleaseSession(u) !== 0 && G("Can't release session."), $e.delete(n);
  }, po = async (n, t, a, u, o, d, c = !1) => {
    if (!n) {
      t.push(0);
      return;
    }
    let l = z(), m = l.PTR_SIZE, h = n[0], g = n[1], b = n[3], y = b, T, I;
    if (h === "string" && (b === "gpu-buffer" || b === "ml-tensor")) throw new Error("String tensor is not supported on GPU.");
    if (c && b !== "gpu-buffer") throw new Error(`External buffer must be provided for input/output index ${d} when enableGraphCapture is true.`);
    if (b === "gpu-buffer") {
      let v = n[2].gpuBuffer;
      I = Ge(We(h), g);
      {
        let A = l.jsepRegisterBuffer;
        if (!A) throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');
        T = A(u, d, v, I);
      }
    } else if (b === "ml-tensor") {
      let v = n[2].mlTensor;
      I = Ge(We(h), g);
      let A = l.webnnRegisterMLTensor;
      if (!A) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
      T = A(u, v, We(h), g);
    } else {
      let v = n[2];
      if (Array.isArray(v)) {
        I = m * v.length, T = l._malloc(I), a.push(T);
        for (let A = 0; A < v.length; A++) {
          if (typeof v[A] != "string") throw new TypeError(`tensor data at index ${A} is not a string`);
          l.setValue(T + A * m, ae(v[A], a), "*");
        }
      } else {
        let A = l.webnnIsGraphInput, F = l.webnnIsGraphOutput;
        if (h !== "string" && A && F) {
          let P = l.UTF8ToString(o);
          if (A(u, P) || F(u, P)) {
            let k = We(h);
            I = Ge(k, g), y = "ml-tensor";
            let w = l.webnnCreateTemporaryTensor, Q = l.webnnUploadTensor;
            if (!w || !Q) throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');
            let H = await w(u, k, g);
            Q(H, new Uint8Array(v.buffer, v.byteOffset, v.byteLength)), T = H;
          } else I = v.byteLength, T = l._malloc(I), a.push(T), l.HEAPU8.set(new Uint8Array(v.buffer, v.byteOffset, I), T);
        } else I = v.byteLength, T = l._malloc(I), a.push(T), l.HEAPU8.set(new Uint8Array(v.buffer, v.byteOffset, I), T);
      }
    }
    let D = l.stackSave(), $ = l.stackAlloc(4 * g.length);
    try {
      g.forEach((A, F) => l.setValue($ + F * m, A, m === 4 ? "i32" : "i64"));
      let v = l._OrtCreateTensor(We(h), T, I, $, g.length, co(y));
      v === 0 && G(`Can't create tensor for input/output. session=${u}, index=${d}.`), t.push(v);
    } finally {
      l.stackRestore(D);
    }
  }, gt = async (n, t, a, u, o, d) => {
    let c = z(), l = c.PTR_SIZE, m = $e.get(n);
    if (!m) throw new Error(`cannot run inference. invalid session id: ${n}`);
    let h = m[0], g = m[1], b = m[2], y = m[3], T = m[4], I = m[5], D = t.length, $ = u.length, v = 0, A = [], F = [], P = [], k = [], w = [], Q = c.stackSave(), H = c.stackAlloc(D * l), ne = c.stackAlloc(D * l), pe = c.stackAlloc($ * l), B = c.stackAlloc($ * l);
    try {
      [v, A] = oo(d), Pe("wasm prepareInputOutputTensor");
      for (let O = 0; O < D; O++) await po(a[O], F, k, n, g[t[O]], t[O], T);
      for (let O = 0; O < $; O++) await po(o[O], P, k, n, b[u[O]], D + u[O], T);
      Ue("wasm prepareInputOutputTensor");
      for (let O = 0; O < D; O++) c.setValue(H + O * l, F[O], "*"), c.setValue(ne + O * l, g[t[O]], "*");
      for (let O = 0; O < $; O++) c.setValue(pe + O * l, P[O], "*"), c.setValue(B + O * l, b[u[O]], "*");
      c.jsepOnRunStart?.(h), c.webnnOnRunStart?.(h);
      let W;
      W = await c._OrtRun(h, ne, H, D, B, $, pe, v), W !== 0 && G("failed to call OrtRun().");
      let re = [], me = [];
      Pe("wasm ProcessOutputTensor");
      for (let O = 0; O < $; O++) {
        let K = Number(c.getValue(pe + O * l, "*"));
        if (K === P[O] || w.includes(P[O])) {
          re.push(o[O]), K !== P[O] && c._OrtReleaseTensor(K) !== 0 && G("Can't release tensor.");
          continue;
        }
        let je = c.stackSave(), ee = c.stackAlloc(4 * l), he = !1, j, J = 0;
        try {
          c._OrtGetTensorData(K, ee, ee + l, ee + 2 * l, ee + 3 * l) !== 0 && G(`Can't access output tensor data on index ${O}.`);
          let Se = l === 4 ? "i32" : "i64", ve = Number(c.getValue(ee, Se));
          J = c.getValue(ee + l, "*");
          let Ve = c.getValue(ee + l * 2, "*"), Re = Number(c.getValue(ee + l * 3, Se)), te = [];
          for (let L = 0; L < Re; L++) te.push(Number(c.getValue(Ve + L * l, Se)));
          c._OrtFree(Ve) !== 0 && G("Can't free memory for tensor dims.");
          let ue = te.reduce((L, V) => L * V, 1);
          j = At(ve);
          let se = y?.outputPreferredLocations[u[O]];
          if (j === "string") {
            if (se === "gpu-buffer" || se === "ml-tensor") throw new Error("String tensor is not supported on GPU.");
            let L = [];
            for (let V = 0; V < ue; V++) {
              let fe = c.getValue(J + V * l, "*"), ye = c.getValue(J + (V + 1) * l, "*"), ce = V === ue - 1 ? void 0 : ye - fe;
              L.push(c.UTF8ToString(fe, ce));
            }
            re.push([j, te, L, "cpu"]);
          } else if (se === "gpu-buffer" && ue > 0) {
            let L = c.jsepGetBuffer;
            if (!L) throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');
            let V = L(J), fe = Ge(ve, ue);
            if (fe === void 0 || !Ot(j)) throw new Error(`Unsupported data type: ${j}`);
            he = !0, re.push([j, te, { gpuBuffer: V, download: c.jsepCreateDownloader(V, fe, j), dispose: () => {
              c._OrtReleaseTensor(K) !== 0 && G("Can't release tensor.");
            } }, "gpu-buffer"]);
          } else if (se === "ml-tensor" && ue > 0) {
            let L = c.webnnEnsureTensor, V = c.webnnIsGraphInputOutputTypeSupported;
            if (!L || !V) throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');
            if (Ge(ve, ue) === void 0 || !It(j)) throw new Error(`Unsupported data type: ${j}`);
            if (!V(n, j, !1)) throw new Error(`preferredLocation "ml-tensor" for ${j} output is not supported by current WebNN Context.`);
            let ye = await L(n, J, ve, te, !1);
            he = !0, re.push([j, te, { mlTensor: ye, download: c.webnnCreateMLTensorDownloader(J, j), dispose: () => {
              c.webnnReleaseTensorId(J), c._OrtReleaseTensor(K);
            } }, "ml-tensor"]);
          } else if (se === "ml-tensor-cpu-output" && ue > 0) {
            let L = c.webnnCreateMLTensorDownloader(J, j)(), V = re.length;
            he = !0, me.push((async () => {
              let fe = [V, await L];
              return c.webnnReleaseTensorId(J), c._OrtReleaseTensor(K), fe;
            })()), re.push([j, te, [], "cpu"]);
          } else {
            let L = uo(j), V = new L(ue);
            new Uint8Array(V.buffer, V.byteOffset, V.byteLength).set(c.HEAPU8.subarray(J, J + V.byteLength)), re.push([j, te, V, "cpu"]);
          }
        } finally {
          c.stackRestore(je), j === "string" && J && c._free(J), he || c._OrtReleaseTensor(K);
        }
      }
      y && !T && (c._OrtClearBoundOutputs(y.handle) !== 0 && G("Can't clear bound outputs."), $e.set(n, [h, g, b, y, T, !1]));
      for (let [O, K] of await Promise.all(me)) re[O][2] = K;
      return Ue("wasm ProcessOutputTensor"), re;
    } finally {
      c.webnnOnRunEnd?.(h), c.stackRestore(Q), F.forEach((W) => c._OrtReleaseTensor(W)), P.forEach((W) => c._OrtReleaseTensor(W)), k.forEach((W) => c._free(W)), v !== 0 && c._OrtReleaseRunOptions(v), A.forEach((W) => c._free(W));
    }
  }, Et = (n) => {
    let t = z(), a = $e.get(n);
    if (!a) throw new Error("invalid session id");
    let u = a[0], o = t._OrtEndProfiling(u);
    o === 0 && G("Can't get an profile file name."), t._OrtFree(o);
  }, Tt = (n) => {
    let t = [];
    for (let a of n) {
      let u = a[2];
      !Array.isArray(u) && "buffer" in u && t.push(u.buffer);
    }
    return t;
  };
}), Me, ie, et, Lt, _t, Bt, ln, dn, ze, He, Ts, mo, ho, wo, bo, yo, go, Eo, pn = N(() => {
  "use strict";
  Te(), rn(), xe(), pt(), Me = () => !!Y.wasm.proxy && typeof document < "u", et = !1, Lt = !1, _t = !1, dn = /* @__PURE__ */ new Map(), ze = (n, t) => {
    let a = dn.get(n);
    a ? a.push(t) : dn.set(n, [t]);
  }, He = () => {
    if (et || !Lt || _t || !ie) throw new Error("worker not ready");
  }, Ts = (n) => {
    switch (n.data.type) {
      case "init-wasm":
        et = !1, n.data.err ? (_t = !0, ln[1](n.data.err)) : (Lt = !0, ln[0]()), Bt && (URL.revokeObjectURL(Bt), Bt = void 0);
        break;
      case "init-ep":
      case "copy-from":
      case "create":
      case "release":
      case "run":
      case "end-profiling": {
        let t = dn.get(n.data.type);
        n.data.err ? t.shift()[1](n.data.err) : t.shift()[0](n.data.out);
        break;
      }
      default:
    }
  }, mo = async () => {
    if (!Lt) {
      if (et) throw new Error("multiple calls to 'initWasm()' detected.");
      if (_t) throw new Error("previous call to 'initWasm()' failed.");
      if (et = !0, Me()) return new Promise((n, t) => {
        ie?.terminate(), to().then(([a, u]) => {
          try {
            ie = u, ie.onerror = (d) => t(d), ie.onmessage = Ts, ln = [n, t];
            let o = { type: "init-wasm", in: Y };
            !o.in.wasm.wasmPaths && (a || an) && (o.in.wasm.wasmPaths = { wasm: new URL("ort-wasm-simd-threaded.wasm", import.meta.url).href }), ie.postMessage(o), Bt = a;
          } catch (o) {
            t(o);
          }
        }, t);
      });
      try {
        await mt(Y.wasm), await ht(Y), Lt = !0;
      } catch (n) {
        throw _t = !0, n;
      } finally {
        et = !1;
      }
    }
  }, ho = async (n) => {
    if (Me()) return He(), new Promise((t, a) => {
      ze("init-ep", [t, a]);
      let u = { type: "init-ep", in: { epName: n, env: Y } };
      ie.postMessage(u);
    });
    await wt(Y, n);
  }, wo = async (n) => Me() ? (He(), new Promise((t, a) => {
    ze("copy-from", [t, a]);
    let u = { type: "copy-from", in: { buffer: n } };
    ie.postMessage(u, [n.buffer]);
  })) : Ze(n), bo = async (n, t) => {
    if (Me()) {
      if (t?.preferredOutputLocation) throw new Error('session option "preferredOutputLocation" is not supported for proxy.');
      return He(), new Promise((a, u) => {
        ze("create", [a, u]);
        let o = { type: "create", in: { model: n, options: { ...t } } }, d = [];
        n instanceof Uint8Array && d.push(n.buffer), ie.postMessage(o, d);
      });
    } else return bt(n, t);
  }, yo = async (n) => {
    if (Me()) return He(), new Promise((t, a) => {
      ze("release", [t, a]);
      let u = { type: "release", in: n };
      ie.postMessage(u);
    });
    yt(n);
  }, go = async (n, t, a, u, o, d) => {
    if (Me()) {
      if (a.some((c) => c[3] !== "cpu")) throw new Error("input tensor on GPU is not supported for proxy.");
      if (o.some((c) => c)) throw new Error("pre-allocated output tensor is not supported for proxy.");
      return He(), new Promise((c, l) => {
        ze("run", [c, l]);
        let m = a, h = { type: "run", in: { sessionId: n, inputIndices: t, inputs: m, outputIndices: u, options: d } };
        ie.postMessage(h, Tt(m));
      });
    } else return gt(n, t, a, u, o, d);
  }, Eo = async (n) => {
    if (Me()) return He(), new Promise((t, a) => {
      ze("end-profiling", [t, a]);
      let u = { type: "end-profiling", in: n };
      ie.postMessage(u);
    });
    Et(n);
  };
}), To, Ss, Dt, So = N(() => {
  "use strict";
  Te(), pn(), fn(), dt(), cn(), To = (n, t) => {
    switch (n.location) {
      case "cpu":
        return [n.type, n.dims, n.data, "cpu"];
      case "gpu-buffer":
        return [n.type, n.dims, { gpuBuffer: n.gpuBuffer }, "gpu-buffer"];
      case "ml-tensor":
        return [n.type, n.dims, { mlTensor: n.mlTensor }, "ml-tensor"];
      default:
        throw new Error(`invalid data location: ${n.location} for ${t()}`);
    }
  }, Ss = (n) => {
    switch (n[3]) {
      case "cpu":
        return new de(n[0], n[2], n[1]);
      case "gpu-buffer": {
        let t = n[0];
        if (!Ot(t)) throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);
        let { gpuBuffer: a, download: u, dispose: o } = n[2];
        return de.fromGpuBuffer(a, { dataType: t, dims: n[1], download: u, dispose: o });
      }
      case "ml-tensor": {
        let t = n[0];
        if (!It(t)) throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);
        let { mlTensor: a, download: u, dispose: o } = n[2];
        return de.fromMLTensor(a, { dataType: t, dims: n[1], download: u, dispose: o });
      }
      default:
        throw new Error(`invalid data location: ${n[3]}`);
    }
  }, Dt = class {
    async fetchModelAndCopyToWasmMemory(t) {
      return wo(await Ke(t));
    }
    async loadModel(t, a) {
      _e();
      let u;
      typeof t == "string" ? u = await this.fetchModelAndCopyToWasmMemory(t) : u = t, [this.sessionId, this.inputNames, this.outputNames, this.inputMetadata, this.outputMetadata] = await bo(u, a), De();
    }
    async dispose() {
      return yo(this.sessionId);
    }
    async run(t, a, u) {
      _e();
      let o = [], d = [];
      Object.entries(t).forEach((y) => {
        let T = y[0], I = y[1], D = this.inputNames.indexOf(T);
        if (D === -1) throw new Error(`invalid input '${T}'`);
        o.push(I), d.push(D);
      });
      let c = [], l = [];
      Object.entries(a).forEach((y) => {
        let T = y[0], I = y[1], D = this.outputNames.indexOf(T);
        if (D === -1) throw new Error(`invalid output '${T}'`);
        c.push(I), l.push(D);
      });
      let m = o.map((y, T) => To(y, () => `input "${this.inputNames[d[T]]}"`)), h = c.map((y, T) => y ? To(y, () => `output "${this.outputNames[l[T]]}"`) : null), g = await go(this.sessionId, d, m, l, h, u), b = {};
      for (let y = 0; y < g.length; y++) b[this.outputNames[l[y]]] = c[y] ?? Ss(g[y]);
      return De(), b;
    }
    startProfiling() {
    }
    endProfiling() {
      Eo(this.sessionId);
    }
  };
}), Ao = {};
ut(Ao, { OnnxruntimeWebAssemblyBackend: () => Pt, initializeFlags: () => vo, wasmBackend: () => vs });
var vo, Pt, vs, Oo = N(() => {
  "use strict";
  Te(), pn(), So(), vo = () => {
    (typeof Y.wasm.initTimeout != "number" || Y.wasm.initTimeout < 0) && (Y.wasm.initTimeout = 0);
    let n = Y.wasm.simd;
    if (typeof n != "boolean" && n !== void 0 && n !== "fixed" && n !== "relaxed" && (console.warn(`Property "env.wasm.simd" is set to unknown value "${n}". Reset it to \`false\` and ignore SIMD feature checking.`), Y.wasm.simd = !1), typeof Y.wasm.proxy != "boolean" && (Y.wasm.proxy = !1), typeof Y.wasm.trace != "boolean" && (Y.wasm.trace = !1), typeof Y.wasm.numThreads != "number" || !Number.isInteger(Y.wasm.numThreads) || Y.wasm.numThreads <= 0) if (typeof self < "u" && !self.crossOriginIsolated) Y.wasm.numThreads = 1;
    else {
      let t = typeof navigator > "u" ? Jt("node:os").cpus().length : navigator.hardwareConcurrency;
      Y.wasm.numThreads = Math.min(4, Math.ceil((t || 1) / 2));
    }
  }, Pt = class {
    async init(t) {
      vo(), await mo(), await ho(t);
    }
    async createInferenceSessionHandler(t, a) {
      let u = new Dt();
      return await u.loadModel(t, a), u;
    }
  }, vs = new Pt();
});
Te();
Te();
Te();
var $r = "1.30.0", iu = nn;
{
  let n = (Oo(), Xt(Ao)).wasmBackend;
  Je("cpu", n, 10), Je("wasm", n, 10);
}
Object.defineProperty(Y.versions, "web", { value: $r, enumerable: !0 });

// node_modules/@tilawa/core/dist/runtime/models.js
var ModelBudgetError = class extends Error {
}, ModelIntegrityError = class extends Error {
}, modelKey = (t) => `${t.id}@${t.version}/${t.manifest.file}`, verifierKey = (v) => `${v.id}@${v.version}/${v.file}`;
async function fetchModel(o) {
  let tier = o.registry.tiers.find((t) => t.tier === o.tier);
  if (!tier)
    throw new Error(`No ${o.tier} tier in the model registry`);
  let key = modelKey(tier), budget = o.budgetBytes ?? 209715200, others = o.registry.tiers.filter((t) => t.tier !== o.tier), held = (await o.storage.keys()).filter((k) => k !== key), heldOther = others.filter((t) => held.includes(modelKey(t))).reduce((n, t) => n + t.bytes, 0);
  if (!o.allowOverBudget && tier.bytes + heldOther > budget)
    throw new ModelBudgetError(`${tier.id}@${tier.version} (${mb(tier.bytes)}) plus cached tiers (${mb(heldOther)}) exceeds the ${mb(budget)} model budget`);
  let cached = await o.storage.get(key);
  if (cached && cached.length === tier.bytes) {
    let cachedDigest = await sha256(cached);
    if (cachedDigest === null || cachedDigest === tier.sha256)
      return { tier, bytes: cached, fromCache: !0 };
  }
  cached && await o.storage.delete(key);
  let res = await (o.fetch ?? ((u) => fetch(u)))(tier.base + tier.manifest.file);
  if (!res.ok)
    throw new Error(`${res.status} fetching ${tier.base + tier.manifest.file}`);
  let bytes = await readAll(res, tier.bytes, o.onProgress);
  if (bytes.length !== tier.bytes)
    throw new ModelIntegrityError(`Truncated ${key}: ${bytes.length} of ${tier.bytes} bytes`);
  let digest = await sha256(bytes);
  if (digest !== null && digest !== tier.sha256)
    throw new ModelIntegrityError(`Checksum mismatch for ${key}`);
  for (let k of held)
    k.startsWith(`${tier.id}@`) && await o.storage.delete(k);
  return await o.storage.put(key, bytes), { tier, bytes, fromCache: !1 };
}
async function fetchV6Verifier(o) {
  let v = o.verifier, key = verifierKey(v), cached = await o.storage.get(key);
  if (cached && cached.length === v.bytes) {
    let cachedDigest = await sha256(cached);
    if (cachedDigest === null || cachedDigest === v.sha256)
      return { verifier: v, bytes: cached, fromCache: !0 };
  }
  cached && await o.storage.delete(key);
  let res = await (o.fetch ?? ((u) => fetch(u)))(v.base + v.file);
  if (!res.ok)
    throw new Error(`${res.status} fetching ${v.base + v.file}`);
  let bytes = await readAll(res, v.bytes, o.onProgress);
  if (bytes.length !== v.bytes)
    throw new ModelIntegrityError(`Truncated ${key}: ${bytes.length} of ${v.bytes} bytes`);
  let digest = await sha256(bytes);
  if (digest !== null && digest !== v.sha256)
    throw new ModelIntegrityError(`Checksum mismatch for ${key}`);
  let held = (await o.storage.keys()).filter((k) => k !== key && k.startsWith(`${v.id}@`));
  for (let k of held)
    await o.storage.delete(k);
  return await o.storage.put(key, bytes), { verifier: v, bytes, fromCache: !1 };
}
var mb = (n) => `${(n / 1024 / 1024).toFixed(1)} MB`;
async function readAll(res, total, onProgress) {
  if (!res.body || !onProgress)
    return new Uint8Array(await res.arrayBuffer());
  let out = new Uint8Array(total), n = 0, reader = res.body.getReader();
  for (; ; ) {
    let { done, value } = await reader.read();
    if (done)
      break;
    if (n + value.length > total)
      throw new ModelIntegrityError(`Download larger than the expected ${total} bytes`);
    out.set(value, n), n += value.length, onProgress(n, total);
  }
  return out.subarray(0, n);
}
async function sha256(bytes) {
  let subtle = globalThis.crypto?.subtle;
  if (!subtle)
    return null;
  let d = new Uint8Array(await subtle.digest("SHA-256", bytes));
  return Array.from(d, (b) => b.toString(16).padStart(2, "0")).join("");
}
function memoryStorage() {
  let m = /* @__PURE__ */ new Map();
  return {
    get: async (k) => m.get(k) ?? null,
    put: async (k, b) => {
      m.set(k, b);
    },
    delete: async (k) => {
      m.delete(k);
    },
    keys: async () => [...m.keys()]
  };
}

// node_modules/@tilawa/core/dist/runtime/audio.js
var gcd = (a, b) => b ? gcd(b, a % b) : a, Resampler = class _Resampler {
  from;
  to;
  cutoff;
  taps;
  /** from / to, in lowest terms when they're whole. */
  up;
  down;
  /** One filter per phase. When they'd take too much room, each is computed in `scratch` as it's needed. */
  keep;
  kernels = [];
  scratch;
  history = new Float32Array(0);
  /** Input position of the next output sample, relative to `history[0]`. */
  at = 0;
  phase = 0;
  static TAPS = 16;
  /** Coefficients kept at most, half a megabyte. 11.025 kHz to 16 kHz, the most of the usual rates, needs 21,760. */
  static MAX_KEPT = 65536;
  constructor(from, to2) {
    if (this.from = from, this.to = to2, !Number.isFinite(from) || from <= 0)
      throw new RangeError(`sampleRate (from) must be a finite number above 0, got ${from}`);
    if (!Number.isFinite(to2) || to2 <= 0)
      throw new RangeError(`sampleRate (to) must be a finite number above 0, got ${to2}`);
    this.cutoff = Math.min(1, to2 / from) * 0.95, this.taps = Math.ceil(_Resampler.TAPS / this.cutoff);
    let whole = Number.isInteger(from) && Number.isInteger(to2), g = whole ? gcd(from, to2) : 1;
    this.up = to2 / g, this.down = from / g, this.keep = whole && this.up * 2 * this.taps <= _Resampler.MAX_KEPT;
  }
  /** The filter around `at` for this phase, its sum 1. */
  kernel(phase) {
    let known = this.keep && this.kernels[phase];
    if (known)
      return known;
    let { taps, cutoff } = this, h = this.keep ? this.kernels[phase] = new Float64Array(2 * taps) : this.scratch ??= new Float64Array(2 * taps), norm2 = 0;
    for (let j = 0; j < h.length; j++) {
      let d = j - taps + 1 - phase / this.up, x = d * cutoff, w = 0.5 + 0.5 * Math.cos(Math.PI * d / (taps + 1));
      h[j] = (x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x)) * w, norm2 += h[j];
    }
    for (let j = 0; j < h.length; j++)
      h[j] /= norm2;
    return h;
  }
  push(input) {
    if (this.from === this.to)
      return input;
    let buf = new Float32Array(this.history.length + input.length);
    buf.set(this.history), buf.set(input, this.history.length);
    let { taps, up } = this, out = [];
    for (; this.at + taps < buf.length; ) {
      let h = this.kernel(this.phase), first = this.at - taps + 1, s = 0;
      for (let j = Math.max(0, -first); j < h.length; j++)
        s += buf[first + j] * h[j];
      out.push(s);
      let next = this.phase + this.down;
      this.phase = next % up, this.at += Math.round((next - this.phase) / up);
    }
    let keep = Math.max(0, this.at - taps);
    return this.history = buf.slice(keep), this.at -= keep, Float32Array.from(out);
  }
  /** The samples still held back for the filter's right side. */
  flush() {
    return this.from === this.to ? new Float32Array(0) : this.push(new Float32Array(this.taps + 1));
  }
}, Vad = class _Vad {
  floorDb = -60;
  speaking = !1;
  silentMs = 0;
  pre = [];
  rest = new Float32Array(0);
  margin;
  hang;
  preRoll;
  static FRAME = 320;
  constructor(options = {}) {
    this.margin = options.marginDb ?? 12, this.hang = options.hangMs ?? 4e3, this.preRoll = options.preRollMs ?? 300;
  }
  get active() {
    return this.speaking;
  }
  /** Returns the audio to pass on: speech plus pre-roll and hangover, in order. */
  push(samples) {
    let buf = new Float32Array(this.rest.length + samples.length);
    buf.set(this.rest), buf.set(samples, this.rest.length);
    let out = [], off = 0;
    for (; off + _Vad.FRAME <= buf.length; off += _Vad.FRAME) {
      let f = buf.subarray(off, off + _Vad.FRAME), e = 0;
      for (let i = 0; i < f.length; i++)
        e += f[i] * f[i];
      let db = 10 * Math.log10(e / f.length + 1e-12), loud = db > this.floorDb + this.margin;
      loud || (this.floorDb += (db - this.floorDb) * (db < this.floorDb ? 0.2 : 0.01)), loud ? (this.speaking || out.push(...this.pre), this.pre = [], this.speaking = !0, this.silentMs = 0) : this.speaking && (this.silentMs += 20, this.silentMs > this.hang && (this.speaking = !1)), this.speaking ? out.push(f.slice()) : (this.pre.push(f.slice()), this.pre.length * 20 > this.preRoll && this.pre.shift());
    }
    this.rest = buf.slice(off);
    let n = out.reduce((a, b) => a + b.length, 0), res = new Float32Array(n), o = 0;
    for (let f of out)
      res.set(f, o), o += f.length;
    return res;
  }
};

// node_modules/@tilawa/core/dist/runtime/ort.js
async function ortBackend(ort, model, name, options = {}) {
  let session = await ort.InferenceSession.create(model, { graphOptimizationLevel: "all", ...options });
  return {
    name,
    async run(feeds) {
      let input = {};
      for (let [k, t] of Object.entries(feeds))
        input[k] = new ort.Tensor(t.type, t.data, t.dims);
      let out = await session.run(input), res = {};
      for (let [k, t] of Object.entries(out))
        res[k] = { type: t.type, data: t.data, dims: t.dims };
      return res;
    },
    async release() {
      await session.release?.();
    }
  };
}

// node_modules/@tilawa/core/dist/engine/align.js
function align(ref2, obs) {
  let n = ref2.length, m = obs.length, d = new Uint32Array((n + 1) * (m + 1)), at = (i2, j2) => i2 * (m + 1) + j2;
  for (let i2 = 0; i2 <= n; i2++)
    d[at(i2, 0)] = i2;
  for (let j2 = 0; j2 <= m; j2++)
    d[at(0, j2)] = j2;
  for (let i2 = 1; i2 <= n; i2++)
    for (let j2 = 1; j2 <= m; j2++) {
      let diag = d[at(i2 - 1, j2 - 1)] + (ref2[i2 - 1] === obs[j2 - 1] ? 0 : 1);
      d[at(i2, j2)] = Math.min(diag, d[at(i2 - 1, j2)] + 1, d[at(i2, j2 - 1)] + 1);
    }
  let ops = [], i = n, j = m;
  for (; i > 0 || j > 0; )
    i > 0 && j > 0 && d[at(i, j)] === d[at(i - 1, j - 1)] + (ref2[i - 1] === obs[j - 1] ? 0 : 1) ? (ops.push(ref2[i - 1] === obs[j - 1] ? { op: "match", ref: ref2[i - 1], refAt: i - 1, obsAt: j - 1 } : { op: "sub", ref: ref2[i - 1], obs: obs[j - 1], refAt: i - 1, obsAt: j - 1 }), i--, j--) : i > 0 && d[at(i, j)] === d[at(i - 1, j)] + 1 ? (ops.push({ op: "del", ref: ref2[i - 1], refAt: i - 1 }), i--) : (ops.push({ op: "ins", obs: obs[j - 1], obsAt: j - 1 }), j--);
  return ops.reverse();
}

// node_modules/@tilawa/core/dist/engine/evidence.js
var EvidenceError = class extends Error {
};

// node_modules/@tilawa/core/dist/engine/ctc.js
var MIN_P = 1e-6, PosteriorFrames = class {
  size;
  ids = [];
  probs = [];
  k = 0;
  start = -1;
  cache = /* @__PURE__ */ new Map();
  /**
   * `nll` of a plain chain (no repeats, no cut) by labels and frame range. A row never changes once appended, so the
   * same question has the same answer while its first frame is kept; the checker asks the same ones at every cell
   * while a phrase stays in its window.
   */
  chains = /* @__PURE__ */ new Map();
  constructor(size) {
    this.size = size;
  }
  get startFrame() {
    return this.start;
  }
  get endFrame() {
    return this.start + this.ids.length / Math.max(1, this.k);
  }
  append(p) {
    if (p.ids.length !== p.nFrames * p.k || p.probs.length !== p.nFrames * p.k)
      throw new EvidenceError(`Posterior rows hold ${p.ids.length} ids and ${p.probs.length} probs, expected nFrames x k = ${p.nFrames * p.k}`);
    if (this.k && p.k !== this.k)
      throw new EvidenceError(`Posterior k changed from ${this.k} to ${p.k} within a session`);
    if (this.start !== -1 && p.startFrame !== this.endFrame)
      throw new EvidenceError(`Posterior rows start at frame ${p.startFrame}, expected ${this.endFrame} to continue the session`);
    for (let i = 0; i < p.ids.length; i++)
      if (!Number.isInteger(p.ids[i]) || p.ids[i] < 0 || p.ids[i] > this.size)
        throw new EvidenceError(`Posterior token id ${p.ids[i]} is outside the inventory's 0..${this.size}`);
    this.start === -1 && (this.start = p.startFrame), this.k = p.k;
    for (let i = 0; i < p.ids.length; i++)
      this.ids.push(p.ids[i]), this.probs.push(p.probs[i]);
  }
  /** Forget rows before `frame`. */
  dropBefore(frame) {
    let drop = Math.min(this.ids.length / Math.max(1, this.k), frame - this.start);
    if (!(drop <= 0)) {
      this.ids.splice(0, drop * this.k), this.probs.splice(0, drop * this.k), this.start += drop;
      for (let f of this.cache.keys())
        f < this.start && this.cache.delete(f);
      for (let [key, chain] of this.chains)
        chain.from < this.start && this.chains.delete(key);
    }
  }
  /** Whether token `id` is among the listed top-k at `frame`. */
  lists(frame, id) {
    let r = (frame - this.start) * this.k;
    for (let c = 0; c < this.k; c++)
      if (this.ids[r + c] === id)
        return !0;
    return !1;
  }
  /** Log-probabilities of blank and every token at `frame`; omitted mass is spread over the unlisted tokens. */
  row(frame) {
    let row = this.cache.get(frame);
    if (row)
      return row;
    let r = (frame - this.start) * this.k, p = new Float64Array(this.size + 1), listed = 0, unlisted = this.size + 1;
    for (let c = 0; c < this.k; c++) {
      let id = this.ids[r + c];
      p[id] === 0 && unlisted--, p[id] += this.probs[r + c], listed += this.probs[r + c];
    }
    let rest = unlisted ? Math.max(0, 1 - listed) / unlisted : 0, total = 0;
    for (let i = 0; i <= this.size; i++)
      p[i] === 0 && (p[i] = rest), total += p[i];
    row = new Float64Array(this.size + 1);
    for (let i = 0; i <= this.size; i++)
      row[i] = Math.log(Math.max(MIN_P, p[i] / total));
    return this.cache.set(frame, row), row;
  }
  /**
   * CTC negative log-likelihood, in nats, of `labels` (token ids, no blanks) over frames `[from, to)`.
   * `repeats` are inclusive label spans that may be said again: from the end of the span, the forward
   * sum may re-enter its first label. The same arcs the alignment already uses to repeat a contiguous
   * word or ayah. No filler loop. Omitted, the sum is the plain chain.
   * `cut`, when present, removes those frames from both the emissions and the
   * recurrence; it does not replace them with blank or modify stored evidence.
   */
  nll(labels, from, to2, repeats, cut) {
    if (repeats || cut || from < this.start)
      return ctcNll((f) => this.row(f), labels, from, to2, repeats, cut);
    let key = `${from} ${to2} ${Array.prototype.join.call(labels, ",")}`, known = this.chains.get(key);
    if (known)
      return known.nll;
    let nll = ctcNll((f) => this.row(f), labels, from, to2);
    return this.chains.size >= 4096 && this.chains.clear(), this.chains.set(key, { from, nll }), nll;
  }
};
function ctcNll(rowAt, labels, from, to2, repeats, cut) {
  let L = labels.length;
  if (cut && from >= cut[0] && from < cut[1] && (from = cut[1]), to2 <= from)
    return L ? 1 / 0 : 0;
  let S = 2 * L + 1, token = new Int32Array(S), skips = new Uint8Array(S);
  for (let s = 1; s < S; s += 2)
    token[s] = labels[s - 1 >> 1];
  for (let s = 3; s < S; s += 2)
    skips[s] = token[s] !== token[s - 2] ? 1 : 0;
  let back = repeatBack(repeats, L), prev = new Float64Array(S).fill(-1 / 0), next = new Float64Array(S), r0 = rowAt(from);
  prev[0] = r0[0], L && (prev[1] = r0[token[1]]);
  for (let f = from + 1; f < to2; f++) {
    if (cut && f >= cut[0] && f < cut[1])
      continue;
    let row = rowAt(f);
    next[0] = prev[0] + row[0];
    for (let s = 1; s < S; s++) {
      let a = logAdd(prev[s], prev[s - 1]);
      if (skips[s] === 1 && (a = logAdd(a, prev[s - 2])), back && (s & 1) === 1) {
        let extra = back[s - 1 >> 1];
        for (let k = 0; k < extra.length; k++)
          a = logAdd(a, prev[extra[k]]);
      }
      next[s] = a + row[token[s]];
    }
    let swap = prev;
    prev = next, next = swap;
  }
  return -(L ? logAdd(prev[S - 1], prev[S - 2]) : prev[0]);
}
function repeatBack(repeats, L) {
  if (!repeats?.length || !L)
    return null;
  let S = 2 * L + 1, lists = Array.from({ length: L }, () => []), seen = Array.from({ length: L }, () => /* @__PURE__ */ new Set()), any = !1;
  for (let [start, end] of repeats) {
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < start || end >= L)
      continue;
    let add = (state) => {
      state < 0 || state >= S || state === 2 * start + 1 || seen[start].has(state) || (seen[start].add(state), lists[start].push(state), any = !0);
    };
    add(2 * end + 1), add(2 * end + 2);
  }
  return any ? lists.map((xs) => Int32Array.from(xs)) : null;
}
function logAdd(a, b) {
  return a === -1 / 0 ? b : b === -1 / 0 ? a : a > b ? a + Math.log1p(Math.exp(b - a)) : b + Math.log1p(Math.exp(a - b));
}

// node_modules/@tilawa/core/dist/engine/fuzzy.js
var MADD_LETTERS = /* @__PURE__ */ new Set(["\u0101", "\u012B", "\u016B"]), SHORT_VOWELS = /* @__PURE__ */ new Set(["a", "i", "u"]), CONFUSABLE_PAIRS = ["\u0647\u062D", "\u0639\u0621", "\u0635\u0633", "\u0636\u062F", "\u0637\u062A", "\u0642\u0643", "\u0630\u0632", "\u062B\u0633"], confusable = new Set(CONFUSABLE_PAIRS.flatMap(([a, b]) => [a + b, b + a])), ALLOPHONE_BASE = {
  \u026B: "\u0644",
  \u0280: "\u0631",
  \u014B: "\u0646",
  \u0271: "\u0645",
  Q: "\u0642",
  T: "\u0637",
  B: "\u0628",
  J: "\u062C",
  D: "\u062F"
}, CONSONANTS = new Set("\u0621\u0628\u062A\u062B\u062C\u062D\u062E\u062F\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063A\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u0648\u064A\u026B\u0280QTBJD"), V6_LONG_TO_SHORT = { \u0101: "a", \u012B: "i", \u016B: "u" };
function subCost(ref2, obs) {
  if (ref2 === obs)
    return 0;
  let rb = ALLOPHONE_BASE[ref2] ?? ref2, ob = ALLOPHONE_BASE[obs] ?? obs;
  return rb === ob ? 0 : confusable.has(rb + ob) || SHORT_VOWELS.has(ref2) && SHORT_VOWELS.has(obs) || (V6_LONG_TO_SHORT[ref2] ?? ref2) === (V6_LONG_TO_SHORT[obs] ?? obs) ? 5 : 10;
}
var GHUNNA_RUNS = /* @__PURE__ */ new Set(["\u014B", "\u0271"]), GHUNNA_DOUBLED = /* @__PURE__ */ new Set(["\u0646", "\u0645"]);
function isLengthening(p, run) {
  return MADD_LETTERS.has(p) || GHUNNA_RUNS.has(p) ? run >= 2 : GHUNNA_DOUBLED.has(p) ? run >= 3 : !1;
}
var HELD = /* @__PURE__ */ new Set([...MADD_LETTERS, ...GHUNNA_RUNS]), isHeld = (p) => HELD.has(p);
function collapseHeld(tokens) {
  let out = [];
  for (let i = 0; i < tokens.length; ) {
    let j = i;
    for (; j < tokens.length && tokens[j] === tokens[i]; )
      j++;
    let run = j - i, keep = HELD.has(tokens[i]) ? 1 : GHUNNA_DOUBLED.has(tokens[i]) && run >= 3 ? 2 : run;
    for (let k = 0; k < keep; k++)
      out.push(tokens[i]);
    i = j;
  }
  return out;
}
function indelCost(p, lengthening) {
  return lengthening ? 2 : SHORT_VOWELS.has(p) ? 5 : 10;
}
function runAt(s, k) {
  let a = k, b = k;
  for (; a > 0 && s[a - 1] === s[k]; )
    a--;
  for (; b + 1 < s.length && s[b + 1] === s[k]; )
    b++;
  return b - a + 1;
}
function insertionCost(ref2, at, p, end = ref2.length) {
  let before = at > 0 && ref2[at - 1] === p ? runAt(ref2, at - 1) : 0, after = at < end && ref2[at] === p ? runAt(ref2, at) : 0;
  return indelCost(p, isLengthening(p, Math.max(before, after) + 1));
}
function deletionCost(ref2, at) {
  return indelCost(ref2[at], isLengthening(ref2[at], runAt(ref2, at)));
}
var INF = 1 / 0, codes = /* @__PURE__ */ new Map(), tokenCode = (p) => {
  let c = codes.get(p);
  return c === void 0 && codes.set(p, c = codes.size), c;
}, subRows = [];
function subTable(refCode) {
  let have = subRows[refCode];
  if (have && have.filled === codes.size)
    return have.row;
  let ref2 = [...codes.keys()][refCode], row = new Float64Array(codes.size);
  for (let [obs, c] of codes)
    row[c] = ref2 === obs ? 0 : subCost(ref2, obs) + EDIT;
  return subRows[refCode] = { row, filled: codes.size }, row;
}
var EDIT = 2 ** -20, MID_WORD_START = 10;
function growingFit(ref2, lo2, hi) {
  let n = hi - lo2, del = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++)
    del[i] = deletionCost(ref2, lo2 + i - 1) + EDIT;
  let col = new Float64Array(n + 1).fill(INF);
  col[0] = 0;
  let cost = 0, heard = 0;
  return {
    /** Phonemes pushed so far. */
    get heard() {
      return heard;
    },
    push(p) {
      let next = new Float64Array(n + 1), min = next[0] = col[0] + (insertionCost(ref2, lo2, p, hi) + EDIT);
      for (let i = 1; i <= n; i++) {
        let r = ref2[lo2 + i - 1], v = col[i] + (insertionCost(ref2, lo2 + i, p, hi) + EDIT), sub = col[i - 1] + (r === p ? 0 : subCost(r, p) + EDIT);
        sub < v && (v = sub);
        let gap = next[i - 1] + del[i];
        gap < v && (v = gap), next[i] = v, v < min && (min = v);
      }
      col = next, cost = min, heard++;
    },
    // As `alignSubstring` reports it: the weighted cost, without the edit count that only breaks ties.
    cost: () => cost < INF ? Math.floor(cost) : null
  };
}
var indelFloor = (p) => indelCost(p, isLengthening(p, 1 / 0));
function fitBounds(ref2, starts, end, obs, bar) {
  let m = obs.length, found = [], floor = new Float64Array(m), plain = new Float64Array(m);
  for (let j = 0; j < m; j++)
    [floor[j], plain[j]] = [indelFloor(obs[j]), indelCost(obs[j], !1)];
  let subs = /* @__PURE__ */ new Map(), subRow = (r) => {
    let row = subs.get(r);
    if (!row) {
      row = new Float64Array(m);
      for (let j = 0; j < m; j++)
        row[j] = subCost(r, obs[j]);
      subs.set(r, row);
    }
    return row;
  }, rows = [new Float64Array(m + 1)];
  for (let j = 1; j <= m; j++)
    rows[0][j] = rows[0][j - 1] + floor[j - 1];
  let walk = (a, b, depth, best) => {
    if (best < bar) {
      for (let k = a; k < b; k++)
        found.push({ start: starts[k], bound: best });
      return;
    }
    let row = rows[depth], next = rows[depth + 1] ??= new Float64Array(m + 1);
    for (let k = a; k < b; ) {
      let s = starts[k], e = end(s);
      if (s + depth >= e) {
        k++;
        continue;
      }
      let r = ref2[s + depth], l = k + 1;
      for (; l < b && starts[l] + depth < end(starts[l]) && ref2[starts[l] + depth] === r; )
        l++;
      let one = l - k === 1, del = one ? deletionCost(ref2, s + depth) : indelFloor(r), sub = subRow(r), at = s + depth + 1, [before, after] = [ref2[at - 1], at < e ? ref2[at] : ""], min = next[0] = row[0] + del;
      for (let j = 1; j <= m; j++) {
        let p = obs[j - 1], v = row[j] + del, d = row[j - 1] + sub[j - 1];
        d < v && (v = d);
        let ins = next[j - 1] + (one ? p === before || p === after ? insertionCost(ref2, at, p, e) : plain[j - 1] : floor[j - 1]);
        ins < v && (v = ins), next[j] = v, v < min && (min = v);
      }
      min < bar && walk(k, l, depth + 1, Math.min(best, next[m])), k = l;
    }
  };
  return walk(0, starts.length, 0, rows[0][m]), found.sort((x, y) => x.bound - y.bound);
}
function alignSubstring(ref2, lo2, hi, obs, isStart, options = {}) {
  let n = hi - lo2, m = obs.length, w = m + 1, d = new Float64Array((n + 1) * w), at = (i2, j2) => i2 * w + j2, r = (i2) => ref2[lo2 + i2 - 1], insCost = (i2, j2) => insertionCost(ref2, lo2 + i2, obs[j2 - 1], hi) + EDIT, delCost = (i2) => deletionCost(ref2, lo2 + i2 - 1) + EDIT, sub = (i2, j2) => r(i2) === obs[j2 - 1] ? 0 : subCost(r(i2), obs[j2 - 1]) + EDIT, startCost = (i2) => isStart(lo2 + i2) ? 0 : options.strictStart ? INF : MID_WORD_START, skip = new Float64Array(m + 1).fill(INF);
  if (skip[0] = 0, options.conf)
    for (let j2 = 1; j2 <= m; j2++)
      skip[j2] = skip[j2 - 1] + Math.round(10 * options.conf[j2 - 1]) + EDIT;
  let obsCode = new Int32Array(m + 1), insBase = new Float64Array(m + 1);
  for (let j2 = 1; j2 <= m; j2++)
    obsCode[j2] = tokenCode(obs[j2 - 1]), insBase[j2] = indelCost(obs[j2 - 1], !1) + EDIT;
  for (let i2 = 0; i2 <= n; i2++) {
    let start = startCost(i2), row = i2 * w;
    d[row] = start;
    let prevCode = lo2 + i2 > 0 ? tokenCode(ref2[lo2 + i2 - 1]) : -1, nextCode = lo2 + i2 < hi ? tokenCode(ref2[lo2 + i2]) : -1, del = i2 > 0 ? delCost(i2) : INF, subRow = i2 > 0 ? subTable(prevCode) : null;
    for (let j2 = 1; j2 <= m; j2++) {
      let c = obsCode[j2], ins = c === prevCode || c === nextCode ? insCost(i2, j2) : insBase[j2], best = Math.min(d[row + j2 - 1] + ins, start + skip[j2]);
      subRow && (best = Math.min(best, d[row - w + j2 - 1] + subRow[c], d[row - w + j2] + del)), d[row + j2] = best;
    }
  }
  let endI = -1;
  for (let i2 = 0; i2 <= n; i2++)
    (endI === -1 || d[at(i2, m)] < d[at(endI, m)]) && (endI = i2);
  if (endI === -1 || d[at(endI, m)] >= INF)
    return null;
  let ops = [], i = endI, j = m;
  for (; j > 0; ) {
    let here = d[at(i, j)];
    if (here === startCost(i) + skip[j]) {
      for (let k = j; k > 0; k--)
        ops.push({ op: "ins", obs: obs[k - 1], obsAt: k - 1 });
      break;
    }
    i > 0 && j > 0 && here === d[at(i - 1, j - 1)] + sub(i, j) ? (ops.push(r(i) === obs[j - 1] ? { op: "match", ref: r(i), refAt: i - 1, obsAt: j - 1 } : { op: "sub", ref: r(i), obs: obs[j - 1], refAt: i - 1, obsAt: j - 1 }), i--, j--) : i > 0 && here === d[at(i - 1, j)] + delCost(i) ? (ops.push({ op: "del", ref: r(i), refAt: i - 1 }), i--) : (ops.push({ op: "ins", obs: obs[j - 1], obsAt: j - 1 }), j--);
  }
  ops.reverse();
  for (let o of ops)
    o.op !== "ins" && (o.refAt -= i);
  let length = endI - i, edits = ops.filter((o) => o.op !== "match").length;
  return { start: lo2 + i, end: lo2 + endI, cost: Math.floor(d[at(endI, m)]), per: length ? edits / length : edits ? 1 / 0 : 0, path: ops };
}

// node_modules/@tilawa/core/dist/engine/noisy-channel.js
var ALPHA = 0.5;
function channelFromCounts(c) {
  let n = c.phones.length, index = new Map(c.phones.map((p, i) => [p, i])), logSub = [], logDel = new Float64Array(n);
  for (let w = 0; w < n; w++) {
    let total = c.del[w] ?? 0, rowCounts = c.sub[w] ?? [];
    for (let h = 0; h < n; h++)
      total += rowCounts[h] ?? 0;
    let z2 = total + ALPHA * (n + 1), row = new Float64Array(n);
    for (let h = 0; h < n; h++)
      row[h] = Math.log(((rowCounts[h] ?? 0) + ALPHA) / z2);
    logDel[w] = Math.log(((c.del[w] ?? 0) + ALPHA) / z2), logSub.push(row);
  }
  let logIns = new Float64Array(n), zIns = Math.max(1, c.nWritten) + ALPHA * n;
  for (let h = 0; h < n; h++)
    logIns[h] = Math.log(((c.ins[h] ?? 0) + ALPHA) / zIns);
  return { phones: c.phones, index, logSub, logDel, logIns, cut: c.cut };
}
var NEG = -1e9;
function spanLogP(heard, written, ch) {
  let n = heard.length, m = written.length, hi = heard.map((p) => ch.index.get(p) ?? -1), wi = written.map((p) => ch.index.get(p) ?? -1), w = m + 1, dp = new Float64Array((n + 1) * w).fill(NEG), at = (i, j) => i * w + j;
  dp[0] = 0;
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      let cur = dp[at(i, j)];
      if (!(cur <= NEG / 2)) {
        if (i < n) {
          let h = hi[i], add = h < 0 ? Math.log(ALPHA / (ALPHA * ch.phones.length)) : ch.logIns[h], to2 = at(i + 1, j);
          cur + add > dp[to2] && (dp[to2] = cur + add);
        }
        if (j < m) {
          let wr2 = wi[j], add = wr2 < 0 ? Math.log(ALPHA / (ALPHA * (ch.phones.length + 1))) : ch.logDel[wr2], to2 = at(i, j + 1);
          cur + add > dp[to2] && (dp[to2] = cur + add);
        }
        if (i < n && j < m) {
          let h = hi[i], wr2 = wi[j], add = h < 0 || wr2 < 0 ? Math.log(ALPHA / (ALPHA * (ch.phones.length + 1))) : ch.logSub[wr2][h], to2 = at(i + 1, j + 1);
          cur + add > dp[to2] && (dp[to2] = cur + add);
        }
      }
    }
  return dp[at(n, m)];
}

// node_modules/@tilawa/core/dist/engine/listener-channel.js
var LISTENER_CHANNEL = {
  phones: [],
  sub: [],
  del: [],
  ins: [],
  nWritten: 0,
  cut: 0
};

// node_modules/@tilawa/core/dist/engine/gap-decode.js
var GAP_PAD_S = 0.3;
var CONSONANTS2 = new Set("\u0621\u0628\u062A\u062B\u062C\u062D\u062E\u062F\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063A\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u0648\u064A");
function minGapFrames(frameMs) {
  return Math.max(1, Math.round(GAP_PAD_S * 1e3 / frameMs));
}

// node_modules/@tilawa/core/dist/engine/local.js
var JUMP_COST = 20, JUMP_DISTANCE = 1e-3, BACK_AYAHS = 2, AHEAD_AYAHS = 2, SURAH_ENTRY = 30, RECENT = 16;
function createLocalSearch(index, start, options = {}) {
  let counting = options.countMatches !== !1, consonants2 = options.countConsonants === !0 && counting, keepHistory = options.openingContest === !0, passage = options.passage, ref2 = index.phonemes, ayahOfWord = [], ayahStart = [], ayahEnd = [];
  index.words.forEach((w, i) => {
    let prev = index.words[i - 1];
    (!prev || prev.surah !== w.surah || prev.ayah !== w.ayah) && ayahStart.push(w.start), ayahOfWord.push(ayahStart.length - 1), ayahEnd[ayahStart.length - 1] = w.end;
  });
  let wordStarts = new Set(index.words.map((w) => w.start)), surahFirst = new Set(index.words.filter((w, i) => i > 0 && w.surah !== index.words[i - 1].surah && w.surah !== 9).map((w) => w.start)), surahOf = (offset) => index.words[index.wordAt(offset)].surah, entry = (offset) => surahFirst.has(offset) ? SURAH_ENTRY : 0, crossing = (offset) => surahOf(offset) === surahOf(Math.max(0, best - 1)) ? 0 : SURAH_ENTRY, ayahOf = (offset) => ayahOfWord[index.wordAt(Math.max(0, offset - 1))], lo2 = 0, cost = new Float64Array(0), origin = new Int32Array(0), edits = new Int32Array(0), matches = new Int32Array(0), consonantHits = new Int32Array(0), previous = new Int32Array(0), matched = new Int32Array(0), covered = new Int32Array(0), previousMatched = new Int32Array(0), previousCovered = new Int32Array(0), history = [], best = start.offset, ayah = -1, recent = [], recentre = (offset) => {
    let a = ayahOf(offset);
    if (a === ayah)
      return;
    ayah = a;
    let newLo = ayahStart[Math.max(0, a - BACK_AYAHS)], newHi = ayahEnd[Math.min(ayahEnd.length - 1, a + AHEAD_AYAHS)], c = new Float64Array(newHi - newLo + 1).fill(1 / 0), o = new Int32Array(c.length), e = new Int32Array(c.length), m = new Int32Array(counting ? c.length : 0), q2 = new Int32Array(consonants2 ? c.length : 0), r = new Int32Array(consonants2 ? c.length : 0), h = new Int32Array(c.length), exact = new Int32Array(c.length), pm = new Int32Array(c.length), ph = new Int32Array(c.length), past = keepHistory ? new Array(c.length) : [];
    for (let i = 0; i < c.length; i++) {
      let old = newLo + i - lo2;
      old >= 0 && old < cost.length && (c[i] = cost[old], o[i] = origin[old], e[i] = edits[old], counting && (m[i] = matches[old]), h[i] = covered[old], exact[i] = matched[old], pm[i] = previousMatched[old], ph[i] = previousCovered[old], keepHistory && (past[i] = history[old]), consonants2 && (q2[i] = consonantHits[old], r[i] = previous[old]));
    }
    lo2 = newLo, cost = c, origin = o, edits = e, matches = m, consonantHits = q2, previous = r, covered = h, matched = exact, previousMatched = pm, previousCovered = ph, history = past;
  };
  recentre(start.offset), cost[start.offset - lo2] = 0, origin[start.offset - lo2] = start.origin, edits[start.offset - lo2] = start.edits;
  let initialWord = index.wordAt(Math.max(0, start.offset - 1)), previousWord = (word) => {
    let offset = index.words[word].start;
    return offset > 0 ? index.wordAt(offset - 1) : -1;
  }, initial = start.support?.get(initialWord), prior = start.support?.get(previousWord(initialWord));
  if (counting && (matches[start.offset - lo2] = start.wordMatches ?? 0), matched[start.offset - lo2] = initial?.matched ?? 0, covered[start.offset - lo2] = initial?.covered ?? 0, previousMatched[start.offset - lo2] = prior?.matched ?? 0, previousCovered[start.offset - lo2] = prior?.covered ?? 0, consonants2 && (consonantHits[start.offset - lo2] = start.consonantMatches ?? 0), keepHistory) {
    let earlier;
    for (let [word, support] of start.support ?? [])
      word < initialWord && (earlier = { word, matched: support.matched, covered: support.covered, earlier });
    history[start.offset - lo2] = earlier;
  }
  let remember = (at, nMatched, nCovered, earlier) => keepHistory && at > 1 ? { word: index.wordAt(at - 2), matched: nMatched, covered: nCovered, earlier } : earlier;
  return {
    step(p) {
      let n = cost.length, base = cost[best - lo2], jumpsTo = passage && best >= passage.from && best <= passage.to ? passage.to : 1 / 0, c = new Float64Array(n), o = new Int32Array(n), e = new Int32Array(n), m = new Int32Array(counting ? n : 0), q2 = new Int32Array(consonants2 ? n : 0), r = new Int32Array(consonants2 ? n : 0), h = new Int32Array(n), exact = new Int32Array(n), pm = new Int32Array(n), ph = new Int32Array(n), past = keepHistory ? new Array(n) : [];
      for (let i = 0; i < n; i++) {
        let at = lo2 + i, bc = cost[i] + insertionCost(ref2, at, p), bo2 = origin[i], be = edits[i] + 1, bm = counting ? matches[i] : 0, bq = consonants2 ? consonantHits[i] : 0, br2 = consonants2 ? previous[i] : 0, bh = covered[i], bExact = matched[i], bpm = previousMatched[i], bph = previousCovered[i], earlier = history[i];
        if (i > 0) {
          let s = subCost(ref2[at - 1], p) + entry(at - 1), edit = ref2[at - 1] === p ? 0 : 1, opens = wordStarts.has(at - 1), hit = consonants2 && edit === 0 && CONSONANTS.has(p) && (opens || ref2[at - 2] !== p) ? 1 : 0;
          cost[i - 1] + s <= bc && (bc = cost[i - 1] + s, bo2 = origin[i - 1], be = edits[i - 1] + edit, counting && (bm = (opens ? 0 : matches[i - 1]) + 1 - edit), bh = (opens ? 0 : covered[i - 1]) + 1, bExact = (opens ? 0 : matched[i - 1]) + 1 - edit, bpm = opens ? matched[i - 1] : previousMatched[i - 1], bph = opens ? covered[i - 1] : previousCovered[i - 1], earlier = opens && keepHistory && Number.isFinite(bc) ? remember(at, bpm, bph, history[i - 1]) : history[i - 1], consonants2 && (bq = (opens ? 0 : consonantHits[i - 1]) + hit, br2 = opens ? matches[i - 1] : previous[i - 1]));
          let from = at - 1;
          if (from !== best && from < jumpsTo && wordStarts.has(from)) {
            let enter = entry(at - 1) && !(options.restartNoEntry && !crossing(from)) ? entry(at - 1) : 0, j = base + JUMP_COST + Math.abs(from - best) * JUMP_DISTANCE + s - entry(at - 1) + enter + (entry(at - 1) ? 0 : crossing(from));
            j < bc && (bc = j, bo2 = from, be = edit, bm = 1 - edit, bq = hit, br2 = 0, bh = 1, bExact = 1 - edit, bpm = 0, bph = 0, earlier = void 0);
          }
          let d = c[i - 1] + deletionCost(ref2, at - 1) + entry(at - 1);
          d < bc && (bc = d, bo2 = o[i - 1], be = e[i - 1] + 1, counting && (bm = opens ? 0 : m[i - 1]), bh = opens ? 0 : h[i - 1], bExact = opens ? 0 : exact[i - 1], bpm = opens ? exact[i - 1] : pm[i - 1], bph = opens ? h[i - 1] : ph[i - 1], earlier = opens && keepHistory && Number.isFinite(bc) ? remember(at, bpm, bph, past[i - 1]) : past[i - 1], consonants2 && (bq = opens ? 0 : q2[i - 1], br2 = opens ? m[i - 1] : r[i - 1]));
        }
        c[i] = bc, o[i] = bo2, e[i] = be, counting && (m[i] = bm), h[i] = bh, exact[i] = bExact, pm[i] = bpm, ph[i] = bph, keepHistory && (past[i] = earlier), consonants2 && (q2[i] = bq, r[i] = br2);
      }
      let k = -1;
      for (let i = 0; i < n; i++)
        (k === -1 || c[i] < c[k] || c[i] === c[k] && Math.abs(lo2 + i - best - 1) < Math.abs(lo2 + k - best - 1)) && (k = i);
      let min = c[k];
      for (let i = 0; i < n; i++)
        c[i] -= min;
      recent.push(min - base), recent.length > RECENT && recent.shift(), cost = c, origin = o, edits = e, matches = m, consonantHits = q2, previous = r, covered = h, matched = exact, previousMatched = pm, previousCovered = ph, history = past, best = lo2 + k, recentre(best);
    },
    position() {
      let i = best - lo2, recentCost = recent.length ? recent.reduce((a, b) => a + b, 0) / 10 / recent.length : 0;
      return {
        offset: best,
        origin: origin[i],
        edits: edits[i],
        recentCost,
        stepCost: (recent.at(-1) ?? 0) / 10,
        wordMatches: counting ? matches[i] : 0,
        consonantMatches: consonants2 ? consonantHits[i] : 0,
        previousMatches: consonants2 ? previous[i] : 0
      };
    },
    support(word) {
      let w = index.words[word], i = best - lo2;
      if (!w || w.end <= w.start || w.end <= origin[i] || w.start >= best)
        return;
      let length = w.end - w.start, current = index.wordAt(best - 1);
      if (word === current)
        return { matched: matched[i], covered: covered[i], length };
      if (word === previousWord(current))
        return { matched: previousMatched[i], covered: previousCovered[i], length };
      for (let entry2 = history[i]; entry2; entry2 = entry2.earlier)
        if (entry2.word === word)
          return { matched: entry2.matched, covered: entry2.covered, length };
    },
    endSupportHistory() {
      keepHistory = !1, history = [];
    },
    // Steps replace the arrays rather than writing into them, so a saved state can share them.
    save: () => ({
      lo: lo2,
      cost,
      origin,
      edits,
      matches,
      consonantHits,
      previous,
      matched,
      covered,
      previousMatched,
      previousCovered,
      history,
      best,
      ayah,
      recent: [...recent]
    }),
    restore(state) {
      let s = state;
      ({ lo: lo2, cost, origin, edits, matches, consonantHits, previous, matched, covered, previousMatched, previousCovered, best, ayah } = s), history = keepHistory ? s.history : [], recent.splice(0, recent.length, ...s.recent);
    }
  };
}

// node_modules/@tilawa/core/dist/engine/reference.js
var PHRASE_DIACRITIC_TO_V6 = {
  "\u064E": "a",
  "\u0650": "i",
  "\u064F": "u",
  \u0627: "\u0101",
  \u06E6: "\u012B",
  \u06E5: "\u016B",
  \u0672: "\u0621",
  "\u06FE": "\u0645",
  "\u06EA": "\u0101",
  \u0640: "\u0101"
}, SHORT_FOR_LONG = { \u0101: "a", \u012B: "i", \u016B: "u" };
function normalizePhonemesForReference(phonemes, index) {
  if (!index.inventoryId.startsWith("tilawa-hafs-v6") || [...phonemes].every((p) => index.tokens.has(p)))
    return phonemes;
  let out = [];
  for (let raw of phonemes) {
    let p = PHRASE_DIACRITIC_TO_V6[raw] ?? raw;
    index.tokens.has(p) && (SHORT_FOR_LONG[p] && out.at(-1) === SHORT_FOR_LONG[p] && out.pop(), out.at(-1) !== p && out.push(p));
  }
  return out.join("") || phonemes;
}
var GRAM_SIZE = 4;
function plainOnset(connected, iso) {
  if (!connected || !iso || connected[0] !== iso[0])
    return;
  let run = (s) => {
    let n = 1;
    for (; s[n] === s[0]; )
      n++;
    return n;
  }, extra = run(connected) - run(iso);
  return extra > 0 ? connected.slice(extra) : void 0;
}
var EMPTY_STRINGS = Object.freeze([]);
function dedupForms(connected, waqf, iso, wasl) {
  let wLen = waqf ? waqf.length : 0, iLen = iso ? iso.length : 0;
  if (connected && !wasl && wLen <= 1 && iLen <= 1) {
    let w0 = wLen === 1 ? waqf[0] : "", i0 = iLen === 1 ? iso[0] : "";
    return !w0 || w0 === connected ? !i0 || i0 === connected ? [connected] : [connected, i0] : !i0 || i0 === connected || i0 === w0 ? [connected, w0] : [connected, w0, i0];
  }
  let out = [];
  if (connected && out.push(connected), waqf)
    for (let i = 0; i < wLen; i++) {
      let s = waqf[i];
      s && out.indexOf(s) < 0 && out.push(s);
    }
  if (iso)
    for (let i = 0; i < iLen; i++) {
      let s = iso[i];
      s && out.indexOf(s) < 0 && out.push(s);
    }
  return wasl && out.indexOf(wasl) < 0 && out.push(wasl), out;
}
function loadReferenceIndex(asset) {
  if (isV6(asset))
    return loadV6(asset);
  let words = [], wordForms = [], isolatedWordForms = [], wordText = [], pParts = [], offset = 0;
  for (let ai = 0; ai < asset.ayahs.length; ai++) {
    let ayah = asset.ayahs[ai], base = offset, w = ayah.w, o = ayah.o, p = ayah.p, iso = ayah.iso;
    for (let i = 0; i < w.length; i++) {
      let start = o[i], end = i + 1 < o.length ? o[i + 1] : p.length;
      words.push({ surah: ayah.s, ayah: ayah.a, word: i + 1, start: base + start, end: base + end });
      let connected = p.slice(start, end), isoWord = iso[i], onset = plainOnset(connected, isoWord), forms = [];
      connected && forms.push(connected), isoWord && forms.indexOf(isoWord) < 0 && forms.push(isoWord), onset && forms.indexOf(onset) < 0 && forms.push(onset), wordForms.push(forms), isolatedWordForms.push(isoWord), wordText.push(w[i]);
    }
    pParts.push(p), offset += p.length;
  }
  return finish(asset.version, asset.inventory.id, asset.inventory.tokens, pParts.join(""), words, { wordForms, isolatedWordForms, wordText });
}
var isV6 = (a) => "capabilities" in a && a.inventory.id.startsWith("tilawa-hafs-v6");
function loadV6(asset) {
  let words = [], wordForms = [], isolatedWordForms = [], waqfForms = [], waslForms = [], waqfMadd = [], wordText = [], pParts = [], hGem = [], hNasal = [], hMadd = [], hQalq = [], hTaf = [], offset = 0;
  if (asset.dict && asset.packedAyahs) {
    if (!Array.isArray(asset.dict) || asset.dict.length === 0 || !Array.isArray(asset.packedAyahs) || asset.packedAyahs.length === 0)
      throw new Error("Invalid ref-v6 asset: packed dict/packedAyahs must be non-empty arrays");
    let dict = asset.dict, packed = asset.packedAyahs, zerosCache = [""], zerosOf = (n) => {
      for (; zerosCache.length <= n; )
        zerosCache.push("0".repeat(zerosCache.length));
      return zerosCache[n];
    };
    for (let ai = 0; ai < packed.length; ai++) {
      let row = packed[ai], surah = row[0], ayahNum = row[1], wIndices = row[2], we = row[3] ?? "", wLen = wIndices.length;
      for (let i = 0; i < wLen; i++) {
        let rec = dict[wIndices[i]], wText = rec[0], connected = rec[1], n = connected.length, z2 = zerosOf(n), start = offset;
        offset += n, pParts.push(connected), hGem.push(rec[2] || z2), hNasal.push(rec[3] || z2), hMadd.push(rec[4] || z2), hQalq.push(rec[5] || z2), hTaf.push(rec[6] || z2), words.push({ surah, ayah: ayahNum, word: i + 1, start, end: offset });
        let wasl = i === wLen - 1 && we && we !== connected ? we : void 0, wqEnc = rec[7], isoEnc = rec[8], wq = wqEnc || [connected], is2 = isoEnc ? isoEnc === 1 ? [connected] : isoEnc : wq;
        wordForms.push(dedupForms(connected, wq, is2, wasl)), isolatedWordForms.push(is2[0] ?? connected), waqfForms.push(wq), waslForms.push(wasl), waqfMadd.push(rec[9] ?? 0), wordText.push(wText);
      }
    }
  } else if (Array.isArray(asset.ayahs) && asset.ayahs.length > 0) {
    let ayahs = asset.ayahs;
    for (let ai = 0; ai < ayahs.length; ai++) {
      let ayah = ayahs[ai], w = ayah.w, o = ayah.o, p = ayah.p, aHolds = ayah.holds, wLen = w.length;
      for (let i = 0; i < wLen; i++) {
        let oStart = o[i], oEnd = i + 1 < o.length ? o[i + 1] : p.length, connected = p.slice(oStart, oEnd), start = offset;
        offset += connected.length, pParts.push(connected), hGem.push(aHolds.gem.slice(oStart, oEnd)), hNasal.push(aHolds.nasal.slice(oStart, oEnd)), hMadd.push(aHolds.madd.slice(oStart, oEnd)), hQalq.push(aHolds.qalqalah_ctx.slice(oStart, oEnd)), hTaf.push(aHolds.tafkheem_ctx.slice(oStart, oEnd)), words.push({ surah: ayah.s, ayah: ayah.a, word: i + 1, start, end: offset });
        let wasl = i === wLen - 1 && ayah.we && ayah.we !== connected ? ayah.we : void 0, wq = ayah.waqf[i], is2 = ayah.iso[i];
        wordForms.push(dedupForms(connected, wq, is2, wasl)), isolatedWordForms.push(is2?.[0] ?? connected), waqfForms.push(wq ?? EMPTY_STRINGS), waslForms.push(wasl), waqfMadd.push(ayah.wm?.[i] ?? 0), wordText.push(w[i]);
      }
    }
  } else
    throw new Error("Invalid ref-v6 asset: missing both packed (dict/packedAyahs) and unpacked (ayahs) tables");
  if (words.length === 0)
    throw new Error("Invalid ref-v6 asset: reference contains zero words");
  let holds = {
    gem: hGem.join(""),
    nasal: hNasal.join(""),
    madd: hMadd.join(""),
    qalqalah_ctx: hQalq.join(""),
    tafkheem_ctx: hTaf.join("")
  };
  return finish(asset.version, asset.inventory.id, asset.inventory.compact_tokens, pParts.join(""), words, {
    wordForms,
    isolatedWordForms,
    wordText,
    waqfForms,
    waslForms,
    waqfMadd,
    holds,
    capabilities: { ...asset.capabilities },
    baseFold: asset.inventory.base_fold ? { ...asset.inventory.base_fold } : void 0
  });
}
var loaderBuilt = /* @__PURE__ */ new WeakSet();
function buildGramsMap(phonemes, gramSize) {
  let grams = /* @__PURE__ */ new Map();
  for (let i = 0; i + gramSize <= phonemes.length; i++) {
    let g = phonemes.slice(i, i + gramSize), list = grams.get(g);
    list ? list.push(i) : grams.set(g, [i]);
  }
  return grams;
}
function finish(version, inventoryId, tokens, phonemes, words, extra) {
  let starts = new Int32Array(words.length);
  for (let i = 0; i < words.length; i++)
    starts[i] = words[i].start;
  let wordAt = (offset) => {
    let lo2 = 0, hi = starts.length - 1;
    for (; lo2 < hi; ) {
      let mid = lo2 + hi + 1 >> 1;
      starts[mid] <= offset ? lo2 = mid : hi = mid - 1;
    }
    return lo2;
  }, gramsCache, index = {
    version,
    inventoryId,
    tokens: new Set(tokens),
    phonemes,
    words,
    ...extra,
    gramSize: GRAM_SIZE,
    get grams() {
      return gramsCache ??= buildGramsMap(phonemes, GRAM_SIZE);
    },
    wordAt
  };
  return loaderBuilt.add(index), index;
}
var compactGramCache = /* @__PURE__ */ new WeakMap();
function buildCompactGrams(phonemes) {
  let n = phonemes.length;
  if (n < 4)
    return null;
  let charToId = new Uint8Array(2048), ids = new Uint8Array(n), nextId = 1;
  for (let i = 0; i < n; i++) {
    let c = phonemes.charCodeAt(i);
    if (c >= 2048)
      return null;
    let id = charToId[c];
    if (id === 0) {
      if (nextId >= 64)
        return null;
      id = nextId++, charToId[c] = id;
    }
    ids[i] = id;
  }
  let cap = 64, target = Math.min(1 << 17, n * 2);
  for (; cap < target; )
    cap <<= 1;
  let mask = cap - 1, keys = new Int32Array(cap), counts = new Int32Array(cap), used = 0, limit = cap * 2 / 3, grew = !1, slotOf = new Int32Array(n), grow = () => {
    grew = !0;
    let oldKeys = keys, oldCounts = counts;
    cap <<= 1, mask = cap - 1, limit = cap * 2 / 3, keys = new Int32Array(cap), counts = new Int32Array(cap);
    for (let s = 0; s < oldKeys.length; s++) {
      let k2 = oldKeys[s];
      if (k2 === 0)
        continue;
      let slot = Math.imul(k2, 2654435761) & mask;
      for (; keys[slot] !== 0; )
        slot = slot + 1 & mask;
      keys[slot] = k2, counts[slot] = oldCounts[s];
    }
  }, k = ids[0] << 12 | ids[1] << 6 | ids[2];
  for (let i = 3; i < n; i++) {
    k = k << 6 & 16777215 | ids[i];
    let slot = Math.imul(k, 2654435761) & mask;
    for (; ; ) {
      let cur = keys[slot];
      if (cur === k) {
        counts[slot]++, slotOf[i] = slot;
        break;
      }
      if (cur === 0) {
        keys[slot] = k, counts[slot] = 1, slotOf[i] = slot, ++used >= limit && grow();
        break;
      }
      slot = slot + 1 & mask;
    }
  }
  let heads = new Int32Array(cap), writePos = new Int32Array(cap), total = 0;
  for (let s = 0; s < cap; s++)
    keys[s] !== 0 && (heads[s] = total, writePos[s] = total, total += counts[s]);
  let offsets = new Int32Array(total);
  if (grew) {
    k = ids[0] << 12 | ids[1] << 6 | ids[2];
    for (let i = 3; i < n; i++) {
      k = k << 6 & 16777215 | ids[i];
      let slot = Math.imul(k, 2654435761) & mask;
      for (; keys[slot] !== k; )
        slot = slot + 1 & mask;
      offsets[writePos[slot]++] = i - 3;
    }
  } else
    for (let i = 3; i < n; i++)
      offsets[writePos[slotOf[i]]++] = i - 3;
  return { charToId, mask, keys, heads, counts, offsets };
}
function gramLookup(index) {
  if (!loaderBuilt.has(index) || index.gramSize !== 4)
    return (g) => index.grams.get(g);
  let table = compactGramCache.get(index);
  if (table === void 0 && (table = buildCompactGrams(index.phonemes), compactGramCache.set(index, table)), !table)
    return (g) => index.grams.get(g);
  let { charToId, mask, keys, heads, counts, offsets } = table;
  return (gram) => {
    let c0 = gram.charCodeAt(0), c1 = gram.charCodeAt(1), c2 = gram.charCodeAt(2), c3 = gram.charCodeAt(3);
    if ((c0 | c1 | c2 | c3) >= 2048)
      return;
    let i0 = charToId[c0], i1 = charToId[c1], i2 = charToId[c2], i3 = charToId[c3];
    if (i0 === 0 || i1 === 0 || i2 === 0 || i3 === 0)
      return;
    let k = i0 << 18 | i1 << 12 | i2 << 6 | i3, slot = Math.imul(k, 2654435761) & mask;
    for (; ; ) {
      let cur = keys[slot];
      if (cur === k) {
        let h = heads[slot];
        return offsets.subarray(h, h + counts[slot]);
      }
      if (cur === 0)
        return;
      slot = slot + 1 & mask;
    }
  };
}
var wordStartCache = /* @__PURE__ */ new WeakMap();
function wordStartFn(index) {
  let fn2 = wordStartCache.get(index);
  if (fn2)
    return fn2;
  let len = index.phonemes.length, inBounds = !0;
  for (let i = 0; i < index.words.length; i++) {
    let s = index.words[i].start;
    if (s < 0 || s > len) {
      inBounds = !1;
      break;
    }
  }
  if (inBounds) {
    let mask = new Uint8Array(len + 1);
    for (let i = 0; i < index.words.length; i++)
      mask[index.words[i].start] = 1;
    fn2 = (offset) => offset >= 0 && offset <= len && mask[offset] === 1;
  } else {
    let set = new Set(index.words.map((w) => w.start));
    fn2 = (offset) => set.has(offset);
  }
  return wordStartCache.set(index, fn2), fn2;
}
var ayahLayoutCache = /* @__PURE__ */ new WeakMap();
function ayahLayout(index) {
  let layout = ayahLayoutCache.get(index);
  if (layout)
    return layout;
  let words = index.words, n = words.length, ayahOf = new Int32Array(n), first = [], last = [], prevSurah = -1, prevAyah = -1, idx = -1;
  for (let i = 0; i < n; i++) {
    let w = words[i];
    w.surah !== prevSurah || w.ayah !== prevAyah ? (prevSurah = w.surah, prevAyah = w.ayah, idx++, first.push(i), last.push(i)) : last[idx] = i, ayahOf[i] = idx;
  }
  return layout = { ayahOf, ayahFirst: Int32Array.from(first), ayahLast: Int32Array.from(last) }, ayahLayoutCache.set(index, layout), layout;
}
var fatihaCache = /* @__PURE__ */ new WeakMap();
function fatihaMeta(index) {
  let meta = fatihaCache.get(index);
  if (meta)
    return meta;
  let words = index.words, f1First = -1, f1Last = -1, ayah2Start = -1, rabbiWord = -1;
  for (let i = 0; i < words.length; i++) {
    let w = words[i];
    if (w.surah === 1)
      w.ayah === 1 ? (f1First < 0 && (f1First = i), f1Last = i) : w.ayah === 2 && (ayah2Start < 0 && (ayah2Start = w.start), w.word === 3 && rabbiWord < 0 && (rabbiWord = i));
    else if (f1First >= 0 && ayah2Start >= 0 && rabbiWord >= 0)
      break;
  }
  return meta = {
    basmala: f1First >= 0 ? index.phonemes.slice(words[f1First].start, words[f1Last].end) : "",
    ayah1Start: f1First >= 0 ? words[f1First].start : -1,
    ayah2Start,
    rabbiWord
  }, fatihaCache.set(index, meta), meta;
}

// node_modules/@tilawa/core/dist/engine/parallel-phrases.js
var MARKS = new Set("aiu\u0101\u012B\u016B\xA7");
function letterSkeleton(word) {
  let n = word.length, out = "", dirty = !1;
  for (let i = 0; i < n; i++) {
    let c = word.charCodeAt(i);
    if (c === 1600 || c >= 1611 && c <= 1631 || c === 1648 || c >= 1750 && c <= 1773) {
      dirty || (out = word.slice(0, i), dirty = !0);
      continue;
    }
    if (c === 1649 || c === 1571 || c === 1573 || c === 1570) {
      dirty || (out = word.slice(0, i), dirty = !0), out += "\u0627";
      continue;
    }
    if (c === 1609) {
      dirty || (out = word.slice(0, i), dirty = !0), out += "\u064A";
      continue;
    }
    dirty && (out += word[i]);
  }
  return dirty ? out : word;
}
var skelCache = /* @__PURE__ */ new WeakMap();
function wordSkeletons(index) {
  let hit = skelCache.get(index);
  if (hit !== void 0)
    return hit;
  let text = index.wordText;
  if (!text || text.length !== index.words.length)
    return skelCache.set(index, null), null;
  let n = text.length, skels = new Array(n), ids = new Int32Array(n), idBySkel = /* @__PURE__ */ new Map(), rawCache = /* @__PURE__ */ new Map(), nextId = 0;
  for (let i = 0; i < n; i++) {
    let raw = text[i] ?? "", entry = rawCache.get(raw);
    if (entry === void 0) {
      let sk = letterSkeleton(raw), id = idBySkel.get(sk);
      id === void 0 && (id = nextId++, idBySkel.set(sk, id)), entry = { sk, id }, rawCache.set(raw, entry);
    }
    skels[i] = entry.sk, ids[i] = entry.id;
  }
  return hit = { skels, ids, uniqueCount: nextId, idBySkel }, skelCache.set(index, hit), hit;
}
function consonants(phonemes) {
  let out = "";
  for (let i = 0; i < phonemes.length; i++) {
    let ch = phonemes[i];
    MARKS.has(ch) || (out += ch);
  }
  return out;
}
var cache = /* @__PURE__ */ new WeakMap();
function parallelPaths(index) {
  let hit = cache.get(index);
  if (hit)
    return hit;
  let map = /* @__PURE__ */ new Map(), ws2 = wordSkeletons(index);
  if (!ws2)
    return cache.set(index, map), map;
  let { ids, uniqueCount } = ws2, words = index.words, phonemes = index.phonemes, n = words.length, stride = uniqueCount, useIntKey = stride > 0 && 2 * stride * stride * stride < Number.MAX_SAFE_INTEGER, stride2 = stride * stride, groups = /* @__PURE__ */ new Map(), multiKeys = [];
  for (let i = 0; i + 4 <= n; i++) {
    let w0 = words[i], w3 = words[i + 3];
    if (w0.surah !== w3.surah || w0.start === w0.end || words[i + 1].start === words[i + 1].end || words[i + 2].start === words[i + 2].end || w3.start === w3.end)
      continue;
    let id0 = ids[i], id1 = ids[i + 1], id2 = ids[i + 2], id3 = ids[i + 3], k1 = useIntKey ? 2 * (id0 + stride * id2 + stride2 * id3) : `1\0${id0}\0|\0${id2}\0${id3}`, v1 = groups.get(k1);
    if (v1 === void 0)
      groups.set(k1, i);
    else if (typeof v1 == "number") {
      let arr = [v1, i];
      groups.set(k1, arr), multiKeys.push({ j: 1, starts: arr });
    } else
      v1.push(i);
    let k2 = useIntKey ? 1 + 2 * (id0 + stride * id1 + stride2 * id3) : `2\0${id0}\0${id1}\0|\0${id3}`, v2 = groups.get(k2);
    if (v2 === void 0)
      groups.set(k2, i);
    else if (typeof v2 == "number") {
      let arr = [v2, i];
      groups.set(k2, arr), multiKeys.push({ j: 2, starts: arr });
    } else
      v2.push(i);
  }
  let wordPhone = (wi) => phonemes.slice(words[wi].start, words[wi].end), seen = /* @__PURE__ */ new Set();
  multiKeys.sort((x, y) => x.starts[0] * 2 + x.j - (y.starts[0] * 2 + y.j));
  for (let g = 0; g < multiKeys.length; g++) {
    let { j, starts } = multiKeys[g], by = /* @__PURE__ */ new Map();
    for (let si = 0; si < starts.length; si++) {
      let s = starts[si], k = ids[s + j], p = wordPhone(s + j), set = by.get(k);
      set ? set.add(p) : by.set(k, /* @__PURE__ */ new Set([p]));
    }
    if (!(by.size < 2))
      for (let si = 0; si < starts.length; si++) {
        let s = starts[si], ownPhone = wordPhone(s + j), mine = consonants(ownPhone), written = wordPhone(s) + wordPhone(s + 1) + wordPhone(s + 2) + wordPhone(s + 3), prefix = j === 1 ? wordPhone(s) : wordPhone(s) + wordPhone(s + 1), suffix = j === 1 ? wordPhone(s + 2) + wordPhone(s + 3) : wordPhone(s + 3), ownId = ids[s + j];
        for (let [k, forms] of by)
          if (k !== ownId)
            for (let altWord of forms) {
              if (consonants(altWord) === mine || altWord === ownPhone)
                continue;
              let id = `${s}\0${j}\0${altWord}`;
              if (seen.has(id))
                continue;
              seen.add(id);
              let alt = prefix + altWord + suffix, path = { start: s, word: s + j, written, alt, altWord }, list = map.get(path.word);
              list ? list.push(path) : map.set(path.word, [path]);
            }
      }
  }
  return cache.set(index, map), map;
}

// node_modules/@tilawa/core/dist/engine/slot-spans.js
var cache2 = /* @__PURE__ */ new WeakMap();
function compat(ayahs, ids, i, j) {
  let a = ayahs[i], b = ayahs[j];
  if (!a || !b || a.n !== b.n || a.n === 0)
    return null;
  let al = a.lo, bl = b.lo, diff = -1;
  for (let k = 0; k < a.n; k++)
    if (ids[al + k] !== ids[bl + k]) {
      if (diff >= 0)
        return null;
      diff = k;
    }
  return diff >= 0 ? [diff] : [];
}
function consecutive(ayahs, prev, next) {
  let a = ayahs[prev], b = ayahs[next];
  return !!a && !!b && a.surah === b.surah && b.ayah === a.ayah + 1;
}
function spanId(span) {
  return `${span.starts.join(",")}:${span.length}`;
}
function longestSpanAt(spans, word) {
  let best = null;
  for (let span of spans)
    span.starts.some((st) => word >= st && word < st + span.length) && (!best || span.length > best.length) && (best = span);
  return best;
}
function slotSpans(index) {
  let hit = cache2.get(index);
  if (hit)
    return hit;
  let ws2 = wordSkeletons(index);
  if (!ws2)
    return cache2.set(index, []), [];
  let { ids } = ws2, { ayahFirst, ayahLast } = ayahLayout(index), words = index.words, ayahs = new Array(ayahFirst.length), lenCounts = /* @__PURE__ */ new Map();
  for (let i = 0; i < ayahFirst.length; i++) {
    let lo2 = ayahFirst[i], n = ayahLast[i] - lo2 + 1, w = words[lo2];
    ayahs[i] = { surah: w.surah, ayah: w.ayah, lo: lo2, n }, lenCounts.set(n, (lenCounts.get(n) ?? 0) + 1);
  }
  let groups = /* @__PURE__ */ new Map(), addGroup = (key, idx) => {
    let list = groups.get(key);
    list ? list.push(idx) : groups.set(key, [idx]);
  };
  for (let i = 0; i < ayahs.length; i++) {
    let a = ayahs[i];
    if ((lenCounts.get(a.n) ?? 0) < 2)
      continue;
    if (a.n === 1) {
      addGroup("1", i);
      continue;
    }
    let mid = a.n >> 1, left = `${a.n}L`;
    for (let k = 0; k < mid; k++)
      left += `,${ids[a.lo + k]}`;
    addGroup(left, i);
    let right = `${a.n}R`;
    for (let k = mid; k < a.n; k++)
      right += `,${ids[a.lo + k]}`;
    addGroup(right, i);
  }
  let runs = /* @__PURE__ */ new Map(), N2 = ayahs.length, maxN = 1;
  for (let i = 0; i < N2; i++)
    ayahs[i].n > maxN && (maxN = ayahs[i].n);
  let firstMember = /* @__PURE__ */ new Map();
  for (let idxs of groups.values())
    if (!(idxs.length < 2))
      for (let a = 0; a < idxs.length; a++)
        for (let b = a + 1; b < idxs.length; b++) {
          let diff = compat(ayahs, ids, idxs[a], idxs[b]);
          if (!diff || diff.length !== 1)
            continue;
          let i = idxs[a], j = idxs[b];
          for (; i > 0 && j > 0 && consecutive(ayahs, i - 1, i) && consecutive(ayahs, j - 1, j) && compat(ayahs, ids, i - 1, j - 1); )
            i--, j--;
          let slots = [], wordsN = 0, ii = i, jj = j, ayahsN = 0;
          for (; ii < ayahs.length && jj < ayahs.length && !(ayahsN && (!consecutive(ayahs, ii - 1, ii) || !consecutive(ayahs, jj - 1, jj))); ) {
            let d = compat(ayahs, ids, ii, jj);
            if (!d)
              break;
            for (let k = 0; k < d.length; k++)
              slots.push(wordsN + d[k]);
            wordsN += ayahs[ii].n, ayahsN++, ii++, jj++;
          }
          if (wordsN < 4 || !slots.length)
            continue;
          let span = { starts: ayahs[i].lo < ayahs[j].lo ? [ayahs[i].lo, ayahs[j].lo] : [ayahs[j].lo, ayahs[i].lo], length: wordsN, slots }, p = idxs[a], d0 = diff[0], first = firstMember.get(p * maxN + d0);
          if (first === void 0) {
            first = p;
            for (let c = 0; c < a; c++) {
              let dc = compat(ayahs, ids, idxs[c], p);
              if (dc && (dc.length === 0 || dc[0] === d0)) {
                first = idxs[c];
                break;
              }
            }
            firstMember.set(p * maxN + d0, first);
          }
          let rank = ((first * maxN + d0) * N2 + p) * N2 + idxs[b], id = spanId(span), had = runs.get(id);
          runs.set(id, { span, rank: had && had.rank < rank ? had.rank : rank });
        }
  let out = [...runs.values()].sort((x, y) => x.rank - y.rank).map((r) => r.span);
  return cache2.set(index, out), out;
}
function wordSubstringCost(word, heard, tail = !1) {
  if (!word || !heard)
    return null;
  let n = word.length, m = heard.length, best = 1 / 0, phones = 0, end = 0;
  for (let s = 0; s < m; s++) {
    let len = m - s, prev = new Float64Array(len + 1).fill(1 / 0);
    prev[0] = 0;
    for (let i = 1; i <= n; i++) {
      let cur = new Float64Array(len + 1).fill(1 / 0);
      cur[0] = prev[0] + deletionCost(word, i - 1);
      for (let j = 1; j <= len; j++) {
        let h = heard[s + j - 1], sub = prev[j - 1] + subCost(word[i - 1], h), del = prev[j] + deletionCost(word, i - 1), ins = cur[j - 1] + insertionCost(word, i, h, n);
        cur[j] = Math.min(sub, del, ins);
      }
      prev = cur;
    }
    for (let j = 1; j <= len; j++)
      (!tail || s + j >= m - 2) && prev[j] < best && (best = prev[j], phones = j, end = s + j);
  }
  return Number.isFinite(best) ? { edits: best / 10, phones, end } : null;
}
function continuationSupport(word, heard) {
  let width = heard.length + 1, cost = new Float64Array((word.length + 1) * width).fill(1 / 0);
  cost[0] = 0;
  for (let i2 = 1; i2 <= word.length; i2++) {
    let row = i2 * width;
    cost[row] = cost[row - width] + deletionCost(word, i2 - 1);
    for (let j2 = 1; j2 < width; j2++) {
      let h = heard[j2 - 1];
      cost[row + j2] = Math.min(cost[row - width + j2 - 1] + subCost(word[i2 - 1], h), cost[row - width + j2] + deletionCost(word, i2 - 1), cost[row + j2 - 1] + insertionCost(word, i2, h, word.length));
    }
  }
  let matched = 0, covered = 0, i = word.length, j = heard.length;
  for (; i > 0 && j > 0; ) {
    let at = i * width + j;
    cost[at] === cost[at - width - 1] + subCost(word[i - 1], heard[j - 1]) ? (word[i - 1] === heard[j - 1] && matched++, covered++, i--, j--) : cost[at] === cost[at - width] + deletionCost(word, i - 1) ? i-- : j--;
  }
  return { matched, covered, length: word.length };
}
function continuationDecision(heard, candidates, current, margin, maxCost) {
  if (heard.length < 4 || candidates.length < 2)
    return null;
  let scored = [];
  for (let c of candidates) {
    if (!c.phonemes)
      return null;
    let fit = wordSubstringCost(c.phonemes, heard, !0);
    if (!fit)
      return null;
    scored.push({ id: c.id, edits: fit.edits, phones: fit.phones, per: fit.edits / c.phonemes.length, end: fit.end, word: c.phonemes });
  }
  let cur = scored.find((s) => s.id === current);
  if (!cur)
    return null;
  let beats = (a, b) => a.edits + margin(Math.max(1, a.phones)) <= b.edits;
  if (cur.per <= maxCost && scored.every((s) => s.id === current || !beats(s, cur)))
    return { id: current, edits: cur.edits, phones: cur.phones };
  let winners = scored.filter((s) => s.id !== current && s.per <= maxCost && beats(s, cur) && scored.every((o) => o.id === s.id || beats(s, o)));
  if (cur.per > maxCost && winners.length === 1) {
    let { id, edits, phones, end, word } = winners[0];
    return { id, edits, phones, support: continuationSupport(word, heard.slice(end - phones, end)) };
  }
  return null;
}

// node_modules/@tilawa/core/dist/engine/hypotheses.js
var Hypotheses = class {
  list = [];
  k;
  resolveAfter;
  minLeadShare;
  dropAfter;
  constructor(o = {}) {
    this.k = o.k ?? 3, this.resolveAfter = o.resolveAfter ?? 2, this.minLeadShare = o.minLeadShare ?? 0.5, this.dropAfter = o.dropAfter ?? 2;
  }
  get retained() {
    return this.list;
  }
  reset() {
    this.list = [];
  }
  /**
   * One assessment: `pool` ranked best (lowest score) first, distinct locations. Returns whether the leader resolved
   * the ambiguity given the commit margin `required`.
   */
  update(pool, required) {
    let top = pool.slice(0, this.k), seen = /* @__PURE__ */ new Set();
    for (let c of top) {
      let h = this.list.find((x) => !seen.has(x) && x.firstWord <= c.lastWord && c.firstWord <= x.lastWord);
      if (h)
        h.extended = c.lastWord > h.lastWord, h.firstWord = c.firstWord, h.lastWord = c.lastWord, h.score = c.score, h.missed = 0, seen.add(h);
      else {
        let n = { ...c, led: 0, leads: [], missed: 0, extended: !0 };
        this.list.push(n), seen.add(n);
      }
    }
    for (let h of this.list)
      seen.has(h) || (h.missed++, h.extended = !1);
    this.list = this.list.filter((h) => h.missed < this.dropAfter).sort((a, b) => +(a.missed > 0) - +(b.missed > 0) || a.score - b.score).slice(0, this.k);
    let [leader, runner] = this.list;
    if (!leader || leader.missed)
      return { resolved: !1 };
    let lead = runner && !runner.missed ? runner.score - leader.score : 1 / 0;
    for (let h of this.list)
      h !== leader && (h.led = 0, h.leads = []);
    lead > 0 ? (leader.led++, leader.leads.push(lead)) : (leader.led = 0, leader.leads = []);
    let steady = leader.leads.every((v, i) => i === 0 || v >= leader.leads[i - 1]);
    return { resolved: !!runner && leader.led >= this.resolveAfter && steady && lead >= this.minLeadShare * required && leader.extended && !runner.extended };
  }
};

// node_modules/@tilawa/core/dist/engine/tracker.js
var MAX_BASMALA_PER = 0.25, MAX_PRIOR_BONUS = 10 / 2, NATS_PER_EDIT = 3, MIN_LISTED = 0.5, MAX_HISTORY = 96, WEAK_COST = 0.3, LOOKBACK = 6, WINDOW = 48, LOST_AFTER = 24, NEAR_AYAHS = 2, LEAD_AYAHS = NEAR_AYAHS, WEAK_LAG = 8, CONFIRM = 3, CONFIRM_COST = 0.34, DECLARED_MIN = 5, FIT_REACH = 2 * WINDOW, DISTINCT = 10 / 2, HELD2 = -2, openingsByText = /* @__PURE__ */ new WeakMap();
function ayahOpenings(index) {
  let sorted = openingsByText.get(index);
  if (sorted)
    return sorted;
  let openings = [], last = null;
  for (let w of index.words)
    w.end <= w.start || last && last.surah === w.surah && last.ayah === w.ayah || (last = w, openings.push({ offset: w.start, text: index.phonemes.slice(w.start, w.start + FIT_REACH) }));
  return openings.sort((a, b) => a.text < b.text ? -1 : a.text > b.text ? 1 : a.offset - b.offset), openingsByText.set(index, sorted = Int32Array.from(openings, (o) => o.offset)), sorted;
}
var ADVANCE_MATCHES = 2, CONFIRM_CONSONANTS = ADVANCE_MATCHES, RIVAL_MATCHES = 2 * CONFIRM_CONSONANTS, BREATH_CONFIDENCE = 0.6, FATIHA_BONUS = 20, PHRASE_MAX_COST = 0.3, PHRASE_LOCAL_COST = 0.25, HEARD = 64, PHRASE_PREFIX = 12, RESTART_PREFIX = 6, MIN_REPEAT = 8, MAX_REPEAT = 40, REPEAT_MAX_COST = 0.15, ayahCompare = (a, b) => a.surah - b.surah || a.ayah - b.ayah, refOrder = (a, b) => ayahCompare(a, b) || a.word - b.word, MISFIT_MAX_COST = 0.35, COMMIT_MIN_SEPARATION = 1, COMMIT_SEPARATION_SCALE = 30;
function commitMargin(n, minSeparation = COMMIT_MIN_SEPARATION, separationScale = COMMIT_SEPARATION_SCALE) {
  return Math.max(minSeparation, separationScale / Math.max(1, n));
}
function anchorFitCost(reference, heard) {
  return anchorFit(reference, heard)?.cost ?? null;
}
function anchorFit(reference, heard) {
  return !reference || !heard ? null : alignSubstring(reference, 0, reference.length, heard, (offset) => offset === 0, { strictStart: !0 });
}
function issueDropFit(written, edited, heard, maxCost = MISFIT_MAX_COST, minSeparation = COMMIT_MIN_SEPARATION, separationScale = COMMIT_SEPARATION_SCALE) {
  let uneditedCost = anchorFitCost(written, heard), editedCost = anchorFitCost(edited, heard);
  if (uneditedCost === null || editedCost === null)
    return null;
  let n = heard.length, gain = (uneditedCost - editedCost) / 10, margin = commitMargin(n, minSeparation, separationScale), unedited = uneditedCost / 10 / n, editedPer = editedCost / 10 / n;
  return { n, unedited, edited: editedPer, gain, margin, explains: gain >= margin && editedPer < maxCost };
}
function insertionDropFit(reference, heard, kept, maxCost = MISFIT_MAX_COST, minSeparation = COMMIT_MIN_SEPARATION, separationScale = COMMIT_SEPARATION_SCALE) {
  if (!reference || !heard || !kept)
    return null;
  let uneditedCost = anchorFitCost(reference, heard), editedCost = anchorFitCost(reference, kept);
  if (uneditedCost === null || editedCost === null)
    return null;
  let n = heard.length, gain = (uneditedCost - editedCost) / 10, margin = commitMargin(n, minSeparation, separationScale), unedited = uneditedCost / 10 / n, editedPer = editedCost / 10 / n;
  return { n, unedited, edited: editedPer, gain, margin, explains: gain >= margin && editedPer < maxCost };
}
function relocationSupport(anchorWords, heard, minSeparation = COMMIT_MIN_SEPARATION, separationScale = COMMIT_SEPARATION_SCALE) {
  let words = heard.filter((h) => h.heard.length > 0 && h.destination.length > 0);
  if (!words.length || !anchorWords.length)
    return null;
  let best = null;
  for (let ins = 0; ins < words.length; ins++) {
    let ai = 0, total = 0, count = 0, placed = !0;
    for (let i = 0; i < words.length; i++) {
      let h = words[i], dest = anchorFitCost(h.destination, h.heard), hyp = null;
      if (i === ins) {
        let c = 0;
        for (let ch of h.heard)
          c += insertionCost("", 0, ch);
        hyp = c;
      } else ai < anchorWords.length && (hyp = anchorFitCost(anchorWords[ai], h.heard), ai++);
      if (dest === null || hyp === null) {
        placed = !1;
        break;
      }
      let gain = (hyp - dest) / 10, margin = commitMargin(h.heard.length, minSeparation, separationScale);
      (gain >= margin || dest === 0 && gain >= minSeparation) && count++, total += hyp;
    }
    placed && (!best || total < best.total) && (best = { count, total });
  }
  return best;
}
function trackerInput(evidence) {
  return { ...evidence, posteriors: void 0 };
}
var TRACKER_ACQUIRE_MS = 1e3;
function createTracker(index, options = {}) {
  let maxGramOccurrences = options.maxGramOccurrences ?? 5e3, maxCandidates = options.maxCandidates ?? 64, maxPer = options.maxPer ?? 0.35, maxCost = options.maxCost ?? MISFIT_MAX_COST, minPhonemes = options.minPhonemes ?? 10, minWords = options.minWords ?? 2, minSeparation = options.minSeparation ?? COMMIT_MIN_SEPARATION, separationScale = options.separationScale ?? COMMIT_SEPARATION_SCALE, minLockConfidence = options.minLockConfidence ?? 0.08, prior = options.prior, priorRange = options.priorRange, jumpPhonemes = options.jumpPhonemes ?? 8, memorization = options.mode === "memorization", wordAt = (r) => index.words.findIndex((w) => w.surah === r.surah && w.ayah === r.ayah && w.word === r.word), passage = options.passage && { from: wordAt(options.passage.from), to: wordAt(options.passage.to) }, refine = options.refinements ?? {}, declaredStart = memorization && refine.declaredStart !== !1, declaredLeadIn = declaredStart && refine.declaredLeadIn !== !1, declaredMove = declaredStart && refine.declaredMove !== !1, noLostBeforeLock = memorization && refine.noLostBeforeLock !== !1, consonantConfirm = refine.consonantConfirm !== !1, rivalHold = refine.rivalHold !== !1, passageWindow = memorization && refine.passageWindow !== !1, restartNoEntry = refine.restartNoEntry !== !1, bounds = passageWindow && passage && passage.from >= 0 && passage.to >= passage.from ? { from: passage.from, to: passage.to, phonemes: { from: index.words[passage.from].start, to: index.words[passage.to].end } } : null, boundedAt = (offset) => !!bounds && offset >= bounds.phonemes.from && offset <= bounds.phonemes.to, isWordStart = wordStartFn(index), { basmala, ayah1Start: fatihaAyah1, ayah2Start: fatihaAyah2, rabbiWord: fatihaRabbi } = fatihaMeta(index), getGrams = null, observed = "", observedConf = [], observedFrames = [], tokenIds = new Map([...index.tokens].map((t, i) => [t, i + 1])), supportsHyps = !!index.capabilities?.competingHypotheses, hyps = options.hypotheses === !1 || !options.hypotheses && !supportsHyps ? null : new Hypotheses(typeof options.hypotheses == "object" ? options.hypotheses : {}), posteriors = null, decodedOnly = !1, withPosteriors = !1, frameMs = null, lastFrame = 0, audioFrame, speechFrame = 0, previousPhoneEnd = -1, last = null, local = null, lockedOn = null, lockEvent = null, emittedSinceLock = !1, weak = !1, pending = null, reacquiring = !1, holding2 = null, everLocked = !1, twin = null, excursion = null, arm = !1, twinSettled = /* @__PURE__ */ new Set(), allSpans = slotSpans(index), heardEnd = -1, breath = !1, isPause = (end, start) => frameMs !== null && frameMs > 0 && start - end - 1 >= minGapFrames(frameMs), runWord = -1, weakEntry = !1, wordHeard = { word: -1, heard: "" }, raw = "", rawConf = [], onsetCut = 0, frozen = null, steady = null, expectedHistory = [], stepCosts = [], phraseList = options.phrases ? [
    ...options.phrases.phrases.map((phrase) => ({ ...phrase, p: normalizePhonemesForReference(phrase.p, index) })),
    // A declared al-Fatiha from 1:1 starts with the basmala as its own first ayah, not a phrase to skip.
    ...passage && passage.from === 0 ? [] : [{ name: "basmala", text: "", p: basmala }]
  ] : [], heard = "", heardCost = [], heardState = [], phraseCut = 0, surahStart = !1, basmalaHeard = !1, fatihaNext = !1, afterBasmala = null, takbirHeard = !1, afterPhrase = !1, pushes = 0, validate = (e) => {
    if (e.inventory !== index.inventoryId)
      throw new EvidenceError(`Evidence inventory "${e.inventory}" does not match index inventory "${index.inventoryId}"`);
    if (frameMs !== null && e.frameMs !== frameMs)
      throw new EvidenceError(`Frame stride changed from ${frameMs} ms to ${e.frameMs} ms within a session`);
    for (let ph of e.phonemes)
      if (!index.tokens.has(ph.p))
        throw new EvidenceError(`Phoneme "${ph.p}" is not in inventory "${index.inventoryId}"`);
    if (e.posteriors ? decodedOnly : withPosteriors)
      throw new EvidenceError("Every chunk in a session must carry posteriors, or none");
    let p = e.posteriors;
    if (!p)
      return;
    if (p.ids.length !== p.nFrames * p.k || p.probs.length !== p.nFrames * p.k)
      throw new EvidenceError(`Posterior rows hold ${p.ids.length} ids and ${p.probs.length} probs, expected nFrames x k = ${p.nFrames * p.k}`);
    let listed = 0;
    for (let ph of e.phonemes) {
      if (ph.start < p.startFrame || ph.end >= p.startFrame + p.nFrames)
        throw new EvidenceError(`Phoneme frames ${ph.start}..${ph.end} fall outside posterior frames ${p.startFrame}..${p.startFrame + p.nFrames - 1}; check the frame stride`);
      let id = tokenIds.get(ph.p), found = !1;
      for (let f = ph.start; f <= ph.end && !found; f++)
        for (let c = 0; c < p.k; c++)
          p.ids[(f - p.startFrame) * p.k + c] === id && (found = !0);
      found && listed++;
    }
    if (e.phonemes.length && listed < MIN_LISTED * e.phonemes.length)
      throw new EvidenceError(`Only ${listed} of ${e.phonemes.length} decoded phonemes appear in their frames' top-k; posterior ids don't follow the inventory order`);
  }, exactScan = (query) => {
    let found = [];
    for (let at = index.phonemes.indexOf(query); at !== -1 && found.length < maxCandidates; at = index.phonemes.indexOf(query, at + 1)) {
      let path = [...query].map((p, k) => ({ op: "match", ref: p, refAt: k, obsAt: k }));
      found.push({ offset: at, length: query.length, cost: 0, per: 0, votes: 0, path });
    }
    return found;
  }, fuzzyMatches = (query, queryConf) => {
    if (query.length < index.gramSize)
      return exactScan(query);
    let lookup = getGrams ??= gramLookup(index), votes = /* @__PURE__ */ new Map();
    for (let q2 = 0; q2 + index.gramSize <= query.length; q2++) {
      let hits = lookup(query.slice(q2, q2 + index.gramSize));
      if (!(!hits || hits.length > maxGramOccurrences))
        for (let h = 0; h < hits.length; h++) {
          let diagonal = Math.max(0, hits[h] - q2);
          votes.set(diagonal, (votes.get(diagonal) ?? 0) + 1);
        }
    }
    if (votes.size === 0)
      return exactScan(query);
    let slack = Math.max(4, Math.ceil(query.length * 0.25)), diagonals = [...votes.keys()].sort((a, b) => a - b), prefix = [0];
    for (let d of diagonals)
      prefix.push(prefix.at(-1) + votes.get(d));
    let firstAtLeast = (x) => {
      let a = 0, b = diagonals.length;
      for (; a < b; ) {
        let mid = a + b >> 1;
        diagonals[mid] < x ? a = mid + 1 : b = mid;
      }
      return a;
    }, windowed = diagonals.map((d, k) => {
      let a = firstAtLeast(d - slack), b = firstAtLeast(d + slack + 1);
      return { k, lo: diagonals[a], hi: diagonals[b - 1], votes: prefix[b] - prefix[a] };
    });
    windowed.sort((x, y) => y.votes - x.votes || diagonals[x.k] - diagonals[y.k]);
    let bins = [];
    for (let c of windowed) {
      if (bins.length >= maxCandidates)
        break;
      let centre = diagonals[c.k];
      bins.some((b) => Math.abs(b.centre - centre) <= slack) || bins.push({ lo: c.lo, hi: c.hi, votes: c.votes, centre });
    }
    let byStart = /* @__PURE__ */ new Map();
    for (let bin of bins) {
      let lo2 = Math.max(0, bin.lo - slack), hi = Math.min(index.phonemes.length, bin.hi + query.length + slack), a = alignSubstring(index.phonemes, lo2, hi, query, isWordStart, { conf: queryConf });
      if (!a || a.per > maxPer)
        continue;
      let prev = byStart.get(a.start);
      prev && prev.cost <= a.cost || byStart.set(a.start, { offset: a.start, length: a.end - a.start, cost: a.cost, per: a.per, votes: bin.votes, path: a.path });
    }
    return [...byStart.values()].sort((a, b) => a.cost - b.cost || a.offset - b.offset);
  }, locate = () => {
    let plain = fuzzyMatches(observed, observedConf), prefix = alignSubstring(observed, 0, observed.length, basmala, (o) => o === 0, { strictStart: !0 });
    if (!prefix || prefix.per > MAX_BASMALA_PER || observed.length - prefix.end < index.gramSize)
      return plain;
    let k = prefix.end, after = fuzzyMatches(observed.slice(k), observedConf.slice(k)).filter((m) => m.offset !== fatihaAyah2).map((m) => ({
      ...m,
      cost: m.cost + prefix.cost,
      basmala: !0,
      prefixEnd: k,
      prefixCost: prefix.cost,
      path: m.path.map((o) => o.op === "del" ? o : { ...o, obsAt: o.obsAt + k })
    })), byStart = /* @__PURE__ */ new Map();
    for (let m of [...plain, ...after])
      (!byStart.has(m.offset) || byStart.get(m.offset).cost > m.cost) && byStart.set(m.offset, m);
    return [...byStart.values()].sort((a, b) => a.cost - b.cost || a.offset - b.offset);
  }, toIds = (tokens) => collapseHeld(tokens).map((t) => tokenIds.get(t)), posteriorCost = (frames, m, self2) => {
    let from = observedFrames[0].start, to2 = observedFrames.at(-1).end + 1, labels = [], prefixEnd = m.basmala ? m.prefixEnd : 0;
    for (let j = 0; j < prefixEnd; j++)
      labels.push(observed[j]);
    let edits = (m.basmala ? m.prefixCost : 0) + (isWordStart(m.offset) ? 0 : MID_WORD_START), token = (o) => o ? o.op === "ins" ? o.obs : o.ref : void 0;
    m.path.forEach((o, i) => {
      o.op === "ins" ? (isHeld(o.obs) && (labels.at(-1) === o.obs || token(m.path[i + 1]) === o.obs) || (edits += 10 * observedConf[o.obsAt]), labels.push(o.obs)) : labels.push(o.ref);
    });
    let nll = frames.nll(toIds(labels), from, to2);
    return !Number.isFinite(nll) || !Number.isFinite(self2) ? m.cost : Math.max(0, edits + (nll - self2) * 10 / NATS_PER_EDIT);
  }, ref2 = (i) => {
    let w = index.words[i];
    return { surah: w.surah, ayah: w.ayah, word: w.word };
  }, normCost = (m) => m.cost / 10 / observed.length, fitCost = (m) => Math.min(m.cost, m.decodedCost ?? m.cost) / 10 / observed.length, firstWord = (m) => index.wordAt(m.offset), lastWord = (m) => index.wordAt(m.offset + Math.max(0, m.length - 1)), supportFromPath = (path, offset, wi) => {
    let w = index.words[wi];
    if (!w || w.end <= w.start)
      return;
    let matched = 0, covered = 0;
    for (let op of path) {
      if (op.op !== "match" && op.op !== "sub")
        continue;
      let r = offset + op.refAt;
      r < w.start || r >= w.end || (covered++, op.op === "match" && matched++);
    }
    return { matched, covered, length: w.end - w.start };
  }, matchSupport = (m, wi) => supportFromPath(m.path, m.offset, wi), withSupport = (candidate, support) => support ? { ...candidate, support } : candidate, toCandidate = (m, confidence) => {
    let end = ref2(lockWord(m, observedAt));
    return { word: end, span: { start: ref2(firstWord(m)), end }, confidence, cost: normCost(m), per: m.per, ...m.basmala ? { prefix: "basmala" } : {} };
  }, priorBonus = (m) => {
    let first = index.words[firstWord(m)], opening2 = first.word === 1 && (first.ayah === 1 || first.surah === 1 && first.ayah === 2), nextSurah = afterBasmala && opening2 && first.ayah === 1 && first.surah === afterBasmala.from.surah + 1 ? MAX_PRIOR_BONUS : 0, openingBonus = (surahStart && opening2 ? MAX_PRIOR_BONUS : 0) + nextSurah;
    if (fatihaNext && first.surah === 1 && first.word === 1 && first.ayah <= 2 && lastWord(m) >= fatihaRabbi)
      return FATIHA_BONUS;
    let bonus = openingBonus;
    if (priorRange && priorRange.ranges.some(({ from, to: to2 }) => {
      for (let i = firstWord(m); i <= lastWord(m); i++) {
        let w = index.words[i];
        if (ayahCompare(w, from) >= 0 && ayahCompare(w, to2) <= 0)
          return !0;
      }
      return !1;
    }) && (bonus = Math.max(bonus, MAX_PRIOR_BONUS * Math.min(1, Math.max(0, priorRange.weight)))), !prior)
      return bonus;
    let best = 0;
    for (let i = firstWord(m); i <= lastWord(m); i++) {
      let w = index.words[i];
      if (w.surah !== prior.surah)
        continue;
      let d = Math.abs(w.ayah - prior.ayah);
      best = Math.max(best, d === 0 ? 1 : d === 1 ? 0.5 : 0);
    }
    return Math.max(bonus, best * MAX_PRIOR_BONUS * Math.min(1, Math.max(0, prior.weight)));
  }, sameLocation = (a, b) => a.offset <= b.offset + b.length && b.offset <= a.offset + a.length, ayahOrigin = (offset) => {
    let i = index.wordAt(Math.max(0, Math.min(offset, index.phonemes.length - 1))), w = index.words[i];
    for (; i > 0; ) {
      let prev = index.words[i - 1];
      if (prev.surah !== w.surah || prev.ayah !== w.ayah)
        break;
      i--;
    }
    return index.words[i].start;
  }, previousAyahOrigin = (origin) => {
    let i = index.wordAt(origin);
    return i <= 0 ? -1 : ayahOrigin(index.words[i - 1].start);
  }, onsetSpeech = () => {
    let cut = leadingPhrases(raw.slice(onsetCut), phraseList);
    return { text: raw.slice(onsetCut + cut), conf: rawConf.slice(onsetCut + cut) };
  }, phraseLeads = /* @__PURE__ */ new Map(), leadEnd = (phrase, rest, hi) => {
    let key = `${phrase}\0${rest.slice(0, hi)}`, known = phraseLeads.get(key);
    if (known !== void 0)
      return known;
    let n = phrase.length, a = alignSubstring(rest, 0, hi, phrase, () => !0), end = !a || a.start !== 0 || a.cost / 10 / n > PHRASE_MAX_COST || a.path.filter((o) => o.op === "match" && o.obsAt >= n - 2).length < 2 ? 0 : a.end;
    return phraseLeads.size >= 4096 && phraseLeads.clear(), phraseLeads.set(key, end), end;
  }, leadingPhrases = (text, list) => {
    let total = 0;
    for (let guard = 0; guard < 6 && total < text.length; guard++) {
      let rest = text.slice(total), cut = 0;
      for (let phrase of list) {
        let n = phrase.p.length;
        if (n < 2 || rest.length < 2)
          continue;
        let end = leadEnd(phrase.p, rest, Math.min(rest.length, Math.ceil(n * 1.6) + 4));
        end > cut && (cut = end);
      }
      if (!cut)
        break;
      total += cut;
    }
    return total;
  }, contiguousRunCost = (m, speech, conf) => {
    let refEnd = Math.min(index.phonemes.length, m.offset + Math.max(m.length, 0));
    if (refEnd <= 0 || !speech)
      return 1 / 0;
    let lo2 = ayahOrigin(Math.min(m.offset, refEnd - 1));
    for (let guard = 0; refEnd - lo2 < speech.length && guard < 30; guard++) {
      let prev = previousAyahOrigin(lo2);
      if (prev < 0 || prev >= lo2)
        break;
      lo2 = prev;
    }
    let a = alignSubstring(index.phonemes, lo2, refEnd, speech, isWordStart, {
      strictStart: !0,
      ...conf.length === speech.length ? { conf } : {}
    });
    return a ? a.cost : 1 / 0;
  }, assess = () => {
    let frames = posteriors, self2 = frames ? frames.nll(toIds([...observed]), observedFrames[0].start, observedFrames.at(-1).end + 1) : 0, scored = (frames ? locate().map((m) => ({ ...m, cost: posteriorCost(frames, m, self2), decodedCost: m.cost })) : locate()).map((m) => ({ m, score: m.cost - priorBonus(m) })).sort((a, b) => a.score - b.score || a.m.offset - b.m.offset), distinct = [];
    for (let c of scored)
      distinct.some((k) => sameLocation(k.m, c.m)) || distinct.push(c);
    let fitting = distinct.filter((c) => c.m.per <= maxPer && fitCost(c.m) <= maxCost), n = observed.length, required = 10 * Math.max(minSeparation, separationScale / n);
    if (passage) {
      let inPassage = (c) => lastWord(c.m) >= passage.from && firstWord(c.m) <= passage.to, best = fitting.find(inPassage);
      best && (fitting = fitting.filter((c) => inPassage(c) || Math.abs(c.score - best.score) >= required));
    }
    let decide = (pool, resolved = !1) => {
      let lead = (c) => Math.min(...pool.filter((o) => o !== c).map((o) => o.score - c.score), 1 / 0), top = pool[0], separated = top !== void 0 && (resolved || lead(top) >= required), terms = (c) => ({
        fit: Math.max(0, 1 - c.m.per / maxPer) * Math.max(0, 1 - fitCost(c.m) / maxCost),
        separation: Math.min(1, Math.max(0, 0.5 + lead(c) / (2 * required)))
      }), confidence = (c) => {
        let t = terms(c);
        return t.fit * t.separation;
      }, enough = n >= minPhonemes && top !== void 0 && lastWord(top.m) - firstWord(top.m) + 1 >= minWords && confidence(top) >= minLockConfidence, state = top ? separated ? enough ? "locked" : "acquiring" : "ambiguous" : "lost", candidates = (top ? separated ? [top] : pool.filter((c) => c.score - top.score < required) : []).map((c) => toCandidate(c.m, confidence(c))), event = {
        type: "position",
        v: 1,
        timeMs: lastFrame * (frameMs ?? 0),
        referenceVersion: index.version,
        expected: state === "locked" ? candidates[0].word : null,
        observed: candidates,
        state
      }, trace = (from) => ({
        shortlist: scored.map(({ m }) => ({
          span: toCandidate(m, 0).span,
          offset: m.offset,
          length: m.length,
          votes: m.votes,
          cost: normCost(m),
          per: m.per
        })),
        transition: { from, to: state },
        path: scored[0]?.m.path ?? null,
        decision: top ? { ...terms(top), leadEdits: lead(top) / 10, requiredEdits: required / 10 } : null
      });
      return { event, lock: state === "locked" ? top.m : null, trace, top: top && n >= minPhonemes && confidence(top) > 0 ? top.m : null, state };
    }, decision = decide(fitting);
    if (hyps) {
      let { resolved } = hyps.update(fitting.map((c) => ({ firstWord: firstWord(c.m), lastWord: lastWord(c.m), score: c.score })), required);
      if (decision.state === "ambiguous" && resolved && (decision = decide(fitting, !0)), decision.state === "ambiguous") {
        let shown = fitting.slice(0, hyps.retained.length || 1);
        decision.event.hypotheses = shown.map((c) => toCandidate(c.m, 0));
      }
      decision.state === "locked" && hyps.reset();
    }
    let ayahStart = decision.state === "locked" && index.words[firstWord(fitting[0].m)].word === 1;
    if (decision.state === "locked" && !everLocked && fitting.length > 1 && !ayahStart) {
      let speech = onsetSpeech();
      if (speech.text.length >= minPhonemes) {
        let costs = fitting.map((c) => contiguousRunCost(c.m, speech.text, speech.conf)), best = Math.min(...costs);
        if (costs[0] - best >= required) {
          let kept = fitting.filter((_, i) => costs[i] - best < required);
          kept.length && (decision = decide(kept));
        }
      }
    }
    return { event: decision.event, lock: decision.lock, trace: decision.trace, top: decision.top };
  }, marked = (event) => arm ? { ...event, spanHold: !0 } : event, wordOf = (r) => {
    let [lo2, hi] = [0, index.words.length - 1];
    for (; lo2 < hi; ) {
      let mid = lo2 + hi >> 1;
      refOrder(index.words[mid], r) < 0 ? lo2 = mid + 1 : hi = mid;
    }
    return lo2;
  }, settled = (event) => {
    if (!event.withdrawn && !event.previousWordSupport)
      return event;
    let { withdrawn: _, previousWordSupport: __, ...rest } = event;
    return rest;
  }, emit = (event, trace) => {
    let from = last?.state ?? null, out = marked(event);
    openingContest && pageLit(openingContest, out), last = out;
    let stamped = { ...out, speechMs: speechFrame * (frameMs ?? 0) };
    return options.trace ? { ...stamped, trace: trace(from) } : stamped;
  }, emitMatch = (event, trace, m) => emit(m ? { ...event, observed: event.observed.map((c) => withSupport(c, matchSupport(m, wordOf(c.word)))) } : event, trace), freeRun = (event) => ({ ...event, speechMs: speechFrame * (frameMs ?? 0), freeRun: !0 }), bare = (event) => {
    let { spanHold: _, timeMs: __, trace: ___, withdrawn: ____, previousWordSupport: _____, ...rest } = event;
    return JSON.stringify(rest, (key, value) => key === "support" ? void 0 : value);
  }, unchanged = (event) => !!last && bare(last) === bare(event), evaluate = (final) => {
    if (!observed)
      return [];
    let a = assessOutsidePhrases();
    if (a.lock && !everLocked && longestSpanAt(allSpans, lastWord(a.lock)) !== null && (arm = !0), unchanged(a.event) && !final)
      return [];
    a.lock && !final && (lockedOn = a.lock);
    let out = emitMatch(a.event, a.trace, a.lock);
    return noLostBeforeLock && !everLocked && out.state === "lost" && !final ? [{ ...out, state: "acquiring", ...out.trace && { trace: { ...out.trace, transition: { ...out.trace.transition, to: "acquiring" } } } }] : [out];
  }, quietTrace = (from, to2, shortlist = []) => ({
    shortlist,
    transition: { from, to: to2 },
    path: null,
    decision: null
  }), observeSpeech = (ph) => {
    if (ph.end <= previousPhoneEnd)
      return;
    let isBreath = previousPhoneEnd >= 0 && isPause(previousPhoneEnd, ph.start) && ph.conf < BREATH_CONFIDENCE;
    previousPhoneEnd = ph.end, isBreath || (speechFrame = ph.end + 1);
  }, observe = (ph) => {
    if (observeSpeech(ph), breath = heardEnd >= 0 && isPause(heardEnd, ph.start) && ph.conf < BREATH_CONFIDENCE, heardEnd = ph.end, observedFrames.push({ start: ph.start, end: ph.end }), observed += ph.p, observedConf.push(ph.conf), !everLocked) {
      raw += ph.p;
      for (let i = 0; i < ph.p.length; i++)
        rawConf.push(ph.conf);
    }
    lastFrame = Math.max(lastFrame, ph.end + 1), excursion && (excursion.phones += ph.p, excursion.phones.length > 480 && (excursion.phones = excursion.phones.slice(-480), excursion.trimmed = !0));
  }, keepLast = (n) => {
    let drop = observed.length - n;
    drop <= 0 || (observed = observed.slice(drop), observedConf = observedConf.slice(drop), observedFrames.splice(0, drop));
  }, hear = (p, state, cost) => {
    if (!phraseList.length)
      return null;
    heard += p, heardCost.push(cost), heardState.push(state), heard.length > HEARD && (heard = heard.slice(1), heardCost = heardCost.slice(1), heardState = heardState.slice(1));
    for (let phrase of phraseList) {
      let n = phrase.p.length, lo2 = Math.max(0, heard.length - Math.ceil(n * 1.6) - 4), a = alignSubstring(heard, lo2, heard.length, phrase.p, () => !0);
      if (!(!a || a.end < heard.length - 1 || a.cost / 10 / n > PHRASE_MAX_COST || a.path.filter((o) => o.op === "match" && o.obsAt >= n - 2).length < 2))
        return { name: phrase.name, length: heard.length - a.start };
    }
    return null;
  }, phraseInProgress = () => {
    for (let phrase of phraseList) {
      let n = phrase.p.length;
      for (let k = Math.min(n - 2, heard.length); k >= PHRASE_PREFIX; k--) {
        let a = alignSubstring(phrase.p, 0, n - 2, heard.slice(-k), (o) => o === 0, { strictStart: !0 });
        if (a && a.cost / 10 / k <= PHRASE_MAX_COST / 2)
          return !0;
      }
    }
    return !1;
  }, repeatInProgress = () => {
    for (let k = Math.min(MAX_REPEAT, observed.length >> 1); k >= RESTART_PREFIX; k--) {
      let a = alignSubstring(observed, 0, observed.length - k, observed.slice(-k), (o) => o === 0, { strictStart: !0 });
      if (a && a.cost / 10 / k <= REPEAT_MAX_COST)
        return !0;
    }
    return !1;
  }, assessOutsidePhrases = () => {
    let a = assess(), phraseJustEnded = phraseCut > 0 && observed.length - phraseCut < minPhonemes;
    if (!a.lock || !phraseList.length || !phraseJustEnded && !phraseInProgress() && !repeatInProgress())
      return a;
    let event = { ...a.event, state: "acquiring", expected: null };
    return { ...a, event, lock: null, top: null, trace: (from) => ({ ...a.trace(from), transition: { from, to: "acquiring" } }) };
  }, collapseRepeat = () => {
    for (let n = Math.min(MAX_REPEAT, observed.length >> 1); n >= MIN_REPEAT; n--) {
      let tail = observed.slice(-n), before = observed.slice(-2 * n, -n), a = alignSubstring(before, 0, n, tail, (o) => o === 0, { strictStart: !0 });
      if (a && a.end >= n - 1 && a.cost / 10 / n <= REPEAT_MAX_COST) {
        let at = observed.length - 2 * n, collapsed = observed.slice(0, at) + tail, conf = [...observedConf.slice(0, at), ...observedConf.slice(-n)], cost = (text, confidence) => Math.min(...fuzzyMatches(text, confidence).map((m) => m.cost));
        if (cost(observed, observedConf) <= cost(collapsed, conf))
          continue;
        observed = collapsed, observedConf = [...observedConf.slice(0, at), ...observedConf.slice(-n)], observedFrames.splice(at, n);
        return;
      }
    }
  }, forget = () => {
    heard = "", heardCost = [], heardState = [];
  }, dropLast = (n) => {
    let keep = Math.max(0, observed.length - n);
    observed = observed.slice(0, keep), observedConf = observedConf.slice(0, keep), observedFrames.length = keep;
  }, lockEntry = (m, heardAt) => {
    let w = index.words[lastWord(m)], inWord = m.path.filter((o) => o.op !== "ins" && m.offset + o.refAt >= w.start && m.offset + o.refAt < w.end), first = inWord[0], risky = !first || first.op !== "match";
    if (first?.op === "match") {
      let [at, before] = [heardAt(first.obsAt), heardAt(first.obsAt - 1)];
      risky = !!at && !!before && isPause(before.end, at.start) && at.conf < BREATH_CONFIDENCE;
    }
    let once = (refAt, r) => m.offset + refAt === w.start || index.phonemes[m.offset + refAt - 1] !== r, consonants2 = inWord.filter((o) => o.op === "match" && CONSONANTS.has(o.ref) && once(o.refAt, o.ref)).length, weak2 = !first;
    if (first) {
      let heard2 = 0;
      for (let k = m.path.indexOf(first); k >= 0 && heard2 < CONFIRM; k--) {
        let o = m.path[k];
        o.op !== "del" && heard2++, o.op !== "match" && (weak2 = !0);
      }
    }
    return { matches: inWord.filter((o) => o.op === "match").length, consonants: consonants2, weak: weak2 || risky };
  }, observedAt = (j) => observedFrames[j] ? { ...observedFrames[j], conf: observedConf[j] } : void 0, fitsElsewhere = (wi, heard2, misheard) => {
    if (!heard2)
      return !1;
    let fit = (start) => {
      let f = growingFit(index.phonemes, start, Math.min(index.phonemes.length, start + 2 * heard2.length + 2));
      for (let p of heard2)
        f.push(p);
      return f.cost();
    }, own = fit(index.words[wi].start);
    if (own === null || misheard && own === 0)
      return !1;
    let end = ayahEndOf(wi), last2 = end < index.words.length && index.words[end].surah === index.words[wi].surah ? spoken(end) : -1;
    last2 < 0 && (last2 = end - 1), boundedAt(index.words[wi].start) && (last2 = Math.min(last2, bounds.to));
    for (let k = wi + 1; k <= last2; k++) {
      if (index.words[k].end <= index.words[k].start)
        continue;
      let cost = fit(index.words[k].start);
      if (cost !== null && cost <= own)
        return !0;
    }
    return !1;
  }, heardIn = (m, wi) => {
    let w = index.words[wi], heard2 = "";
    for (let op of m.path)
      op.op === "del" || (op.op !== "ins" ? m.offset + op.refAt < w.start : !heard2) || (heard2 += op.op === "match" ? op.ref : op.obs);
    return heard2;
  }, lockWord = (m, heardAt) => {
    let last2 = lastWord(m), before = spokenStep(last2, -1);
    if ((consonantConfirm || rivalHold) && before >= firstWord(m) && !opensAyah(last2) && m.offset + m.length < index.words[last2].end) {
      let { matches, consonants: consonants2, weak: weak2 } = lockEntry(m, heardAt), length = index.words[last2].end - index.words[last2].start, heard2 = heardIn(m, last2);
      if (consonantConfirm && weak2 && consonants2 < Math.min(CONFIRM_CONSONANTS, consonantsOf2(last2)) && fitsElsewhere(last2, heard2, !1) || rivalHold && matches < Math.min(RIVAL_MATCHES, length) && fitsElsewhere(last2, heard2, !0))
        return before;
    }
    return last2;
  }, startLocal = (m, heardAt = observedAt, contest = !1) => {
    openingContest = null, rejudge = null;
    let entry = (consonantConfirm || rivalHold) && m.length > 0 ? lockEntry(m, heardAt) : { matches: 0, consonants: 0, weak: !1 };
    runWord = m.length > 0 ? lastWord(m) : index.wordAt(Math.max(0, m.offset - 1)), weakEntry = consonantConfirm && entry.weak, wordHeard = { word: runWord, heard: (consonantConfirm || rivalHold) && m.length > 0 ? heardIn(m, runWord) : "" };
    let support = /* @__PURE__ */ new Map();
    if (m.length > 0) {
      let from = contest ? firstWord(m) : Math.max(firstWord(m), spokenStep(runWord, -1));
      for (let wi = from; wi <= runWord; wi++) {
        let own = matchSupport(m, wi);
        own && support.set(wi, own);
      }
    }
    local = createLocalSearch(index, { offset: m.offset + m.length, origin: m.offset, edits: Math.round(m.per * m.length), wordMatches: entry.matches, consonantMatches: entry.consonants, support }, {
      countMatches: consonantConfirm || rivalHold,
      countConsonants: consonantConfirm || rivalHold,
      openingContest: contest,
      restartNoEntry,
      ...bounds && { passage: bounds.phonemes }
    }), weak = !1, pending = null, reacquiring = !1, holding2 = null, everLocked && (arm = !1), everLocked = !0, raw = "", rawConf = [], phraseLeads.clear(), onsetCut = 0, surahStart = !1, basmalaHeard = !1, fatihaNext = !1, takbirHeard = !1, afterBasmala = null, afterPhrase = !1, twin = null, keepLast(0);
  }, expectedFor = (word) => frozen ?? word, expectedWhileLost = () => frozen ?? steady, near = (m, offset) => {
    if (boundedAt(offset) && lastWord(m) > bounds.to)
      return !1;
    let a = index.words[lastWord(m)], b = index.words[index.wordAt(Math.max(0, offset - 1))];
    return a.surah === b.surah && Math.abs(a.ayah - b.ayah) <= NEAR_AYAHS;
  }, nearWord = (a, b) => a.surah === b.surah && Math.abs(a.ayah - b.ayah) <= NEAR_AYAHS, spokenStep = (wi, dir) => {
    if (wi < 0)
      return -1;
    for (let k = wi + dir; k >= 0 && k < index.words.length; k += dir)
      if (index.words[k].end > index.words[k].start)
        return k;
    return -1;
  }, destinationWords = (m) => {
    let groups = [], cur = null, lead = "";
    for (let op of m.path) {
      if (op.op === "ins") {
        cur ? cur.heard += op.obs : lead += op.obs;
        continue;
      }
      let wi = index.wordAt(Math.max(0, Math.min(index.phonemes.length - 1, m.offset + op.refAt)));
      (!cur || cur.wi !== wi) && (cur = { wi, heard: lead }, lead = "", groups.push(cur)), op.op === "match" ? cur.heard += op.ref : op.op === "sub" && (cur.heard += op.obs);
    }
    return lead && (groups.length ? groups[0].heard = lead + groups[0].heard : groups.push({ wi: -1, heard: lead })), groups.filter((g) => g.heard.length > 0 && g.wi >= 0).map((g) => ({
      destination: index.phonemes.slice(index.words[g.wi].start, index.words[g.wi].end),
      heard: g.heard
    }));
  }, anchorWordsFrom = (wi, n) => {
    let out = [];
    for (let k = wi; k < index.words.length && out.length < n; k++) {
      let w = index.words[k];
      w.end > w.start && out.push(index.phonemes.slice(w.start, w.end));
    }
    return out;
  }, relocationCommits = (m, anchorWi) => {
    let heard2 = destinationWords(m);
    if (heard2.length < minWords)
      return !1;
    let seeds = [anchorWi, spokenStep(anchorWi, -1), spokenStep(anchorWi, 1), spokenStep(spokenStep(anchorWi, 1), 1)].filter((i) => i >= 0), best = null;
    for (let seed of seeds) {
      let fit = relocationSupport(anchorWordsFrom(seed, heard2.length + 1), heard2, minSeparation, separationScale);
      fit && (!best || fit.total < best.total) && (best = fit);
    }
    return !!best && best.count >= minWords;
  }, beginHold = () => {
    twin && (twinSettled.add(spanId(twin.span)), twin = null), memorization && (frozen ??= steady);
    let anchor = refreshPositionSupport(settled(last));
    holding2 = anchor, local = null, weak = !1, pending = null, reacquiring = !0;
    let event = { ...anchor, hold: "start" };
    return options.trace ? { ...event, trace: quietTrace(anchor.state, "locked") } : event;
  }, lostEvent = (timeMs, trace) => emit({ type: "position", v: 1, timeMs, referenceVersion: index.version, expected: expectedWhileLost(), observed: [], state: "lost" }, trace), spoken = (wi) => {
    let k = wi;
    for (; k < index.words.length && index.words[k].end === index.words[k].start; )
      k++;
    return k;
  }, ayahStartOf = (wi) => {
    let k = wi, w = index.words[wi];
    for (; k > 0 && index.words[k - 1].surah === w.surah && index.words[k - 1].ayah === w.ayah; )
      k--;
    return k;
  }, ayahEndOf = (wi) => {
    let k = wi + 1, w = index.words[wi];
    for (; k < index.words.length && index.words[k].surah === w.surah && index.words[k].ayah === w.ayah; )
      k++;
    return k;
  }, phonesBetween = (from, to2) => from < 0 || to2 <= from || to2 > index.words.length ? "" : index.phonemes.slice(index.words[from].start, index.words[to2 - 1].end), skeleton = (from, to2) => {
    let s = "";
    for (let i = from; i < to2; i++)
      s += `${letterSkeleton(index.wordText?.[i] ?? "")}\0`;
    return s;
  }, beginExcursion = (fromWi, m) => {
    let destWi = firstWord(m);
    if (fromWi < 0 || destWi < 0 || excursion && destWi >= excursion.dest && destWi < excursion.dest + excursion.length)
      return;
    let at = lastWord(m), span = longestSpanAt(allSpans, destWi);
    if (span) {
      let dest = span.starts.find((st) => destWi >= st && destWi < st + span.length), home = span.starts.find((st) => fromWi >= st && fromWi < st + span.length);
      if (dest !== void 0 && home !== void 0 && dest !== home) {
        excursion = { home, dest, length: span.length, entry: Math.max(0, Math.min(span.length - 1, at - dest)), phones: "", trimmed: !1 };
        return;
      }
    }
    let homeLo = fromWi < index.words.length ? ayahEndOf(fromWi) : -1, destLo = destWi < index.words.length ? ayahStartOf(destWi) : -1;
    if (homeLo >= 0 && homeLo < index.words.length && destLo >= 0 && destLo !== homeLo) {
      let homeHi = ayahEndOf(homeLo), destHi = ayahEndOf(destLo), length = homeHi - homeLo;
      if (length > 0 && destHi - destLo === length && skeleton(homeLo, homeHi) === skeleton(destLo, destHi)) {
        excursion = { home: homeLo, dest: destLo, length, entry: Math.max(0, Math.min(length - 1, at - destLo)), phones: "", trimmed: !1 };
        return;
      }
    }
    excursion = null;
  }, finishExcursion = (destWi) => {
    let ex = excursion;
    if (!ex || ex.trimmed || destWi < 0 || destWi >= ex.dest && destWi < ex.dest + ex.length)
      return null;
    let cont = spoken(ex.home + ex.length);
    if (destWi < cont || destWi >= cont + 4)
      return null;
    let from = ex.entry, homeText = phonesBetween(ex.home + from, ex.home + ex.length), destText = phonesBetween(ex.dest + from, ex.dest + ex.length), homeFit = anchorFit(homeText, ex.phones), destCost = anchorFitCost(destText, ex.phones);
    if (!homeFit || destCost === null || homeFit.cost > destCost)
      return null;
    let end = ex.home + ex.length - 1, support = supportFromPath(homeFit.path, index.words[ex.home + from].start + homeFit.start, end), event = {
      type: "position",
      v: 1,
      timeMs: lastFrame * (frameMs ?? 0),
      referenceVersion: index.version,
      expected: expectedFor(ref2(ex.home)),
      observed: [withSupport({ word: ref2(end), span: { start: ref2(ex.home), end: ref2(end) }, confidence: 1, cost: 0, per: 0 }, support)],
      state: "locked",
      relocated: { from: ref2(ex.dest), to: ref2(ex.home) }
    };
    return emit(event, (fromState) => quietTrace(fromState, "locked"));
  }, takeJump = (fromWi, m) => {
    let closing = finishExcursion(firstWord(m));
    return closing ? (excursion = null, closing) : (beginExcursion(fromWi, m), null);
  }, considerTwin = (p, pos) => {
    let wi = index.wordAt(Math.max(0, pos.offset - 1)), outside = longestSpanAt(allSpans, wi) === null;
    if (!twin && !arm)
      return null;
    if (!twin) {
      if (outside)
        return arm = !1, null;
      let span2 = longestSpanAt(allSpans, wi);
      if (!span2 || twinSettled.has(spanId(span2)))
        return null;
      let memberStart = span2.starts.find((st) => wi >= st && wi < st + span2.length);
      if (memberStart === void 0)
        return null;
      let endWi = memberStart + span2.length;
      if (endWi >= index.words.length)
        return null;
      twin = { span: span2, memberStart, endPhone: index.words[endWi].start, buf: "" };
    }
    pos.offset <= twin.endPhone && pos.stepCost < 1 ? twin.buf = "" : (twin.buf += p, twin.buf.length > 96 && (twin.buf = twin.buf.slice(-96)));
    let span = twin.span, candidates = span.starts.map((st) => {
      let w = spoken(st + span.length), word2 = index.words[w];
      return { id: st, phonemes: word2 ? index.phonemes.slice(word2.start, word2.end) : "" };
    }), pick = continuationDecision(twin.buf, candidates, twin.memberStart, (n) => commitMargin(n, minSeparation, separationScale), maxCost);
    if (pick && (excursion = null), !pick && wi < twin.memberStart + twin.span.length + 4)
      return null;
    if (!pick) {
      let fromWi2 = twin.memberStart;
      twinSettled.add(spanId(twin.span)), twin = null, outside && (arm = !1);
      let word2 = ref2(wi);
      return emittedSinceLock = !0, emit({
        type: "position",
        v: 1,
        timeMs: lastFrame * (frameMs ?? 0),
        referenceVersion: index.version,
        expected: expectedFor(word2),
        observed: [withSupport({ word: word2, span: { start: ref2(index.wordAt(pos.origin)), end: word2 }, confidence: 1, cost: pos.recentCost, per: 0 }, local?.support(wi))],
        state: "locked",
        relocated: { from: ref2(fromWi2), to: ref2(fromWi2) }
      }, (from) => quietTrace(from, "locked"));
    }
    let fromWi = twin.memberStart, toWi = pick.id;
    twinSettled.add(spanId(span)), twin = null, outside && (arm = !1);
    let at = toWi === fromWi ? wi : spoken(toWi + span.length), origin = toWi === fromWi ? index.wordAt(pos.origin) : toWi, word = ref2(at), event = {
      type: "position",
      v: 1,
      timeMs: lastFrame * (frameMs ?? 0),
      referenceVersion: index.version,
      expected: expectedFor(word),
      observed: [withSupport({
        word,
        span: { start: ref2(origin), end: word },
        confidence: 1,
        cost: pos.recentCost,
        per: 0
      }, toWi === fromWi ? local?.support(wi) : pick.support)],
      state: "locked",
      relocated: { from: ref2(fromWi), to: ref2(toWi) }
    };
    if (emittedSinceLock = !0, toWi !== fromWi) {
      let dest = index.words[at];
      if (!dest)
        return null;
      stepCosts.length = 0, startLocal({ offset: dest.end, length: 0, cost: 0, per: 0, votes: 0, path: [] });
    }
    return emit(event, (from) => quietTrace(from, "locked"));
  }, opensAyah = (wi) => spoken(ayahStartOf(wi)) === wi, consonantsOf2 = (wi) => {
    let w = index.words[wi], n = 0;
    for (let k = w.start; k < w.end; k++)
      CONSONANTS.has(index.phonemes[k]) && (k === w.start || index.phonemes[k - 1] !== index.phonemes[k]) && n++;
    return n;
  }, unconfirmed = (wi, pos) => consonantConfirm && weakEntry && pos.consonantMatches < Math.min(CONFIRM_CONSONANTS, consonantsOf2(wi)) && wordHeard.word === wi && fitsElsewhere(wi, wordHeard.heard, !1), contested = (wi, pos) => rivalHold && pos.wordMatches < Math.min(RIVAL_MATCHES, index.words[wi].end - index.words[wi].start) && wordHeard.word === wi && fitsElsewhere(wi, wordHeard.heard, !0), localReportSupport = (wi) => {
    let support = local?.support(wi);
    if (support || !openingContest || wi < declaredFirst || wi > openingContest.shows)
      return support;
    let fit = fitAt(declaredOffset, openingContest.text);
    return fit ? supportFromPath(fit.path, fit.start, wi) : void 0;
  }, refreshedSupport = (candidate) => {
    if (!local || refOrder(candidate.span.start, ref2(index.wordAt(local.position().origin))) !== 0)
      return;
    let support = localReportSupport(wordOf(candidate.word));
    if (support && (support.matched !== candidate.support?.matched || support.covered !== candidate.support?.covered))
      return support;
  }, refreshPositionSupport = (event) => {
    if (event.state !== "locked")
      return event;
    let [candidate, ...others] = event.observed, support = refreshedSupport(candidate);
    return support ? { ...event, observed: [withSupport(candidate, support), ...others] } : event;
  }, localEvent = (shortlist) => {
    let pos = local.position(), at = index.wordAt(pos.offset - 1), shown = Math.min(at, openingContest ? openingContest.shows : 1 / 0), word = ref2(shown), length = pos.offset - pos.origin, per = length ? pos.edits / length : 0, confidence = Math.max(0, 1 - per / maxPer) * Math.max(0, 1 - pos.recentCost / maxCost), candidate = { word, span: { start: ref2(index.wordAt(pos.origin)), end: word }, confidence, cost: pos.recentCost, per }, prev = last.observed[0];
    if (last.state === "locked" && JSON.stringify([prev.word, prev.span.start]) === JSON.stringify([word, candidate.span.start]))
      return null;
    let newRun = JSON.stringify(prev.span.start) !== JSON.stringify(candidate.span.start);
    if ((weak || openingContest?.held) && newRun || newRun && stepCosts.length >= CONFIRM && stepCosts.slice(-CONFIRM).reduce((a, b) => a + b, 0) / CONFIRM > CONFIRM_COST)
      return null;
    at !== runWord && (runWord = at, weakEntry = consonantConfirm && (breath || pos.stepCost > 0 || stepCosts.some((c) => c > 0)));
    let later = !newRun && last.state === "locked" && shown === at && refOrder(word, prev.word) > 0, observed2 = candidate;
    if (later && !opensAyah(at) && pos.offset < index.words[at].end && (unconfirmed(at, pos) || contested(at, pos))) {
      let before = spokenStep(at, -1);
      if (before < 0 || refOrder(ref2(before), prev.word) <= 0 || pos.previousMatches < Math.min(ADVANCE_MATCHES, index.words[before].end - index.words[before].start))
        return null;
      observed2 = { ...candidate, word: ref2(before), span: { ...candidate.span, end: ref2(before) } };
    }
    let previousSupport = last.state === "locked" && !newRun && refOrder(observed2.word, prev.word) > 0 ? refreshedSupport(prev) : void 0, event = {
      type: "position",
      v: 1,
      timeMs: lastFrame * (frameMs ?? 0),
      referenceVersion: index.version,
      expected: expectedFor(observed2.word),
      observed: [withSupport(observed2, localReportSupport(wordOf(observed2.word)))],
      state: "locked",
      ...previousSupport && { previousWordSupport: { word: prev.word, support: previousSupport } }
    };
    return emittedSinceLock = !0, emit(event, (from) => quietTrace(from, "locked", shortlist));
  }, reacquire = () => {
    keepLast(WINDOW), phraseList.length && collapseRepeat();
    let a = assessOutsidePhrases();
    if (!a.lock && afterBasmala && afterBasmala.from.surah !== 1 && a.top) {
      let first = index.words[firstWord(a.top)];
      if (first.surah === afterBasmala.from.surah + 1 && first.ayah === 1) {
        a.lock = a.top;
        let c = toCandidate(a.top, a.event.observed[0]?.confidence ?? 0);
        a.event = { ...a.event, state: "locked", observed: [c], expected: c.word };
      }
    }
    if (a.lock) {
      let anchorWord = holding2?.observed[0]?.word, dest = a.event.observed[0]?.word, release = !!(holding2 && anchorWord && dest && !nearWord(anchorWord, dest)), anchorWi = anchorWord ? index.words.findIndex((w) => w.surah === anchorWord.surah && w.ayah === anchorWord.ayah && w.word === anchorWord.word) : -1;
      if (!(release && anchorWi >= 0 && !relocationCommits(a.lock, anchorWi))) {
        if (memorization && afterBasmala) {
          let first = index.words[firstWord(a.lock)];
          first.surah === afterBasmala.from.surah + 1 && first.ayah === 1 || (frozen ??= steady);
        }
        afterBasmala = null;
        let released = release ? [lostEvent(a.event.timeMs, (from) => quietTrace(from, "lost"))] : [], fromWi = anchorWi >= 0 ? anchorWi : -1, rebind = fromWi >= 0 ? takeJump(fromWi, a.lock) : null;
        return startLocal(a.lock), [...released, ...rebind ? [rebind] : [], emitMatch({ ...a.event, expected: expectedFor(a.event.observed[0].word) }, a.trace, a.lock)];
      }
    }
    if (afterBasmala && ++afterBasmala.held < WINDOW)
      return [];
    if (a.event.state === "lost" && keepLast(LOOKBACK), holding2)
      return unchanged(holding2) ? [] : [emit(holding2, (from) => quietTrace(from, "locked"))];
    let event = { ...a.event, expected: expectedWhileLost() };
    return unchanged(event) ? [] : [emit(event, a.trace)];
  }, follow = (evidence) => {
    let events = [];
    for (let ph of evidence.phonemes) {
      let onset = heardEnd >= 0 && isPause(heardEnd, ph.start);
      if (observe(ph), onset && (rejudge === "after" || openingContest?.held && declaredMove) && (openingContest?.held && (openingContest = null), rejudge = "on", opening = "", openingFrames = [], onsets = [], onsetFits = [], openingEnd = -1), openingContest) {
        let contest = openingContest, rival = hearContest(ph);
        if (openingContest || local?.endSupportHistory(), rival !== null) {
          local = null, weak = !1, pending = null, reacquiring = !0;
          let moved2 = rival >= 0 ? rivalLock(rival, contest) : null;
          if (moved2) {
            events.push(moved2);
            continue;
          }
        }
      }
      if (rejudge === "on" && local) {
        let moved2 = rejudgeOnset(ph);
        if (moved2) {
          events.push(moved2);
          continue;
        }
      }
      if (!local) {
        let heardPhrase2 = hear(ph.p, null, NaN);
        if (heardPhrase2) {
          forget(), dropLast(heardPhrase2.length), heardPhrase2.name === "basmala" && (surahStart = !0), heardPhrase2.name === "takbir" && (fatihaNext = !0);
          continue;
        }
        let positions = reacquire();
        events.push(...holding2 ? positions.map(freeRun) : positions);
        continue;
      }
      let before = local.save();
      if (local.step(ph.p), consonantConfirm || rivalHold) {
        let w = index.wordAt(Math.max(0, local.position().offset - 1));
        wordHeard = w === wordHeard.word ? { word: w, heard: wordHeard.heard + ph.p } : { word: w, heard: ph.p };
      }
      stepCosts.push(local.position().stepCost), stepCosts.length > CONFIRM && stepCosts.shift();
      let heardPhrase = hear(ph.p, before, local.position().stepCost);
      if (heardPhrase) {
        let from = heardCost.length - heardPhrase.length;
        if (heardCost.slice(from).reduce((a, b) => a + b, 0) / heardPhrase.length >= PHRASE_LOCAL_COST) {
          if (heardPhrase.name === "basmala") {
            afterBasmala = { from: last.observed[0].word, held: 0 }, memorization && (steady = last.expected), local = null, reacquiring = !0, surahStart = !0, forget(), keepLast(0);
            continue;
          }
          local.restore(heardState[from]), wordHeard = { word: -1, heard: "" }, heardPhrase.name === "takbir" && (fatihaNext = !0), afterPhrase = !0, forget(), keepLast(0);
          let e2 = localEvent([]);
          e2 && events.push(e2);
          continue;
        }
      }
      let pos = local.position(), relocated = considerTwin(ph.p, pos);
      if (relocated) {
        events.push(relocated);
        continue;
      }
      !weak && pos.recentCost > WEAK_COST ? (weak = !0, steady = expectedHistory[0] ?? last.expected) : weak && pos.recentCost <= WEAK_COST && (weak = !1, pending = null, afterPhrase = !1);
      let shortlist = [];
      if (!weak)
        keepLast(LOOKBACK);
      else {
        keepLast(WINDOW);
        let a = assessOutsidePhrases();
        if (options.trace && (shortlist = a.trace(null).shortlist), a.lock && !near(a.lock, pos.offset) ? pending = { m: a.lock, held: pending && sameLocation(pending.m, a.lock) ? pending.held + 1 : 1 } : pending = null, pending && pending.held >= (afterPhrase ? 1 : jumpPhonemes) && relocationCommits(pending.m, index.wordAt(Math.max(0, pos.offset - 1)))) {
          memorization && (frozen ??= steady);
          let fromWi = index.wordAt(Math.max(0, pos.offset - 1)), rebind = takeJump(fromWi, pending.m);
          rebind && events.push(rebind), startLocal(pending.m);
        } else if (!pending && a.event.state === "lost" && pos.recentCost > maxCost && observed.length >= LOST_AFTER) {
          events.push(freeRun(beginHold()));
          continue;
        }
      }
      let e = localEvent(shortlist);
      e && events.push(e), expectedHistory.push(last.expected), expectedHistory.length > WEAK_LAG && expectedHistory.shift();
    }
    return events;
  }, trimHistory = () => {
    phraseCut && (everLocked || (onsetCut += phraseCut), keepLast(observed.length - phraseCut), phraseCut = 0), basmalaHeard && (surahStart = !0), takbirHeard && (fatihaNext = !0);
    let keep = last?.state === "lost" ? LOOKBACK : MAX_HISTORY;
    observed.length <= keep || (keepLast(keep), observedFrames.length && posteriors?.dropBefore(observedFrames[0].start));
  }, evaluateSuffix = (fresh) => {
    let keep = Math.max(WINDOW, fresh);
    if (observed.length <= keep)
      return [];
    let saved = { observed, observedConf, frames: [...observedFrames] };
    keepLast(keep);
    let a = assessOutsidePhrases();
    return a.lock ? (lockedOn = a.lock, !everLocked && longestSpanAt(allSpans, lastWord(a.lock)) !== null && (arm = !0), [emitMatch(a.event, a.trace, a.lock)]) : (observed = saved.observed, observedConf = saved.observedConf, observedFrames.splice(0, observedFrames.length, ...saved.frames), []);
  }, acquire = (phonemes) => {
    trimHistory();
    for (let ph of phonemes) {
      observe(ph);
      let heardPhrase = hear(ph.p, null, NaN);
      heardPhrase && (forget(), phraseCut = observed.length, basmalaHeard ||= heardPhrase.name === "basmala", takbirHeard ||= heardPhrase.name === "takbir");
    }
    pushes++ > 0 && phraseList.length && collapseRepeat();
    let events = evaluate(!1);
    return lockedOn || events.push(...evaluateSuffix(phonemes.length)), lockedOn && (lockEvent = events.at(-1), startLocal(lockedOn), posteriors = null), events;
  }, endLocal = () => {
    let timeMs = lastFrame * (frameMs ?? 0);
    if (holding2)
      return holding2 = null, [freeRun(lostEvent(timeMs, (from) => quietTrace(from, "lost")))];
    let event = settled(local && !emittedSinceLock ? lockEvent : last), final = freeRun({ ...refreshPositionSupport(event), timeMs });
    return local && !emittedSinceLock ? [final.trace ? { ...final, trace: { ...final.trace, transition: { from: "locked", to: "locked" } } } : final] : [options.trace ? { ...final, trace: quietTrace(final.state, final.state) } : final];
  }, cell = [], cellAt = 0, declaredOffset = (() => {
    let p = options.passage?.from;
    if (!declaredStart || !p)
      return -1;
    let w = index.words.find((x) => x.surah === p.surah && x.ayah === p.ayah && x.word === p.word);
    return w && w.end > w.start ? w.start : -1;
  })(), openingPhrases = declaredOffset === fatihaAyah1 ? phraseList.filter((ph) => ph.name !== "basmala") : phraseList, longestPhrase = Math.max(0, ...openingPhrases.map((ph) => ph.p.length)), declaredAyah = (() => {
    let p = options.passage?.from;
    return declaredOffset < 0 || !p ? -1 : index.words.find((x) => x.surah === p.surah && x.ayah === p.ayah && x.end > x.start)?.start ?? -1;
  })(), declaredFirst = declaredOffset < 0 ? -1 : index.wordAt(declaredOffset), declaredFloor = declaredFirst < 0 ? DECLARED_MIN : Math.max(CONFIRM, Math.min(DECLARED_MIN, index.words[declaredFirst].end - index.words[declaredFirst].start)), openingContest = null, rejudge = null, moved = { start: -1, word: -1 }, hearContest = (ph) => {
    let c = openingContest;
    c.text += ph.p;
    for (let i = 0; i < ph.p.length; i++)
      c.frames.push({ start: ph.start, end: ph.end, conf: ph.conf });
    let n = c.text.length, grow = (fit, bar = 1 / 0) => {
      for (let cost2 = fit.cost(); fit.heard < n; cost2 = fit.cost()) {
        if (cost2 === null || cost2 >= bar)
          return cost2;
        fit.push(c.text[fit.heard]);
      }
      return fit.cost();
    }, cost = grow(c.fits.declared), fails = cost === null || cost / 10 / n > CONFIRM_COST, rival = fails ? declaredMove ? rivalAhead(c.fits, grow, Math.min(cost ?? 1 / 0, CONFIRM_COST * 10 * n + minSeparation * 10), c.text) : -1 : rivalAhead(c.fits, grow, cost, c.text);
    if (c.held = rival === HELD2, c.held)
      return null;
    if (fails || rival >= 0)
      return openingContest = null, declaredMove && rival >= 0 && nearDeclared(rival) ? rival : -1;
    let shared = n >= FIT_REACH ? 1 / 0 : contestLimit(c.fits, grow, cost, c.text, -1);
    return shared === 1 / 0 ? openingContest = null : c.shows = Math.max(c.shows, declaredWord(shared - 1)), null;
  }, reachEnd = (offset) => Math.min(index.phonemes.length, offset + FIT_REACH), writtenAs = (wi) => index.wordText?.[wi]?.replace(/[\u0640\u0653\u06D6-\u06ED]/g, "").replace(/\u0670/g, "\u0627"), soundsOf = (wi) => index.phonemes.slice(index.words[wi].start, index.words[wi].end), sharedWords = /* @__PURE__ */ new Map(), sharedWith = (offset) => {
    let n = sharedWords.get(offset);
    if (n !== void 0)
      return n;
    let reach = reachEnd(declaredOffset);
    n = 0;
    for (let a = declaredFirst, b = index.wordAt(offset); a >= 0 && b >= 0 && index.words[a].start < reach; a = spokenStep(a, 1), b = spokenStep(b, 1)) {
      let text = writtenAs(a);
      if ((text === void 0 || text !== writtenAs(b)) && soundsOf(a) !== soundsOf(b))
        break;
      n++;
    }
    let ours = "", theirs = "";
    for (let a = declaredFirst, b = index.wordAt(offset), k = 0; a >= 0 && index.words[a].start < reach; ) {
      if (ours.length <= theirs.length)
        ours += soundsOf(a), a = spokenStep(a, 1), k++;
      else if (b >= 0)
        theirs += soundsOf(b), b = spokenStep(b, 1);
      else
        break;
      let length = Math.min(ours.length, theirs.length);
      if (ours.slice(0, length) !== theirs.slice(0, length))
        break;
      ours.length === theirs.length && (n = Math.max(n, k));
    }
    return sharedWords.set(offset, n), n;
  }, declaredWord = (k) => {
    let wi = declaredFirst;
    for (let i = 0; i < k && spokenStep(wi, 1) >= 0; i++)
      wi = spokenStep(wi, 1);
    return wi;
  }, contestLimit = (fits, grow, cost, text, floor) => {
    let bar = cost + DISTINCT, fewest = 1 / 0, inPlay = (start, shared) => {
      if (start === declaredAyah || shared >= fewest)
        return !1;
      let rival = grow(rivalFit(fits, start), bar);
      return rival === null || rival >= bar ? !1 : (fewest = shared, fewest <= floor);
    };
    for (let { start } of fitBounds(index.phonemes, ayahOpenings(index), reachEnd, text, bar))
      if (inPlay(start, sharedWith(start)))
        return fewest;
    for (let start of leadStarts)
      if (inPlay(start, 0))
        return fewest;
    return fewest;
  }, rivalFit = (fits, start) => {
    let fit = fits.rivals.get(start);
    return fit || fits.rivals.set(start, fit = growingFit(index.phonemes, start, reachEnd(start))), fit;
  }, leadTail = (() => {
    if (declaredFirst < 0)
      return null;
    let d = index.words[declaredFirst], from = declaredFirst, ayahs = 0, ayah = `${d.surah}:${d.ayah}`;
    for (let wi = declaredFirst - 1; wi >= 0; wi--) {
      let w = index.words[wi];
      if (w.end <= w.start)
        continue;
      let at = `${w.surah}:${w.ayah}`;
      if (at !== ayah && ++ayahs > LEAD_AYAHS)
        break;
      ayah = at, from = wi;
    }
    return { from, to: declaredFirst };
  })(), leadStarts = [];
  if (declaredLeadIn && leadTail)
    for (let wi = leadTail.from; wi < leadTail.to; wi++)
      index.words[wi].end > index.words[wi].start && !opensAyah(wi) && leadStarts.push(index.words[wi].start);
  let nearEnd = (() => {
    let to2 = options.passage?.to;
    if (!declaredMove || !to2)
      return -1;
    let end = index.words.findIndex((w) => w.surah === to2.surah && w.ayah === to2.ayah && w.word === to2.word);
    if (end < 0)
      return -1;
    for (; end + 1 < index.words.length && index.words[end + 1].surah === to2.surah && index.words[end + 1].ayah <= to2.ayah + NEAR_AYAHS; )
      end++;
    return end;
  })(), nearDeclared = (offset) => {
    let wi = index.wordAt(offset);
    return !!leadTail && wi >= leadTail.from && wi <= nearEnd;
  }, rivalAhead = (fits, grow, cost, text) => {
    let bar = cost - minSeparation * 10;
    if (bar <= 0)
      return -1;
    let found = -1, near2 = [], ahead = (start) => {
      if (start === declaredAyah)
        return !1;
      let rival = grow(rivalFit(fits, start), bar);
      return rival === null || rival >= bar ? !1 : declaredMove ? (found < 0 && (found = start), nearDeclared(start) && near2.push({ start, cost: rival }), !1) : !0;
    };
    for (let { start } of fitBounds(index.phonemes, ayahOpenings(index), reachEnd, text, bar))
      if (ahead(start))
        return start;
    for (let start of leadStarts)
      if (ahead(start))
        return start;
    if (!near2.length)
      return found;
    let best = Math.min(...near2.map((r) => r.cost)), alike = near2.filter((r) => r.cost < best + DISTINCT).map((r) => r.start);
    if (alike.length === 1)
      return alike[0];
    if (text.length < FIT_REACH)
      return HELD2;
    let before = alike.filter((start) => start < declaredOffset);
    return before.length ? Math.max(...before) : Math.min(...alike);
  }, opening = "", openingFrames = [], onsets = [], onsetFits = [], openingEnd = -1, fitAt = (offset, text) => alignSubstring(index.phonemes, offset, reachEnd(offset), text, (o) => o === offset, { strictStart: !0 }), declaredLock = () => {
    for (let k = 0; k < onsets.length; k++) {
      let said = opening.slice(onsets[k]), cut = leadingPhrases(said, openingPhrases), text = said.slice(cut), n = text.length;
      if (n < declaredFloor || n > WINDOW)
        continue;
      let fits = onsetFits[k];
      (!fits || fits.cut !== cut) && (fits = onsetFits[k] = {
        cut,
        rivals: /* @__PURE__ */ new Map(),
        declared: growingFit(index.phonemes, declaredOffset, reachEnd(declaredOffset)),
        phrases: openingPhrases.map((phrase) => growingFit(phrase.p, 0, phrase.p.length))
      });
      let grow = (fit, bar = 1 / 0) => {
        for (let c = fit.cost(); fit.heard < n; c = fit.cost()) {
          if (c === null || c >= bar)
            return c;
          fit.push(text[fit.heard]);
        }
        return fit.cost();
      };
      if (k + 1 < onsets.length && fits.other === void 0) {
        let before = text.slice(0, Math.max(0, onsets[k + 1] - onsets[k] - cut)), lead = growingFit(index.phonemes, declaredOffset, reachEnd(declaredOffset));
        for (let p of before)
          lead.push(p);
        let c = lead.cost();
        fits.other = before.length >= DECLARED_MIN && (c === null || c / 10 / before.length > CONFIRM_COST);
      }
      if (fits.other)
        continue;
      let cost = grow(fits.declared);
      if (cost === null || cost / 10 / n > CONFIRM_COST || fits.phrases.some((fit) => {
        let b = grow(fit);
        return b !== null && b <= cost;
      }))
        continue;
      let a = fitAt(declaredOffset, text);
      if (!a || a.start !== declaredOffset || a.per > maxPer)
        continue;
      let shared = contestLimit(fits, grow, cost, text, 0);
      if (shared === 0)
        continue;
      let contest = shared === 1 / 0 ? null : { fits, text, frames: openingFrames.slice(onsets[k] + cut), shows: declaredWord(shared - 1), lit: /* @__PURE__ */ new Set(), held: !1 };
      return { m: { offset: a.start, length: a.end - a.start, cost: a.cost, per: a.per, votes: 0, path: a.path }, n, base: onsets[k] + cut, contest };
    }
    return null;
  }, hearOpening = (ph) => {
    if ((openingEnd < 0 || isPause(openingEnd, ph.start)) && (onsets.push(opening.length), onsetFits.push(void 0)), openingEnd = ph.end, !onsets.length)
      return;
    opening += ph.p;
    for (let i = 0; i < ph.p.length; i++)
      openingFrames.push({ start: ph.start, end: ph.end, conf: ph.conf });
    for (; onsets.length && opening.length - onsets[0] > WINDOW + longestPhrase; )
      onsets.shift(), onsetFits.shift();
    let keep = onsets[0] ?? opening.length;
    keep > 0 && (opening = opening.slice(keep), openingFrames = openingFrames.slice(keep), onsets = onsets.map((o) => o - keep));
  }, openingLock = ({ m, n, base, contest }, midTake = !1) => {
    let heardAt = (j) => openingFrames[base + j], word = lockWord(m, heardAt);
    word > declaredFirst && word === lastWord(m) && lockEntry(m, heardAt).matches < ADVANCE_MATCHES && spokenStep(word, -1) >= firstWord(m) && (word = spokenStep(word, -1));
    let shown = contest ? Math.min(word, contest.shows) : word, end = ref2(shown), cost = m.cost / 10 / n, confidence = Math.max(0, 1 - m.per / maxPer) * Math.max(0, 1 - cost / maxCost), event = {
      type: "position",
      v: 1,
      timeMs: lastFrame * (frameMs ?? 0),
      referenceVersion: index.version,
      expected: expectedFor(end),
      observed: [withSupport({ word: end, span: { start: ref2(firstWord(m)), end }, confidence, cost, per: m.per }, matchSupport(m, shown))],
      state: "locked"
    };
    longestSpanAt(allSpans, lastWord(m)) !== null && (arm = !0), hyps?.reset();
    let out = emit(event, (from) => quietTrace(from, "locked"));
    return lockEvent = out, startLocal(m, heardAt, contest !== null), openingContest = contest, contest && pageLit(contest, out), midTake || (heardEnd = openingEnd, posteriors = null), cell = [], opening = "", openingFrames = [], onsets = [], onsetFits = [], out;
  }, rivalLock = (offset, contest) => {
    let { text, frames } = contest, a = fitAt(offset, text);
    if (!a || a.start !== offset || a.per > maxPer)
      return null;
    let m = { offset: a.start, length: a.end - a.start, cost: a.cost, per: a.per, votes: 0, path: a.path }, heardAt = (j) => frames[j], word = lockWord(m, heardAt), end = ref2(word), cost = m.cost / 10 / text.length, confidence = Math.max(0, 1 - m.per / maxPer) * Math.max(0, 1 - cost / maxCost), withdrawn = [];
    for (let wi of [...contest.lit].sort((a2, b) => a2 - b))
      wi >= firstWord(m) && wi <= word || withdrawn.push(ref2(wi));
    let event = {
      type: "position",
      v: 1,
      timeMs: lastFrame * (frameMs ?? 0),
      referenceVersion: index.version,
      expected: expectedFor(end),
      observed: [withSupport({ word: end, span: { start: ref2(firstWord(m)), end }, confidence, cost, per: m.per }, matchSupport(m, word))],
      state: "locked",
      ...withdrawn.length && { withdrawn }
    }, out = emit(event, (from) => quietTrace(from, "locked"));
    return lockEvent = out, forget(), startLocal(m, heardAt), rejudge = "after", moved = { start: firstWord(m), word }, out;
  }, rejudgeOnset = (ph) => {
    hearOpening(ph);
    let lock = declaredLock();
    if (!lock && opening.length <= WINDOW)
      return null;
    rejudge = null;
    let shown = last?.state === "locked" ? last.observed[0] : void 0, covers = !!shown && wordOf(shown.span.start) <= declaredFirst && wordOf(shown.word) >= declaredFirst, readOn = !!shown && wordOf(shown.span.start) === moved.start && wordOf(shown.word) > moved.word;
    return lock && !covers && !readOn ? (local = null, weak = !1, pending = null, openingLock(lock, !0)) : (opening = "", openingFrames = [], onsets = [], onsetFits = [], null);
  };
  function pageLit(contest, event) {
    let c = event.state === "locked" ? event.observed[0] : void 0;
    if (c)
      for (let wi = wordOf(c.span.start); wi >= 0 && wi <= wordOf(c.word); wi = spokenStep(wi, 1))
        contest.lit.add(wi);
  }
  let stamp = (events) => {
    if (!events.length || frameMs === null || audioFrame === void 0)
      return events;
    let audioMs = audioFrame * frameMs;
    return events.map((event) => event.type === "position" ? { ...event, audioMs } : event);
  };
  return {
    push: (evidence) => stamp(pushPhonemes(evidence)),
    end: () => stamp(endTake())
  };
  function pushPhonemes(evidence) {
    if (validate(evidence), frameMs = evidence.frameMs, evidence.decodedTo !== void 0 && (audioFrame = Math.max(audioFrame ?? 0, evidence.decodedTo)), evidence.posteriors ? withPosteriors = !0 : decodedOnly = !0, local || reacquiring)
      return follow(evidence);
    evidence.posteriors && (posteriors ??= new PosteriorFrames(index.tokens.size)).append(evidence.posteriors);
    let opens = declaredOffset >= 0 && !everLocked, events = [], phs = evidence.phonemes;
    for (let i = 0; i < phs.length; i++) {
      if (options.acquireMs) {
        let at = Math.floor(phs[i].start * frameMs / options.acquireMs);
        for (; at > cellAt && !local; )
          events.push(...acquire(cell)), cell = [], cellAt++;
        if (local)
          return [...events, ...follow({ ...evidence, phonemes: phs.slice(i), posteriors: void 0 })];
      }
      if (opens && !everLocked) {
        observeSpeech(phs[i]), hearOpening(phs[i]);
        let lock = declaredLock();
        if (lock) {
          lastFrame = Math.max(lastFrame, phs[i].end + 1);
          let event = openingLock(lock);
          return [...events, event, ...follow({ ...evidence, phonemes: phs.slice(i + 1), posteriors: void 0 })];
        }
      }
      options.acquireMs && cell.push(phs[i]);
    }
    if (!options.acquireMs)
      return acquire(evidence.phonemes);
    let complete = evidence.decodedTo === void 0 ? 0 : Math.floor(evidence.decodedTo * frameMs / options.acquireMs);
    for (; complete > cellAt && !local; )
      events.push(...acquire(cell)), cell = [], cellAt++;
    return events;
  }
  function endTake() {
    if (!local && !reacquiring) {
      let events = cell.length ? acquire(cell) : [];
      return cell = [], [...events, ...local ? endLocal() : evaluate(!0).map(freeRun)];
    }
    return endLocal();
  }
}

// node_modules/@tilawa/core/dist/engine/checker-lexical.js
function isConsonant(ch) {
  return CONSONANTS.has(ch);
}
function isHeldCode(c) {
  return c === 257 || c === 299 || c === 363 || c === 331 || c === 625;
}
function isGhunnaDoubledCode(c) {
  return c === 1606 || c === 1605;
}
function form(s) {
  let n = s.length;
  if (n < 2)
    return s;
  let needs = !1;
  for (let i = 0; i < n; ) {
    let c = s.charCodeAt(i), j = i + 1;
    for (; j < n && s.charCodeAt(j) === c; )
      j++;
    let run = j - i;
    if (run >= 2 && (isHeldCode(c) || run >= 3 && isGhunnaDoubledCode(c))) {
      needs = !0;
      break;
    }
    i = j;
  }
  if (!needs)
    return s;
  let out = "";
  for (let i = 0; i < n; ) {
    let c = s.charCodeAt(i), j = i + 1;
    for (; j < n && s.charCodeAt(j) === c; )
      j++;
    let run = j - i, keep = isHeldCode(c) ? 1 : isGhunnaDoubledCode(c) && run >= 3 ? 2 : run;
    keep === run ? out += s.slice(i, j) : out += keep === 1 ? s[i] : s[i] + s[i], i = j;
  }
  return out;
}
function norm(s) {
  return form(s);
}
function consonantsOf(s) {
  let out = "";
  for (let i = 0; i < s.length; i++)
    isConsonant(s[i]) && (out += s[i]);
  return out;
}
var END = 4;
function residual(a, b) {
  let i = 0;
  for (; i < a.length && i < b.length && a[i] === b[i]; )
    i++;
  let sa = a.slice(i), sb = b.slice(i);
  return !i || sa.length > END || sb.length > END || i <= sa.length || i <= sb.length ? null : { stem: a.slice(0, i), sa, sb };
}
function endSegment(sa, sb) {
  let ca = consonantsOf(sa), cb = consonantsOf(sb);
  return ca.length === 0 == (cb.length === 0) ? null : ca || cb;
}
function endingCost(stem, sa, sb) {
  let ref2 = stem + sa, base = stem.length, n = sa.length, m = sb.length, row = new Float64Array(m + 1);
  for (let j = 1; j <= m; j++)
    row[j] = row[j - 1] + insertionCost(ref2, base, sb[j - 1], ref2.length);
  for (let i = 1; i <= n; i++) {
    let next = new Float64Array(m + 1);
    next[0] = row[0] + deletionCost(ref2, base + i - 1);
    for (let j = 1; j <= m; j++)
      next[j] = Math.min(row[j - 1] + subCost(sa[i - 1], sb[j - 1]), row[j] + deletionCost(ref2, base + i - 1), next[j - 1] + insertionCost(ref2, base + i, sb[j - 1], ref2.length));
    row = next;
  }
  return row[m];
}
function hardConsonantEdits(expected, observed) {
  let a = form(expected), b = form(observed), consonants2 = (s) => {
    let out = [], run = -1;
    for (let i = 0; i < s.length; i++)
      CONSONANTS.has(s[i]) && ((!i || s[i - 1] !== s[i]) && run++, out.push({ at: i, run }));
    return out;
  }, r = consonants2(a), o = consonants2(b), width = o.length + 1, cell = (i, j, state) => (i * width + j) * 5 + state, cost = new Float64Array((r.length + 1) * width * 5).fill(1 / 0), closed = new Float64Array(cost.length).fill(1 / 0);
  cost[0] = closed[0] = 0;
  for (let i = 0; i <= r.length; i++)
    for (let j = 0; j <= o.length; j++)
      for (let state = 0; state < 5; state++) {
        let from = cell(i, j, state);
        if (!Number.isFinite(cost[from]))
          continue;
        let step = (di, dj, charge) => {
          let activeR = state === 1 || state >= 3, activeO = state === 2 || state >= 3, joined = state === 4;
          charge >= 10 && (di && (activeR = !0), dj && (activeO = !0), di && dj && (joined = !0));
          let ni = i + di, nj = j + dj, keepR = activeR && ni < r.length && r[ni].run === r[i]?.run, keepO = activeO && nj < o.length && o[nj].run === o[j]?.run, finished = joined ? +(!keepR && !keepO) : Number(activeR && !keepR) + Number(activeO && !keepO), to2 = cell(ni, nj, keepR && keepO ? joined ? 4 : 3 : keepR ? 1 : keepO ? 2 : 0), c = cost[from] + charge, h = closed[from] + finished;
          (c < cost[to2] || c === cost[to2] && h < closed[to2]) && (cost[to2] = c, closed[to2] = h);
        };
        i < r.length && j < o.length && step(1, 1, subCost(a[r[i].at], b[o[j].at])), i < r.length && step(1, 0, deletionCost(a, r[i].at)), j < o.length && step(0, 1, insertionCost(a, r[i]?.at ?? a.length, b[o[j].at]));
      }
  return closed[cell(r.length, o.length, 0)];
}
var N_ENDINGS = ["\u016B", "\u012B", "\u0101", "ay"], VERB_PREFIXES = ["\u064A", "\u062A", "\u0646", "\u0621"], VERB_PROCLITICS = ["", "\u0648a", "\u0641a", "\u0644a", "\u0644i", "\u0633a", "\u0648a\u0644a", "\u0641a\u0644a", "\u0648a\u0633a", "\u0641a\u0633a"], PROCLITICS = [
  "\u0644",
  "\u0621a\u0644",
  "\u0648a",
  "\u0641a",
  "\u0628i",
  "\u0644i",
  "\u0643a",
  "\u0648a\u0644",
  "\u0641a\u0644",
  "\u0628i\u0644",
  "\u0644i\u0644",
  "\u0643a\u0644",
  "\u0648a\u0621a\u0644",
  "\u0641a\u0621a\u0644",
  "\u0648a\u0628i",
  "\u0641a\u0628i",
  "\u0648a\u0644i",
  "\u0641a\u0644i",
  "\u0648a\u0628i\u0644",
  "\u0641a\u0628i\u0644",
  "\u0648a\u0644i\u0644",
  "\u0641a\u0644i\u0644"
], RE_N_ENDING = /^(.*?)(ū|ī|ā|aي)\u0646([aiu])?$/;
function endingKind(raw) {
  return raw === "a\u064A" ? "ay" : raw;
}
function expectedTrailVowel(kind) {
  return kind === "\u016B" || kind === "\u012B" ? "a" : "i";
}
function matchEnding(s) {
  let m = RE_N_ENDING.exec(s);
  if (!m)
    return null;
  let kind = endingKind(m[2]);
  return m[3] && m[3] !== expectedTrailVowel(kind) ? null : { stem: m[1], kind, trail: !!m[3] };
}
function renderEnding(kind, trail) {
  let core = kind === "ay" ? "a\u064A" : kind;
  return trail ? `${core}\u0646${expectedTrailVowel(kind)}` : `${core}\u0646`;
}
function stripTrailVowel(s) {
  if (!s.length)
    return s;
  let last = s[s.length - 1];
  return last === "a" || last === "i" || last === "u" ? s.slice(0, -1) : s;
}
var cache3 = /* @__PURE__ */ new WeakMap();
function build(index) {
  let words = index.words, phonemes = index.phonemes, wordForms = index.wordForms, isolatedWordForms = index.isolatedWordForms, proclitics = PROCLITICS, word = (wi) => phonemes.slice(words[wi].start, words[wi].end), formsOf = (wi) => {
    let w = words[wi], out = [], add = (raw) => {
      if (!raw)
        return;
      let f = form(raw);
      f && out.indexOf(f) < 0 && out.push(f);
    };
    add(phonemes.slice(w.start, w.end));
    let wf = wordForms?.[wi];
    if (wf)
      for (let i = 0; i < wf.length; i++)
        add(wf[i]);
    return out;
  }, wordNormsOf = (wi, includeIso = !1) => {
    let own = formsOf(wi), out = [];
    for (let i = 0; i < own.length; i++) {
      let n = norm(own[i]);
      n && out.indexOf(n) < 0 && out.push(n);
    }
    if (includeIso) {
      let iso = norm(isolatedWordForms?.[wi] ?? "");
      iso && out.indexOf(iso) < 0 && out.push(iso);
    }
    return out;
  }, attestedCache = null, attestedBareCache = null, attestedWordsBareCache = null, stemCache = null, skelCache2 = null, altCache = null, caseSwapCache = /* @__PURE__ */ new Map(), prefixSwapCache = /* @__PURE__ */ new Map(), getAttested = () => {
    if (attestedCache)
      return attestedCache;
    let seenRaw = /* @__PURE__ */ new Set(), attested = /* @__PURE__ */ new Set();
    for (let i = 0; i < words.length; i++) {
      let w = words[i];
      if (w.end > w.start) {
        let s = phonemes.slice(w.start, w.end);
        if (!seenRaw.has(s)) {
          seenRaw.add(s);
          let f = form(s);
          f && attested.add(f);
        }
      }
      let wf = wordForms?.[i];
      if (wf)
        for (let j = 0; j < wf.length; j++) {
          let raw = wf[j];
          if (raw && !seenRaw.has(raw)) {
            seenRaw.add(raw);
            let f = form(raw);
            f && attested.add(f);
          }
        }
    }
    return attestedCache = attested, attested;
  }, getStemTables = () => {
    if (stemCache)
      return stemCache;
    let attested = getAttested(), rawByForm = /* @__PURE__ */ new Map(), seenRaw = /* @__PURE__ */ new Set();
    if (wordForms)
      for (let i = 0; i < wordForms.length; i++) {
        let list = wordForms[i];
        for (let j = 0; j < list.length; j++) {
          let raw = list[j];
          if (!raw || seenRaw.has(raw))
            continue;
          seenRaw.add(raw);
          let key = form(raw), have = rawByForm.get(key);
          have ? have.push(raw) : rawByForm.set(key, [raw]);
        }
      }
    let byStem = /* @__PURE__ */ new Map();
    for (let f of attested)
      for (let n = 0; n <= END && n < f.length; n++) {
        let stem = f.slice(0, f.length - n);
        if (stem.length <= n)
          continue;
        let list = byStem.get(stem);
        list ? list.push(f) : byStem.set(stem, [f]);
      }
    return stemCache = { byStem, rawByForm }, stemCache;
  }, getBySkel = () => {
    if (skelCache2)
      return skelCache2;
    let bySkel = /* @__PURE__ */ new Map(), seenNorm = /* @__PURE__ */ new Set();
    for (let f of getAttested()) {
      let n = norm(f);
      if (!n || seenNorm.has(n))
        continue;
      seenNorm.add(n);
      let sk = consonantsOf(n);
      if (sk.length < 2)
        continue;
      let have = bySkel.get(sk);
      have ? have.push(n) : bySkel.set(sk, [n]);
    }
    return skelCache2 = bySkel, bySkel;
  }, boundary = (text, before) => text.length ? before ? text[text.length - 1] : text[0] : void 0, contextKey = (before, after) => `${before ?? "^"}|${after ?? "$"}`, getAltTables = () => {
    if (altCache)
      return altCache;
    let isolated = /* @__PURE__ */ new Set();
    if (isolatedWordForms) {
      let seenIso = /* @__PURE__ */ new Set();
      for (let i = 0; i < isolatedWordForms.length; i++) {
        let raw = isolatedWordForms[i];
        if (!raw || seenIso.has(raw))
          continue;
        seenIso.add(raw);
        let f = form(raw);
        f && isolated.add(f);
      }
    }
    let connected = /* @__PURE__ */ new Map(), formMemo = /* @__PURE__ */ new Map(), nWords = words.length;
    for (let wi = 0; wi < nWords; wi++) {
      let w = words[wi];
      if (w.start === w.end)
        continue;
      let prevIdx = wi - 1;
      for (; prevIdx >= 0 && words[prevIdx].surah === w.surah && words[prevIdx].ayah === w.ayah && words[prevIdx].start === words[prevIdx].end; )
        prevIdx--;
      let before = prevIdx >= 0 && words[prevIdx].surah === w.surah && words[prevIdx].ayah === w.ayah ? phonemes[words[prevIdx].end - 1] : void 0, nextIdx = wi + 1;
      for (; nextIdx < nWords && words[nextIdx].surah === w.surah && words[nextIdx].ayah === w.ayah && words[nextIdx].start === words[nextIdx].end; )
        nextIdx++;
      let after = nextIdx < nWords && words[nextIdx].surah === w.surah && words[nextIdx].ayah === w.ayah ? phonemes[words[nextIdx].start] : void 0, key = `${before ?? "^"}|${after ?? "$"}`, raw = phonemes.slice(w.start, w.end), text = formMemo.get(raw);
      text === void 0 && (text = form(raw), formMemo.set(raw, text));
      let contexts = connected.get(text);
      contexts || (contexts = /* @__PURE__ */ new Set(), connected.set(text, contexts)), contexts.add(key);
    }
    return altCache = { isolated, connected }, altCache;
  }, matches = (wi, heard) => formsOf(wi).includes(form(heard)), tajweedVariants = (own) => {
    let out = new Set(own);
    for (let f of own)
      (f.includes("\u014B") || f.includes("\u0271")) && (out.add(f.replace(/[ŋɱ]/g, "\u0646")), f.includes("\u0271") && out.add(f.replace(/ŋ/g, "\u0646").replace(/ɱ/g, "\u0645")));
    return [...out];
  }, ending = (wi, heardRaw) => {
    let heard = form(heardRaw), own = formsOf(wi);
    if (!heard || !own.length)
      return null;
    let ownAll = tajweedVariants(own);
    if (ownAll.includes(heard) || ownAll.some((f) => {
      let r = residual(f, heard);
      return !!r && !endSegment(r.sa, r.sb);
    }))
      return null;
    let written = null;
    for (let f of own) {
      let r = residual(f, heard);
      if (!r || !endSegment(r.sa, r.sb))
        continue;
      let cost = endingCost(r.stem, r.sa, r.sb);
      (!written || cost < written.cost) && (written = { f, cost });
    }
    if (!written || written.cost < 10)
      return null;
    let { byStem } = getStemTables(), best = 1 / 0, stems = /* @__PURE__ */ new Set();
    for (let n = 0; n <= END && n < written.f.length; n++) {
      let stem = written.f.slice(0, written.f.length - n);
      stem.length > n && stems.add(stem);
    }
    for (let stem of stems)
      for (let alt of byStem.get(stem) ?? []) {
        if (own.includes(alt))
          continue;
        let fromWritten = residual(written.f, alt);
        if (!fromWritten || !endSegment(fromWritten.sa, fromWritten.sb))
          continue;
        let fromHeard = residual(alt, heard);
        fromHeard && (best = Math.min(best, endingCost(fromHeard.stem, fromHeard.sa, fromHeard.sb)));
      }
    if (written.cost - best < 10)
      return null;
    let difference = residual(written.f, heard);
    return difference ? { observedConsonant: consonantsOf(difference.sb).length > 0 } : null;
  }, droppedSuffixes = (wi) => {
    let written = form(word(wi)), own = formsOf(wi);
    if (!written || !own.length)
      return [];
    let { byStem, rawByForm } = getStemTables(), stems = /* @__PURE__ */ new Set();
    for (let n = 0; n <= END && n < written.length; n++) {
      let stem = written.slice(0, written.length - n);
      stem.length > n && stems.add(stem);
    }
    let out = [], seen = /* @__PURE__ */ new Set();
    for (let stem of stems)
      for (let alt of byStem.get(stem) ?? []) {
        if (own.includes(alt) || alt.length >= written.length)
          continue;
        let r = residual(written, alt);
        if (!(!r || !consonantsOf(r.sa).length || consonantsOf(r.sb).length))
          for (let raw of rawByForm.get(alt) ?? [])
            seen.has(raw) || (seen.add(raw), out.push(raw));
      }
    return out;
  }, same = (a, b) => {
    if (a.length !== b.length)
      return !1;
    for (let i = 0; i < a.length; i++)
      if (a[i] !== b[i] && (CONSONANTS.has(a[i]) || CONSONANTS.has(b[i]) || subCost(a[i], b[i]) >= 10))
        return !1;
    return !0;
  }, nearIds = (wi) => {
    let before = [], after = [];
    for (let i = wi - 1; i >= 0 && before.length < 3; i--)
      words[i].start !== words[i].end && before.push(i);
    for (let i = wi + 1; i < words.length && after.length < 3; i++)
      words[i].start !== words[i].end && after.push(i);
    let ids = [...before.reverse(), wi, ...after];
    return words[wi].start === words[wi].end ? ids.filter((i) => i !== wi) : ids;
  }, explainsSeam = (wi, heard, fragments = !1) => {
    let n = norm(heard);
    if (!n)
      return !0;
    let ids = nearIds(wi), lists = ids.map((i) => wordNormsOf(i, fragments)), matchesSeam = (f) => {
      if (fragments) {
        for (let a = 0; a + n.length <= f.length; a++)
          if (same(n, f.slice(a, a + n.length)))
            return !0;
        return !1;
      }
      return same(n, f) || n.length < f.length && same(n, f.slice(0, n.length));
    };
    for (let list of lists)
      for (let f of list)
        if (matchesSeam(f))
          return !0;
    for (let a = 0; a < ids.length; a++) {
      let combos = [""];
      for (let b = a; b < ids.length && b < a + 4; b++) {
        let next = [];
        for (let c of combos)
          for (let f of lists[b])
            next.push(c + f);
        let uniq = [...new Set(next)];
        if (b > a) {
          for (let acc of uniq)
            if (matchesSeam(acc))
              return !0;
        }
        combos = uniq.slice(0, 8);
      }
    }
    return !1;
  }, surplusWord = (wi, heard) => {
    let n = norm(heard), sk = consonantsOf(n);
    if (sk.length < 2)
      return null;
    for (let f of getBySkel().get(sk) ?? [])
      if (same(n, f))
        return explainsSeam(wi, heard) ? null : f;
    return null;
  }, hasMismatchedTrail = (raw) => !!RE_N_ENDING.exec(raw)?.[3] && matchEnding(raw) === null, getAttestedBare = () => {
    if (attestedBareCache)
      return attestedBareCache;
    let out = /* @__PURE__ */ new Set();
    for (let i = 0; i < words.length; i++) {
      let own = ownRawOf(i);
      if (own.length && own.some((raw) => matchEnding(form(raw)) !== null) && !own.some((raw) => hasMismatchedTrail(form(raw))))
        for (let raw of own) {
          let m = matchEnding(form(raw));
          m && out.add(m.stem + renderEnding(m.kind, !1));
        }
    }
    return attestedBareCache = out, out;
  }, ownRawOf = (wi) => {
    let w = words[wi], out = [], add = (raw) => {
      raw && out.indexOf(raw) < 0 && out.push(raw);
    };
    add(phonemes.slice(w.start, w.end));
    for (let raw of index.waqfForms?.[wi] ?? [])
      add(raw);
    add(index.waslForms?.[wi]);
    for (let raw of wordForms?.[wi] ?? [])
      add(raw);
    return out;
  }, isCaseAttested = (stem, kind) => {
    let bare = getAttestedBare(), fStem = form(stem), tail = renderEnding(kind, !1);
    if (consonantsOf(fStem).length >= 2 && bare.has(fStem + tail))
      return !0;
    for (let prefix of proclitics) {
      if (!fStem.startsWith(prefix))
        continue;
      let rest = fStem.slice(prefix.length);
      if (consonantsOf(rest).length >= 2 && bare.has(rest + tail))
        return !0;
    }
    return !1;
  }, caseEndingSwaps = (wi) => {
    if (caseSwapCache.has(wi))
      return caseSwapCache.get(wi);
    let ownRaw = ownRawOf(wi);
    if (!ownRaw.length)
      return caseSwapCache.set(wi, null), null;
    let primary = matchEnding(ownRaw[0]);
    if (!primary || consonantsOf(primary.stem).length < 2 || ownRaw.some(hasMismatchedTrail))
      return caseSwapCache.set(wi, null), null;
    let ownBare = new Set(ownRaw.map((raw) => stripTrailVowel(norm(raw)))), swaps = [];
    for (let alt of N_ENDINGS) {
      if (alt === primary.kind)
        continue;
      let altBare = form(primary.stem) + renderEnding(alt, !1);
      if (ownBare.has(altBare) || !isCaseAttested(primary.stem, alt))
        continue;
      let forms = [];
      for (let raw of ownRaw) {
        let m = matchEnding(raw);
        if (!m || m.kind !== primary.kind)
          continue;
        let swapped = m.stem + renderEnding(alt, m.trail);
        forms.indexOf(swapped) < 0 && forms.push(swapped);
      }
      forms.length && swaps.push({ observed: forms[0], forms });
    }
    let result = swaps.length ? { written: ownRaw, swaps } : null;
    return caseSwapCache.set(wi, result), result;
  }, caseVowelSwaps = (wi) => {
    let w = words[wi], next = words[wi + 1];
    if (!next || next.surah !== w.surah || next.ayah !== w.ayah)
      return null;
    let raw = word(wi), tanwin = /[\u064b-\u064d\u08f0-\u08f2]/.test(index.wordText?.[wi] ?? ""), pos = "aiu".includes(raw.at(-1) ?? "") ? raw.length - 1 : tanwin && raw.length > 2 && "\u0646\u014B".includes(raw.at(-1)) && "aiu".includes(raw.at(-2)) ? raw.length - 2 : -1;
    if (pos < 0 || consonantsOf(form(raw)).length < 2)
      return null;
    let written = ownRawOf(wi), swaps = [..."aiu"].filter((v) => v !== raw[pos]).map((v) => raw.slice(0, pos) + v + raw.slice(pos + 1)).filter((f) => !written.includes(f)).map((f) => ({ observed: f, forms: [f] }));
    return swaps.length ? { written, swaps } : null;
  }, isExactForm = (wi, heard) => ownRawOf(wi).includes(heard), getAttestedWordsBare = () => {
    if (attestedWordsBareCache)
      return attestedWordsBareCache;
    let out = /* @__PURE__ */ new Set();
    for (let f of getAttested()) {
      let bare = stripTrailVowel(norm(f));
      bare && out.add(bare);
    }
    return attestedWordsBareCache = out, out;
  };
  return {
    matches,
    ending,
    caseEndingSwaps,
    caseVowelSwaps,
    isExactForm,
    prefixSwaps: (wi) => {
      if (prefixSwapCache.has(wi))
        return prefixSwapCache.get(wi);
      let ownRaw = ownRawOf(wi);
      if (!ownRaw.length)
        return prefixSwapCache.set(wi, null), null;
      let primary = form(ownRaw[0]), proclitic = "", prefix = "", tail = "";
      for (let p of VERB_PROCLITICS) {
        if (!primary.startsWith(p))
          continue;
        let rest = primary.slice(p.length);
        if (rest.length < 4 || !VERB_PREFIXES.includes(rest[0]))
          continue;
        let t = rest.slice(1);
        if (!(!"aiu".includes(t[0]) || consonantsOf(t).length < 2)) {
          proclitic = p, prefix = rest[0], tail = t;
          break;
        }
      }
      if (!prefix)
        return prefixSwapCache.set(wi, null), null;
      let ownBare = new Set(ownRaw.map((raw) => stripTrailVowel(norm(raw)))), attestedBare = getAttestedWordsBare(), tailBare = stripTrailVowel(norm(tail)), swaps = [];
      for (let alt of VERB_PREFIXES) {
        if (alt === prefix)
          continue;
        let altBareWithProc = proclitic + alt + tailBare, altBareStem = alt + tailBare;
        if (ownBare.has(altBareWithProc) || !attestedBare.has(altBareWithProc) && !attestedBare.has(altBareStem))
          continue;
        let forms = [];
        for (let raw of ownRaw) {
          if (!raw.startsWith(proclitic + prefix))
            continue;
          let swapped = proclitic + alt + raw.slice(proclitic.length + 1);
          forms.indexOf(swapped) < 0 && forms.push(swapped);
        }
        forms.length && swaps.push({ observed: forms[0], forms });
      }
      let result = swaps.length ? { written: ownRaw, swaps } : null;
      return prefixSwapCache.set(wi, result), result;
    },
    droppedSuffixes,
    surplusWord,
    /** A substring of the nearby text can leave enough of its word to beat total omission.
     * Excision must not call that fragment surplus, even when it is itself an attested word. */
    fragmentOfSeam: (wi, heard) => explainsSeam(wi, heard, !0),
    alternative(wi, heard, context) {
      let normalized = form(heard), { isolated, connected } = getAltTables(), key = context && contextKey(context.before === void 0 ? void 0 : boundary(context.before, !0), context.after === void 0 ? void 0 : boundary(context.after, !1));
      if (!(isolated.has(normalized) || key !== void 0 && connected.get(normalized)?.has(key)) || matches(wi, heard))
        return !1;
      let own = formsOf(wi);
      return own.length > 0 && own.every((expected) => hardConsonantEdits(expected, normalized) >= 2);
    }
  };
}
function lexicalWords(index) {
  let words = cache3.get(index);
  return words || (words = build(index), cache3.set(index, words)), words;
}

// node_modules/@tilawa/core/dist/engine/checker-swap-tail.js
function swapTailUnion(wrong, added, context) {
  if (!wrong || wrong.cls !== "wrong_word" || added.cls !== "added_word" || added.lexicon || context.nextWord(wrong.last) !== added.word || wrong.obsFrom < 0 || wrong.obsTo <= wrong.obsFrom || added.obsTo <= added.obsFrom || wrong.obsTo > added.obsFrom || context.visits.some((v) => v.obsFrom < added.obsFrom && v.obsTo > wrong.obsTo))
    return null;
  for (let k = wrong.obsTo - 1; k < added.obsFrom; k++)
    if (context.labelledPause(k))
      return null;
  let span = { obsFrom: wrong.obsFrom, obsTo: added.obsTo }, observed = context.heard(span);
  return context.spellsWord(wrong.word, observed) === null ? null : { ...span, observed };
}

// node_modules/@tilawa/core/dist/engine/mushaf-marks.js
var WAQF = "AAAAAAAAACAAABIAAAAEAAAAQAAAAAAAAAAAAEAgQBAAAABAAAAAAAgAAiARAAQEAAIAgAABAEAACAABAAAgIAAAAAAAACAEAAEBABAAAIAAAAAgBAAAAAAAAAIAAAAAAAAABAAAAIQAAIAAAAAIIQAAACAgCAggAAAAAABAAAAAACABgAAIQAAAAAAAIkBAAAACgUAAAAAAAAgAAAAAAQABAgAEEAAAAAAAAAAAQgCCAAQAAgIAAQAAIAAAIAIAAAEAAAABAQAAgAAEgAAAAABAAAIAAAAEAAQgIEAIIARAAAQAIAQAAgACABAAAACCAAICAAUAAAAAgQAAICAAQsAgCAAgQAABQBAAACAAAAAAQEgAQAAAAAggAAIABAAEgAggAAAAAAAAQQBCAAAAAACCQggAAAAhIEAQABABAAQAAkIAEoIAAYAIAQAQQECBACACQAAAAAAAAARAACAAgAABCAAAAEAAAAEEAAAAAAAAQAgAAAAABAEAAgAAQAAABAAAAAQIAAAAAAggAAAAAAAQJABBAEIAAAAEgACAAAAIQBBEACAEEAAACAEgCCAQACEIAQAACAGIAAiACEgAgAAQIAAAQBAIAAhAABIQQAAEIQABAgAEAAEAAAACAqAAAAAAAVAAAUAAAAAIgAAAAAIAAASAAAIAEAACAhAABAIBiAAgAgQACQAIBBACSCREgEAIRBAQiEAAKASAACCAAAACAAJCQggABEAIACAABABEEAIgAAAIIAIIQQiIAAJAAAABCAAQAAICAgAIEAAAICIAgAAAIACCAAAABAAAAAIAAAgQAAICQAAggBAAACAAAAAgBIAAQAAAACAAAAJAAgIAQAAAAAQQAoEgIBIIARAAARIAAEAAIAAABAkCEAQEACAhAIAAACACAAAAEAAAAgQBAAAQAAAAEAAAAQggBAIBAAECEQAhCAAAAAQAAAAAgRAAISAAAAAAAAgAiAABAIiAAAgAEAEAQYAAAZAQKgAEICEAAQQBIAASQBAIQEAIAAAABAQAAAEACAAhgAAAAQgAEEAIIEAAQgAAEAECAAIAAAACEAACAIIIAQAAAAAAACAAAAAAUAAICAABIAEgEAAAIAFAIAAACAAQAEAAAAJCCEBAAAAAAAEIEAAAAAgAAAAAACAIAAAEgEAgAAACIAAEAAABAAABAAAgAIAAAAAAABACAAAAIAAAAQABAAAgAAAAAAAAAAAgIBAAAEAAAAAAAAAAAAAAAAAAAAEAAIICAAAAAAAAAAAACAAAAAAAAAAIAAQAAAgAAAEAgAgQAAAAIAAAAAIAAAgAAAEABIAAAQAAEAABAIGAAAAABBAIAAAAEABIAAAEAACACAAAEgAEAkAAAggAIAAAEAAAAABBAAIAAAAQAAAAAAQAAAAAAiAAAAAAAAIBASAAAgAgAAAABAAQAKAAAkBAJAAAgABAAIEQCCAAAgQAiAAAAAAJAAAABARCAAEBAgEAEAQAAAAAIQCAACEIAiAAIAAAAAAAAgAAAAgAACEgAAAgBAAIAAkAIIIIAAAAAAAQAAAAhIAAACAAAIAAAAgEAAAAAEAAEAAAAQASAAAIAAgAIAAAgBAAAAAIAiIEACBAQAAAAAAgiBAEAEAAAAAAgCAChAAECAIBCQAEBAIEBAIAAQIkCIAAAAABAEIAAAgAAAQAAlAAAEAAAAABAAAAAACAAEgAAgECAEASAAEQIgAIAAABACQABAAAEBEBIAQAgEBAEAAABCAAgAAABAACAAggAAAAAAAACAAACAAAAgAABAAAAAAgAEAACAACAAAgAACAAAABAAQAEAEAhABAABAAAAAAAAAAAAAAIAAAAAAAgAAAAAAEAgAAAAAAAAQAAAAAAAgQAAAACEAAAAQEQgAIEiAAgAhBAAACIABAgQAQEAAEQCAACAKAAEEAACAIAABAAAQAAUAAAoAAAQAAAAAgIAAAAiIAASAEJAAAAgABAAEAIAAAAEAABAAKAEQABIIAQBCAAACAAAAAAAAEAAAARAABACAAAAACAAEAAAAQAAIAACQAAQAAAAAIQEAAAAAEAACUAABBACAAAQggAAEEAAIACAgBAAAEAAAAAIAAAACQAAAAgBAAAACAAAABAABAAAgAAgAAAAAgAEAACAABCAAAAIAAAABAICAQAAIAACAAAAUAQAAEgABAABUAAAAQABAQABAAkkQABIAAAAIAAAAAAAIgEAgQAgSAAAAASAAgFAAAAFCAAAQAAkBAAQECABAAAAARAAAgAAAABYBAFAAAAAAoABABACAAIECABAAAAgCAAAAAAAQAECQAIgRBAACIAAAAAAAAAAAAAYAAQAAQAAAIABAACAAABCAAAAAIAAAAACEABAAAAAACIAAEgAAAAgAAACFAAAERIBCEAIAAAQACBAAACAIAQAAACAAAIRACUAAAAAIICAAgBAAQAACAAAAAgCAAAAAAAARAAAAAAAEIACAACAABAhBAIIgAAACABIAgAgBAAAEAAAACAAAIAAICEABAAEAAQAIAQAAAAAAgAAEEAAAAgAABAIAAAAAAAQBAAAIABABBKAAAAAAQEAAAAAIAEAAIAAAAEQIgEAAQAAAABAACAAAgAAAACABAAAgCAAAAEAAAAAAAAACQAIgAAIAgACICAAAAAEAAAAAAIEAAAAACEAIEAARBgAAgQAgQAASABAgAAAIAAAAAAAAQAAAAAAAUgQAIAAQEACAAAiCgBAQSAAAAEAAAACBAgEAAgAAAACAAABAJgACAAEJAAACIAABAEAAAAgAAggAEAAAAAAAAAAAAAAIAIAAAAAEAAABBCAAAgAAAAARACAAAAAIAEKIAIIAQAAAAIAACABAAAAAAAAAEIBAACAAAAAQAACEAAAAACAICiIIEIAAAJAAEAEAAQBAEEAIARAAAREAREAgEBAABIABQCABAAEKgAABCAAAAARAAAIAAASCgAAIAASAAAAAABAEIAgEJRAQgIAkAIAIiACAAAAgBAAAAAAAAQgAAgAABEgACAAIAAACCAAEABAEAQAAgAAAgAAABEAABBAABIEAAAAARAAAIEABAAIEAAAKBAEAIAAAQAAgKACAAAAQoICAIAghAAIEABAAAACAAQABAAgAAQEAgAAJACACAKCQgIAAgQiABBAIAAAAAAIBAQAAAQAAAAoAAQAAAEAAQAAQhAAAQAAAAEAAAAEAQAAAgAACAAAAAAAAAAgQAAAAAAAACIAAAABAAAIgAABAQACAIIECAAAAQAAggAAAAAAQBAAAQAEIACAAAQgBAAAAAAEAAAYAAEABCAAAABQBAEAQAAAAAAQBAABAAACAAAIAAAACACAgAAUAAQACCAAAAAAAAAAAAICBAAAAAAAACIAAQAAiAAEAgQAghAAAQAAAgAAAAAAAAAAAEAAEgQIAQAAIAIAQAgAAACAAgACEBAAAABAAEAAAAAAAAAAAgAAACIAABCAAEAAABAAAAAEAAAAAAgABAAAAAgAABAAACABAABARAAAAABAIAAAAAgAAAAAAABAgAgIAAAABABAAIAAAEQIAAAAAAgAAAAIAAIABAAAAAAIAEAgAABAACAAACgACEAIQAIIgAAAAAQAAAAEEAAIAAQgiEAACAAAAAAAABAAQAAAAAACIQAgAAAYAQAAAAAAACAAABAAAAAQQBAARAACAEhAAAECIAABBAgBAiIgAABBAAQCAAAAEAAAFAACGEABAAgAAACAAAAAEBAAAAAECEAAAAAAEAAAAAAAAAAIAgAAAAAAIACAAAAABAIBACACEAAAAAAEAAIACAAAAAAAAAAAQACQAAAAAAAQAIAAgAAgEAEAAAAAEgAAAAIAAQAAACCCAAAAEAAAMABAAgAIAAEAAAAABBAAAACAgAAAAAgAACAAACACAAAQFAAIBAAAAIBAQAQQAABQAACAABABAAARAgAAAIAAEBAAAAAAiBAABAAAABAQACABACgAAgAAIgAAAAgAEAIAQAAAIAAQAAAQAgAgAIAAgAIAAAAIAAAAAAAARAAEAAAQAAAABIUAAAEQAAAAAAEAAACAAAIBEEEAAgAgAgBAAgAAAAAkAEQACAAAAAAAgAAAAAAAIAAIiAAAAgAAEIgAAAAEAAAAAAAAAAAAAAJIAACAAAAAgAAUAABAACCQAVAABAEABAAkAAJAAAIgAFAAgQAgQAAAAAAAAAAAAAEAIAAEIAAAAEACAAAQAAAAAAEgACgAAAgBAAAAAgAEAAAgCACiAAABAAEgBARAAAAAEJBQBAAIgAAAACAAgAIAQEIAQAAAgAEACCQAgBAAQAAAAABAAIQAEAAAABAABAAAAAIAAAAAIAAEAAAAAEAAQAAAAAAAgAAAAKAQAAAQBQIEICEAAAEAQAAAAAAAKAAAABAAAgAAABAABAgCAAgCAAAgAIQAACAAQAABGAAAAAAAAIEgAAAAAAAgAgSACCQAJAAQBACAAAQIEQAACCACIABAgEAAAAAQBACAACCIAABAAAQAAAAAIAAJAgAAACAEAIACEBBAAAAAAAAAEgAAAACAAAAABABCAAAgIABLBACAAAAAAAAABACAAQAAAEAAAAIAAAAAAAJAAAAAEAAAAAAAIACAAAABAAAAAQAAACAAABAAAAAAAAAAKAAAgAEIAAAAACAAACAEEQgBACIAJAAAAQgAAECAAIAIAAAAABAAAAAgAAABIQAAAAAQAAAgAACYQAgAAEAAAACAAAACBAAgACAAAAAAAAEEIAEAAAEAIAAAAABAIAAAAQAAEAAAAAARAAAAAEEACAAAAAEQgAIACAABBgIECAIAAAAABAAAIQCACBAAAgAEAIECCAAAgAAAAEAABAAIAAACGAAgACAAAECAIAACEAAACBIAAAAAACEAkAIECACAACAAIAIABAQBABACCAAEACgAAECAAAIACAAAIECAgABEAABABAAAAQAAABBAQgEIAACAAAgAgAAIAAAECgAAAEAAAAQQAAAAAAAAIAAAgAAAAAAAAAAAAAAAAgAAAQAEEBiAIAABAgABAASAQCIQAIACAAAACAQAFAAgBAAAAIAQACAAEACAJQACACAAQEAAAAQIQAQCAAAAAACIAAAAAAAAAAAAAAAoAACAgAAICAAAJAAEQAAAAIAAAAAAAAAJAAIgIBAAQAQCAKAAAEAAgAAAAAAAAAQABIACIACEQAIAAACAAgAAEAACCgIAAAAAAAAAIAAAgAIEQAAEACAAACAAgAAAgAABCAAACEABAQQAAAAgAAAAAQAgAEIAQAAkAAgAQAEIkAgEACAAAQACAiARAIAAkAAgAAAAggIAAAAAAEABAAABCAAAIEACAAIQIBAYAgAAQAAAAAAEAAAQAAAAEACAAIAAAAAgAARAACAAQAAhACEBAACUAkAggBAgIAAAQICAAACAEIAQQgAAAgAEAACAQACAAAQAAEAAAAIAAAAAIEAAAABAgAEQAIEAAAAAQEBAEQAAAACAEAIAARBAEACAAACAAAABIAQEAAAAAAAIGAAEEAACACAAAAgAAACCAAgAAQAIAAAAAAAAEIAAACAAgAEAAAAAAAAAAAEAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJAAAAAAAAAAgAABAAAAAASAAABAggAACAARAAkAAAAAAICAgAAAQCAAQAAAQAAAAAAGAQAAEKEgAEQAAQAgAAAAAQgCAAAEABIAAAAAAABIAECAAAAAAAAAAAAAARAABAgAwQAAAAAgEkAAAggAIAAAAAAAIQAAACAAAgAABBEAAAiAAgAAAAAEAACoAABAABAgAAAAQAAAAAABAAAAAAAAAAAEEAAAgBAAAAgAIAAAQAQAgAAACBEAEAEAAAAAAABAAABAAAAACAAAAAAACAAAAAAAAAAAAAABAAABAAAAQAAAAAAQIAAEIABABAQQQAAAAQAAACAAAAAQAkAAACAAAAACBAEAAAQAIIQAAAAEAAAAACEAAABAAAABAAAAQAAAAAAEkIAAEIAAoAAEIAAIAgAAAAgAAAAACCAAAEAAAAAAAAEBCEAAAESAQQBAAAAACAAgABAEQAAEAAAAAAAAEIAAEACEAAAAAAAAACAAAAAQAAAACQAAIAAAAgAAAgAAABAAAQAAAAAAAAAAAAACAAAAAAAAEEBBQAAAAAAAABAgAAAAAAAACACAAAAAQBAAAgAAAAAAACAEAAAAAAAAAAIAAABBACAAAAACACAEIEQBCEAAAAAAAACIBAERAAAAQAABAJACAAAACAgCCQCAAAAAAIAAAgAAAAAAAAAAAAAgAAAAAAAAACAAAAhAAAAACAABEAAACAgAAAAAAAgAAgEAAgAACIBAAAAAAAAAAgAACAAAAAAAAAIAAAAAAAAAABAAAAhAAAAAAAAAAgAhAAAAAEAAAABAAAAAAAAAAAAAIBAAAQQABAABAAAAAAAAAAAAAAIAAAAAAAACAAAAAAACAAABAIAAAAAAAAAAAQAgAAAAAQAAAAQAIAAAAAAACYAAIBEAAAAAQAAAAAAEAQIQEAACAAIAAAIAAAAgAAIAAgAAAIIAAAAQIgAAAAAAAAAgAAAAAAAQAgAAAgAAAIABAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAgAAAAAAAAAAAEAAAAAAAAAAAAABAAEBAIAAAAAgABACAAAAAAEAAAgAAAAAAAAAIAAAAAEACAAAAARAAAhAAAgAgACAAAACAAAAAAAAIAAAAAAAAgEAAAAAAAAAAEAAAECAAAAAIRAABAAAYAAAQAAAAAQAAAAIAAAAIAAAQAAAAAAAAAAAoAEAAAAQAACAAEAAAgAAAKkgAAAACAAAAABAhAAAAgQAAAABAAAAAAAAACAAAEAAAgAkEAIAAADAAAACABBAAACEEBABAAAAgAAAAAAAARAAEBAEAAAgIAAAEAAAAAAAAAAAAAAAAAAAAAAACAAAACAAEAAEBAAAAIAgAgCBIAAEAAAASAIAAAABAAAAQEAAAIAAAAAAAAAIAAACAAAhAIAAAAIEAAAgAACAAAAAAAAAAAgAAgABAAAAAAAABABACAECAACCAAIAAAAAACAAAAARCCAAAAAAAAAEAAAAAEAAAAAAEAAACAQAAEAAAAAAEIAAAAhIAAQEBAAAQABABEAQAAAQQAAABAAEAAAAAAAAACAACAAgAAAABAAAAABAQABAAAAAIAABAAAIAACRAIAAEAEACAAEIQQEACBgAAEEAAAARIACAgAAAAAAAAAAAAAQAAAAEAAAABAAAAABAAAAAAAAABACAAAAAAAIAAAAAAAAAAAAAACACAIAQAAAAAAQABAAAAIAAAAACACAAAgAAAAAAgABIAAAAAAAAAgAIAAAAAAIAAEACAAgAACAAAACAAAACMAAAAAAAAAAAAAAAAAAAIAAgBAAAAABIAAAAQAQAAAAAAAAAAAACICAQAAAQAAAAAAAAAIACAAAAQEAAQAUBAAAAAAEBEAIAAQEgAIAAkAQAQAAAAAQEAAIBAAAhAEQAAAACEBAJAQAQAAAAAgAABAAEAAAQBACAgAAACAAAEQAIgAAgAQAAAAIAAAAQCQAgiQAAAAgBAAABQAEAAShBAAhAAARAAAAAAAAAQEQAAAICAAARAIAEAAAgAAAAAAAAAIAAABAABAAAAAAAQAAAAABAgAAAAAAEAAACEAEAAAAAAAAQAAIAAAAkAEAAAAAAAEAAQgAQAAAgAAIgAAAAAAAgAAAAAAAIAACAAAAAgAIAAAAAAAAABAAAAAAAQAAAgAAAAAAAAIIAAAAAAAAAAEACAAAKAAAAAAAAAAAAgAACAAAAAAAAAAAAAAAAAAAAAAQCCAAAAAAAAAABCAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAIAAAAABAAAAAIAAAABAAAAAAAAAgAgAAAAEAAAAAAAAAACIAAAAgAAAAQAAAAgEAAAAAgAAAAAAAIAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAIAAAAAAAAAAAAIEAAAAEEAAAEEgAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAQAAAASAEAAASAAIEggAAAEAAEQAAAAAAIAAAgACAABCAAACABACQACABAAkAEgAQIAQAAAAAAAAAAAAAAABAEAAAAgAAAAAAAAAEAIAABAEAAAAAASEABAAAABAAAABAAAEgAAQABAACAAAAAAABABAAIQAEAAACAAACAAAAIAAAACBBAAAAQEBAAABCCCAIAAAAAAAAAkQAgEAAACAACAAAAIAAAAAAAIAAAgQAAAAABAAAAAAAAACBAAAACBAAAAAAAAAAABCAAABAQABAACAEAAAAAAoAAQAAACIAgBAAAAIAQAAAAAAAQABAAEIIAQgAEEAAAAAAAAAAIBAAEBAAAAEAQABIABACACAABEBAAAAIQAAAAAAIAAAAgQAAAAAEAAEAAgQAASAEQAABAAAAEABAAAAgAEAAAAAEAAAAAkIAABAAAAAAAAAgAAJAAIAAAIQACAQIAEECAAIAhBAACIAACAAQAEIAAQAAAAACAAQACAACEAAACUAIAAAEQACAAAIACEJCAAAgAAEABIAAAAAAAAAAAAAAACAAAAABQAAIAAABIAAIgCAgAEAAhIAgAgAAAQAABAAgAIAAEAQAAgAQIAAAAAgAEARAAAAAAAEAgAAAACACAAAAAQAAJAACAAIAAAQAAAIAABAAIABAAEhAAAQAIABCAEAAAAAAEQIAABAAEAAEgAAAIAAAAAEABAgBAJAAAQBAAAIAAAAAAAAEAAABAAAiAABBEAAQAAAAAgIAAIAAAIQACAAAAAAAAAgAAAAAAEAAAAIAAAAIAAIQAABABAAIAAAAEIAAAQhEAiAggAAFAAgAICAAAAIAAAAAAAhAAAAAAgAAAAgAIBAAAgQBAiAAAAAABIBAABAAIgAAAAEAAAAAQAAAgAAAEAgAQAAAAAAAAAIAAAAEACAACAQAAgABAAACAQAAAAQAgAAAAAAAQAAQAIEAhAAAQAAAAEAgBCIACAAAAAAKAAEAAAAAEAQAAARAgBAAEAAAAAAAAQAEAAABgAAAAgAIEAQAAAgAAAAAAAAEAEAAAiACFEAEBABABAAIAIAIAgAAAgACAAQAAAAIgAAAAAQoQAEAAAAYAAAAAAACAAAABABAAAIAAAAAAAAAAAAgCABABAAAAABAAEAAgEAgAgBCAAAAggAAAAQAAgAIAYBAgAARIIAIIAACAAEhAAACBIIAICAAAQABAQAAIQCACCAAAAJAQAgAgBAACAAACAAIAAgCAAAEAAEQQAAQQAAAAEAAIEAAAoiAAAAAQAAgIAAgAIIQAgAgAAEAIAAAAAAAAAAAQAAEAAAAAAAAAlAAAAAAAABAAAAAAAIAAAAAABAAAAABAEAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAEAQEAAAAAAAEBAAAAEAAAAAAgAAIAAAQAAAAAAAAgAAAAQAAAAAAAAAgAAAAICAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgBAAEAAAAIAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAQAAAAAAEAAAAAAAAABAAABAiAAAEEAAAEAQAAAAAAEIAAASAAAAAAEAARAAAAgAAAiAAAAKAAABAAACAAAAAAAAQAgBQAACAEAAAACACABEgAAAAAIAAAAAAAAAABAgAAAAAAAAAAAAAAAAQAgAAADAhIBAAQgREBECAgAAAAiACAggCABAAAAAAECgBAAgQgAAIACAABAAEAQAAAQCAACAIAEAAAAUAAAgAAAAgAQAUAACAAAEkAAQEIAEEAABEAEgAAAAAAAAgAAAAgAAAIAIABACAAAAAAAAAAAAAAEAECAAAAAAABAAAABAAAAQAAABAABBAAAEAABAIAIAABCEAAAAAAAAEEQAAAAAIgAEAAAABAkQAIgACAQACAAAAABAABAAAgAAAAAQAgEAAABAACAAAAIAIAAAgCBAAAAAgIAAAACAAAAAAAAAIgAAQQAAAAAAABQAQBAAAAAAABQAAAAAQAIABAAAAIAAAkAAgAAAAAgBAgAABAAABBAAAAEBAAAAgQAAAAAAAIAAAAAAAIBAAAAAAAgAAAACAAAAACAEAAAIAAAEEAAQAIAAAAAAAEAAAAAgAAAAAgAAAARAAAAAAAIAAAABAAAAAEEAAAAgBAAApAAAiAACAAUBAhAIEACAoAAAAEAAACAAAAAAAAAAgABAAABAQEAAAAEABAAAQAIIKAEQgAACIIAAAQQAEkgiUgAAAABCAQAAiAAAEAIAIEQAAIEAgiCAACAAAABQAAIAAABAIAAAAAgAAAAAEAQAAAQAAACAEAAAgABAAgAREAASABEAAAQIAAgABAAAAAAAAAAAAAgAAAAAIAAAAAAQAFCAAAAAAAABAQAAAAAAAAQCBAAAACBAAAAAAAAAAAgIAAAAAAAAQAAACAAAAABAAAQAgAAQBAAQIBAAAAAAABAEAAAAAAIAAACAAAAIAAAAAABIIAABAECBAAIAAAgAAAECAAAAAEAAQAQAAAAAMAAAAAAEAAAAAAAAACAIAAAAAAAAAACAEAAgQAQAgAAAAQAACQAAAQQAAAAhAAAgAAAAAAgAAgBAAAAAAQQAAgABAAAAAAAAAAABABAAAAEAAABAAAAAAAAAUIIAAgAAAABAAKAAAAAAAgRAABAAAACAAAAAACBAAAAAAAAAAAAAACEACAAAAAAAACQAAABAAAAAAAgAAACAAkACMAAAAAAAAgAABBAAAAAAACABAAACAAAAAAgAAAEBAAAEAAAEgAIIAAAIQAAAAAAAAAEAAAAQAQAAAAAAAAAABAAABBEAAAAAABEAIAAQAJBAAAAggAABAGAAAAAAEAQAEJAAgAQBACAAAIAABAAAAAEAAAIAEAAgAAgCAAAAAQgAAIAQBAICCIAIAAABQAAAAACAIAAAAABABAIIAAEAQQAABCEAABBQAGAEAhAgAAABAACQgBACAAQIAAAAAAAAEAEAAgIAAQAABAQAAAAAAAAAAAAAAAABAAAAAAAAAAAAAFAQAQAAAAAAAAAAQAAAgAAEABAAgACAAAAAAAAAAAAAAAAIAAAEIAAAAgAAAAAAAAAAAAAAAAACAAAgAAAAQAAAAAAAQAAIBAAAAIAAQAAAQIAAAAAIAAAAAAAAAAAAAAAAAAQCAAAAACACAAAAgAAABABIAEAAAAAAAAAAAAAAQAAAAAAIAACAIAAAAAAAAAAAAAAAAAAAAAACAAAAAAhAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBQAAEAAYAQEAABEAAAAEAAQIAAEQAAAEAAAAAAAgAAVAAAAAIIAAAQBABAAAQEAIAgAAACgAAEABAAAkABAAAAhAAAEAAAAgAIgBAEAJAAIIgEABFAAgACAAAEAQAAAEACAAIACAAQAAIAEQAEgAAAAAgAAEgARAAJAEAAAICAgJAAIAAQARABAAIIAAAAAAgAAICAAgAQAACAAAAAAAAAAAAAAAEAiQACAACAAFAABAgACAAJACBAggAAAAAECAAAEAEAAAAAAAIAAgACABQAAAEAEAASCEhAACkAgAAAAACAAAAAQAAAAAAAhAAAABAAQAAAAAAAAAEAEEIAACEQAAAAAAACBAACAQAAEIAAAAABAABAgAAEAAQAQCRSAAAABAAQACAAAAEAAAAEQARAAAIgAAAAChAQQEACAARAgBAQAAFAAASAAIAAAAlAAgEAgAABCCIAAIIAEACAACEBBAQCAAAAQQAABAABAAAAQAIUAAACAQggAAAAAABAAAAAgAAIgAIQAAAAAAAAAAAAAYEAAIAAAUAAAAAAAACAAABAAAAQAEAEAAEQAABAAAAAAAAAABAAIAAAAAAAAAAAAAAAAAAAAAAAAAASAAAAAAAAAAiAQAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAEEAAAAAAAAAAAAAIAAAAgAAAAAAAAAAAAAAAEAAAAAAQAAAAAAQCAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAIAAAAAAAAAAgAAAAAIAIAAEACAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAgCAAAEQQAgCIgAAoAAAAAABAAAAAAAAAAAAAAEBAEAAAAAAAAAAAAAAIAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAgAAAAAAAAEBAAAQQAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAARAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAABAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAEAAAIAQAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAA=", PROCLITIC = "IYAACJClREAAACVhpQhJCgCpEEgQAAMmIhgQYYACiRwAAinGKmACUmgSAMAiAEpIpBVAJGABCJBJANSBgAIEYBEmNSYKkUSKhAAiSQOAfYrlrAoLHyCACIhIAAU1BRBAJKFEghAKkARFCEkFBpIVgAgBEzwIkyOVQrMiSTCAmMAonQAIJIAQEgBIIAII4KTQCGAkKoWCAaAgEAOgQExgxgRAAGBBAQHqFSgIBAJH6AAEBYxEhiFUMIECYRABwKRClgRIUIIZERAgJA0BCgUjOX6GAkAgABBIEA1QZKNUQkIGAA0gQAlAAEAOAiEDAACNQBWQAABgkQRBAgECCEKEFgiimBpAAERDBCBACGADiIBIYiQQh8QFBKZAQYDGAoGGAJEITSgBCMgMkhCAYOIzgJUVhTBoDR5AQIEkAECBiAgEFCQGJCQRSghVAhAkhYggQMKUhKRAU8CGDoYCMnPAgCFCmACEIJxgMCABYEMCIxQXoBigALRQCQpACAcKAKAkRAAGWIsCAAMIBR5iCGDswa0mQwD84sJIAABHCBAoAAQQiCBNAGYMgqpQBB4BC1RxAkCBInHCgAsREQQSEdAUoQUqRSFK6CIQIlCJhECggKgIRgAiLAKCFAKGgEQkREpFQJBQo7ACCggJBAAWAAEhIkQQMwgAEQZAgBEAgC8KjUYLAHFBBAgLAxQQhCMkGGpICKEQgrgEEQWIcSkyQUoCRaIUgBXEhFkACEIUqUABiNLMJERoSQpIGJcQaoAdwYTAkiQTOCEAAgQEBgAUEUEFSAZBKxUkQQGkSABiIEIEwDQAWADAIAZ0EKQCiCEDIARGwpRgSNAAoDQolkxYAA6AhAWAkhAAgAoARYBQESYAejEAAgAAAESSSRABCACAJA0oQACYCAABEEAFAIqEIMChjQJCICVxIEIoMQFQwhBwDCRCQAZVYxBiECQAQIjCRgIEBClMClCAKhIQkFkokgiAgJghIxEANGJAggBwACGp1kSKSMpEAloCIQ+UgAQgAuFOAKAUQwmAAAAAFIJCCAEwAAEAIRIbSQQQFEwYG4IEoBQsPmACIABUlE1ViioZcAAgSECQCAGIJAARkQASQAJAJAAISAqyYAEWEEAIAtU0KgEgAAIEFFAOlAQEIA8MDhAgAAJYDIqA2gMhVa0FxjBMMQIAjsoCFAEQJJxUgECgiADxCSSUEiBUQEUkgMUKFIFVABEVWUEgEgAAQiSCRACBCAcKklDKRAgRYRKJhIQQoRMYEQiNic+AhQRAFIABAQYAggUqA4iCAOAICCLgBhGggAoIUAEACjUA0hTIghLBSQWDAiUCMEYCmqMEAUAykUoBQHaSqIAQAAJMAAAQBLQIEEEskMAAVRYEAYMQNiCQAEWUAEQsIYUlAQ4hEAhI4CsghEhEICigAgAiUkQQFChUAkoRCQAhQFEJIgEITCCiIQWAEAgQiAAIhCgAEgAaAAo6gUQkDOkUQAuqJIBAKagAYCMAABAqA6AoFINAABAmiAwYJASXJhKgCABEICQoCwKQBN5EICI5AUKFZIAEWCg4CFFBBkJD4DKBkpIMsINFIKAB2RIhYACg5AQQABAEQIwmEgLgAJAYg2SAIHEEiEICdYJIkjlaGALCTQAFAEGESANKVUGEAAKqgASqgAQiQkBAkADJICEKUDYACREFQCIgNOgiBAkqRAAwfCUFjAkBIIBBVEKAAIFiRWpAZDiUEAACCAiKCQASIiKQYAJAEJnMAkQEAFWdLgA0mNClYlFAhOCAKIAgEABIDgCIboCmiXcGSCBEAKMGAAIMgAdASgQAYTKGAAIFIAIQhACUSIwACRCDgkAEIaBDWNBiAEABAGEbkgEPDIQOAGGEBAyJQQYwBhAEgFSAUACoQAgIgAAUbUhRAFGGIAJGRIyAAAkkJOgAgEAYBaRQAZoICEBaSUCApCkKIoGwhCIJIiIHYAFEJAIQY0SAAwAASjASRAADESICAJJFJVTACAGEJCtAQAUBkwoEAIgABRCAAJCIQCmGiBgCgEAQgQIFjBpAYHgmEAZEAUAwYKGAkmARkRIIAJOOFBAoTYLihkBEAtFIRAYOIAZoCBoigUPoCwDAYwCoADwAECygICEBBQQgKQAQgMKbABkQBICAwx7AdIAAEEQBEjmGyCowhgDViEEgwoSAoeQAJeoAkfxPEMGCQGwIQDwggLQxgAAQPQQUGTAxqWQKASKPAUBFKBGDDBRAAJAK2ABkDLD6QRSglAkGUoCIgMImAKQJgHIyAJAcoiESQ6ABDEHVAABSBSHSI0GICMQAhUBMJEAgIIEwAhAAI0MoKlCygACUIQEUAIyAIAGgCgANwCIghEgIRBLAkTFBAEgAEESRAMEABEQACCABhAYEVE5IGACJBQCYKADMKAAiaCGpUAAFRYdkSRL+1yZJhDg8kSSFSiAmIxhJAhQUEQJCAgIgQiCIBJACEEAwVBYABApBAWAiCFCGiGYJFogiMCDABBIRJjEkCABJAACGAAOalYQgKAZSAQRiaAKCEMAAICAAqAAQUACIAgJIEDmISAlkAgDIjEAB0gAwEERICQASUAIcAsgotQACRgaFMQIUgQBAoIR0IABbIAUEiGAEAApEAIEqkIIAIADAAAAABIYiKAg4IgigAYIAIIJ5tHYGBghmAAAAFAEA3YAICChAGEEAIgyCQA1AAIQsiEUAQcQEoIQAgBEOwQEhIUUZAkAUAkgYwAIIAFCyNEQAjBMABAQJEEIAEECIIEEASFGQCkFz0ACpQAAIECaQlBBRIQTgJCAIAERIAFCBAACAIMEJGSJAJAwwIAAACJuUIFIAyICIMEAwGeAYAMIkAAACGCIBZgMxCAWZCEgEEEABMgIBAIAAFqYgkEBAhBkJBVAUgAJBAFxGnARMAhEmQBBIRIAApAiKABARSZAqAFgiP4+PHhAKcJUhAAMAIKMQICDVCEAEAgECkQgBEiAEkUEaUTAKRiDIArG5CakyAAxIQJtpACREBlKBmQwCTSIUCCkEhAUHBAEjMgFAADSgAQV0MEECLhMnoSJQFgAAUAIDICBQKAECIwAIISAgAWBRAiHAAiIw1DcaKJiwBCZAApMAoAAJzQIRJISAACASAICBAgAAQGgUgQJAXggAigAwhBSAEuYAVGBQIAlBg0ZIzBCALTEAIiDhKEAAAAAAAARAmEYAIPCwgAgCjBACBsEDAREEQNQkSVQMggYAgKgIABpRBUikiGwQAGhHQWACOSiCAhgACAgBEigIYKgQgAAOAENAAuiKAgkC0KQBAQIAgACAAEAEpUXBSIBEUgAIoCzEkAAICACtMKAAEIIAQQIAAKZQhQEAnAkIQAC4CghBgQCgjRAFKYQAQKCAAwB3JAQIABkUMAAGRCBhAAgiYcUECIBCEwgkASgABVUkKCqOhCCAADBICBCgERAlWAyhCQEKAgBAAQDQBGGBACoOAQYQljBsAAFCgAAmQDaCkiAPAQBIwKEoAYEYEgYGAuGCUFSIiEQqAkFAgRmFJhgIIIkhioFI7jwTKHEEoDSBCBRmgmgABIgACuJQGBlApCRBgJOBnQAUDASaBhAgEEWIEwBoAFXACUAkEApkhQEUIOEZAhKrANAsiR4AIMHDCQsBBZAERRFFBAwJABBKBIAiSAlEAtCCnAAaACCJBoLEECACACAkBZWOBgADDCrFGKNADhArGAgAQyDQAIAgAAgoiAQGpHBIIgJUCQCAA6WUICCBBAknDAAJJADgcsI4AAYuBUAQBGJhBKBgMEwFE2EBgHBkgAAJmeEAJAilSiSAQGpCAaYSAMIGUzABIQAPwEoBUI4SlgABAQTKohECEVhABEIIBUIUISsFhe0wQKClDCEUkAkFEgIY2kKhmJJoEABBICLASE5UIABGohNAACSGECBgiAwESA9EcAAIQACAAAERCAoJkIAQAgQAnISCR6EEImgCUKNQsSIIghAiAVgLCUAEiHiqIAQIIqCDQJYIAKVKBQkCFgK4SAgEoRQBEcAqAqQFBMYQOgCAQAJfgokhCJEAFAmAAIEEAC4MAIVAAAhJAGAQWAQwI8OAjQEABCIJQCiEBEiACABJIAAQxIQIDwIaE4mSYFywIosBiDYMKQYNAQZIIYoYABDgKCWM2gRQIQLBQOBqQiLoE/EB4ABAAEUGAESYCBgogX44MABXZgxTBSAgBMBKIhMkBhyKmHCBEGAAQohIUgciIwCUBIcgCQQvQSoMBJEQLwQgjgASwCBBQACQiAAQJDhGkVgCGCCBIbEgBIhFAxACABQBAIcBUCjHKZKYSUgIAAgggBEAIMDB4DIDMIsxICIooQRCSAeFAQAkQAlAAEIBiiiEwABRGKRAAgAJEUiFGABIAIAIQAoQQAARICAAAAKAtCigEiQYDuyAIAIgkWQCQghBEWgDkAAEBAAAoAEBQqCAEAmGEMgQIACA4EZIFAkEAAMxCAZQphBkBIQJACDEggmBEEAMkRKhAAAAASAAmABAAUIALACZEDK2BRGIQABRACiBgIQJoCBIAAAqAhLagkNDBMEAcx1AEiEAERECECARAEIhghCIBECgwgARCAAAIEFgKYAKEI4yAG4JIE9ACCGMTiIIApApQMqCIaCRLBUUAglgMBUAEkknGCQAEAhChAIQEAFAEgBFAZgQQEABQCCEFAEVWVohALVkRAAAGQChAAECRAEKERGBgECAKUBBCKlgACDACNAUAkIgRAAJWQoQAhAAoAEKBIEAQAF4EAQAAQhQAEBkARREgCJRgBA0QDQQIKAIgNKBAiAFAQGCQpLKBAEAIIkqlSABIAZAWAMVAQBCBggAAAFEYNFACAQQCIoiQEiRCiFAAgQUAAAMACSIKDQDCCkgIgAjRIEA9EAhQCAEBEAIFxGABUgYDACcAMAgQAwQySBHQCQAgACIACApAEAMAJgmICQAEiFFBJMxCSUCwBIAiCDAQEnApgQBJRAQQBhRaCSyJKEBIsBBAABBaYlAiQKKD0jGCgBAiBBYgJFEEghRhgiQAASAcHgyIrFBS4Cok5BCBdWIEKBEhDCBCoAOJhQBAkAAE0wAgCEAiLKQVAARwwAEWYAgAQRAAAQAJyYBBQAAEQQIkAYYECGABAg1wgBIACgAQABQBgIEQADAxCAMkAYAFJBIpSsDkhU8AASIgyAJAFQAYAwQiACyAABYIQClACighEgEoAxQAkBAEoWCCADAAABBCIOQKsRIEBQRAEACMgAItAVgEAIMiAJGwYIACYQABASBQCwAhQFCAIKQgaA0wJCkABAAFQGAQAKCBCEIOQgCBEogkQFgkaUAKwhGMKFSARAgJQHNQwBi6gCmaSIJFjUIPQRQEJIBgUYAYkWiktBSAAFKSAnFCeKAEohEQRcIAAQlyAKEAigiEoCEAABlBGgQhCQTMgAgJBKAUgQIhS0VmIAEEBMCSiADgoDIACIIHUkChkkAqCCNIQrgACMdAJoAABMIKFVDojKSQhoICQ1UAAAYiysKAIEEcIGLJUgCBIAIlCQQCCUAghZCiADBGJdbGwIKGEAVEFAQQAGRSJA4AgSgEEBAgrkkCQA4ARIAD4EArBBQIAIMeCAoMIIEhAOkBNNBSuwtEggIJECxACBgQAWEAE0AEFAJUAFAAiEQgIAYAgKAoACIP0UCBFQAKEnAw7GFEiTIbEAISBoChgVAoSUgIQCQAVEWCoh+RAUk7MH2YgUsIiIFZwgBRQEhkAQICoQIQAgBBAABAUjIQJAAIgAEgJCIKQAUhCBAERIgmAEQRkBoQAQkIHBGgABQKABoIQwkgGMwQQBtAzFJBAiAJIkgBE2EEkwSxoWBTUBMhAUoEACxCAIIJAiKMUQgqhAAISIEEBCNjAAEbAAAKwbUUoyRoAAFKCEJAGIIBCTAiB4nY4QACgAAB5JIhCikAIGIAJQigxBQoQCAeQAEhACFQFNEEAAHgIAQICQALCZWEIDVKAoKABKgQIIQKBSRAAJQAGwg2qwzAQgCEEgBAEEkEAl5sFERkIIEiVJTicgIBghaQhAoBQ4QEbICEYAEJAhQzZAQVCygAiaIQEkgCApMBUIwxCjGIEAAAEFgSBggQZCFASESJACKAKCJAoCABHAYACEgyiBACECBAAAiiksxMIYaAoQgIXYOyBChAEIQQIAwVGQCmEmIClkCCSkFgCIEWiBkSBAcwgEUAUGDASARpgIhCWIgGAEFAAEAgIAkqSIYoFEAwRAASRAmApowiVDFQgQABS4AaaNQFAlKCILADCAgwBhAAMEIEIFYiCAAFCgiRoAQgCqVEkkBABWxBSASAgRBICyEIBQgQgShtBACDMEEBEq0pAwhgAAQAo04ENlBFRARSgBQAQgMhEAdiKgghEZMBCIoGVFAhYCIqEGICSYEmyRChIAAhLkSFYBEBE0gLAEEIQmABAFEQAgACAJKQQIUACiEUCAAAgEJIlDASKDEQI1MCAEIQEIABAgQJGUAALEAAIAoCJgAABAFgghSAgQAhICAVqBCAgAFCgAhBQBASsgQQQgoQRBBACHEZEeUACKDAAYlgpYTQAIouJBiCEAEABSOIwoAAtSMGBggSKACKBQAAhDAgAyiIaSgmRFIaBCQHAEBILKAQcESIAARQIoS7BQCyIUASgEgAoICggEUCkG4ABgpjAEQAgKACChUgFABSTcBEEgQREoTJDAgCCQNsCAFW2ACgxCAAGjBQEEEAgApjyAIKgUwBxgAADgiEgAUAAJAZGIQRhGTVgiIQsCREFwIIECBAAQghBJFiQhQAC4UDAUDEMEBNSQgEiTRjQBSUAAAQDCYKQWqAjMAAIADRMiwHBiBAgACAgIDAiCARCCwAWhQVYhSBBQFIlg1wlEUBZAWJAqKVEyQyEQlAbBQMZQRBGUDJ4AkCGJIASACEDAADkAgEAQrIIgAISAgAwIyEYMIABhAABBQADCAg1IEEiADgkFEHAqCKwAGUACABJMyhAEECAQAMBCEFIFLxwgFYxCSIICEQQQUyAACkYAAIAMEyBpcyahlAAThEUIDWBmWSQQTY4FcCh+CEALASUDeQJdY0CDqAjAkAEBAQBIIEEAADSAAsAiQIgASgwEAQEgjKEABEAB0AJQgSBhEQhAEFSKC5EAMCICAUCAAAByDCOgBAIj8iQwACSAGgIAAMCEQETMU1CUBDYCiJsogIhsRRAQgAqSAKEVCaoGiIQCgIgTCDoIAnRSumkRRMDGCIyJGIFUBQYAACVEJeAUBAKTQEyBKSolIECECASAQKSBiIAswiEgJAEAAgdoEgCAgGEADBAQCKGARCAAUUVMAoQqQSAsAAgAkgYAghJh8jIJPiCaEIACQCGhQOAWBQKIgBAsEBMECQIJQCFiARqgNAAGQBo1TmyCFIAkNEpACQCkRwEIGCIIAgBAAYMRFYyAZkZVoA4A0QpkAqAmgIEAEUaA4CFIAAwhBQYkBAEAQUZIAAgaCQgBPCAIACABEAAIOyDAwKGABEIiglAAjRVSAQAWIgSAGImCBMkQGOCuCBAgVAGGJAYiOQEgIYzAABg4I/KEACAmxcgAYiYhGgYkAAAAAgIaAJCABBCEIiAIhGAkAEAIkB4iGUGBIlAGkCAAAogExWBkACAETELEghABABDqgMSgAIAAMk80UIFQkAShhDChSAShEAEKQAClhSAkEzEBEAAAAAABIgAQcAHDNAAQQAESQDTCZIgWqUgGREQEhCASIABoQYFxAA4AA0AAKAUCgSKUgUEoCIAJMEFAGQwCAQAUobICrDEARggWbi0oAQAAIBAAAIAAKgKQEhIkyFDKBpKAJFCIAEHwwgFUpIEWBQKgBwFAEAgsimBAVoiQYyVBCRAEAoAJQBACMEgBAScIoABAiSEwCCAZBgBhEkKEoRWAMKQMQDZSgU0KIRFEJAIGQQF9uCgRCUwowSjAYAAiooKyIoIcwBAS1AyAjCMWkglGAIA1AmQIoIAJqDIBRQJAGQEQ0eQAA6BgFBGkAACc0IAAGFI2FUYAgDQAkQISQARKMAoQ0AMQiJBAqABoAo4yQDIEQBUIJAAAhqYZBUhQCAgCgAAJKCCCjgYqEAYJEQAEUCAAgAUAIOEMqIEGQcQCAiQDFqIBoKRNEFJMQTAAAhQBgIACAFECUEwbEnEAAggIIAkQtCCAgCgCJACAJEBTAAALihiuBEpaSBBAAGCQMgGMQAMgCAAoABgAgAgAiAICgEQAhQQBEEUUhAMDDBCBQgIWABAwspIDCIgKJAIgJDQBAQmqhLAAcCAgCahqCpJAsEwZIYJBNQuCCQiQTCCSgAIAHkiFJIUECBAG4BBCAAAKADAkCxAIAAACkACASYiAgEACABCIACEEAEgTgUhJQRCkQxBiYUjghRAgBOAUiCZAiAogEJQAIKAOQEQIogEIA0BIWAKEBBCCCgASAUGQECkABAAHZoIhkIRIJBbEAAAIAENJSQUgGoGAIEIQRAAAAKAQgSEDFFYgIIhggaKYBQMAQgAyQCAAUQEIEAMhUUgnVLKYSBgrBiBIVLEEI1JokgACKUwgAAAQAkEoGVZgAAgsAMM0CbIyUIqgICIAIAKBBcIkAQEIRCYvLpGfSECkZgEgAkAyMgcBECJS2iLEEKgAlAAIAR8GOU7FBAjCgAgAJmLCFmASGCMGEQIENCBIgMBUQECUECCAAzKIQgKIZAA0gFAspchHFQUQBiCixWJyDhTGwMICoIGGEAKIEClMAIbCASABAG1RhAqBYjEhEBAIAgMAIIIACBEoJCNIUOAIUCgUEGACFFBEowAAARAIkBiSCFGggIARgNCBBlASBoYCQYIgAAQjWIkMqCBOyImAAAghwAmQAJAhEYlApAAChisIQIIwQQSAAIAFAFBQRBEDBJIoKEAhAFCiCBAAABAADCAEAAAEBgNgIQoAQwFBENJAQWQATQhBQJAEGBYgAEVRkACAABGBIACAFEgRIhhAIJkJkGEGKIADCTsQAkBRIMiSBBBxQCFgCBAABQFQITCAgREACBECgIEqAjQCRZABERAQEdQIESywBkpDDIDQkoYpQQMD/v0k1RGQUoaAIAkAACAgwDJAKoDAMBpw1ZBkADAMhUIUQCEAiICKgCUEkgQCAIFtQSHAhAIAEVFIEIEAQTibhAIqIDECAAiCAAQEoDAQkAkTLAKcgj6FIBCSSgAEkgqSCEIAQAAKCBEQEYAIOSaIJCiA8iAAQABQI0xgGRYGgUMGEUEgQAEDGCAVAQBKAAAwERENAoNAEACIEQEK4EAABVCxoqEBTBABxlBAAUNRAAQCCBIQgQkGKQACDAEFCFIiiQxmlAAkMAKSVAAChQgBRFIJUkUICimIEgSQRQGQEQEBCIkGUUACIGUBgMQQIsJqsSqAAGihwEIARqQkAKEJBQBigNQAwBQIgCoYIAKADElABAQAQCABIAExCAIWhFAhEQiACQpIEhEJACpkA0IMMBuABBAADZgAIADQECCIMqAQQEAABIBgpjASAMqQhhIgYGNIghQhAAQFAACiRAACBEAKAIAEBQEIAIFApVVIghSIg7EoCmECAWBAwhIBBAC2qyIICCIEEACMCKhQJIAwiAgEABYQRFIKKSQAigBARCCCiwoAJUVIAArBQEESIAGlEAAEkYkBFkkgGirICsgAIADoQskBgVBbHJIECRQg5BAgUASYFpkJwIZgEQQZBRokAQ5BsBeKSKkYTAzICAhMCUAgRAAAAyALALECBJEAAnKoABNAClaKIQIm6DcgEkMjAgIJQBkgA6QQ4gokM0hZgcbEdIJOUFg5BA1EcaQABMigUABAQYABIACAoFghQAIgKCAEDSwABA4BJAgIAABAAQ5QAYAAAgojKAEMBALAQAAkIAEEgQAMAFICAIMiQQhAAQAAAQBAEDIYBAAACkiEMEARBAQCAQiBAMLAjIChoMhkSBkAgAIAg4JYEIQQMAJJEgAGQAAoaDIwpAIAAQQQUKAYAABkgAASAAgIo8ASAEYGQBUCiwoRQSQQgqjehAjCAIAASQENFIIFaAAQAQIDkNwEgPXBFiKEoIIDQQVADI6QAgABIIECABGkQQABIC+Ig4xSgIASAGBQAlBQAEAQAIQA4MYCQCYMABEAgARGIlQQBQEAEChXxLACRCBkYBgyIogAARAAQA4WAEmHhDQRwKISsQIQIgIoIABRBWhBACQAgAQBSSJgKACsIIACAEApICBQglAqDKmEKCKAEKabQCgACQJZAKgDoMCgYhlAgdEAIGQoCAbRKAYAFgqQRSUGAcwBRoAJEqcVGAYhQhABCBYgAQAMUAgJFkoQQhCHnA8UThAgAAACCDAgQQomQDAKi0MA2BJEBBAqQAhqhKcIJgACIEAAICUQCaoCADClAkqAEkhACoghKUhFKjQAgAggoiJfCWIgCQoGDGAFCBEhgkKBUQAsBAAGIABCkFCQpE1MkoMQQRFIGhRAYSpBILDG0JIgGIgBJSjIEIICAAAUyAiKmgMAkCRkMFAAGASjCQAQICAEEQZEwyBBOMQkgqhwETiEIARgYAANEAIBAoAoZUABRsAAAECIEGykDGbQJkAIAoYEMfAEgGQoBJoqBQAIACUAh6gCBAFAFb0QSh8KIASAIEIbIKJEAQIqCFgIKCkJBSMpSAIsKVAIAAIABFBABQIEAQAiQQE0ORgAXExMABAGCDhDIYABAAEAkAAACREcAAZQA8EINjARGApAFBEEgVECZRsAkFCyEkwgAAGAACOEBisgpIDICgXEgAAIAhAwCAAikgIAJAkDHlNAIiUTEADALACAEIICIaAEBUBAZIA4EwIGBBGSEIQMSIIUGAqAYBBCAihAgAAARJQBHKMEgAMgAZASAgEIEOwo0BREAJSACAILAEmEGADYAAakMCgCBoEYgIZAilEDaECWgTggCSIggkGkACpQAEMQICSmAACgKZASfQQQAVtKAYAAAcQVIUCgA9EgYIggCBUFZKrCEQqSoAGRQEoDIKCBBF+TKwL8AFEUEFxRECBCR5EolgACEAAIgKAARCYQAkSTAogkMIghQQoGCCAlSQAAglC5hgEQAiyEACEByGEQAAwBdBAAWgKABxhCAIRmYUAioAQkAECAFCQAKwADYAICEBADjAIYMACDAEhAIQEgATglMWMUJeoUESApAABIEYZAEgAABAiQ0iYLgRBQgwEIZIoZaAIEBoBxVbAQAAEAQAJCckSoACLIQLIqAAAIGgUTQcQoAjIiKBPQKRAQiAAh1pCAAgwZDhQIpACBAAKCEAqsKyAFKBEACYA1CIAADAAIgSiEQQkCAAJAh9mhBAcAxBAABABQwBEAEEqQBgMI4EAgCQFQkJQQIQQhFiIAiIDIjREYsYAmAAOsUWQIkAAAAakwJopJkhgQAZIaBAgDwgE6wDAJE5KihmaAAAQiFAGCchIIAwCtoSjJgEBSAwAgDwoAgJAgYAyzSCAo+IBIhCAQIIAEoGCASAsGBgIACChACkoQQQAA4KFEEgoAqChESGAIhKhhASAQIAAohAqAEACAA8NQQACAikQDhghEkMmLSwAcCQCJhMiDKITM7AIQ2SIAAYwAHIQDAADUEkIOFgAhFIQVAMEwjbYDLQIgMQNVAAAGAUAEtZDYcQ8YCp2CACAHDPAEoBEACAGCsoICTQOIJFCIwBoAAhAggCIC8pCAEugfIVCAyQQwQOAFIqgUAJQIQgQDADUAAQFCAwQBgAQiASAAIgiBYggSZAFBBKBAA7gCZQRAWCQRSkcAMARBUaIYoBAQAQCIgUQACATFUAgRAkAAIAACAiAFiQQJilUA5CIYQEawIL6CgQREVQCgAggAgoQAygZmASkACAxEAVYpxAAACkSAAAEAqCCEAwqAQiCATWAQAjgkFAaGAEEAoJAIAbCQGCECAAkCEpEDggIiIJEIgQAHKiAAiiQQQSihEBAAgQ0QHEJIAAhMokQqo4QVTARIxF4AtniE0BECDQGWqAAroDoq4EeAh4AKhRAAyo8SiEAESkAQRIBhQEVpbiACAwCRBAgAkaAAQCAIRQgQpgYYUAJJYAAAEEUAAAAAEIBANYIUIGIQEhIwgNhQwAgABQLFTggIAYAAE4MGKBEGSgAIgIUAQEAAAAgBsAAVABCIQASwAyuiZg2gwUAACQFChAwyICAgQAAAFAkUoASMNSBBaYCDQioArMRoR3A0koNQJYAmalARADBBAIYYAQAChMAJUpDBAqAQfs6ECAgRhA+AJIA4QgHAFoACJtAoQCACoghYAAAAAIFgCAGDI0AAXwDcpAJGASoCQROoEVAgABI4DQMAVKBBEkAokhpEQkiAgYVMqLVJAQwBQUIAAcwAigBBASLAAAAKAhIRQZMKEAYQkgEAA4EgogIAQFQUU4J8jQKYBggHIABAkglBEGKKQIJrIAAEAEFGIAQAASICoAIAgFQBQEBoLICAIkkIVmAGAIwEAgIBoAIIhTBAgdAKUlIAAAoRgBAqwIHYgKCAIAChVgUmSAoESBEYwQgggGIQmrIRRhIIFAwCAShIJG4CqIEAELIYsCDCAQCEAIFQFAAEQBQQUmXFEDGAF5gCVRIgAAABABGERBQEBgCCAAMi3Az4AASBJkiRJoCQCoBVLMAQgCYQYwAIqZACgCgQQggJSAQAAEggKIACgQgAVhBEAwJMHjBFBAgDqEhNADUUagCiIDBAJCoAYCAQBOAACIGJKVBTAJgJ0IIAgoYQAAAKBAEAFREQQA7ADgQBiIIHBiQSECKAUwxAAiWoBAECXAACAR4GTbCsEMTwnSebnB/wAgwE0qCS2VUvBAtpLACiSBIgAAQAgEhmBQQAoAEAAEIAkFSAABACABJJIKAiqjXMBQRGoIqIAAEAiEnpBkAAAIBCyMCAYYYBwAIQQCgYWEIIAgApBCIEAAAE=", ALPHA2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function decode(b64) {
  let out = new Uint8Array(b64.length * 3 >> 2), n = 0, buf = 0, bits = 0;
  for (let i = 0; i < b64.length; i++) {
    let v = ALPHA2.indexOf(b64[i]);
    v < 0 || (buf = buf << 6 | v, bits += 6, bits >= 8 && (bits -= 8, out[n++] = buf >> bits & 255));
  }
  return out.subarray(0, n);
}
var waqfBits = decode(WAQF), procliticBits = decode(PROCLITIC);
function bit(table, i) {
  if (i < 0)
    return !1;
  let byte = i >> 3;
  return byte >= table.length ? !1 : (table[byte] >> (i & 7) & 1) === 1;
}
function waqfMarked(word) {
  return bit(waqfBits, word);
}
function procliticOnset(word) {
  return bit(procliticBits, word);
}

// node_modules/@tilawa/core/dist/engine/ayah-ledger.js
function hypothesis(ayahs, idOf) {
  let ids = [], repeats = [], span = (start) => {
    let end = ids.length - 1;
    end >= start && repeats.push([start, end]);
  };
  for (let words of ayahs) {
    let ayahStart = ids.length;
    for (let word of words) {
      if (!word)
        continue;
      let start = ids.length;
      for (let phone of word)
        ids.push(idOf(phone));
      ids.length > start && span(start);
    }
    ids.length > ayahStart && span(ayahStart);
  }
  return { ids, repeats };
}
function absenceMargin(frames, idOf, ayahs, drop, from, to2) {
  if (drop < 0 || drop >= ayahs.length || to2 <= from)
    return null;
  let read = hypothesis(ayahs, idOf), skip = hypothesis(ayahs.filter((_, i) => i !== drop), idOf);
  if (!read.ids.length || !skip.ids.length)
    return null;
  let readNll = frames.nll(read.ids, from, to2, read.repeats), skipNll = frames.nll(skip.ids, from, to2, skip.repeats);
  return Number.isFinite(skipNll) ? Number.isFinite(readNll) ? readNll - skipNll : 1 / 0 : Number.isFinite(readNll) ? -1 / 0 : null;
}

// node_modules/@tilawa/core/dist/engine/seam-excision.js
function surplusNasal(raw) {
  return raw.replace(/([^āīūŋɱ§])ŋ+/gu, "$1\u0646");
}
function excisedNeighbourMargins(frames, idOf, forms, from, to2, cut) {
  if (forms.length !== 3 || forms.some((f) => !f.length) || from < frames.startFrame || to2 > frames.endFrame || cut[0] < from || cut[1] > to2 || cut[1] <= cut[0])
    return null;
  let best = (drop) => {
    let nll = 1 / 0, paths = [[]];
    for (let i = 0; i < forms.length; i++) {
      if (i === drop)
        continue;
      let prev = paths.splice(0);
      for (let path of prev)
        for (let form2 of forms[i])
          paths.push([...path, form2]);
    }
    for (let path of paths) {
      let h = hypothesis(path.map((p) => [p]), idOf);
      nll = Math.min(nll, frames.nll(h.ids, from, to2, h.repeats, cut));
    }
    return nll;
  }, read = best(-1);
  return Number.isFinite(read) ? [best(0) - read, best(1) - read] : null;
}

// node_modules/@tilawa/core/dist/engine/madd-drops.js
var MADD = /* @__PURE__ */ new Set(["\u0101", "\u012B", "\u016B"]), CONSONANTS3 = new Set("\u0621\u0628\u062A\u062B\u062C\u062D\u062E\u062F\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063A\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u0648\u064A\u026B\u0280QTBJD"), isMaddLetter = (p) => MADD.has(p);
function isMaddCode(c) {
  return c === 257 || c === 299 || c === 363;
}
function stemConsonant(phonemes, start, end) {
  let i = end - 1;
  for (; i >= start && MADD.has(phonemes[i]); )
    i--;
  for (; i >= start && !CONSONANTS3.has(phonemes[i]); )
    i--;
  return i;
}
var cache4 = /* @__PURE__ */ new WeakMap();
function maddSites(index) {
  let hit = cache4.get(index);
  if (hit)
    return hit;
  let ws2 = wordSkeletons(index), empty = { munfasil: /* @__PURE__ */ new Map(), drops: /* @__PURE__ */ new Map() };
  if (!ws2)
    return cache4.set(index, empty), empty;
  let { skels, ids, idBySkel } = ws2, words = index.words, phonemes = index.phonemes, nWords = words.length, munfasil = /* @__PURE__ */ new Map(), drops = /* @__PURE__ */ new Map(), byShortId = /* @__PURE__ */ new Map(), candidateCount = 0;
  for (let i = 0; i < nWords - 1; i++) {
    let w = words[i];
    if (w.end <= w.start || !isMaddCode(phonemes.charCodeAt(w.end - 1)))
      continue;
    let n = words[i + 1];
    if (n.surah !== w.surah || n.ayah !== w.ayah || n.end <= n.start || phonemes.charCodeAt(n.start) !== 1569)
      continue;
    munfasil.set(i, i + 1);
    let sk = skels[i] ?? "";
    if (sk.length < 2)
      continue;
    let last = sk.charCodeAt(sk.length - 1);
    if (last !== 1575 && last !== 1608 && last !== 1610)
      continue;
    let shortId = idBySkel.get(sk.slice(0, -1));
    if (shortId === void 0 || i + 3 >= nWords || words[i + 3].surah !== w.surah)
      continue;
    let cand = { i, surah: w.surah, ayah: w.ayah, s1: ids[i + 1], s2: ids[i + 2], s3: ids[i + 3] }, list = byShortId.get(shortId);
    list ? list.push(cand) : byShortId.set(shortId, [cand]), candidateCount++;
  }
  if (candidateCount > 0)
    for (let j = 0; j + 4 <= nWords; j++) {
      let cands = byShortId.get(ids[j]);
      if (!cands)
        continue;
      let there = words[j];
      if (there.surah !== words[j + 3].surah || there.end <= there.start || isMaddCode(phonemes.charCodeAt(there.end - 1)))
        continue;
      let id1 = ids[j + 1], id2 = ids[j + 2], id3 = ids[j + 3];
      for (let c = 0; c < cands.length; c++) {
        let cand = cands[c];
        drops.has(cand.i) || cand.s1 !== id1 || cand.s2 !== id2 || cand.s3 !== id3 || there.surah === cand.surah && there.ayah === cand.ayah || drops.set(cand.i, { next: cand.i + 1, alt: phonemes.slice(there.start, there.end) });
      }
    }
  let sites = { munfasil, drops };
  return cache4.set(index, sites), sites;
}

// node_modules/@tilawa/core/dist/engine/formula-slots.js
var cache5 = /* @__PURE__ */ new WeakMap();
function formulaSlots(index) {
  let hit = cache5.get(index);
  if (hit)
    return hit;
  let slots = /* @__PURE__ */ new Map(), ws2 = wordSkeletons(index);
  if (!ws2)
    return cache5.set(index, slots), slots;
  let { ids, uniqueCount } = ws2, { ayahFirst, ayahLast } = ayahLayout(index), words = index.words, phonemes = index.phonemes, stride = uniqueCount, useIntKey = stride > 0 && stride * stride < Number.MAX_SAFE_INTEGER, groups = /* @__PURE__ */ new Map(), multi = [];
  for (let a = 0; a < ayahLast.length; a++) {
    let first = ayahFirst[a], i = ayahLast[a];
    if (i - first < 2 || words[i - 2].start === words[i - 2].end || words[i - 1].start === words[i - 1].end || words[i].start === words[i].end)
      continue;
    let key = useIntKey ? ids[i - 2] * stride + ids[i - 1] : `${ids[i - 2]}\0${ids[i - 1]}`, v = groups.get(key);
    if (v === void 0)
      groups.set(key, i);
    else if (typeof v == "number") {
      let arr = [v, i];
      groups.set(key, arr), multi.push(arr);
    } else
      v.push(i);
  }
  multi.sort((x, y) => x[0] - y[0]);
  for (let g = 0; g < multi.length; g++) {
    let group = multi[g];
    for (let a = 0; a < group.length; a++) {
      let i = group[a], ownId = ids[i], forms = /* @__PURE__ */ new Set();
      for (let b = 0; b < group.length; b++) {
        let j = group[b];
        if (ownId === ids[j])
          continue;
        let w = words[j];
        forms.add(phonemes.slice(w.start, w.end));
      }
      forms.size && slots.set(i, [...forms]);
    }
  }
  return cache5.set(index, slots), slots;
}

// node_modules/@tilawa/core/dist/engine/legal-forms.js
function legalForms(index, wi) {
  let own = index.phonemes.slice(index.words[wi].start, index.words[wi].end);
  if (!index.capabilities?.legalVariants)
    return [own];
  let wasl = index.waslForms?.[wi];
  return [.../* @__PURE__ */ new Set([own, ...index.waqfForms?.[wi] ?? [], ...wasl ? [wasl] : [], ...index.wordForms?.[wi] ?? []])];
}
function legalReadings(index, ws2, vary, cap = 12) {
  let base = ws2.map((wi) => index.phonemes.slice(index.words[wi].start, index.words[wi].end)), out = /* @__PURE__ */ new Set([base.join("")]);
  if (ws2.forEach((wi, i) => {
    if (vary.has(wi))
      for (let f of legalForms(index, wi))
        out.add(base.map((b, j) => j === i ? f : b).join(""));
  }), ws2.length > 1 && vary.has(ws2[0]) && vary.has(ws2[ws2.length - 1]))
    for (let f of legalForms(index, ws2[0]))
      for (let g of legalForms(index, ws2[ws2.length - 1]))
        out.add(base.map((b, j) => j === 0 ? f : j === ws2.length - 1 ? g : b).join(""));
  return [...out].slice(0, cap);
}

// node_modules/@tilawa/core/dist/engine/checker.js
var JUMP = 20, LEAD = 1, PHRASE = 1 / 64, WRONG = 0.3, SOFT = 3, HELD3 = 2, MIN_HARD = 2, MIN_ADDED = 3, MIN_COVERAGE = 0.5, ONSET = 3, HISTORY = 160, AFTER_DROP = 24, MAX_WINDOW = 240, KEEP = 120, AHEAD_AYAHS2 = 2, PHRASE_MAX_COST2 = 0.3, JUMP_WORDS = 4, FITS_PASSAGE = 0.35, SUPPORT = 10, UNSURE = 0.8, MANNER = {
  \u0646: "nasal",
  \u0645: "nasal",
  \u014B: "nasal",
  \u0271: "nasal",
  \u0631: "liquid",
  \u0644: "liquid",
  \u0280: "liquid",
  \u026B: "liquid",
  \u0648: "glide",
  \u064A: "glide",
  \u0621: "obstruent",
  \u0628: "obstruent",
  \u062A: "obstruent",
  \u062B: "obstruent",
  \u062C: "obstruent",
  \u062D: "obstruent",
  \u062E: "obstruent",
  \u062F: "obstruent",
  \u0630: "obstruent",
  \u0632: "obstruent",
  \u0633: "obstruent",
  \u0634: "obstruent",
  \u0635: "obstruent",
  \u0636: "obstruent",
  \u0637: "obstruent",
  \u0638: "obstruent",
  \u0639: "obstruent",
  \u063A: "obstruent",
  \u0641: "obstruent",
  \u0642: "obstruent",
  \u0643: "obstruent",
  \u0647: "obstruent",
  Q: "obstruent",
  T: "obstruent",
  B: "obstruent",
  J: "obstruent",
  D: "obstruent"
}, PAUSE_TOKEN = new Set("\xA7"), SUFFIX_HOLD_MS = 240, INF2 = 1 / 0, OP_START = 0, OP_INS = 1, OP_DIAG = 2, OP_DEL = 3, OP_JUMP = 4, OP_LEAD = 5, copyTextCache = /* @__PURE__ */ new WeakMap();
function copyTextOf(index) {
  let hit = copyTextCache.get(index);
  if (hit)
    return hit;
  let { ayahFirst, ayahLast } = ayahLayout(index), words = index.words, ref2 = index.phonemes, ws2 = wordSkeletons(index), copyText = /* @__PURE__ */ new Set(), skel = new Array(ayahFirst.length), copies = /* @__PURE__ */ new Map();
  for (let a = 0; a < ayahFirst.length; a++) {
    let first = ayahFirst[a], last = ayahLast[a], t = "";
    if (ws2) {
      let skels = ws2.skels;
      for (let i = first; i <= last; i++)
        t += `${skels[i]}\0`;
    } else if (index.wordText)
      for (let i = first; i <= last; i++)
        t += `${letterSkeleton(index.wordText[i] ?? "")}\0`;
    else
      t = ref2.slice(words[first].start, words[last].end);
    t || (t = ref2.slice(words[first].start, words[last].end)), skel[a] = t, copies.set(t, (copies.get(t) ?? 0) + 1);
  }
  for (let a = 0; a < skel.length; a++)
    if ((copies.get(skel[a]) ?? 0) > 1)
      for (let w = ayahFirst[a]; w <= ayahLast[a]; w++)
        copyText.add(w);
  for (let s of slotSpans(index)) {
    let slot = new Set(s.slots);
    for (let st of s.starts)
      for (let off = 0; off < s.length; off++)
        slot.has(off) || copyText.add(st + off);
  }
  return copyTextCache.set(index, copyText), copyText;
}
function createChecker(index, options = {}) {
  let policy = options.policy ?? {}, confirm = policy.confirm ?? { after: "delay", ms: 2500 }, afterOmissionWords = policy.confirmOmission?.afterWords;
  if (policy.confirmOmission !== void 0 && (afterOmissionWords === void 0 || !Number.isSafeInteger(afterOmissionWords) || afterOmissionWords < 1))
    throw new RangeError("confirmOmission.afterWords must be a positive integer");
  let omissionDue = (policy.refinements ?? {}).omissionDue !== !1, minConfidence = policy.minConfidence ?? 0.6, tokenId = new Map([...index.tokens].map((t, i) => [t, i + 1])), frames = policy.localWindow ?? !0 ? new PosteriorFrames(index.tokens.size) : null, support = typeof policy.localWindow == "object" ? policy.localWindow.nats : SUPPORT, feat = options.features ?? {}, modernRef = !!index.capabilities?.legalVariants, verifySkips = () => feat.verifySkips ?? modernRef, flankAnchor = feat.declaredFlankAnchor ?? index.capabilities?.declaredFlankAnchor ?? modernRef, occurrencesOn = feat.occurrences ?? index.capabilities?.occurrences ?? modernRef, occurrence = 1, omissionChannel = channelFromCounts(options.channel ?? LISTENER_CHANNEL), rankOmission = omissionChannel.phones.length > 0, ref2 = index.phonemes, words = index.words, lexical = lexicalWords(index), insertionEvidence = /* @__PURE__ */ new Map(), insertionKey = (word, observed, from, to2) => JSON.stringify([word.surah, word.ayah, word.word, observed, from, to2]), seamExcisionCache = /* @__PURE__ */ new Map(), parallels = parallelPaths(index), madd = maddSites(index), formulas = formulaSlots(index), allSpans = slotSpans(index), spanById = new Map(allSpans.map((s) => [spanId(s), s])), resolvedSpans = /* @__PURE__ */ new Set(), watching = /* @__PURE__ */ new Set(), cursor = -1, readAyah = /* @__PURE__ */ new Map(), lockedAyah = /* @__PURE__ */ new Map(), readEnds = /* @__PURE__ */ new Map(), settled = -1, lockSurah = -1, pendingGap = null, ledgerDone = /* @__PURE__ */ new Set(), ledgerIssues = /* @__PURE__ */ new Map(), ledgerSpans = /* @__PURE__ */ new Map(), chunkFrom = 0, frozen = /* @__PURE__ */ new Map(), isWordStart = wordStartFn(index), { ayahOf, ayahFirst, ayahLast } = ayahLayout(index), { basmala } = fatihaMeta(index), phrases = [
    ...options.phrases?.phrases.map(({ p }) => normalizePhonemesForReference(p, index)) ?? [],
    basmala
  ], nextWord = (wi) => {
    let k = wi + 1;
    for (; k < words.length && words[k].end === words[k].start; )
      k++;
    return k;
  }, prevWord = (wi) => {
    let k = wi - 1;
    for (; k > 0 && words[k].end === words[k].start; )
      k--;
    return k;
  }, wordIndex = (r) => words.findIndex((w) => w.surah === r.surah && w.ayah === r.ayah && w.word === r.word), toRef = (i) => ({ surah: words[i].surah, ayah: words[i].ayah, word: words[i].word }), latched = !options.passage, passage = options.passage && { from: wordIndex(options.passage.from), to: wordIndex(options.passage.to) }, offPassage = (wi) => !!passage && (ayahOf[wi] < ayahOf[passage.from] - 1 || ayahOf[wi] > ayahOf[passage.to] + 1), fitsPassage = (from, to2) => {
    let text = ref2.slice(words[from].start, words[to2].end), a = alignSubstring(ref2, words[passage.from].start, words[passage.to].end, text, isWordStart);
    return !!a && a.cost / 10 / text.length < FITS_PASSAGE;
  }, frameMs = 0, nowMs = 0, trackerLocked = !1, placed = !1, declared = !!passage, obs = [], pastMadd = [], labelledPause = (prev) => {
    if (frameMs <= 0 || prev < 0 || prev + 1 >= obs.length)
      return !1;
    let a = obs[prev].end + 1, b = obs[prev + 1].start;
    if (frames && frames.startFrame >= 0 && a >= frames.startFrame && b <= frames.endFrame) {
      let id = tokenId.get(obs[prev].p);
      if (id)
        for (; a < b; ) {
          let row = frames.row(a), best = 0;
          for (let i = 1; i < row.length; i++)
            row[i] > row[best] && (best = i);
          if (best !== id)
            break;
          a++;
        }
    }
    if (b - a < minGapFrames(frameMs))
      return !1;
    if (!frames || frames.startFrame < 0 || a < frames.startFrame || b > frames.endFrame)
      return !0;
    let owns = Math.log(0.5);
    for (let f = a; f < b; f++)
      if (frames.row(f)[0] < owns)
        return !1;
    return !0;
  }, measureMadd = (aligned) => {
    let exact = /* @__PURE__ */ new Map(), seen = /* @__PURE__ */ new Set();
    for (let s of aligned)
      s.op === "diag" && ref2[s.ref] === obs[s.obs].p && (exact.set(s.ref, s.obs), seen.add(index.wordAt(s.ref)));
    let out = [];
    for (let wi of seen) {
      let next = madd.munfasil.get(wi);
      if (next === void 0)
        continue;
      let cons = stemConsonant(ref2, words[wi].start, words[wi].end), hamza = words[next].start, consObs = exact.get(cons), hamzaObs = exact.get(hamza);
      if (cons < words[wi].start || consObs === void 0 || hamzaObs === void 0 || hamzaObs <= consObs)
        continue;
      let span = obs[hamzaObs].start - obs[consObs].start;
      if (span <= 0)
        continue;
      let pause = !1;
      for (let k = consObs; k < hamzaObs && !pause; k++)
        pause = labelledPause(k);
      let matched = !1;
      if (!pause)
        for (let s of aligned)
          s.op !== "diag" || s.obs <= consObs || s.obs >= hamzaObs || s.ref < words[wi].start || s.ref >= words[wi].end || ref2[s.ref] === obs[s.obs].p && isMaddLetter(ref2[s.ref]) && (matched = !0);
      out.push({ word: wi, frame: obs[consObs].start, span, consObs, hamzaObs, pause, matched });
    }
    return out;
  }, maddNow = (aligned) => {
    let hits = measureMadd(aligned).sort((a, b) => a.frame - b.frame), baseline = pastMadd.map((p) => ({ ...p })), flags = [];
    for (let m of hits) {
      let earlier = baseline.filter((b) => b.frame < m.frame), min = earlier.reduce((n, b) => Math.min(n, b.span), 1 / 0);
      madd.drops.has(m.word) && !m.pause && earlier.length > 0 && m.span < min ? flags.push(m) : m.matched && !m.pause && !baseline.some((b) => b.frame === m.frame) && baseline.push({ frame: m.frame, span: m.span });
    }
    return { flags, baseline };
  }, anchor = null, lead = 0, fromLock = !1, lo2 = 0, hi = 0, furthest = -1, open = /* @__PURE__ */ new Map(), decided = /* @__PURE__ */ new Set(), confirmedSkips = [], overlapsConfirmedSkip = (word, last) => confirmedSkips.some((s) => word <= s.last && s.word <= last), emitted = [], seq = 0, event = (o, state, confidence) => {
    let { issue } = o, conf = confidence ?? clarity(issue), e = {
      type: "checker",
      v: 1,
      id: o.id,
      timeMs: nowMs,
      state,
      errorClass: issue.cls,
      location: toRef(issue.shownFrom ?? issue.word),
      expected: ref2.slice(words[issue.shownFrom ?? issue.word].start, words[issue.last].end),
      ...issue.heardUnion ? { observed: issue.heardUnion.observed } : issue.observed !== void 0 ? { observed: issue.observed } : {},
      confidence: conf,
      ...occurrencesOn ? { occurrence: o.occurrence ?? occurrence } : {},
      ...o.due && state === "suspected" && { due: !0 }
    };
    return emitted.push(e), e;
  }, clarity = (issue) => {
    let from = Math.max(0, Math.min(issue.obsFrom, obs.length - 1)), to2 = Math.min(obs.length, Math.max(issue.obsTo, from + 1)), span = issue.cls === "omitted_word" || issue.cls === "skipped_passage" ? obs.slice(Math.max(0, from - 3), to2 + 3) : obs.slice(from, to2);
    return span.length ? span.reduce((a, p) => a + p.conf, 0) / span.length : 0;
  }, decide = (o, out, state) => {
    if (open.delete(o.issue.word), decided.add(o.issue.word), o.issue.cls === "skipped_passage" && overlapsConfirmedSkip(o.issue.word, o.issue.last)) {
      out.push(event(o, "resolved"));
      return;
    }
    let finalState = state ?? (sureOf(o) ? "confirmed" : "uncertain");
    o.issue.cls === "skipped_passage" && finalState === "confirmed" && confirmedSkips.push({ word: o.issue.word, last: o.issue.last }), out.push(event(o, finalState));
  }, steps = [], supported = (issue, requireFinite = !1, margin) => {
    if (issue.lexicon || issue.madd || !frames || frames.startFrame < 0 || issue.cls === "skipped_passage" && !verifySkips())
      return null;
    let heardAt = (wi) => steps.filter((s) => s.op === "diag" && index.wordAt(s.ref) === wi).map((s) => s.obs), before = prevWord(issue.word), after = issue.cls === "added_word" ? issue.word : nextWord(issue.last), left = before < issue.word ? heardAt(before) : [], right = after < words.length ? heardAt(after) : [], from = left.length ? before : issue.word, to2 = right.length ? after : issue.cls === "added_word" ? issue.word : issue.last, at = (issue.supportRange ? [issue.supportRange[0], issue.supportRange[1] - 1] : [...left, ...right, ...issue.obsTo > issue.obsFrom ? [issue.obsFrom, issue.obsTo - 1] : []]).filter((k) => k >= 0 && k < obs.length);
    if (!at.length && !issue.wordLocal)
      return null;
    let ids = (s) => [...s].map((p) => tokenId.get(p) ?? 0);
    if (issue.wordLocal && issue.obsTo > issue.obsFrom) {
      let a0 = obs[issue.obsFrom].start, b0 = obs[issue.obsTo - 1].end + 1;
      if (a0 < frames.startFrame || b0 > frames.endFrame)
        return null;
      let word = ref2.slice(words[issue.word].start, words[issue.last].end), need2 = margin ?? supportNeed(issue), expectedNll2 = frames.nll(ids(word), a0, b0), observedNll2 = frames.nll(ids(issue.observed ?? ""), a0, b0);
      return requireFinite && (!Number.isFinite(expectedNll2) || !Number.isFinite(observedNll2)) ? null : expectedNll2 - observedNll2 >= need2;
    }
    if (issue.pair && issue.supportRange && issue.supportRange[1] > issue.supportRange[0]) {
      let a0 = obs[issue.supportRange[0]].start, b0 = obs[issue.supportRange[1] - 1].end + 1;
      if (a0 < frames.startFrame || b0 > frames.endFrame)
        return null;
      let through = nextWord(issue.last), writtenPair = ref2.slice(words[issue.word].start, words[through].end), need2 = margin ?? supportNeed(issue), expectedNll2 = frames.nll(ids(writtenPair), a0, b0), observedNll2 = frames.nll(ids(issue.pair), a0, b0);
      return requireFinite && (!Number.isFinite(expectedNll2) || !Number.isFinite(observedNll2)) ? null : expectedNll2 - observedNll2 >= need2;
    }
    if (!at.length)
      return null;
    let f0 = obs[Math.min(...at)].start, f1 = obs[Math.max(...at)].end + 1;
    if (f0 < frames.startFrame || f1 > frames.endFrame)
      return null;
    if (issue.phrase && issue.supportRange) {
      let collapse = (t) => collapseHeld([...t]).join(""), altNll = frames.nll(ids(collapse(issue.phrase.alt)), f0, f1);
      if (!Number.isFinite(altNll))
        return requireFinite ? null : !1;
      let writtenIds = ids(collapse(issue.phrase.written));
      return frames.nll(writtenIds, f0, f1) - altNll >= issue.phrase.need;
    }
    let span = (a, b) => a < b ? ref2.slice(words[a].start, words[b - 1].end) : "", written = ref2.slice(words[from].start, words[to2].end), observed = issue.observed ?? "", decoded = issue.cls === "added_word" ? span(from, issue.word) + observed + span(issue.word, to2 + 1) : span(from, issue.word) + (issue.cls === "wrong_word" ? observed : "") + span(issue.last + 1, to2 + 1), need = margin ?? supportNeed(issue), nll = (labels, a, b) => issue.cls === "skipped_passage" && labels.length > b - a ? 1 / 0 : frames.nll(labels, a, b), expectedNll = nll(ids(written), f0, f1), observedNll = nll(ids(decoded), f0, f1);
    if (requireFinite && (!Number.isFinite(expectedNll) || !Number.isFinite(observedNll)))
      return null;
    if (!modernRef)
      return expectedNll - observedNll >= need;
    let leftWords = wordRange(from, issue.word), rightWords = issue.cls === "added_word" ? wordRange(issue.word, to2 + 1) : wordRange(issue.last + 1, to2 + 1), middle = issue.cls === "added_word" ? [] : wordRange(issue.word, issue.last + 1), writtenForms = legalReadings(index, [...leftWords, ...middle, ...rightWords], /* @__PURE__ */ new Set([...leftWords, ...rightWords, ...middle.length === 1 ? middle : []]), 8).map(ids), leftForms = legalReadings(index, leftWords, new Set(leftWords), 3), rightForms = legalReadings(index, rightWords, new Set(rightWords), 3), middleSaid = issue.cls === "omitted_word" || issue.cls === "skipped_passage" ? "" : observed, decodedForms = [...new Set(leftForms.flatMap((l) => rightForms.map((r) => l + middleSaid + r)))].map(ids), e = Math.min(...writtenForms.map((w) => nll(w, f0, f1))), o = Math.min(...decodedForms.map((d) => nll(d, f0, f1)));
    return e - o >= need;
  }, wordRange = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, i) => a + i), flankHeld = (issue) => {
    if (!flankAnchor || trackerLocked || !declared || !passage)
      return !0;
    let anchored = (wi) => {
      let need = Math.min(ONSET, words[wi].end - words[wi].start), n = 0;
      for (let s of steps)
        s.op === "diag" && index.wordAt(s.ref) === wi && ref2[s.ref] === obs[s.obs]?.p && n++;
      return n >= need;
    }, before = prevWord(issue.word), after = issue.cls === "added_word" ? issue.word : nextWord(issue.last), inside = (wi) => wi >= passage.from && wi <= passage.to, flanks = [before < issue.word ? before : -1, after < words.length ? after : -1].filter((wi) => wi >= 0 && inside(wi));
    return flanks.length > 0 && flanks.every(anchored);
  }, waqfEdge = new Set("\u014B\u0271\xA7"), stripEdge = (s) => {
    let a = 0, b = s.length;
    for (; a < b && waqfEdge.has(s[a]); )
      a++;
    for (; b > a && waqfEdge.has(s[b - 1]); )
      b--;
    return s.slice(a, b);
  }, heardSpan = (issue) => {
    let from = Math.max(0, issue.obsFrom), to2 = Math.min(obs.length, issue.obsTo), live2 = from < to2 ? obs.slice(from, to2).filter((p) => !p.junk).map((p) => p.p).join("") : "";
    return stripEdge(live2 || issue.observed || "");
  }, consonantCount = (s) => collapseHeld([...s]).filter((p) => CONSONANTS.has(p)).length, lastManner = (phones) => {
    let bare = stripEdge(phones);
    for (let i = bare.length - 1; i >= 0; i--) {
      let m = MANNER[bare[i]];
      if (m)
        return m;
    }
    return null;
  }, pausalManner = (wi) => lastManner(index.isolatedWordForms?.[wi] || ref2.slice(words[wi].start, words[wi].end)), heardSure = (issue) => issue.manner === !0 || clarity(issue) >= minConfidence, supportNeed = (issue) => {
    let weak = issue.cls === "wrong_word" && changedClarity(issue) < UNSURE;
    if (issue.manner)
      return weak ? 2 * support : support;
    if (issue.stringPath) {
      let heard = heardSpan(issue), written = ref2.slice(words[issue.word].start, words[issue.last].end);
      if (consonantCount(heard) <= consonantCount(written) && lexical.surplusWord(issue.word, heard) === null)
        return 2 * support;
    }
    return weak ? 2 * support : support;
  }, changedClarity = (issue) => {
    let heard = obs.slice(Math.max(0, issue.obsFrom), issue.obsTo), changed = align(ref2.slice(words[issue.word].start, words[issue.last].end), heard.map((p) => p.p).join("")).flatMap((o) => o.op === "sub" || o.op === "ins" ? [heard[o.obsAt].conf] : []);
    return changed.length ? changed.reduce((a, c) => a + c, 0) / changed.length : 1;
  }, continuationFit = (issue, cutAt, to2) => {
    let from = words[issue.word]?.start;
    if (from === void 0 || cutAt <= from || from >= hi || cutAt > hi)
      return null;
    let heard = obs.slice(issue.obsTo, to2).map((p) => p.p).join("");
    return issueDropFit(ref2.slice(from, hi), ref2.slice(cutAt, hi), heard);
  }, insertionFit = (issue, to2) => {
    let from = words[issue.word]?.start;
    if (from === void 0 || issue.obsTo <= issue.obsFrom || to2 <= issue.obsTo || from >= hi)
      return null;
    let heard = obs.slice(issue.obsFrom, to2).map((p) => p.p).join(""), kept = obs.slice(issue.obsTo, to2).map((p) => p.p).join("");
    return insertionDropFit(ref2.slice(from, hi), heard, kept);
  }, sealAll = (out) => {
    for (let o of [...open.values()])
      open.delete(o.issue.word), decided.add(o.issue.word), out.push(event(o, "uncertain"));
  }, sealOpen = (out, skip) => {
    let ordered = [...open.values()].sort((a, b) => a.issue.obsFrom - b.issue.obsFrom), keep = /* @__PURE__ */ new Set();
    for (let o of ordered) {
      let next = ordered.find((x) => x.issue.obsFrom > o.issue.obsTo), to2 = next ? next.issue.obsFrom : obs.length, fit = continuationFit(o.issue, words[o.issue.word].end, to2), inserted = o.issue.cls === "added_word" ? insertionFit(o.issue, to2) : null;
      (fit?.explains || inserted?.explains) && keep.add(o.issue.word);
    }
    for (let o of [...open.values()])
      keep.has(o.issue.word) || skip?.has(o.issue.word) || (open.delete(o.issue.word), decided.add(o.issue.word), out.push(event(o, "uncertain")));
  }, noteSpan = (wi) => {
    if (!(wi < 0))
      for (let s of allSpans) {
        let id = spanId(s);
        resolvedSpans.has(id) || watching.has(id) || s.starts.some((st) => wi >= st && wi < st + s.length) && watching.add(id);
      }
  }, heldSlot = (wi) => {
    for (let id of watching) {
      if (resolvedSpans.has(id))
        continue;
      let s = spanById.get(id);
      if (s) {
        for (let st of s.starts)
          for (let off of s.slots)
            if (st + off === wi)
              return !0;
      }
    }
    return !1;
  }, slotWords = () => {
    let out = /* @__PURE__ */ new Set();
    for (let id of watching) {
      if (resolvedSpans.has(id))
        continue;
      let s = spanById.get(id);
      if (s)
        for (let st of s.starts)
          for (let off of s.slots)
            out.add(st + off);
    }
    return out;
  }, resolveWatching = () => {
    for (let id of watching)
      resolvedSpans.add(id);
    watching.clear();
  }, sureOf = (o) => (declared && !latched || trackerLocked) && heardSure(o.issue) && supported(o.issue) !== !1 && flankHeld(o.issue), releaseFrozen = (out, drop, from = -1, end = 1 / 0) => {
    for (let [wi, f] of [...frozen])
      wi < from || wi >= end || (frozen.delete(wi), decided.add(f.o.issue.word), out.push(event(f.o, drop ? "resolved" : f.sure ? "confirmed" : "uncertain")));
  }, freezeSlot = (wi, o) => {
    frozen.has(wi) || (frozen.set(wi, { o, sure: sureOf(o) }), open.delete(wi));
  }, spanStillOpen = (wi) => {
    for (let id of watching) {
      if (resolvedSpans.has(id))
        continue;
      let s = spanById.get(id);
      if (s && s.starts.some((st) => wi >= st && wi < st + s.length + 4))
        return !0;
    }
    return !1;
  }, rebase = (from, to2, out) => {
    let span = allSpans.find((s) => s.starts.includes(from) && s.starts.includes(to2));
    if (!span || anchor === null)
      return;
    let delta = to2 - from, end = from + span.length, slotAt = new Set(span.slots.map((off) => from + off));
    for (let wi of [...open.keys()]) {
      if (wi < from || wi >= end)
        continue;
      let o = open.get(wi);
      if (open.delete(wi), slotAt.has(wi))
        out.push(event(o, "resolved"));
      else {
        let moved = o.issue.word + delta;
        if (decided.has(moved))
          decided.add(o.issue.word), out.push(event(o, "resolved"));
        else {
          let issue = { ...o.issue, word: moved, last: o.issue.last + delta };
          open.set(issue.word, { ...o, issue });
        }
      }
    }
    releaseFrozen(out, !0, from, end);
    for (let w of [...decided])
      w >= from && w < end && !slotAt.has(w) && decided.add(w + delta);
    for (let [w, last] of [...ledgerSpans])
      w < from || w >= end || (ledgerSpans.delete(w), slotAt.has(w) || ledgerSpans.set(w + delta, last + delta));
    for (let sk of [...confirmedSkips])
      sk.word >= from && sk.word < end && !slotAt.has(sk.word) && confirmedSkips.push({ word: sk.word + delta, last: sk.last + delta });
    anchor >= from && anchor <= end ? anchor += delta : anchor < from && (anchor = to2), furthest >= from && furthest < end && (furthest += delta), furthest < anchor && (furthest = anchor), passage && (passage.from += delta, passage.to = Math.max(passage.from, passage.to + delta)), clearLedger();
    let ayah = ayahOf[anchor];
    lo2 = words[ayahFirst[Math.max(0, ayah - 1)]].start;
    let far = ayahOf[Math.max(anchor, furthest)];
    hi = words[ayahLast[Math.min(ayahLast.length - 1, far + AHEAD_AYAHS2)]].end;
  }, dropAnchor = (out) => {
    for (let wi of [...ledgerIssues.keys()]) {
      let o = open.get(wi);
      if (ledgerIssues.delete(wi), !o)
        continue;
      open.delete(wi), decided.add(wi);
      let finalState = sureOf(o) ? "confirmed" : "uncertain";
      o.issue.cls === "skipped_passage" && finalState === "confirmed" && confirmedSkips.push({ word: o.issue.word, last: o.issue.last }), out.push(event(o, finalState));
    }
    sealAll(out), anchor = null, furthest = -1, obs = obs.slice(-AFTER_DROP);
  }, clearLedger = () => {
    readAyah.clear(), lockedAyah.clear(), readEnds.clear(), settled = -1, lockSurah = -1, pendingGap = null, ledgerIssues.clear();
  }, growSpan = (map, ayah, word, frameFrom, frameTo) => {
    let h = map.get(ayah);
    h ? (h.wordFrom = Math.min(h.wordFrom, word), h.wordTo = Math.max(h.wordTo, word), h.frameFrom = Math.min(h.frameFrom, frameFrom), h.frameTo = Math.max(h.frameTo, frameTo)) : map.set(ayah, { wordFrom: word, wordTo: word, frameFrom, frameTo });
  }, noteRead = (word, end) => {
    let ends = readEnds.get(word);
    if (!ends)
      return void readEnds.set(word, [end]);
    ends.includes(end) || (ends.push(end), ends.sort((x, y) => x - y), ends.length > 8 && ends.shift());
  }, saidBefore = (word, by, past) => {
    let ends = readEnds.get(word), end = -1;
    if (ends)
      for (let e of ends)
        e <= by && (end = e);
    if (end < 0)
      return !1;
    let onPast = 1 / 0;
    for (let [w, later] of readEnds) {
      if (w <= past)
        continue;
      let next = readEnds.get(nextWord(w));
      for (let e of later)
        e > end && e < onPast && next?.some((f) => f > e && f <= by) && (onPast = e);
    }
    if (onPast === 1 / 0)
      return !0;
    for (let [w, later] of readEnds)
      if (w <= word && later.some((e) => e > onPast && e <= by))
        return !1;
    return !0;
  }, ayahText = (ayah) => {
    let ws2 = wordSkeletons(index), s = "";
    if (ws2) {
      let skels = ws2.skels;
      for (let i = ayahFirst[ayah]; i <= ayahLast[ayah]; i++)
        s += `${skels[i]}\0`;
    } else
      for (let i = ayahFirst[ayah]; i <= ayahLast[ayah]; i++)
        s += `${letterSkeleton(index.wordText?.[i] ?? "")}\0`;
    return s || ref2.slice(words[ayahFirst[ayah]].start, words[ayahLast[ayah]].end);
  }, copyText = copyTextOf(index), wordPhones = (from, to2) => {
    let out = [];
    for (let i = from; i <= to2; i++)
      out.push(ref2.slice(words[i].start, words[i].end));
    return out;
  }, spanFrames = (ayah) => readAyah.get(ayah) ?? lockedAyah.get(ayah), ledgerFloor = () => {
    if (!pendingGap || !frames)
      return null;
    let span = spanFrames(pendingGap.left);
    return span ? span.frameFrom : null;
  }, closeGap = (out, issues, left, right, force) => {
    if (!frames || frames.startFrame < 0 || words[ayahFirst[left]].surah !== words[ayahFirst[right]].surah)
      return;
    let rightLock = lockedAyah.get(right), rightRead = readAyah.get(right), wordTo = Math.max(rightLock?.wordTo ?? -1, rightRead?.wordTo ?? -1);
    if (!force && wordTo < ayahLast[right] && settled <= right)
      return;
    pendingGap && pendingGap.left === left && pendingGap.right === right && (pendingGap = null);
    let leftSpan = spanFrames(left), rightTo = Math.max(rightLock?.frameTo ?? 0, rightRead?.frameTo ?? 0);
    if (!leftSpan || wordTo < ayahFirst[right] || rightTo <= leftSpan.frameFrom || leftSpan.frameFrom < frames.startFrame || rightTo > frames.endFrame)
      return;
    let leftTo = Math.max(leftSpan.wordTo, lockedAyah.get(left)?.wordTo ?? -1), leftWords = wordPhones(Math.max(ayahFirst[left], leftSpan.wordFrom), Math.min(ayahLast[left], leftTo)), rightWords = wordPhones(ayahFirst[right], Math.min(ayahLast[right], wordTo)), idOf = (p) => tokenId.get(p) ?? 0, at = 0, boundary = rightLock?.frameFrom ?? rightRead?.frameFrom ?? rightTo;
    for (let i = 0; i < obs.length; i++)
      obs[i].start < boundary && (at = i);
    for (let a = left + 1; a < right; a++) {
      if (ayahFinished(a) || ledgerDone.has(a) || ayahText(a) === ayahText(left) || ayahText(a) === ayahText(right) || words.slice(ayahFirst[a], ayahLast[a] + 1).filter((w) => w.end > w.start).length < 3)
        continue;
      let margin = absenceMargin(frames, idOf, [leftWords, wordPhones(ayahFirst[a], ayahLast[a]), rightWords], 1, leftSpan.frameFrom, rightTo);
      if (ledgerDone.add(a), margin === null || margin < 4)
        continue;
      let shown = ayahFirst[a];
      for (; shown <= ayahLast[a] && saidBefore(shown, boundary, ayahLast[a]); )
        shown++;
      if (shown > ayahLast[a])
        continue;
      let wi = ayahFirst[a];
      if (decided.has(wi) || heldSlot(wi) || overlapsConfirmedSkip(wi, ayahLast[a]))
        continue;
      let openIssue = open.get(wi);
      if (openIssue && openIssue.issue.cls !== "wrong_word" && openIssue.issue.cls !== "omitted_word") {
        openIssue.issue.cls === "skipped_passage" && ledgerSpans.set(wi, ayahLast[a]);
        continue;
      }
      let existing = issues.get(wi);
      if (existing && existing.cls !== "wrong_word" && existing.cls !== "omitted_word") {
        existing.cls === "skipped_passage" && ledgerSpans.set(wi, ayahLast[a]);
        continue;
      }
      openIssue && (open.delete(wi), out.push(event(openIssue, "resolved")));
      let issue = { cls: "skipped_passage", word: wi, last: ayahLast[a], obsFrom: at, obsTo: at, ...shown > wi && { shownFrom: shown } };
      ledgerIssues.set(wi, issue), ledgerSpans.set(wi, issue.last), issues.set(wi, issue);
    }
  }, keepLedger = (issues) => {
    for (let [wi, issue] of [...ledgerIssues]) {
      if (decided.has(wi) || ayahFinished(ayahOf[wi])) {
        ledgerIssues.delete(wi), decided.has(wi) || ledgerSpans.delete(wi);
        continue;
      }
      let now = issues.get(wi);
      (!now || now.cls === "wrong_word" || now.cls === "omitted_word") && issues.set(wi, issue);
      let from = issue.shownFrom;
      if (from !== void 0 && issues.get(wi) === issue) {
        let misfiled = issues.get(from);
        misfiled && (misfiled.cls === "wrong_word" || misfiled.cls === "omitted_word") && issues.delete(from);
      }
    }
  }, ayahFinished = (ayah) => (lockedAyah.get(ayah)?.wordTo ?? -1) >= ayahLast[ayah] || (readAyah.get(ayah)?.wordTo ?? -1) >= ayahLast[ayah], noteLock = () => {
    if (cursor < 0 || !obs.length)
      return;
    let ayah = ayahOf[cursor], surah = words[ayahFirst[ayah]].surah, from = obs[Math.min(chunkFrom, obs.length - 1)], to2 = obs.at(-1);
    if (growSpan(lockedAyah, ayah, cursor, from.start, to2.end + 1), surah !== lockSurah && (settled = -1, lockSurah = surah, pendingGap = null), settled < 0) {
      ayahFinished(ayah) && (settled = ayah);
      return;
    }
    ayah > settled + 1 && pendingGap?.right !== ayah && words[ayahFirst[settled]].surah === surah && ayah - settled <= AHEAD_AYAHS2 + 1 && (pendingGap = { left: settled, right: ayah }), ayahFinished(ayah) && ayah > settled && (settled = ayah);
  }, setWindow = () => {
    let a = ayahOf[anchor];
    lo2 = words[ayahFirst[Math.max(0, a - 1)]].start;
    let cursorAyah = cursor >= 0 && words[cursor].surah === words[anchor].surah && ayahOf[cursor] >= a && ayahOf[cursor] - a <= 6 ? ayahOf[cursor] : a, f = Math.max(ayahOf[Math.max(anchor, furthest)], cursorAyah);
    hi = words[ayahLast[Math.min(ayahLast.length - 1, f + AHEAD_AYAHS2)]].end;
  }, costLo = -1, costHi = -1, delCost = new Float64Array(0), rowCosts = /* @__PURE__ */ new Map(), dp = {
    lo: -1,
    hi: -1,
    a0: -1,
    lead: -1,
    rows: 0,
    d: new Float64Array(0),
    op: new Uint8Array(0),
    jumpFrom: new Int32Array(0),
    heard: [],
    junk: []
  }, costsFor = (p) => {
    let c = rowCosts.get(p);
    if (!c) {
      let n = hi - lo2;
      c = { sub: new Float64Array(n), ins: new Float64Array(n + 1) };
      for (let i = 0; i < n; i++)
        c.sub[i] = subCost(ref2[lo2 + i], p);
      for (let i = 0; i <= n; i++)
        c.ins[i] = insertionCost(ref2, lo2 + i, p, hi);
      rowCosts.set(p, c);
    }
    return c;
  }, align2 = () => {
    if (lo2 !== costLo || hi !== costHi) {
      costLo = lo2, costHi = hi, rowCosts.clear(), delCost = new Float64Array(hi - lo2);
      for (let i2 = 0; i2 < hi - lo2; i2++) {
        let at = lo2 + i2;
        delCost[i2] = ref2[at] === ref2[at - 1] || ref2[at] === ref2[at + 1] ? HELD3 : deletionCost(ref2, at);
      }
    }
    let a0 = words[anchor].start - lo2, n = hi - lo2, m = obs.length, w = n + 1;
    (dp.lo !== lo2 || dp.hi !== hi || dp.a0 !== a0 || dp.lead !== lead) && (dp.lo = lo2, dp.hi = hi, dp.a0 = a0, dp.lead = lead, dp.rows = 0);
    let kept = Math.min(dp.rows, m);
    for (let j2 = 0; j2 < kept; j2++) {
      let h = obs[j2];
      if (dp.heard[j2] !== h || dp.junk[j2] !== !!h.junk) {
        kept = j2;
        break;
      }
    }
    if ((m + 1) * w > dp.d.length) {
      let size = 2 * (m + 1) * w, d2 = new Float64Array(size), op2 = new Uint8Array(size);
      d2.set(dp.d.subarray(0, (kept + 1) * w)), op2.set(dp.op.subarray(0, (kept + 1) * w)), dp.d = d2, dp.op = op2;
    }
    if (m + 1 > dp.jumpFrom.length) {
      let jumpFrom2 = new Int32Array(2 * (m + 1));
      jumpFrom2.set(dp.jumpFrom.subarray(0, kept + 1)), dp.jumpFrom = jumpFrom2;
    }
    let { d, op, jumpFrom } = dp, startCount = 0, starts = new Int32Array(n + 1), between = new Uint8Array(n + 1);
    for (let i2 = 0; i2 <= n; i2++)
      isWordStart(lo2 + i2) && (starts[startCount++] = i2, between[i2] = 1);
    between[n] = 1;
    let jumps = (j2) => {
      let row = j2 * w, k = 0, low = d[row];
      for (let i2 = 1; i2 <= n; i2++) {
        let v = d[row + i2];
        v < low && (low = v, k = i2);
      }
      jumpFrom[j2] = k;
      let via = low + JUMP;
      for (let x = 0; x < startCount; x++) {
        let at = row + starts[x];
        via < d[at] && (d[at] = via, op[at] = OP_JUMP);
      }
    };
    if (dp.rows === 0 || kept === 0) {
      d.fill(INF2, 0, w), op.fill(OP_START, 0, w), d[a0] = 0, op[a0] = OP_START;
      for (let i2 = a0 + 1; i2 <= n; i2++)
        d[i2] = d[i2 - 1] + delCost[i2 - 1], op[i2] = OP_DEL;
      jumps(0);
    }
    for (let j2 = kept + 1; j2 <= m; j2++) {
      let p = obs[j2 - 1].p, { sub, ins: insCost } = costsFor(p), noise = p === obs[j2 - 2]?.p ? HELD3 : 10, row = j2 * w, prev = row - w, junk = obs[j2 - 1].junk, leadAt = j2 <= lead ? a0 : -1;
      {
        let ins = d[prev] + (junk && between[0] ? PHRASE : leadAt === 0 ? LEAD : insCost[0] < noise ? insCost[0] : noise);
        d[row] = ins < INF2 ? ins : INF2, op[row] = ins < INF2 && leadAt === 0 ? OP_LEAD : OP_INS;
      }
      let left = d[row];
      for (let i2 = 1; i2 <= n; i2++) {
        let best = d[prev + i2 - 1] + sub[i2 - 1], o = OP_DIAG, extra;
        if (junk && between[i2])
          extra = PHRASE;
        else if (i2 === leadAt)
          extra = LEAD;
        else {
          let c = insCost[i2];
          extra = c < noise ? c : noise;
        }
        let ins = d[prev + i2] + extra;
        ins < best && (best = ins, o = i2 === leadAt ? OP_LEAD : OP_INS);
        let del = left + delCost[i2 - 1];
        del < best && (best = del, o = OP_DEL), d[row + i2] = best, op[row + i2] = o, left = best;
      }
      jumps(j2);
    }
    dp.heard.length = m, dp.junk.length = m;
    for (let j2 = kept; j2 < m; j2++)
      dp.heard[j2] = obs[j2], dp.junk[j2] = !!obs[j2].junk;
    dp.rows = m;
    let start = declared && !latched && passage ? words[passage.from].start - lo2 : -1, i = 0;
    for (let k = 1; k <= n; k++) {
      let v = d[m * w + k], best = d[m * w + i];
      (v < best || v === best && i <= start && k > start) && (i = k);
    }
    let steps2 = [], j = m;
    for (; ; ) {
      let o = op[j * w + i];
      if (o === OP_START)
        break;
      o === OP_INS ? steps2.push({ op: "ins", at: lo2 + i, obs: --j }) : o === OP_LEAD ? steps2.push({ op: "lead", obs: --j }) : o === OP_DIAG ? steps2.push({ op: "diag", ref: lo2 + --i, obs: --j }) : o === OP_DEL ? steps2.push({ op: "del", ref: lo2 + --i }) : (steps2.push({ op: "jump" }), i = jumpFrom[j]);
    }
    return steps2.reverse();
  }, markPhrases = (from) => {
    for (let end = from + 1; end <= obs.length; end++)
      for (let p of phrases) {
        let start = Math.max(0, end - Math.ceil(p.length * 1.6) - 4), tail = obs.slice(start, end).map((x) => x.p).join(""), a = alignSubstring(tail, 0, tail.length, p, () => !0);
        if (!(!a || a.end < tail.length - 1 || a.cost / 10 / p.length > PHRASE_MAX_COST2)) {
          if (anchor !== null) {
            let text = alignSubstring(ref2, lo2, hi, tail.slice(a.start), () => !0);
            if (text && text.cost <= a.cost)
              continue;
          }
          for (let k = start + a.start; k < end; k++)
            obs[k].junk = !0;
        }
      }
  }, charge = (v, cost) => {
    v.cost += cost, cost >= 10 && v.hard++;
  }, subCharge = (r, p) => r === p ? 0 : CONSONANTS.has(r) && CONSONANTS.has(p) ? subCost(r, p) : SOFT, delCharge = (at) => ref2[at] === ref2[at - 1] || ref2[at] === ref2[at + 1] ? HELD3 : CONSONANTS.has(ref2[at]) ? 10 : SOFT, insCharge = (at, p, prev) => p === ref2[at - 1] || p === ref2[at] || p === prev ? HELD3 : CONSONANTS.has(p) ? 10 : SOFT, chargeAlign = (wi, from, to2) => {
    let start = words[wi].start, n = words[wi].end - start, m = Math.max(0, to2 - from), W = m + 1, cost = new Float64Array((n + 1) * W), back = new Int32Array((n + 1) * W), kind = new Uint8Array((n + 1) * W);
    for (let j = 1; j <= m; j++)
      cost[j] = cost[j - 1] + insCharge(start, obs[from + j - 1].p, obs[from + j - 2]?.p), back[j] = j - 1, kind[j] = OP_INS;
    for (let i = 1; i <= n; i++) {
      let at = start + i - 1, del = delCharge(at), row = i * W, above = row - W;
      cost[row] = cost[above] + del, back[row] = above, kind[row] = OP_DEL;
      for (let j = 1; j <= m; j++) {
        let p = obs[from + j - 1].p, sub = subCharge(ref2[at], p), best = cost[above + j - 1] + sub, b = above + j - 1, k = OP_DIAG, dcost = cost[above + j] + del;
        dcost < best && (best = dcost, b = above + j, k = OP_DEL);
        let icost = cost[row + j - 1] + insCharge(at + 1, p, obs[from + j - 2]?.p);
        icost < best && (best = icost, b = row + j - 1, k = OP_INS), cost[row + j] = best, back[row + j] = b, kind[row + j] = k;
      }
    }
    let path = [];
    for (let cell = n * W + m; cell > 0; ) {
      let i = Math.floor(cell / W), j = cell % W, how = kind[cell];
      how === OP_DIAG ? path.push({ op: "diag", ref: start + i - 1, obs: from + j - 1 }) : how === OP_DEL ? path.push({ op: "del", ref: start + i - 1 }) : path.push({ op: "ins", at: start + i, obs: from + j - 1 }), cell = back[cell];
    }
    return path.reverse(), path;
  }, wrong = (v, last = v.word) => {
    let weight = 0, consonants2 = 0;
    for (let k = words[v.word].start; k < words[last].end; k++) {
      let hard = CONSONANTS.has(ref2[k]);
      weight += hard ? 10 : SOFT, hard && consonants2++;
    }
    let length = words[last].end - words[v.word].start;
    return v.cost / (weight * v.covered / length) > WRONG && v.hard >= Math.max(1, Math.min(MIN_HARD, consonants2));
  }, skeleton = (wi) => [...ref2.slice(words[wi].start, words[wi].end)].filter((p) => CONSONANTS.has(p)).join(""), hasConsonant = (wi) => [...ref2.slice(words[wi].start, words[wi].end)].some((p) => CONSONANTS.has(p)), scoreGap = (from, to2, said) => {
    let start = words[from].start, end = words[to2].end, v = { word: from, covered: end - start, consumed: said.length, cost: 0, hard: 0, kept: 0, obsFrom: 0, obsTo: 0 }, a = alignSubstring(ref2, start, end, said.map((p) => p.p).join(""), (o) => o === start, { strictStart: !0 });
    if (!a)
      return { ...v, cost: 1 / 0, hard: 1 / 0 };
    let at = start;
    for (let o of a.path)
      o.op === "ins" ? charge(v, insCharge(at, o.obs, said[o.obsAt - 1]?.p)) : (at = a.start + o.refAt + 1, charge(v, o.op === "del" ? delCharge(at - 1) : subCharge(o.ref, o.op === "sub" ? o.obs : o.ref)));
    for (let k = a.end; k < end; k++)
      charge(v, delCharge(k));
    return v;
  }, edgeFit = (wi, heard, after, noise = !1) => {
    let w = words[wi], n = w.end - w.start, r = (i) => after ? w.start + i : w.end - 1 - i, pos = (i) => after ? w.start + i : w.end - i, ins = (i, j) => {
      let cost = insertionCost(ref2, pos(i), heard[j - 1], w.end);
      return noise ? Math.min(cost, heard[j - 1] === heard[j - 2] ? HELD3 : 10) : cost;
    }, del = (i) => noise && (ref2[r(i)] === ref2[r(i) - 1] || ref2[r(i)] === ref2[r(i) + 1]) ? HELD3 : deletionCost(ref2, r(i)), row = new Float64Array(heard.length + 1);
    for (let j = 1; j <= heard.length; j++)
      row[j] = row[j - 1] + ins(0, j);
    for (let i = 1; i <= n; i++) {
      let next = new Float64Array(heard.length + 1);
      next[0] = row[0] + del(i - 1);
      for (let j = 1; j <= heard.length; j++)
        next[j] = Math.min(row[j - 1] + subCost(ref2[r(i - 1)], heard[j - 1]), row[j] + del(i - 1), next[j - 1] + ins(i, j));
      row = next;
    }
    return row;
  }, resplit = (issue, v, after) => {
    if (v.obsFrom < 0)
      return;
    let at = [];
    for (let k = v.obsFrom; k < v.obsTo; k++)
      obs[k].junk || at.push(k);
    after || at.reverse();
    let heard = at.map((k) => obs[k].p), keep = at.filter((k) => k < issue.obsFrom || k >= issue.obsTo).map((k) => obs[k].p), now = edgeFit(v.word, keep, after)[keep.length], fit = edgeFit(v.word, heard, after), best = -1;
    for (let s = 0; s + MIN_ADDED + 1 <= heard.length; s++)
      heard.slice(s).filter((p) => CONSONANTS.has(p)).length < 2 || (best < 0 || fit[s] < fit[best]) && (best = s);
    if (best < 0 || fit[best] > now)
      return;
    let rest = at.slice(best).sort((a, b) => a - b);
    issue.obsFrom = rest[0], issue.obsTo = rest.at(-1) + 1, issue.observed = rest.map((k) => obs[k].p).join("");
  }, wordSteps = (wi, from, to2) => {
    let word = words[wi], n = word.end - word.start, m = to2 - from, width = m + 1, d = new Float64Array((n + 1) * width), op = new Uint8Array(d.length), ins = (at, j2) => Math.min(insertionCost(ref2, at, obs[from + j2 - 1].p, word.end), obs[from + j2 - 1].p === obs[from + j2 - 2]?.p ? HELD3 : 10), del = (at) => ref2[at] === ref2[at - 1] || ref2[at] === ref2[at + 1] ? HELD3 : deletionCost(ref2, at);
    for (let j2 = 1; j2 <= m; j2++)
      d[j2] = d[j2 - 1] + ins(word.start, j2), op[j2] = OP_INS;
    for (let i2 = 1; i2 <= n; i2++) {
      let row = i2 * width, prev = row - width, at = word.start + i2 - 1;
      d[row] = d[prev] + del(at), op[row] = OP_DEL;
      for (let j2 = 1; j2 <= m; j2++) {
        let p = obs[from + j2 - 1].p;
        d[row + j2] = d[prev + j2 - 1] + subCost(ref2[at], p), op[row + j2] = OP_DIAG;
        let deletion = d[prev + j2] + del(at);
        deletion < d[row + j2] && (d[row + j2] = deletion, op[row + j2] = OP_DEL);
        let insertion = d[row + j2 - 1] + ins(at + 1, j2);
        insertion < d[row + j2] && (d[row + j2] = insertion, op[row + j2] = OP_INS);
      }
    }
    let path = [], i = n, j = m;
    for (; i || j; ) {
      let o = op[i * width + j];
      o === OP_DIAG ? path.push({ op: "diag", ref: word.start + --i, obs: from + --j }) : o === OP_DEL ? path.push({ op: "del", ref: word.start + --i }) : path.push({ op: "ins", at: word.start + i, obs: from + --j });
    }
    return path.reverse();
  }, fitSpan = (reference, from, to2) => {
    let n = reference.length, m = to2 - from;
    if (!n || m < 0 || from < 0 || to2 > obs.length)
      return null;
    let width = m + 1, d = new Float64Array((n + 1) * width), op = new Uint8Array(d.length), ps2 = new Array(m + 1), noise = new Float64Array(m + 1), plain = new Float64Array(m + 1);
    for (let j2 = 1; j2 <= m; j2++) {
      let p = obs[from + j2 - 1].p;
      ps2[j2] = p, noise[j2] = p === obs[from + j2 - 2]?.p ? HELD3 : 10;
      let c = insertionCost("", 0, p, 0);
      plain[j2] = c < noise[j2] ? c : noise[j2];
    }
    let ins = (at, j2) => {
      let p = ps2[j2];
      return at > 0 && reference[at - 1] === p || at < n && reference[at] === p ? Math.min(insertionCost(reference, at, p, n), noise[j2]) : plain[j2];
    }, del = (at) => reference[at] === reference[at - 1] || reference[at] === reference[at + 1] ? HELD3 : deletionCost(reference, at), subRows2 = /* @__PURE__ */ new Map();
    for (let j2 = 1; j2 <= m; j2++)
      d[j2] = d[j2 - 1] + ins(0, j2), op[j2] = OP_INS;
    for (let i2 = 1; i2 <= n; i2++) {
      let row = i2 * width, prev = row - width, at = i2 - 1, r = reference[at], sub = subRows2.get(r);
      if (!sub) {
        sub = new Float64Array(m + 1);
        for (let j2 = 1; j2 <= m; j2++)
          sub[j2] = subCost(r, ps2[j2]);
        subRows2.set(r, sub);
      }
      let removal = del(at);
      d[row] = d[prev] + removal, op[row] = OP_DEL;
      for (let j2 = 1; j2 <= m; j2++) {
        let best = d[prev + j2 - 1] + sub[j2], o = OP_DIAG, deletion = d[prev + j2] + removal;
        deletion < best && (best = deletion, o = OP_DEL);
        let insertion = d[row + j2 - 1] + ins(at + 1, j2);
        insertion < best && (best = insertion, o = OP_INS), d[row + j2] = best, op[row + j2] = o;
      }
    }
    let matches = [], i = n, j = m;
    for (; i || j; ) {
      let o = op[i * width + j];
      if (o === OP_DIAG)
        matches.push({ refAt: --i, obs: from + --j });
      else if (o === OP_DEL)
        i--;
      else if (j)
        j--;
      else
        break;
    }
    return { cost: d[n * width + m], matches };
  }, suffixUnspoken = (formLength, matches) => {
    if (frameMs <= 0)
      return !1;
    let stemEnd = -1, onsetStart = 1 / 0;
    for (let m of matches) {
      let ph = obs[m.obs];
      ph.conf < minConfidence || (m.refAt < formLength ? stemEnd = Math.max(stemEnd, ph.end) : onsetStart = Math.min(onsetStart, ph.start));
    }
    return stemEnd >= 0 && onsetStart < 1 / 0 && (onsetStart - stemEnd - 1) * frameMs < SUFFIX_HOLD_MS;
  }, judge = (steps2, recoverAdditions = !0) => {
    let visits = [], added = [], cur = null, block = [], inner = [], head = -1, within = [], flushInner = () => {
      let v = cur;
      if (!v || !inner.length)
        return void (inner = []);
      if (inner.length >= MIN_ADDED + 1 && inner.filter((k) => CONSONANTS.has(obs[k.obs].p)).length >= 2) {
        let w = words[v.word], after = inner[0].at - w.start >= (w.end - w.start) / 2, word = after ? nextWord(v.word) : v.word, text = inner.map((k) => obs[k.obs].p).join(""), issue = { cls: "added_word", word, last: word, obsFrom: inner[0].obs, obsTo: inner.at(-1).obs + 1, observed: text };
        added.push(issue), within.push({ issue, v, after });
      } else
        for (let k of inner)
          charge(v, insCharge(k.at, obs[k.obs].p, obs[k.obs - 1]?.p));
      inner = [];
    }, stepAt = 0, close = () => {
      flushInner(), cur && visits.push(cur), cur = null;
    };
    for (; stepAt < steps2.length; stepAt++) {
      let s = steps2[stepAt];
      if (s.op === "jump") {
        close(), block = [];
        continue;
      }
      if (s.op === "lead")
        continue;
      if (s.op === "ins") {
        let inside = cur && !isWordStart(s.at) && s.at > words[cur.word].start && s.at < words[cur.word].end;
        if (obs[s.obs].junk)
          continue;
        inside ? (inner.push({ at: s.at, obs: s.obs }), cur.obsTo = s.obs + 1, cur.stepTo = stepAt + 1) : (cur || visits.length) && block.push(s.obs);
        continue;
      }
      let wi = index.wordAt(s.ref);
      if (!cur || cur.word !== wi) {
        let prev = cur;
        if (close(), block.length >= MIN_ADDED && block.filter((k) => CONSONANTS.has(obs[k].p)).length >= 2 && prev && nextWord(prev.word) === wi) {
          let text = block.map((k) => obs[k].p).join("");
          added.push({ cls: "added_word", word: wi, last: wi, obsFrom: block[0], obsTo: block.at(-1) + 1, observed: text });
        }
        block = [], cur = { word: wi, covered: 0, consumed: 0, cost: 0, hard: 0, kept: 0, obsFrom: s.op === "diag" ? s.obs : -1, obsTo: -1, stepFrom: stepAt };
      }
      flushInner();
      let v = cur;
      v.stepTo = stepAt + 1, v.covered++, s.op === "diag" ? (v.obsFrom < 0 && (v.obsFrom = s.obs), v.obsTo = s.obs + 1, v.consumed++, charge(v, subCharge(ref2[s.ref], obs[s.obs].p)), ref2[s.ref] === obs[s.obs].p && CONSONANTS.has(ref2[s.ref]) && v.kept++, head = wi) : charge(v, delCharge(s.ref));
    }
    close();
    for (let x of within)
      resplit(x.issue, x.v, x.after);
    let length = (wi) => words[wi].end - words[wi].start, counts = (v) => v.consumed > 0 && v.covered / length(v.word) >= MIN_COVERAGE && (hasConsonant(v.word) ? v.kept > 0 && v.consumed >= Math.min(2, length(v.word)) : !0), last = /* @__PURE__ */ new Map(), right = /* @__PURE__ */ new Set();
    for (let v of visits)
      !counts(v) || v.word < anchor || (last.set(v.word, v), wrong(v) || right.add(v.word));
    for (let v of visits)
      !counts(v) || wrong(v) || v.word < anchor || v.obsFrom < 0 || v.obsTo <= v.obsFrom || (growSpan(readAyah, ayahOf[v.word], v.word, obs[v.obsFrom].start, obs[v.obsTo - 1].end + 1), noteRead(v.word, obs[v.obsTo - 1].end + 1));
    if (recoverAdditions) {
      let original = visits.filter((v) => counts(v) && !wrong(v)), intact2 = original.filter((v) => lexical.matches(v.word, obs.slice(v.obsFrom, v.obsTo).map((p) => p.p).join(""))), repairs = [], weight = (wi) => [...ref2.slice(words[wi].start, words[wi].end)].reduce((n, p) => n + (CONSONANTS.has(p) ? 10 : SOFT), 0), pairs = original.slice(1).map((v, i) => [original[i], v, !1]);
      for (let i = 1; i < intact2.length; i++)
        if (pairs.push([intact2[i - 1], intact2[i], !0]), i >= 2) {
          let left = intact2[i - 2], detour = intact2[i - 1], right2 = intact2[i];
          nextWord(left.word) === right2.word && detour.word > nextWord(right2.word) && !visits.some((v) => v.word === detour.word && v.obsTo <= left.obsFrom && v.obsFrom >= 0 && lexical.matches(v.word, obs.slice(v.obsFrom, v.obsTo).map((p) => p.p).join(""))) && pairs.push([left, right2, !0]);
        }
      for (let [left, right2, strict] of pairs) {
        if (nextWord(left.word) !== right2.word || left.obsTo > right2.obsFrom || left.stepFrom === void 0 || right2.stepTo === void 0 || repairs.some((r2) => left.stepFrom < r2.to && right2.stepTo > r2.from) || strict && open.get(right2.word)?.issue.cls !== "added_word" && intact2.filter((v) => v.obsFrom >= right2.obsTo).length > 1 || strict && visits.some((v) => v.word === left.word && v.obsFrom >= left.obsTo && v.obsTo <= right2.obsFrom && counts(v) && !wrong(v)) || open.get(right2.word)?.issue.cls === "wrong_word" || visits.some((v) => v.word === right2.word && v.obsFrom >= left.obsTo && v.obsFrom < right2.obsFrom) || added.some((a2) => a2.word === right2.word && a2.obsFrom >= left.obsFrom && a2.obsTo <= right2.obsTo))
          continue;
        let from = left.obsFrom, to2 = right2.obsTo, represented = steps2.slice(left.stepFrom, right2.stepTo).flatMap((s) => "obs" in s ? [s.obs] : []);
        if (represented.length !== to2 - from || represented.some((oi, j) => oi !== from + j))
          continue;
        let heard2 = obs.slice(from, to2);
        if (heard2.some((p) => p.junk))
          continue;
        let phones = heard2.map((p) => p.p), n = phones.length, leftLength = words[left.word].end - words[left.word].start, rightLength = words[right2.word].end - words[right2.word].start;
        if (n < leftLength + rightLength + MIN_ADDED)
          continue;
        let leftNow = phones.slice(0, left.obsTo - from), rightNow = phones.slice(right2.obsFrom - from).reverse(), leftLimit = Math.min(WRONG * weight(left.word), edgeFit(left.word, leftNow, !0, !0)[leftNow.length]), rightLimit = Math.min(WRONG * weight(right2.word), edgeFit(right2.word, rightNow, !1, !0)[rightNow.length]), l = edgeFit(left.word, phones, !0, !0), r = edgeFit(right2.word, [...phones].reverse(), !1, !0), joined = 1 / 0;
        for (let a2 = 0; a2 <= n; a2++)
          joined = Math.min(joined, l[a2] + r[n - a2]);
        let consonants2 = [0];
        for (let p of phones)
          consonants2.push(consonants2.at(-1) + Number(CONSONANTS.has(p)));
        let best = null;
        for (let a2 = 1; a2 + MIN_ADDED < n; a2++)
          if (!(l[a2] > leftLimit))
            for (let b2 = a2 + MIN_ADDED; b2 < n; b2++) {
              if (consonants2[b2] - consonants2[a2] < 2 || r[n - b2] > rightLimit)
                continue;
              let cost = l[a2] + r[n - b2];
              joined - cost < MIN_HARD * 10 || (!best || cost < best.cost || cost === best.cost && b2 - a2 < best.b - best.a) && (best = { a: a2, b: b2, cost });
            }
        if (!best || new Set(phones.slice(best.a, best.b).filter((p) => CONSONANTS.has(p))).size < 2)
          continue;
        let a = from + best.a, b = from + best.b, insertion = Array.from({ length: b - a }, (_, j) => ({ op: "ins", at: words[right2.word].start, obs: a + j }));
        repairs.push({ from: left.stepFrom, to: right2.stepTo, path: [...wordSteps(left.word, from, a), ...insertion, ...wordSteps(right2.word, b, to2)] });
      }
      if (repairs.length) {
        let repaired = [...steps2];
        for (let r of repairs.sort((a, b) => b.from - a.from))
          repaired.splice(r.from, r.to - r.from, ...r.path);
        return judge(repaired, !1);
      }
    }
    let stepEdits = [], seen = [...last.keys()], issues = /* @__PURE__ */ new Map();
    if (!seen.length)
      return null;
    let first = Math.min(...seen) + (fromLock ? 1 : 0), reached = Math.max(...seen.filter((wi) => right.has(wi)), first), gap = null, flush = (after) => {
      if (!gap)
        return;
      let expected = words[gap.last].end - words[gap.word].start, enough = Math.max(MIN_ADDED, expected / 2), from = gap.obsFrom, left = last.get(prevWord(gap.word));
      if (gap.word === gap.last && after && after.obsFrom - from < enough && left && right.has(left.word) && left.obsTo < from) {
        let between = visits.filter((v) => counts(v) && v.obsFrom >= left.obsTo && v.obsTo <= after.obsFrom);
        between.length === 1 && between[0].word < left.word && (from = left.obsTo);
      }
      let said = after ? obs.slice(from, after.obsFrom) : [];
      if (said.length >= enough && said.some((p) => CONSONANTS.has(p.p))) {
        wrong(scoreGap(gap.word, gap.last, said), gap.last) && issues.set(gap.word, { ...gap, cls: "wrong_word", obsFrom: from, obsTo: after.obsFrom, observed: said.map((p) => p.p).join(""), stringPath: !0 }), gap = null;
        return;
      }
      let was = open.get(gap.word)?.issue.cls;
      if (!(gap.last < head || was === "omitted_word" || was === "skipped_passage"))
        return void (gap = null);
      if (rankOmission && gap.word === gap.last && after && !said.length && !issues.has(prevWord(gap.word))) {
        let y = gap.word, x = prevWord(y), left2 = prevWord(x), seg = last.get(x), leftV = last.get(left2);
        if (ayahOf[x] === ayahOf[y] && seg && right.has(x) && seg.obsTo === gap.obsFrom && seg.obsFrom >= 0 && seg.stepFrom !== void 0 && seg.stepTo !== void 0 && leftV && right.has(left2) && leftV.obsTo >= 0 && after.word === nextWord(y)) {
          let from2 = leftV.obsTo, to2 = seg.obsTo, budget = words[x].end - words[x].start + (words[y].end - words[y].start), heard2 = to2 > from2 && to2 - from2 <= budget ? collapseHeld(obs.slice(from2, to2).filter((p) => !p.junk).map((p) => p.p)) : [], written = (wi) => collapseHeld([...ref2.slice(words[wi].start, words[wi].end)]);
          if (heard2.length && spanLogP(heard2, written(y), omissionChannel) > spanLogP(heard2, written(x), omissionChannel)) {
            let dels = [];
            for (let k = words[x].start; k < words[x].end; k++)
              dels.push({ op: "del", ref: k });
            let lo3 = seg.stepFrom, hi2 = seg.stepTo;
            for (let k = 0; k < steps2.length; k++) {
              let s = steps2[k], o = s.op === "diag" || s.op === "ins" || s.op === "lead" ? s.obs : -1, at = s.op === "diag" || s.op === "del" ? s.ref : s.op === "ins" ? s.at : -1, w = at >= 0 ? index.wordAt(at) : -1;
              (o >= from2 && o < to2 || w === x || w === y) && (lo3 = Math.min(lo3, k), hi2 = Math.max(hi2, k + 1));
            }
            if (hi2 < steps2.length && steps2[hi2].op === "jump") {
              let k = hi2 + 1;
              for (; k < steps2.length && (steps2[k].op === "jump" || steps2[k].op === "lead"); )
                k++;
              let s = steps2[k], at = s && (s.op === "diag" || s.op === "del") ? s.ref : s && s.op === "ins" ? s.at : -1;
              at >= 0 && index.wordAt(at) === after.word && hi2++;
            }
            stepEdits.push({ lo: lo3, hi: hi2, path: [...dels, ...chargeAlign(y, from2, to2)] }), right.delete(x), issues.set(x, { cls: "omitted_word", word: x, last: x, obsFrom: from2, obsTo: from2 }), gap = null;
            return;
          }
        }
      }
      let onStart = (i) => ayahFirst[ayahOf[i.word]] === i.word, alike = (a, b) => {
        let x = skeleton(a), y = skeleton(b);
        if (!x || !y || x === y)
          return !1;
        let [longer, shorter] = x.length >= y.length ? [x, y] : [y, x];
        return longer.length === shorter.length + 1 && longer.endsWith(shorter);
      }, slide = (match) => {
        let out = [], r = gap;
        for (let v = after; v && nextWord(r.last) === v.word && match(r.word, v.word); v = last.get(nextWord(v.word)))
          r = { ...r, word: nextWord(r.word), last: v.word, obsFrom: v.obsTo, obsTo: v.obsTo }, out.push(r);
        let l = gap;
        for (let v = last.get(prevWord(l.word)); v && match(v.word, l.last); v = last.get(prevWord(v.word)))
          l = { ...l, word: v.word, last: prevWord(l.last), obsFrom: v.obsFrom, obsTo: v.obsFrom }, out.push(l);
        return out;
      }, blankOwned = (from2, to2) => {
        if (!frames || frames.startFrame < 0 || from2 < frames.startFrame || to2 > frames.endFrame)
          return !0;
        let owns = Math.log(0.5);
        for (let f = from2; f < to2; f++)
          if (frames.row(f)[0] < owns)
            return !1;
        return !0;
      }, anchored = (i) => {
        let at = i.obsFrom;
        if (at > 0 && at < obs.length && frameMs > 0) {
          let a = obs[at - 1].end + 1, b = obs[at].start;
          if (b - a >= minGapFrames(frameMs) && blankOwned(a, b))
            return !0;
        }
        return visits.some((v) => v.consumed > 0 && v.obsFrom >= 0 && v.covered / length(v.word) < MIN_COVERAGE && v.obsFrom <= at && at <= v.obsTo);
      };
      if (!onStart(gap)) {
        let today = slide((a, b) => skeleton(a) === skeleton(b)).find(onStart) ?? gap;
        gap = (onStart(today) ? void 0 : slide(alike).find((i) => onStart(i) && anchored(i))) ?? today;
      }
      let start = obs[0]?.start ?? 0, past = gap.last, readBefore = (w) => saidBefore(w, start, past), shown = gap.word;
      for (; shown <= gap.last && readBefore(shown); )
        shown = nextWord(shown);
      for (; gap.last > shown && readBefore(gap.last); )
        gap.last = prevWord(gap.last);
      if (shown > gap.last)
        return void (gap = null);
      let n = words.slice(gap.word, gap.last + 1).filter((x) => x.end > x.start).length;
      issues.set(gap.word, { ...gap, cls: n >= 3 ? "skipped_passage" : "omitted_word", ...shown > gap.word && { shownFrom: shown } }), gap = null;
    };
    for (let wi = first, top = Math.max(...seen); wi <= top; wi++) {
      if (length(wi) === 0)
        continue;
      let v = last.get(wi);
      if (!v) {
        let before = [...last.values()].filter((x) => x.word < wi).reduce((a, x) => Math.max(a, x.obsTo), 0);
        gap ? gap.last = wi : gap = { cls: "omitted_word", word: wi, last: wi, obsFrom: before, obsTo: before };
        continue;
      }
      flush(v), !(wi === head && v.covered < length(wi)) && (right.has(wi) || issues.set(wi, { cls: "wrong_word", word: wi, last: wi, obsFrom: v.obsFrom, obsTo: v.obsTo, observed: obs.slice(v.obsFrom, v.obsTo).map((p) => p.p).join(""), stringPath: !0 }));
    }
    flush();
    for (let a of added)
      a.word >= first && !issues.has(a.word) && issues.set(a.word, a);
    let candidates = [], heard = (v) => obs.slice(v.obsFrom, v.obsTo).map((p) => p.p).join(""), complete = (v) => v.covered === length(v.word) && v.obsFrom >= 0 && v.stepFrom !== void 0 && v.stepTo !== void 0 && lexical.matches(v.word, heard(v)), intact = visits.filter((v) => counts(v) && !wrong(v) && complete(v));
    for (let i = 1; i < intact.length; i++) {
      let left = intact[i - 1], right2 = intact[i], wi = nextWord(left.word);
      if (wi < first || nextWord(wi) !== right2.word || left.obsTo >= right2.obsFrom || issues.has(wi) || [left.obsTo, right2.obsFrom].some((at) => obs[at - 1]?.p === obs[at]?.p) || visits.some((v) => v.word === wi && complete(v)) || added.some((a) => a.obsFrom < right2.obsTo && a.obsTo > left.obsFrom))
        continue;
      let path = steps2.slice(left.stepFrom, right2.stepTo);
      if (path.some((s) => s.op === "jump" || s.op === "lead" || "ref" in s && (index.wordAt(s.ref) < left.word || index.wordAt(s.ref) > right2.word)))
        continue;
      let represented = path.flatMap((s) => "obs" in s ? [s.obs] : []);
      if (represented.length !== right2.obsTo - left.obsFrom || represented.some((oi, j) => oi !== left.obsFrom + j) || obs.slice(left.obsFrom, right2.obsTo).some((p) => p.junk))
        continue;
      let observed = obs.slice(left.obsTo, right2.obsFrom).map((p) => p.p).join("");
      lexical.alternative(wi, observed, {
        before: ayahOf[left.word] === ayahOf[wi] ? heard(left) : void 0,
        after: ayahOf[right2.word] === ayahOf[wi] ? heard(right2) : void 0
      }) && candidates.push({
        cls: "wrong_word",
        word: wi,
        last: wi,
        obsFrom: left.obsTo,
        obsTo: right2.obsFrom,
        observed,
        supportRange: [left.obsFrom, right2.obsTo]
      });
    }
    let settled2 = visits.filter((v) => counts(v) && !wrong(v) && v.word >= first && v.obsFrom >= 0 && v.stepFrom !== void 0 && v.stepTo !== void 0);
    for (let i = 0; i < settled2.length - 1; i++) {
      let left = settled2[i], right2 = settled2[i + 1];
      if (nextWord(left.word) !== right2.word || left.obsTo > right2.obsFrom || right2.stepFrom < left.stepTo || issues.has(left.word) || settled2.some((v) => v !== left && v.word === left.word && lexical.matches(v.word, heard(v))))
        continue;
      let between = steps2.slice(left.stepTo, right2.stepFrom);
      if (between.some((s) => s.op !== "ins"))
        continue;
      let gap2 = between.flatMap((s) => s.op === "ins" ? [s.obs] : []);
      if (gap2.length !== right2.obsFrom - left.obsTo || gap2.some((oi, j) => oi !== left.obsTo + j) || obs.slice(left.obsFrom, right2.obsFrom).some((p) => p.junk) || added.some((a) => a.obsFrom < right2.obsFrom && a.obsTo > left.obsFrom))
        continue;
      let observed = obs.slice(left.obsFrom, right2.obsFrom).map((p) => p.p).join("");
      lexical.ending(left.word, observed)?.observedConsonant && candidates.push({
        cls: "wrong_word",
        word: left.word,
        last: left.word,
        obsFrom: left.obsFrom,
        obsTo: right2.obsFrom,
        observed,
        wordLocal: !0
      });
    }
    for (let i = 0; i < settled2.length - 1; i++) {
      let left = settled2[i], right2 = settled2[i + 1];
      if (nextWord(left.word) !== right2.word || left.obsTo > right2.obsFrom || right2.stepFrom < left.stepTo || issues.has(left.word) || candidates.some((c) => c.word === left.word) || settled2.some((v) => v !== left && v.word === left.word && lexical.matches(v.word, heard(v))))
        continue;
      let alts = lexical.droppedSuffixes(left.word);
      if (!alts.length)
        continue;
      let from = left.obsFrom, to2 = right2.obsTo;
      if (to2 <= from || obs.slice(from, to2).some((p) => p.junk) || visits.some((v) => v !== left && v !== right2 && v.obsFrom < to2 && v.obsTo > from) || added.some((a) => a.obsFrom < to2 && a.obsTo > from))
        continue;
      let next = ref2.slice(words[right2.word].start, words[right2.word].end), written = fitSpan(ref2.slice(words[left.word].start, words[left.word].end) + next, from, to2);
      if (!written)
        continue;
      let best = null;
      for (let form2 of alts) {
        let fit = fitSpan(form2 + next, from, to2);
        fit && (!best || fit.cost < best.cost) && (best = { form: form2, cost: fit.cost, matches: fit.matches });
      }
      !best || written.cost - best.cost < 10 || suffixUnspoken(best.form.length, best.matches) && candidates.push({
        cls: "wrong_word",
        word: left.word,
        last: left.word,
        obsFrom: from,
        obsTo: right2.obsFrom > from ? right2.obsFrom : left.obsTo,
        observed: best.form,
        supportRange: [from, to2],
        pair: best.form + next
      });
    }
    for (let left of settled2) {
      if (left.covered !== length(left.word) || issues.has(left.word) || candidates.some((c) => c.word === left.word) || settled2.some((v) => v !== left && v.word === left.word && lexical.matches(v.word, heard(v))))
        continue;
      let partner = nextWord(left.word);
      if (partner >= words.length || settled2.some((v) => v.word === partner))
        continue;
      let alts = lexical.droppedSuffixes(left.word);
      if (!alts.length)
        continue;
      let later = settled2.find((v) => v.obsFrom >= left.obsTo && v.word > left.word), from = left.obsFrom, to2 = later ? later.obsFrom : left.obsTo;
      if (to2 <= from || obs.slice(from, to2).some((p) => p.junk) || visits.some((v) => v !== left && v.word !== partner && v.obsFrom < to2 && v.obsTo > from && counts(v)) || added.some((a) => a.obsFrom < to2 && a.obsTo > from))
        continue;
      let next = ref2.slice(words[partner].start, words[partner].end);
      if (!next)
        continue;
      let written = fitSpan(ref2.slice(words[left.word].start, words[left.word].end) + next, from, to2);
      if (!written)
        continue;
      let best = null;
      for (let form2 of alts) {
        let fit = fitSpan(form2 + next, from, to2);
        fit && (!best || fit.cost < best.cost) && (best = { form: form2, cost: fit.cost, matches: fit.matches });
      }
      if (!best || written.cost - best.cost < 10)
        continue;
      let seq2 = best.form + next, need = 0, got = 0;
      for (let k = 0; k < next.length; k++)
        if (CONSONANTS.has(next[k])) {
          need++;
          let at = best.form.length + k;
          best.matches.some((m) => m.refAt === at && obs[m.obs].p === seq2[at]) && got++;
        }
      if (!need || got < need || !suffixUnspoken(best.form.length, best.matches))
        continue;
      let onsetObs = to2;
      for (let m of best.matches)
        m.refAt >= best.form.length && (onsetObs = Math.min(onsetObs, m.obs));
      candidates.push({
        cls: "wrong_word",
        word: left.word,
        last: left.word,
        obsFrom: from,
        obsTo: onsetObs > from ? onsetObs : left.obsTo,
        observed: best.form,
        supportRange: [from, to2],
        pair: seq2,
        pairOnset: !0
      });
    }
    let phraseSpan = (s) => phrases.some((p) => {
      if (Math.abs(p.length - s.length) > Math.ceil(p.length * 0.6) + 4)
        return !1;
      let hit = alignSubstring(s, 0, s.length, p, () => !0);
      return !!hit && hit.start === 0 && hit.end >= s.length - 1 && hit.cost / 10 / p.length <= PHRASE_MAX_COST2;
    });
    for (let w1 of new Set(visits.map((v) => v.word))) {
      if (w1 < first || words[w1].end === words[w1].start || ayahFirst[ayahOf[w1]] !== w1)
        continue;
      let prev = prevWord(w1);
      if (prev < 0 || ayahOf[prev] === ayahOf[w1])
        continue;
      let lefts = visits.filter((v) => v.word === prev && complete(v)), rights = visits.filter((v) => v.word === w1 && complete(v)), best = null;
      for (let right2 of rights)
        for (let left of lefts)
          left.obsTo > right2.obsFrom || left.stepTo !== void 0 && right2.stepFrom !== void 0 && right2.stepFrom < left.stepTo || (!best || right2.obsFrom < best.right.obsFrom || right2.obsFrom === best.right.obsFrom && left.obsTo > best.left.obsTo) && (best = { left, right: right2 });
      if (!best || best.right.obsFrom <= best.left.obsTo)
        continue;
      let raw = obs.slice(best.left.obsTo, best.right.obsFrom).filter((p) => !p.junk).map((p) => p.p).join(""), said = stripEdge(raw);
      if (!said || phraseSpan(said) || !lexical.surplusWord(w1, said))
        continue;
      let existing = issues.get(w1);
      existing && existing.cls !== "added_word" || issues.set(w1, {
        cls: "added_word",
        word: w1,
        last: w1,
        obsFrom: best.left.obsTo,
        obsTo: best.right.obsFrom,
        observed: said,
        lexicon: !0
      });
    }
    let formed = (s) => collapseHeld([...s]).join(""), vowel = new Set("aiu\u0101\u012B\u016B"), residueConsonant = /* @__PURE__ */ new Set([...CONSONANTS, "\u014B", "\u0271"]), inventory = [...index.tokens], gapBlank = (from, to2) => {
      if (!frames || frames.startFrame < 0 || from < frames.startFrame || to2 > frames.endFrame)
        return !0;
      let owns = Math.log(0.5);
      for (let f = from; f < to2; f++)
        if (frames.row(f)[0] < owns)
          return !1;
      return !0;
    }, argmax = (frame) => {
      let row = frames.row(frame), best = 0;
      for (let i = 1; i < row.length; i++)
        row[i] > row[best] && (best = i);
      return best;
    }, runEndPause = (prev) => {
      if (frameMs <= 0 || prev < 0 || prev + 1 >= obs.length)
        return !1;
      let a = obs[prev].end + 1, b = obs[prev + 1].start;
      if (frames && frames.startFrame >= 0 && a >= frames.startFrame && b <= frames.endFrame) {
        let id = tokenId.get(obs[prev].p);
        if (id)
          for (; a < b && argmax(a) === id; )
            a++;
      }
      return b - a >= minGapFrames(frameMs) && gapBlank(a, b);
    }, pausalVisit = (v) => {
      let iso = index.isolatedWordForms?.[v.word];
      return !iso || v.obsFrom < 0 || v.obsTo <= v.obsFrom || v.stepFrom === void 0 || v.stepTo === void 0 ? !1 : formed(heard(v)) === formed(iso) || formed(stripEdge(heard(v))) === formed(stripEdge(iso));
    }, residueClear = (at) => {
      if (!frames || frames.startFrame < 0)
        return !0;
      let a = obs[at].start, b = obs[at].end + 1;
      if (a < frames.startFrame || b > frames.endFrame)
        return !0;
      for (let f = a; f < b; f++) {
        let id = argmax(f);
        if (id !== 0 && residueConsonant.has(inventory[id - 1] ?? ""))
          return !1;
      }
      return !0;
    }, procliticCut = (v) => {
      if (!procliticOnset(v.word) || v.obsFrom < 0 || v.obsTo <= v.obsFrom || v.stepFrom === void 0 || v.stepTo === void 0)
        return null;
      let heardRaw = heard(v), tails = [];
      for (let full of [ref2.slice(words[v.word].start, words[v.word].end), index.isolatedWordForms?.[v.word] ?? ""])
        full && "\u0648\u0641\u0628\u0643\u0644".includes(full[0]) && formed(heardRaw) !== formed(full) && tails.push(full.slice(1));
      for (let tail of tails) {
        let stem = vowel.has(tail[0] ?? "") ? tail.slice(1) : tail, wantTail = formed(tail), wantStem = formed(stem);
        if (wantStem)
          for (let i = 0; i < heardRaw.length; i++) {
            let suf = formed(heardRaw.slice(i));
            if (suf !== wantTail && suf !== wantStem)
              continue;
            return suf === wantTail && vowel.has(tail[0] ?? "") && !residueClear(v.obsFrom + i) ? null : v.obsFrom + i;
          }
      }
      return null;
    };
    for (let rightWord of new Set(visits.map((v) => v.word))) {
      if (rightWord < first || words[rightWord].end === words[rightWord].start || ayahFirst[ayahOf[rightWord]] === rightWord)
        continue;
      let prev = prevWord(rightWord);
      if (prev < 0 || ayahOf[prev] !== ayahOf[rightWord] || !waqfMarked(prev))
        continue;
      let lefts = visits.filter((v) => v.word === prev && (complete(v) || pausalVisit(v))), rights = visits.filter((v) => v.word === rightWord && (complete(v) || procliticCut(v) !== null)), best = null;
      for (let right2 of rights)
        for (let left of lefts)
          left.obsTo > right2.obsFrom || left.stepTo !== void 0 && right2.stepFrom !== void 0 && right2.stepFrom < left.stepTo || (!best || right2.obsFrom < best.right.obsFrom || right2.obsFrom === best.right.obsFrom && left.obsTo > best.left.obsTo) && (best = { left, right: right2 });
      if (!best)
        continue;
      let cut = complete(best.right) ? best.right.obsFrom : procliticCut(best.right), pauseAt = best.left.obsTo - 1;
      for (; pauseAt + 1 < cut && waqfEdge.has(obs[pauseAt + 1].p); )
        pauseAt++;
      if (cut <= best.left.obsTo || !runEndPause(pauseAt))
        continue;
      let raw = obs.slice(best.left.obsTo, cut).filter((p) => !p.junk).map((p) => p.p).join(""), said = stripEdge(raw);
      if (!said || phraseSpan(said) || !lexical.surplusWord(rightWord, said))
        continue;
      let existing = issues.get(rightWord);
      existing && existing.cls !== "added_word" || issues.set(rightWord, {
        cls: "added_word",
        word: rightWord,
        last: rightWord,
        obsFrom: best.left.obsTo,
        obsTo: cut,
        observed: said,
        lexicon: !0
      });
    }
    let inspectSeams = !!options.seamInsertion || insertionEvidence.size > 0, seamPauses = [0], seamJunk = [0], seamUtterances = [], utteranceFrom = -1;
    for (let [key, value] of seamExcisionCache)
      value.until < obs[0].start && seamExcisionCache.delete(key);
    if (inspectSeams && frames && frames.startFrame >= 0)
      for (let i = 0; i < obs.length; i++)
        seamPauses.push(seamPauses[i] + Number(runEndPause(i))), seamJunk.push(seamJunk[i] + +!!obs[i].junk), seamPauses[i + 1] > seamPauses[i] && (utteranceFrom >= 0 && seamUtterances.push({ from: utteranceFrom, to: i + 1 }), utteranceFrom = i + 1);
    if (seamUtterances.sort((a, b) => b.to - b.from - (a.to - a.from) || a.from - b.from), inspectSeams && frames && frames.startFrame >= 0)
      for (let w1 of new Set(visits.map((v) => v.word))) {
        if (w1 < first || !length(w1) || decided.has(w1) || issues.get(w1)?.lexicon)
          continue;
        let prev = prevWord(w1), w2 = nextWord(w1);
        if (prev < 0 || w2 >= words.length || words[prev].surah !== words[w1].surah)
          continue;
        let inner2 = ayahOf[prev] === ayahOf[w1];
        if (inner2 ? !waqfMarked(prev) : ayahFirst[ayahOf[w1]] !== w1)
          continue;
        let lefts = visits.filter((v) => v.word === prev && v.obsFrom >= 0 && v.obsTo > v.obsFrom), ends = visits.filter((v) => v.word === w2 && v.obsFrom >= 0 && v.obsTo > v.obsFrom), found;
        for (let left of lefts)
          for (let end of ends) {
            if (found || left.obsTo > end.obsFrom)
              continue;
            let from = left.obsFrom, to2 = end.obsTo, f0 = obs[from].start, f1 = obs[to2 - 1].end + 1;
            if (f0 < frames.startFrame || f1 > frames.endFrame || inner2 && seamPauses[end.obsFrom] === seamPauses[from] || !seamUtterances.some((s) => s.from >= from && s.to <= end.obsFrom))
              continue;
            let key = JSON.stringify([w1, f0, f1, obs.slice(from, end.obsFrom).map((p) => [p.p, p.start, p.end, !!p.junk])]), cached = seamExcisionCache.get(key);
            if (cached) {
              cached.span && (found = {
                cls: "added_word",
                word: w1,
                last: w1,
                obsFrom: from + cached.span.from,
                obsTo: from + cached.span.to,
                observed: cached.span.said,
                lexicon: !0
              });
              continue;
            }
            let forms = [prev, w1, w2].map((wi) => [...new Set([
              ref2.slice(words[wi].start, words[wi].end),
              index.isolatedWordForms?.[wi] ?? ""
            ].filter(Boolean))]);
            for (let { from: a, to: b } of seamUtterances) {
              if (found)
                break;
              if (a < from || b > end.obsFrom || seamJunk[b] !== seamJunk[a])
                continue;
              let said = stripEdge(surplusNasal(obs.slice(a, b).map((p) => p.p).join("")));
              if (!said || !lexical.surplusWord(w1, said) || phraseSpan(said) || lexical.fragmentOfSeam(w1, said))
                continue;
              let margins = excisedNeighbourMargins(frames, (p) => tokenId.get(p) ?? 0, forms, f0, f1, [obs[a].start, obs[b - 1].end + 1]);
              if (!margins || margins.some((m) => m < 4))
                continue;
              let preceding = prevWord(prev), prefix = visits.filter((v) => v.word === preceding && ayahOf[preceding] === ayahOf[prev] && v.obsFrom >= 0 && v.obsTo <= left.obsFrom).sort((a2, b2) => b2.obsTo - a2.obsTo)[0], candidate = {
                word: w1,
                said,
                fromFrame: obs[a].start,
                toFrame: obs[b - 1].end + 1,
                seamFromFrame: f0,
                seamToFrame: f1,
                prefixFrame: prefix && obs[prefix.obsFrom].start
              };
              if (options.seamInsertion ? options.seamInsertion(candidate) : (insertionEvidence.get(insertionKey(words[w1], said, candidate.fromFrame, candidate.toFrame)) ?? 0) > 0.5) {
                found = { cls: "added_word", word: w1, last: w1, obsFrom: a, obsTo: b, observed: said, lexicon: !0 };
                break;
              }
            }
            seamExcisionCache.set(key, { until: f1, span: found ? {
              from: found.obsFrom - from,
              to: found.obsTo - from,
              said: found.observed
            } : null });
          }
        found && issues.set(w1, found);
      }
    for (let e of stepEdits.sort((a, b) => b.lo - a.lo))
      steps2.splice(e.lo, e.hi - e.lo, ...e.path);
    if (rankOmission && trackerLocked)
      for (let slot of visits) {
        let wi = slot.word, fillers = formulas.get(wi);
        if (!fillers || slot.obsFrom < 0 || slot.obsTo <= slot.obsFrom || slot.stepFrom === void 0 || wi < first || decided.has(wi) || cursor !== wi && (lockedAyah.get(ayahOf[wi])?.wordTo ?? -1) < wi)
          continue;
        let left = visits.find((v) => v.word === wi - 1 && v.obsTo <= slot.obsFrom && counts(v) && !wrong(v)), lead2 = left && visits.find((v) => v.word === wi - 2 && v.obsTo <= left.obsFrom && counts(v) && !wrong(v));
        if (!left || !lead2)
          continue;
        let from = slot.obsFrom, limit = visits.find((v) => v.obsFrom >= slot.obsTo && v.word > wi)?.obsFrom ?? obs.length, to2 = slot.obsTo;
        for (; to2 < limit && !labelledPause(to2 - 1); )
          to2++;
        if (!labelledPause(to2 - 1) || obs.slice(from, to2).some((p) => p.junk))
          continue;
        let path = steps2.slice(slot.stepFrom).filter((s) => "obs" in s && s.obs >= from && s.obs < to2);
        if (path.length !== to2 - from || path.some((s) => s.op !== "diag" && s.op !== "ins" || index.wordAt(s.op === "ins" ? s.at : s.ref) !== wi))
          continue;
        let said = stripEdge(obs.slice(from, to2).map((p) => p.p).join("")), phones = (s) => collapseHeld([...stripEdge(s)]);
        if (!said)
          continue;
        let written = ref2.slice(words[wi].start, words[wi].end), best = spanLogP(phones(said), phones(written), omissionChannel), alternative = null;
        for (let filler of fillers) {
          let score = spanLogP(phones(said), phones(filler), omissionChannel);
          score > best && (best = score, alternative = filler);
        }
        alternative && candidates.push({
          cls: "wrong_word",
          word: wi,
          last: wi,
          obsFrom: from,
          obsTo: to2,
          observed: said
        });
      }
    for (let m of maddNow(steps2).flags) {
      if (issues.has(m.word) || decided.has(m.word))
        continue;
      let drop = madd.drops.get(m.word), visit = visits.find((v) => v.word === m.word && v.obsFrom >= 0 && v.obsFrom <= m.consObs && v.obsTo > m.consObs);
      issues.set(m.word, {
        cls: "wrong_word",
        word: m.word,
        last: m.word,
        obsFrom: visit?.obsFrom ?? m.consObs,
        obsTo: m.hamzaObs,
        observed: drop.alt,
        madd: !0
      }), right.delete(m.word);
    }
    let closingSlot = (wi, fallbackFrom) => {
      if (ayahLast[ayahOf[wi]] !== wi)
        return null;
      let ayah = ayahOf[wi], prev = prevWord(wi), anchored = -1;
      for (let v of visits)
        v.word !== prev || v.obsFrom < 0 || v.obsTo <= anchored || visits.some((u) => u.obsFrom >= 0 && u.word > prev && u.obsTo > 0 && u.obsTo <= v.obsFrom) || (anchored = v.obsTo);
      let start = anchored >= 0 ? anchored : fallbackFrom;
      if (start < 0 || start > obs.length)
        return null;
      let limit = obs.length;
      for (let v of visits)
        v.obsFrom < start || ayahOf[v.word] === ayah || v.obsFrom < limit && (limit = v.obsFrom);
      if (limit <= start)
        return null;
      let to2 = -1;
      for (let i = start; i < limit; i++) {
        if (PAUSE_TOKEN.has(obs[i].p)) {
          to2 = i;
          break;
        }
        if (i + 1 < obs.length && runEndPause(i)) {
          to2 = i + 1;
          break;
        }
      }
      return to2 > start ? { from: start, to: to2 } : null;
    }, slotText = (from, to2) => obs.slice(from, to2).filter((p) => !p.junk && !PAUSE_TOKEN.has(p.p)).map((p) => p.p), mannerContradicts = (wi, phones) => {
      let heard2 = lastManner(phones.join("")), written = pausalManner(wi);
      return !!heard2 && !!written && heard2 !== written;
    };
    for (let [wi, issue] of [...issues]) {
      if (issue.phrase || issue.word !== wi || issue.cls !== "wrong_word" && issue.cls !== "omitted_word")
        continue;
      let slot = closingSlot(wi, issue.obsFrom);
      if (!slot)
        continue;
      let phones = slotText(slot.from, slot.to);
      if (!mannerContradicts(wi, phones))
        continue;
      if (issue.cls === "wrong_word" && issue.last === wi) {
        issue.manner = !0;
        continue;
      }
      if (issue.cls !== "omitted_word" || issue.word !== wi)
        continue;
      let consonant = phones.some((p) => CONSONANTS.has(p) || MANNER[p] === "nasal");
      phones.length < 2 || !consonant || issues.set(wi, {
        cls: "wrong_word",
        word: wi,
        last: wi,
        obsFrom: slot.from,
        obsTo: slot.to,
        observed: phones.join(""),
        stringPath: !0,
        manner: !0
      });
    }
    return { issues, lexical: candidates, head, furthest: reached, steps: steps2, right, bound: new Set(last.keys()), visits: visits.filter(counts) };
  }, onset = (steps2, issue) => {
    if (issue.phrase)
      return !0;
    let next = nextWord(issue.last);
    if (next >= words.length)
      return !1;
    let n = 0;
    for (let s of steps2)
      s.op === "diag" && s.obs >= issue.obsTo && index.wordAt(s.ref) === next && ref2[s.ref] === obs[s.obs].p && n++;
    return n >= Math.min(ONSET, words[next].end - words[next].start);
  }, readOnPast = (o, visits, minimumWords = 2) => {
    let skip = o.issue.cls === "skipped_passage", tail = visits.at(-1);
    if (!tail || tail.word <= o.issue.last)
      return !1;
    let after = /* @__PURE__ */ new Set(), afterSince = /* @__PURE__ */ new Set();
    for (let v of visits)
      v.word <= o.issue.last || v.obsFrom < 0 || wrong(v) || (after.add(v.word), obs[v.obsFrom].start * frameMs >= o.sinceMs && afterSince.add(v.word));
    let trackerPast = trackerLocked && cursor > o.issue.last;
    if (skip) {
      let delay2 = confirm.after === "delay" && !trackerPast ? Math.min(confirm.ms, 500) : 0;
      return nowMs - o.sinceMs < delay2 ? !1 : after.size >= minimumWords && sureOf(o);
    }
    let delay = confirm.after === "delay" ? Math.min(confirm.ms, 300) : 0;
    return nowMs - o.sinceMs < delay ? !1 : after.size >= minimumWords && (afterSince.size >= 1 || trackerPast) && sureOf(o);
  }, phraseMayContinue = (o, visits) => {
    let from = 1 / 0;
    for (let v of visits)
      v.word > o.issue.last && v.obsFrom >= 0 && !wrong(v) && (from = Math.min(from, v.obsFrom));
    if (!Number.isFinite(from))
      return !1;
    let heard = obs.slice(from).filter((p) => !p.junk).map((p) => p.p).join("");
    return heard ? phrases.some((p) => {
      let a = alignSubstring(p, 0, p.length, heard, () => !0);
      return a !== null && a.cost / 10 / heard.length <= PHRASE_MAX_COST2;
    }) : !1;
  }, parallelCandidates = (aligned) => {
    if (!frames || frames.startFrame < 0 || !parallels.size)
      return [];
    let loW = 1 / 0, hiW = -1;
    for (let s of aligned)
      if (s.op === "diag") {
        let wi = index.wordAt(s.ref);
        wi < loW && (loW = wi), wi > hiW && (hiW = wi);
      }
    if (hiW < loW)
      return [];
    let ids = (s) => [...s].map((p) => tokenId.get(p) ?? 0), covered = (start, length) => {
      let w0 = words[start].start, w1 = words[start + length - 1].end, entry = start, exit = start + length - 1, from = -1, to2 = -1, entryDiag = !1, exitDiag = !1, run = !1, reset = () => {
        from = -1, to2 = -1, entryDiag = !1, exitDiag = !1, run = !1;
      };
      for (let s of aligned) {
        if (s.op === "jump" || s.op === "lead") {
          if (exitDiag)
            break;
          reset();
          continue;
        }
        let refAt = s.op === "ins" ? s.at : s.ref;
        if (refAt < w0 || refAt >= w1) {
          if (exitDiag)
            break;
          run && reset();
          continue;
        }
        run = !0;
        let wi = index.wordAt(Math.min(refAt, w1 - 1));
        s.op === "diag" && wi === entry && (entryDiag = !0), s.op === "diag" && wi === exit && (exitDiag = !0), "obs" in s && entryDiag && (from < 0 && (from = s.obs), to2 = s.obs + 1);
      }
      return entryDiag && exitDiag && to2 > from ? { from, to: to2 } : null;
    }, collapse = (t) => collapseHeld([...t]).join(""), switchedClarity = (path, span) => {
      let heard = obs.slice(span.from, span.to), said = heard.map((p) => p.p).join(""), wCol = collapse(path.written), aCol = collapse(path.alt), sCol = collapse(said), off = new Set(align(path.written, said).flatMap((o) => o.op === "sub" || o.op === "ins" ? [o.obsAt] : [])), on2 = align(path.alt, said).flatMap((o) => o.op === "match" && off.has(o.obsAt) ? [heard[o.obsAt].conf] : []);
      if (on2.length)
        return on2.reduce((a, c) => a + c, 0) / on2.length;
      let edits = (a, b) => align(a, b).filter((o) => o.op !== "match").length;
      return edits(aCol, sCol) < edits(wCol, sCol) ? 1 : 0;
    }, out = [], taken = /* @__PURE__ */ new Set();
    for (let w = loW; w <= hiW; w++) {
      let paths = parallels.get(w);
      if (!paths || taken.has(w) || decided.has(w))
        continue;
      let best = null;
      for (let path of paths) {
        let span = covered(path.start, 4);
        if (!span)
          continue;
        let f0 = obs[span.from].start, f1 = obs[span.to - 1].end + 1;
        if (f1 - f0 < 4 || f0 < frames.startFrame || f1 > frames.endFrame)
          continue;
        let altNll = frames.nll(ids(collapse(path.alt)), f0, f1);
        if (!Number.isFinite(altNll))
          continue;
        let speech = 0, heard = 0, blankOwns = Math.log(0.5);
        for (let f = f0; f < f1; f++) {
          let row = frames.row(f);
          if (row[0] >= blankOwns)
            continue;
          let top = row[1];
          for (let i = 2; i < row.length; i++)
            row[i] > top && (top = row[i]);
          speech += Math.exp(top), heard++;
        }
        if (heard < 4 || speech / heard < 0.1)
          continue;
        let margin = frames.nll(ids(collapse(path.written)), f0, f1) - altNll, need = switchedClarity(path, span) < UNSURE ? 2 * support : 4;
        !(margin >= need) || best && margin <= best.margin || (best = { path, span, margin, need });
      }
      best && (taken.add(w), out.push({
        cls: "wrong_word",
        word: w,
        last: w,
        obsFrom: best.span.from,
        obsTo: best.span.to,
        observed: best.path.altWord,
        supportRange: [best.span.from, best.span.to],
        phrase: { written: best.path.written, alt: best.path.alt, need: best.need }
      }));
    }
    return out;
  }, evaluate = (out, final) => {
    if (watching.size && (final || cursor >= 0 && !spanStillOpen(cursor)) && (resolveWatching(), releaseFrozen(out, !1)), anchor === null || !obs.length)
      return;
    setWindow(), steps = align2();
    let judged = judge(steps), beforeGap = pendingGap;
    noteLock();
    let issues = judged?.issues ?? /* @__PURE__ */ new Map();
    beforeGap && (!pendingGap || beforeGap.left !== pendingGap.left || beforeGap.right !== pendingGap.right) && closeGap(out, issues, beforeGap.left, beforeGap.right, !0), pendingGap && closeGap(out, issues, pendingGap.left, pendingGap.right, final), keepLedger(issues);
    let bound = judged?.bound ?? /* @__PURE__ */ new Set();
    if (ledgerSpans.size) {
      for (let [wi, issue] of [...issues])
        if (!(issue.cls !== "skipped_passage" || ledgerSpans.has(wi)))
          for (let [, last] of ledgerSpans) {
            if (issue.word <= last)
              continue;
            let same = !0;
            for (let w = last + 1; w < issue.word; w++)
              if (words[w].end !== words[w].start && (!bound.has(w) || !copyText.has(w))) {
                same = !1;
                break;
              }
            if (same) {
              issues.delete(wi);
              break;
            }
          }
    }
    if (!judged && !issues.size)
      return;
    judged && (steps = judged.steps);
    let head = judged?.head ?? cursor, reached = judged?.furthest ?? cursor, right = judged?.right ?? /* @__PURE__ */ new Set();
    if (judged)
      for (let candidate of judged.lexical)
        supported(candidate, !0) === !0 && (issues.set(candidate.word, candidate), right.delete(candidate.word));
    for (let candidate of parallelCandidates(steps)) {
      let existing = [...issues.values()].find((i) => i.word <= candidate.word && candidate.word <= i.last);
      existing && !(existing.cls === "omitted_word" && existing.word === candidate.word && existing.last === candidate.word) || supported(candidate, !0) === !0 && (issues.set(candidate.word, candidate), right.delete(candidate.word));
    }
    if (judged)
      for (let [wi, added] of [...issues]) {
        if (added.cls !== "added_word" || added.lexicon || decided.has(wi))
          continue;
        let wrong2 = issues.get(prevWord(wi));
        if (!wrong2 || wrong2.cls !== "wrong_word")
          continue;
        let location2 = toRef(wrong2.word), confirmed = decided.has(wrong2.word) ? emitted.find((e) => e.state === "confirmed" && e.errorClass === "wrong_word" && e.location.surah === location2.surah && e.location.ayah === location2.ayah && e.location.word === location2.word) : void 0;
        if (decided.has(wrong2.word) && !confirmed)
          continue;
        let union = swapTailUnion(wrong2, added, {
          nextWord,
          visits: judged.visits,
          labelledPause,
          heard: (span) => heardSpan({ ...wrong2, ...span }),
          spellsWord: lexical.surplusWord
        });
        union && (issues.set(wrong2.word, { ...wrong2, heardUnion: union }), issues.delete(wi), confirmed && (confirmed.observed = union.observed));
      }
    for (let wi of [...issues.keys()])
      wi >= words.length && issues.delete(wi);
    furthest = Math.max(furthest, reached);
    for (let [wi, o] of [...open]) {
      let now = issues.get(wi);
      if (now) {
        let moved = now.cls !== o.issue.cls;
        o.issue = now, moved && out.push(event(o, "suspected"));
      } else {
        if (heldSlot(wi) && wi < anchor) {
          freezeSlot(wi, o);
          continue;
        }
        open.delete(wi), out.push(event(o, "resolved")), ledgerSpans.delete(wi);
      }
    }
    for (let [wi, issue] of issues) {
      if (open.has(wi) || decided.has(wi) || issue.cls === "skipped_passage" && (overlapsConfirmedSkip(issue.word, issue.last) || [...open.values()].some((o2) => o2.issue.cls === "skipped_passage" && issue.word <= o2.issue.last && o2.issue.word <= issue.last)))
        continue;
      let o = { id: `${words[wi].surah}:${words[wi].ayah}:${words[wi].word}#${++seq}`, issue, sinceMs: nowMs, ...occurrencesOn ? { occurrence } : {} };
      open.set(wi, o), out.push(event(o, "suspected"));
    }
    for (let o of [...open.values()]) {
      let { issue } = o, omission = issue.cls === "omitted_word" || issue.cls === "skipped_passage", followed = issue.pairOnset || onset(steps, issue), past = head !== issue.word || issue.pairOnset === !0 && final, due = omission ? final || placed && ayahOf[reached] >= ayahOf[issue.last] + 2 : past && followed && (confirm.after === "next-word" || nowMs - o.sinceMs >= confirm.ms || final && declared && (!latched || (policy.finaliseFree ?? !0)) && [...right].some((wi) => wi > issue.last));
      heldSlot(issue.word) || (due ? decide(o, out) : final ? decide(o, out, "uncertain") : omission && declared && !latched && judged && (afterOmissionWords !== void 0 && readOnPast(o, judged.visits, afterOmissionWords) && !phraseMayContinue(o, judged.visits) ? decide(o, out) : omissionDue && !o.due && readOnPast(o, judged.visits) && (o.due = !0, out.push(event(o, "suspected")))));
    }
    latched && passage && (passage.from = Math.max(passage.from, ayahFirst[Math.max(0, ayahOf[anchor] - 1)]), passage.to = Math.max(passage.to, furthest, anchor)), !final && obs.length > MAX_WINDOW && commit(steps, out);
  }, commit = (steps2, out) => {
    let limit = obs.length - KEEP, cut = -1, at = -1;
    for (let k = 0; k < steps2.length; k++) {
      let s = steps2[k];
      if (s.op !== "diag" || s.obs >= limit)
        continue;
      let next = steps2[k + 1];
      isWordStart(s.ref + 1) && next?.op === "diag" && next.ref === s.ref + 1 && (cut = s.obs + 1, at = s.ref + 1);
    }
    if (cut < 0)
      return;
    let floor = obs[cut].start;
    for (let b of maddNow(steps2).baseline)
      b.frame < floor && !pastMadd.some((p) => p.frame === b.frame) && pastMadd.push(b);
    let word = index.wordAt(at);
    for (let o of [...open.values()])
      o.issue.word < word && heldSlot(o.issue.word) && freezeSlot(o.issue.word, o);
    for (let o of [...open.values()])
      o.issue.word < word && !heldSlot(o.issue.word) && decide(o, out);
    for (let o of open.values()) {
      let range = o.issue.supportRange, union = o.issue.heardUnion;
      o.issue = {
        ...o.issue,
        obsFrom: Math.max(0, o.issue.obsFrom - cut),
        obsTo: Math.max(0, o.issue.obsTo - cut),
        ...union ? { heardUnion: { ...union, obsFrom: Math.max(0, union.obsFrom - cut), obsTo: Math.max(0, union.obsTo - cut) } } : {},
        ...range ? { supportRange: [Math.max(0, range[0] - cut), Math.max(0, range[1] - cut)] } : {}
      };
    }
    obs = obs.slice(cut), anchor = word, lead = 0, fromLock = !1;
  }, track = (events, out) => {
    let next = null;
    for (let e of events) {
      if (e.type !== "position")
        continue;
      let p = e;
      if (p.relocated) {
        trackerLocked = placed = !0;
        let from = wordIndex(p.relocated.from), to2 = wordIndex(p.relocated.to);
        resolveWatching(), from >= 0 && to2 >= 0 && from !== to2 ? rebase(from, to2, out) : releaseFrozen(out, !1);
        continue;
      }
      if (p.state === "locked" && p.observed[0] && (cursor = wordIndex(p.observed[0].word), p.spanHold && (noteSpan(cursor), noteSpan(wordIndex(p.observed[0].span.start)))), p.hold === "start") {
        let skip = slotWords();
        resolveWatching(), releaseFrozen(out, !1), sealOpen(out, skip);
      }
      if (p.state !== "locked") {
        if (trackerLocked = !1, latched && passage && (passage = void 0, declared = !1), declared)
          continue;
        anchor !== null && dropAnchor(out), next = null;
        continue;
      }
      trackerLocked = placed = !0;
      let start = wordIndex(p.observed[0].span.start), end = wordIndex(p.observed[0].word);
      if (latched && !passage) {
        passage = { from: start, to: end }, declared = !0, next = start;
        continue;
      }
      if (declared) {
        if (end - start + 1 < JUMP_WORDS || !offPassage(start) || !offPassage(end) || fitsPassage(start, end))
          continue;
        latched ? passage = { from: start, to: end } : declared = !1, anchor !== null && dropAnchor(out), next = start;
        continue;
      }
      if (passage && !offPassage(end)) {
        declared = !0, anchor !== null && dropAnchor(out), next = start;
        continue;
      }
      anchor === null ? next ??= start : (words[end].start < lo2 || words[end].start >= hi) && (dropAnchor(out), next = start);
    }
    return next;
  }, newOccurrencePass = (from) => {
    let again = !1;
    for (let wi of [...decided])
      wi >= from && (decided.delete(wi), again = !0);
    if (again) {
      occurrence++;
      for (let i = confirmedSkips.length - 1; i >= 0; i--)
        confirmedSkips[i].last >= from && confirmedSkips.splice(i, 1);
      for (let a of [...ledgerDone])
        a >= ayahOf[from] && ledgerDone.delete(a);
    }
  }, anchorOn = (next, events) => {
    if (anchor === null && next === null && declared && obs.length)
      anchor = passage.from, lead = obs.length, fromLock = !1, furthest = -1;
    else if (anchor === null && next !== null) {
      occurrencesOn && newOccurrencePass(next), anchor = next;
      let end = events.filter((e) => e.type === "position").at(-1).observed[0].word, endWord = wordIndex(end), span = words[endWord].end - words[next].start;
      lead = Math.max(0, obs.length - span - 4), fromLock = !0, furthest = modernRef ? Math.max(next, endWord) : -1;
    }
  };
  return {
    push(evidence, events) {
      for (let p of evidence.phonemes)
        for (let m of p.seamInsertions ?? [])
          if (Number.isFinite(m.marginal) && m.marginal >= 0 && m.marginal <= 1 && Number.isInteger(m.fromFrame) && m.toFrame > m.fromFrame) {
            let key = insertionKey(m.word, m.observed, m.fromFrame, m.toFrame);
            insertionEvidence.set(key, Math.max(insertionEvidence.get(key) ?? 0, m.marginal));
          }
      let out = [];
      frameMs = evidence.frameMs, frames && evidence.posteriors && frames.append(evidence.posteriors);
      let next = track(events, out), before = obs.length;
      obs.push(...evidence.phonemes.map((p) => ({ ...p }))), chunkFrom = before, markPhrases(before);
      let lastPh = obs.at(-1);
      if (lastPh && (nowMs = Math.max(nowMs, (lastPh.end + 1) * frameMs)), anchorOn(next, events), anchor === null ? obs.length > HISTORY && (obs = obs.slice(-HISTORY)) : evaluate(out, !1), frames && obs.length) {
        let floor = ledgerFloor();
        frames.dropBefore(floor === null ? obs[0].start : Math.min(obs[0].start, floor));
      }
      return out;
    },
    end(events = []) {
      let out = [], next = track(events, out);
      return anchorOn(next, events), evaluate(out, !0), out;
    },
    mistakes() {
      return emitted.filter((e) => e.state === "confirmed" || policy.countResolved && e.state === "resolved");
    }
  };
}

// node_modules/@tilawa/core/dist/engine/v6-gate.js
var sigmoid = (x) => x >= 0 ? 1 / (1 + Math.exp(-x)) : Math.exp(x) / (1 + Math.exp(x));
function defaultV6GateConfig() {
  let memBase = {
    bias: -4.2,
    wVerifierLlr: 0.42,
    wStreamLlr: 0.18,
    wHoldDurationDeficit: 0,
    wHoldAbsence: 0,
    wVadRecitation: 0.35,
    wVadNonSpeech: -2.2,
    wSignalQuality: 1.4,
    wVerifierEditRatio: 2,
    wDeclaredBonus: 0.35,
    confirmThreshold: 0.72,
    uncertainThreshold: 0.35,
    minSignalQuality: 0.25
  }, phoneBase = {
    bias: -4.5,
    wVerifierLlr: 0.55,
    wStreamLlr: 0.08,
    wHoldDurationDeficit: 0,
    wHoldAbsence: 0,
    wVadRecitation: 0.4,
    wVadNonSpeech: -2.5,
    wSignalQuality: 1.5,
    wVerifierEditRatio: 1.2,
    wDeclaredBonus: 0.25,
    confirmThreshold: 0.78,
    uncertainThreshold: 0.4,
    minSignalQuality: 0.3
  }, holdBase = {
    bias: -3.8,
    wVerifierLlr: 0.15,
    wStreamLlr: 0.05,
    wHoldDurationDeficit: 2.6,
    wHoldAbsence: 3.2,
    wVadRecitation: 0.3,
    wVadNonSpeech: -2.5,
    wSignalQuality: 1.4,
    wVerifierEditRatio: 0,
    wDeclaredBonus: 0.2,
    confirmThreshold: 0.8,
    uncertainThreshold: 0.42,
    minSignalQuality: 0.32
  };
  return {
    schema: "tilawa.v6.gate/1",
    classes: {
      wrong_word: { ...memBase },
      omitted_word: { ...memBase, wVadRecitation: -0.45, bias: -3.6 },
      added_word: { ...memBase, wVadRecitation: 1.2, bias: -4.6 },
      skipped_passage: { ...memBase, bias: -3.4 },
      makharij: { ...phoneBase },
      short_vowel: { ...phoneBase, bias: -4.3 },
      long_vowel: { ...phoneBase, bias: -4.3 },
      tafkheem: { ...phoneBase, bias: -4.1 },
      qalqalah: { ...phoneBase, bias: -4.1 },
      shadda: { ...holdBase },
      ghunna: { ...holdBase },
      madd_natural: { ...holdBase, wHoldDurationDeficit: 3.4, wHoldAbsence: 1.8 }
    }
  };
}
function evaluateV6Gate(errorClass, f, cfg = defaultV6GateConfig()) {
  let p = cfg.classes[errorClass], deficit = Math.max(0, 1 - f.holdDurationRatio), absence = Math.max(0, Math.min(1, 1 - f.holdPeakProb)), llrCap = p.maxVerifierLlr ?? 30, llr = Math.max(-20, Math.min(llrCap, f.verifierLlr)), er = Math.max(0, Math.min(2, f.verifierEditRatio)), errFit = Math.max(0, Math.min(2, f.errorHypEditRatio ?? 0)), flankFit = Math.max(0, Math.min(1, f.flankFitRatio ?? 1)), llrPerPh = Math.max(-10, Math.min(15, f.llrPerPhoneme ?? 0)), logit = p.bias + p.wVerifierLlr * llr + p.wStreamLlr * f.streamLlr + p.wHoldDurationDeficit * deficit + p.wHoldAbsence * absence + p.wVadRecitation * f.vadRecitationProb + p.wVadNonSpeech * f.vadNonSpeechProb + p.wSignalQuality * f.signalQuality + p.wVerifierEditRatio * er + (f.declaredMode ? p.wDeclaredBonus : 0) + (p.wErrorHypEditRatio ?? 0) * errFit + (p.wFlankFitRatio ?? 0) * flankFit + (p.wLlrPerPhoneme ?? 0) * llrPerPh, probability = sigmoid(logit);
  return probability >= p.confirmThreshold ? f.signalQuality < p.minSignalQuality ? { state: "uncertain", probability, logit, reason: "low_signal_quality" } : { state: "confirmed", probability, logit, reason: "confirmed" } : probability >= p.uncertainThreshold ? { state: "uncertain", probability, logit, reason: "below_confirm_threshold" } : { state: "pass", probability, logit, reason: "pass" };
}

// node_modules/@tilawa/core/dist/engine/v6-word-align.js
function alignWordsCtc40ms(pf, index, wordIndices, frameFrom, frameTo, options) {
  let f0 = Math.max(pf.startFrame, frameFrom), T = Math.min(pf.endFrame, frameTo) - f0;
  if (T <= 0 || wordIndices.length === 0)
    return null;
  let tokMap = options.tokenToId, labels = [], wordLabelRanges = [];
  for (let wi of wordIndices) {
    let w = index.words[wi];
    if (!w || w.end <= w.start)
      continue;
    let lo2 = labels.length;
    for (let p = w.start; p < w.end; p++) {
      let id = tokMap.get(index.phonemes[p]);
      id !== void 0 && id > 0 && labels.push(id);
    }
    labels.length > lo2 && wordLabelRanges.push({ wi, lo: lo2, hi: labels.length });
  }
  let L = labels.length;
  if (L === 0)
    return null;
  let S = 2 * L + 1;
  if (T < L)
    return null;
  let stateTok = new Int32Array(S);
  for (let i = 0; i < L; i++)
    stateTok[2 * i + 1] = labels[i];
  let NEG_INF = -1e30, prev = new Float64Array(S).fill(NEG_INF), cur = new Float64Array(S).fill(NEG_INF), bp = new Uint8Array(T * S), row0 = pf.row(f0);
  prev[0] = row0[0], prev[1] = row0[stateTok[1]];
  for (let t = 1; t < T; t++) {
    let row = pf.row(f0 + t), bpOff = t * S;
    cur.fill(NEG_INF);
    for (let s2 = 0; s2 < S; s2++) {
      let best = prev[s2], delta = 0;
      s2 >= 1 && prev[s2 - 1] > best && (best = prev[s2 - 1], delta = 1), s2 >= 2 && stateTok[s2] !== 0 && stateTok[s2] !== stateTok[s2 - 2] && prev[s2 - 2] > best && (best = prev[s2 - 2], delta = 2), best > NEG_INF * 0.5 && (cur[s2] = best + row[stateTok[s2]], bp[bpOff + s2] = delta);
    }
    let tmp = prev;
    prev = cur, cur = tmp;
  }
  let s = prev[S - 1] >= prev[S - 2] ? S - 1 : S - 2;
  if (prev[s] <= NEG_INF * 0.5)
    return null;
  let path = new Int32Array(T);
  for (let t = T - 1; t >= 0; t--)
    path[t] = s, s -= bp[t * S + s];
  let lblFirst = new Int32Array(L).fill(-1), lblLast = new Int32Array(L).fill(-1), lblSumLp = new Float64Array(L), lblCnt = new Int32Array(L);
  for (let t = 0; t < T; t++) {
    let st = path[t];
    if ((st & 1) === 1) {
      let li = st >> 1, absF = f0 + t;
      lblFirst[li] === -1 && (lblFirst[li] = absF), lblLast[li] = absF, lblSumLp[li] += pf.row(absF)[stateTok[st]], lblCnt[li]++;
    }
  }
  let shift10 = options.shift10ms ?? 0, spans = [];
  for (let r of wordLabelRanges) {
    let wStart = -1, wEnd = -1, sumLp = 0, cnt = 0;
    for (let li = r.lo; li < r.hi; li++)
      lblFirst[li] !== -1 && ((wStart === -1 || lblFirst[li] < wStart) && (wStart = lblFirst[li]), lblLast[li] + 1 > wEnd && (wEnd = lblLast[li] + 1), sumLp += lblSumLp[li], cnt += lblCnt[li]);
    if (wStart === -1 || wEnd <= wStart)
      continue;
    let s10 = Math.max(0, wStart * 4 + shift10 - 2), e10 = Math.max(s10 + 8, wEnd * 4 + shift10 + 2);
    spans.push({
      wi: r.wi,
      start40: wStart,
      end40: wEnd,
      start10: s10,
      end10: e10,
      meanLogProb: cnt > 0 ? sumLp / cnt : -10
    });
  }
  return spans;
}
function backfillPrefixWordsCtc(pf, index, lockedWordIndices, frameFrom, frameTo, options) {
  if (lockedWordIndices.length === 0)
    return [];
  let firstWi = lockedWordIndices[0], firstW = index.words[firstWi];
  if (!firstW)
    return [...lockedWordIndices];
  let maxK = options.maxBackfill ?? 3, minWi = options.minWi ?? 0, f0 = Math.max(pf.startFrame, frameFrom), f1 = Math.min(pf.endFrame, frameTo);
  if (f1 <= f0)
    return [...lockedWordIndices];
  let encodeWord = (wi) => {
    let w = index.words[wi];
    if (!w || w.end <= w.start)
      return [];
    let ids = [];
    for (let p = w.start; p < w.end; p++) {
      let id = options.tokenToId.get(index.phonemes[p]);
      id !== void 0 && id > 0 && ids.push(id);
    }
    return ids;
  }, tailWis = lockedWordIndices.slice(0, Math.min(6, lockedWordIndices.length)), tailIds = tailWis.flatMap(encodeWord);
  if (!tailIds.length)
    return [...lockedWordIndices];
  let fullBaseAligned = alignWordsCtc40ms(pf, index, lockedWordIndices, f0, f1, { tokenToId: options.tokenToId }), tailEnd = fullBaseAligned && fullBaseAligned.length >= tailWis.length ? Math.min(f1, fullBaseAligned[tailWis.length - 1].end40 + 2) : f1, baseFirstLp = alignWordsCtc40ms(pf, index, tailWis, f0, tailEnd, { tokenToId: options.tokenToId })?.[0]?.meanLogProb ?? -10, bestK = 0, bestNll = pf.nll(tailIds, f0, tailEnd), prefWis = [];
  for (let k = 1; k <= maxK; k++) {
    let candWi = firstWi - k;
    if (candWi < minWi)
      break;
    let cw = index.words[candWi];
    if (!cw || cw.surah !== firstW.surah || cw.ayah !== firstW.ayah)
      break;
    let candWordIds = encodeWord(candWi);
    if (!candWordIds.length)
      break;
    prefWis.unshift(candWi);
    let candWis = [...prefWis, ...tailWis], fullIds = [...prefWis.flatMap(encodeWord), ...tailIds];
    if (tailEnd - f0 < fullIds.length)
      break;
    let nll = pf.nll(fullIds, f0, tailEnd), minGain = Math.max(8, 2 * candWordIds.length);
    if (nll >= bestNll - minGain)
      break;
    let candAligned = alignWordsCtc40ms(pf, index, candWis, f0, tailEnd, { tokenToId: options.tokenToId });
    if (!candAligned || candAligned.length !== candWis.length)
      break;
    let prefixValid = !0;
    for (let pi = 0; pi < k; pi++) {
      let sp = candAligned[pi];
      if (sp.meanLogProb < -1.25 || sp.end40 - sp.start40 < 2) {
        prefixValid = !1;
        break;
      }
    }
    if (!prefixValid || candAligned[k].meanLogProb < baseFirstLp - 0.35)
      break;
    bestNll = nll, bestK = k;
  }
  if (bestK === 0)
    return [...lockedWordIndices];
  let added = [];
  for (let k = bestK; k >= 1; k--)
    added.push(firstWi - k);
  return [...added, ...lockedWordIndices];
}
function fillSpokenGapsCtc(pf, index, wordIndices, frameFrom, frameTo, options) {
  if (wordIndices.length < 2)
    return [...wordIndices];
  let f0 = Math.max(pf.startFrame, frameFrom), f1 = Math.min(pf.endFrame, frameTo);
  if (f1 <= f0)
    return [...wordIndices];
  let minGain = options.minGainNats ?? 3, encodeWord = (wi) => {
    let w = index.words[wi];
    if (!w || w.end <= w.start)
      return [];
    let ids = [];
    for (let p = w.start; p < w.end; p++) {
      let id = options.tokenToId.get(index.phonemes[p]);
      id !== void 0 && id > 0 && ids.push(id);
    }
    return ids;
  }, cur = [...wordIndices], curIds = cur.flatMap(encodeWord);
  if (f1 - f0 < curIds.length)
    return cur;
  let curNll = pf.nll(curIds, f0, f1);
  for (let i = 0; i < cur.length - 1; i++)
    if (cur[i + 1] === cur[i] + 2) {
      let midWi = cur[i] + 1, wA = index.words[cur[i]], wM = index.words[midWi], wB = index.words[cur[i + 1]];
      if (!wA || !wM || !wB || wM.surah !== wA.surah || wM.ayah !== wA.ayah)
        continue;
      let cand = [...cur.slice(0, i + 1), midWi, ...cur.slice(i + 1)], candIds = cand.flatMap(encodeWord);
      if (f1 - f0 < candIds.length)
        continue;
      let candNll = pf.nll(candIds, f0, f1);
      candNll < curNll - minGain && (cur = cand, curNll = candNll, i++);
    }
  return cur;
}

// node_modules/@tilawa/core/dist/engine/pronunciation.js
var MAKHARIJ_TABLE = [
  { sounds: "\u0642\u0643", errorClass: "consonant_qaf_kaf" },
  { sounds: "\u0635\u0633", errorClass: "consonant_sad_sin" },
  { sounds: "\u0636\u062F", errorClass: "consonant_dad_dal" },
  { sounds: "\u0637\u062A", errorClass: "consonant_ta_ta" },
  { sounds: "\u062D\u0647", errorClass: "consonant_h_ha" },
  { sounds: "\u0639\u0621", errorClass: "consonant_ain_hamza" },
  { sounds: "\u0630\u0632\u062F", errorClass: "consonant_dhal_zay" },
  { sounds: "\u062B\u0633\u062A", errorClass: "consonant_tha_sin" },
  { sounds: "\u0638\u0630\u0632\u0636", errorClass: "consonant_zha_dhal" },
  { sounds: "\u062E\u062D\u063A", errorClass: "consonant_kha_ha" },
  { sounds: "\u0634\u0633", errorClass: "consonant_shin_sin" },
  { sounds: "aiu", errorClass: "short_vowel" },
  { sounds: "\u0101\u012B\u016B", errorClass: "long_vowel" },
  { sounds: "\u0101a", errorClass: "vowel_length" },
  { sounds: "\u012Bi", errorClass: "vowel_length" },
  { sounds: "\u016Bu", errorClass: "vowel_length" }
], CONFUSION = /* @__PURE__ */ new Map();
for (let { sounds, errorClass } of MAKHARIJ_TABLE)
  for (let a of sounds)
    for (let b of sounds)
      a !== b && !CONFUSION.has(a + b) && CONFUSION.set(a + b, errorClass);
var PRON_ALLOPHONE_BASE = {
  \u026B: "\u0644",
  \u0280: "\u0631",
  \u014B: "\u0646",
  \u0271: "\u0645",
  Q: "\u0642",
  T: "\u0637",
  B: "\u0628",
  J: "\u062C",
  D: "\u062F"
}, confusionClass = (expected, heard) => {
  let direct = CONFUSION.get(expected + heard);
  if (direct)
    return direct;
  let eb = PRON_ALLOPHONE_BASE[expected] ?? expected, hb = PRON_ALLOPHONE_BASE[heard] ?? heard;
  return eb === hb ? null : CONFUSION.get(eb + hb) ?? null;
};

// node_modules/@tilawa/core/dist/runtime/v6-verifier.js
var CROP_PAD_10MS = 12, SHORT_VOWELS2 = /* @__PURE__ */ new Set(["a", "i", "u"]), LONG_VOWELS = /* @__PURE__ */ new Set(["\u0101", "\u012B", "\u016B"]), LONG_TO_SHORT = { \u0101: "a", \u012B: "i", \u016B: "u" }, TAFKHEEM_PAIR = /* @__PURE__ */ new Set(["\u0644:\u026B", "\u026B:\u0644", "\u0631:\u0280", "\u0280:\u0631"]), QALQALAH_PAIR = /* @__PURE__ */ new Set(["\u0642:Q", "Q:\u0642", "\u0637:T", "T:\u0637", "\u0628:B", "B:\u0628", "\u062C:J", "J:\u062C", "\u062F:D", "D:\u062F"]), QALQALAH_CHARS = /* @__PURE__ */ new Set(["Q", "T", "B", "J", "D"]), BA_RELEASE_LLR = 9, WAW_FA_LLR = 5, LEXICAL_ALLOPHONE_BASE = {
  \u026B: "\u0644",
  \u0280: "\u0631",
  \u014B: "\u0646",
  \u0271: "\u0645",
  Q: "\u0642",
  T: "\u0637",
  B: "\u0628",
  J: "\u062C",
  D: "\u062F"
};
function lexicalWordKey(phonemes) {
  let out = "";
  for (let i = 0; i < phonemes.length; i++) {
    let raw = phonemes[i];
    if (raw === "\xA7")
      continue;
    let ch = LEXICAL_ALLOPHONE_BASE[raw] ?? raw;
    LONG_VOWELS.has(ch) && out.endsWith(ch) || (out += ch);
  }
  return out.length > 1 && SHORT_VOWELS2.has(out[out.length - 1]) && (out = out.slice(0, -1)), out;
}
var knownQuranWordsCache = /* @__PURE__ */ new WeakMap();
function knownQuranLexicalKeys(index) {
  let cached = knownQuranWordsCache.get(index);
  if (cached)
    return cached;
  cached = /* @__PURE__ */ new Set();
  let add = (raw) => {
    if (!raw)
      return;
    let k = lexicalWordKey(raw);
    k.length >= 2 && cached.add(k);
  };
  for (let wi = 0; wi < index.words.length; wi++) {
    let w = index.words[wi];
    add(index.phonemes.slice(w.start, w.end));
    for (let f of index.wordForms?.[wi] ?? [])
      add(f);
    for (let f of index.waqfForms?.[wi] ?? [])
      add(f);
    add(index.waslForms?.[wi]);
    for (let f of index.isolatedWordForms?.[wi] ?? [])
      add(f);
  }
  return knownQuranWordsCache.set(index, cached), cached;
}
function ownWordLexicalKeys(index, wi) {
  let out = /* @__PURE__ */ new Set(), w = index.words[wi], add = (raw) => {
    if (!raw)
      return;
    let k = lexicalWordKey(raw);
    k && out.add(k);
  };
  add(index.phonemes.slice(w.start, w.end));
  for (let f of index.wordForms?.[wi] ?? [])
    add(f);
  for (let f of index.waqfForms?.[wi] ?? [])
    add(f);
  add(index.waslForms?.[wi]);
  for (let f of index.isolatedWordForms?.[wi] ?? [])
    add(f);
  return out;
}
function isAttestedLexicalWordSwap(index, wi, pClass, expCh, obsCh, altWordStr) {
  if (!expCh || !obsCh || !altWordStr || !(pClass === "long_vowel" && LONG_VOWELS.has(expCh) && LONG_VOWELS.has(obsCh) || pClass === "makharij" && confusionClass(expCh, obsCh) === null))
    return !1;
  let altKey = lexicalWordKey(altWordStr);
  return altKey.length < 2 || ownWordLexicalKeys(index, wi).has(altKey) ? !1 : knownQuranLexicalKeys(index).has(altKey);
}
function isWawFaSwap(index, wi, expCh, obsCh, altWordStr) {
  let pair = `${expCh}${obsCh}`;
  return (pair === "\u0648\u0641" || pair === "\u0641\u0648") && index.phonemes[index.words[wi].start] === expCh && altWordStr?.[0] === obsCh;
}
var MAX_VERIFIER_FRAMES_10MS = 600, RELIABLE_SKIP_VERIFIER_FRAMES_10MS = 400, RELIABLE_ADDED_VERIFIER_FRAMES_10MS = 450;
function safeLlr(a, b) {
  return !Number.isFinite(a) && !Number.isFinite(b) ? 0 : Number.isFinite(a) ? Number.isFinite(b) ? Math.max(-60, Math.min(60, a - b)) : -60 : 60;
}
function dedupeIdSeqs(seqs, maxCount = 4) {
  let out = [], seen = /* @__PURE__ */ new Set();
  for (let s of seqs) {
    if (!s.length)
      continue;
    let k = s.join(",");
    if (!seen.has(k) && (seen.add(k), out.push(s), out.length >= maxCount))
      break;
  }
  return out;
}
function greedyDecode(logProbs, t20, V, ignoreId = -1) {
  let out = [], prev = -1;
  for (let t = 0; t < t20; t++) {
    let off = t * V, best = 0, bestV = logProbs[off];
    for (let v = 1; v < V; v++)
      logProbs[off + v] > bestV && (bestV = logProbs[off + v], best = v);
    best !== prev && best !== 0 && best !== ignoreId && out.push(best), prev = best;
  }
  return out;
}
function editDistanceIds(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j), cur = new Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    cur[0] = i;
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    [prev, cur] = [cur, prev];
  }
  return prev[b.length];
}
function computeFlankFit(leftIds, rightIds, hyp) {
  let denom = leftIds.length + rightIds.length;
  if (denom === 0)
    return 1;
  let leftHyp = leftIds.length ? hyp.slice(0, Math.min(hyp.length, leftIds.length + 2)) : [], rightHyp = rightIds.length ? hyp.slice(Math.max(0, hyp.length - rightIds.length - 2)) : [], edL = leftIds.length ? editDistanceIds(leftIds, leftHyp) : 0, edR = rightIds.length ? editDistanceIds(rightIds, rightHyp) : 0;
  return Math.max(0, Math.min(1, 1 - (edL + edR) / denom));
}
function editBacktrace(a, b) {
  let n = a.length, m = b.length, dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i2 = 0; i2 <= n; i2++)
    dp[i2][0] = i2;
  for (let j2 = 0; j2 <= m; j2++)
    dp[0][j2] = j2;
  for (let i2 = 1; i2 <= n; i2++)
    for (let j2 = 1; j2 <= m; j2++) {
      let sub = dp[i2 - 1][j2 - 1] + (a[i2 - 1] === b[j2 - 1] ? 0 : 1);
      dp[i2][j2] = Math.min(sub, dp[i2 - 1][j2] + 1, dp[i2][j2 - 1] + 1);
    }
  let ops = [], i = n, j = m;
  for (; i > 0 || j > 0; )
    i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1) ? (a[i - 1] !== b[j - 1] && ops.push({ op: "sub", expIdx: i - 1, expId: a[i - 1], hypId: b[j - 1] }), i--, j--) : i > 0 && dp[i][j] === dp[i - 1][j] + 1 ? (ops.push({ op: "del", expIdx: i - 1, expId: a[i - 1], hypId: 0 }), i--) : (ops.push({ op: "ins", expIdx: i, expId: 0, hypId: b[j - 1] }), j--);
  return ops.reverse();
}
function classifyPhonemeEdit(expCh, hypCh) {
  if (expCh && hypCh) {
    let pair = `${expCh}:${hypCh}`;
    return TAFKHEEM_PAIR.has(pair) ? "tafkheem" : QALQALAH_PAIR.has(pair) ? "qalqalah" : LONG_VOWELS.has(expCh) || LONG_VOWELS.has(hypCh) ? "long_vowel" : SHORT_VOWELS2.has(expCh) && SHORT_VOWELS2.has(hypCh) ? "short_vowel" : "makharij";
  }
  let ch = expCh || hypCh;
  return QALQALAH_CHARS.has(ch) ? "qalqalah" : LONG_VOWELS.has(ch) ? "long_vowel" : SHORT_VOWELS2.has(ch) ? "short_vowel" : "makharij";
}
function applySingleEdit(expIds, e) {
  if (e.op === "sub") {
    let alt = expIds.slice();
    return alt[e.expIdx] = e.hypId, alt;
  }
  return e.op === "del" ? [...expIds.slice(0, e.expIdx), ...expIds.slice(e.expIdx + 1)] : [...expIds.slice(0, e.expIdx), e.hypId, ...expIds.slice(e.expIdx)];
}
function createV6Verifier(manifest, backend) {
  let charToId = /* @__PURE__ */ new Map(), idToChar = [""];
  for (let i = 0; i < manifest.tokens.length; i++) {
    let ch = manifest.tokens[i];
    charToId.set(ch, i + 1), idToChar.push(ch);
  }
  let V = manifest.vocabSize, shift10 = manifest.streamShift10ms ?? 0, nsId = charToId.get("\xA7") ?? -1, encode = (s) => {
    let out = [];
    for (let ch of s) {
      let id = charToId.get(ch);
      id !== void 0 && id > 0 && id !== nsId && out.push(id);
    }
    return out;
  }, isAyahEndWord = (index, wi) => {
    let w = index.words[wi], next = index.words[wi + 1];
    return !next || next.ayah !== w.ayah || next.surah !== w.surah;
  }, legalFormsOf = (index, wi, isWaqf, isPhraseStart = !1) => {
    let w = index.words[wi], base = index.phonemes.slice(w.start, w.end), ayahEnd = isAyahEndWord(index, wi), out = [], add = (s) => {
      s && !out.includes(s) && out.push(s);
    }, iso = index.isolatedWordForms?.[wi], hamzaPrefix = isPhraseStart && iso && iso.length >= 2 && iso[0] === "\u0621" && SHORT_VOWELS2.has(iso[1]) && !base.startsWith("\u0621") ? iso.slice(0, 2) : "";
    if (isWaqf === !0) {
      let wq = index.waqfForms?.[wi];
      if (wq && wq.length)
        for (let f of wq)
          add(f), hamzaPrefix && !f.startsWith("\u0621") && add(hamzaPrefix + f);
      return hamzaPrefix && (add(iso), add(hamzaPrefix + base)), add(base), out;
    }
    if (isWaqf === !1) {
      if (ayahEnd) {
        let ws2 = index.waslForms?.[wi];
        add(ws2), hamzaPrefix && ws2 && !ws2.startsWith("\u0621") && add(hamzaPrefix + ws2);
      }
      return hamzaPrefix && add(hamzaPrefix + base), add(base), out;
    }
    add(base), hamzaPrefix && add(hamzaPrefix + base);
    let forms = index.wordForms?.[wi];
    if (forms)
      for (let f of forms)
        add(f);
    return out;
  }, pushIfEmit = (findings, includePass, kind, wi, errorClass, features, gateCfg, observedTokens) => {
    let gate = evaluateV6Gate(errorClass, features, gateCfg);
    (includePass || gate.state !== "pass") && findings.push({
      kind,
      wi,
      errorClass,
      gate,
      features,
      verifierLlr: features.verifierLlr,
      verifierEditRatio: features.verifierEditRatio,
      holdPeakProb: features.holdPeakProb,
      holdDurationRatio: features.holdDurationRatio,
      signalQuality: features.signalQuality,
      observedTokens
    });
  }, bInputs = backend.inputNames, useCtxMask = manifest.inDim === 83 || !!bInputs?.includes("feats_83"), pad10 = useCtxMask ? 16 : CROP_PAD_10MS, encodeFlankCands = (index, wis, opts) => {
    let valid = wis.filter((i) => i >= 0 && i < index.words.length && index.words[i].end > index.words[i].start);
    if (!valid.length)
      return [];
    let maxCands = opts.maxCands ?? 4;
    if (valid.length === 1) {
      let wi = valid[0], forms = opts.allowEndWaqf ? legalFormsOf(index, wi, void 0, !!opts.allowStartHamza) : legalFormsOf(index, wi, !1, !!opts.allowStartHamza);
      return dedupeIdSeqs(forms.map(encode), maxCands);
    }
    let firstForms = dedupeIdSeqs(legalFormsOf(index, valid[0], !1, !!opts.allowStartHamza).map(encode), 2), midIds = [];
    for (let k = 1; k < valid.length - 1; k++) {
      let w = index.words[valid[k]];
      midIds.push(...encode(index.phonemes.slice(w.start, w.end)));
    }
    let lastWi = valid[valid.length - 1], lastForms = dedupeIdSeqs((opts.allowEndWaqf ? legalFormsOf(index, lastWi, void 0, !1) : legalFormsOf(index, lastWi, !1, !1)).map(encode), 2), out = [];
    for (let f of firstForms)
      for (let l of lastForms)
        out.push([...f, ...midIds, ...l]);
    return dedupeIdSeqs(out, maxCands);
  }, basmalahIdsOf = (index) => {
    let ids = [];
    for (let i = 0; i < Math.min(8, index.words.length); i++) {
      let w = index.words[i];
      if (w.surah !== 1 || w.ayah !== 1)
        break;
      ids.push(...encode(index.phonemes.slice(w.start, w.end)));
    }
    return ids;
  };
  return {
    manifest,
    backend,
    async verifyCandidate(span, cmvn, index, gateCfg = defaultV6GateConfig(), opts = {}) {
      let includePass = !!opts.includePass, tgtStart = Math.max(0, span.start10ms - shift10), tgtEnd = Math.max(tgtStart + 4, span.end10ms - shift10), resolvedLeftWis = span.leftWis && span.leftWis.length ? [...span.leftWis] : span.prevWi != null && span.prevWi >= 0 && span.prevWi < index.words.length ? [span.prevWi] : [], resolvedRightWis = span.rightWis && span.rightWis.length ? [...span.rightWis] : span.nextWi != null && span.nextWi >= 0 && span.nextWi < index.words.length ? [span.nextWi] : [], usePhraseCtx = (span.kind === "aligned_word" || span.kind === "word_gap" || span.kind === "skipped_span" || span.kind === "unassigned_speech") && span.phraseStart10ms != null && span.phraseEnd10ms != null && span.phraseEnd10ms > span.phraseStart10ms && (resolvedLeftWis.length > 0 || resolvedRightWis.length > 0), cropMaskStart = usePhraseCtx ? Math.max(0, span.phraseStart10ms - shift10) : tgtStart, cropMaskEnd = usePhraseCtx ? Math.max(cropMaskStart + 4, span.phraseEnd10ms - shift10) : tgtEnd, s10 = Math.max(0, cropMaskStart - pad10), e10 = Math.max(s10 + 16, cropMaskEnd + pad10), crop = cmvn.sliceWithSilenceTrim(s10, e10, cropMaskStart, cropMaskEnd, span.vad20, span.total20 ?? 0, 16, MAX_VERIFIER_FRAMES_10MS, 30, span.kind === "aligned_word" ? 1 / 0 : 350);
      if (!crop)
        return [];
      if (span.kind === "skipped_span" && crop.trimmedFrames > RELIABLE_SKIP_VERIFIER_FRAMES_10MS) {
        if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length)
          return [];
        let occ = span.occupancyRatio ?? 1, endWi = Math.max(span.wi, Math.min(index.words.length - 1, span.endWi ?? span.wi + 1)), skipIds = [];
        for (let k = span.wi; k <= endWi; k++) {
          let w = index.words[k];
          w && w.end > w.start && skipIds.push(...encode(index.phonemes.slice(w.start, w.end)));
        }
        if (!skipIds.length)
          return [];
        let verifierLlr2 = occ >= 0.5 ? -20 : 0, editRatio2 = Math.max(0, Math.min(1, 1 - occ)), obsStr = "";
        if (span.streamSeqNll) {
          let leftCands = encodeFlankCands(index, resolvedLeftWis, {
            allowStartHamza: !!(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
            allowEndWaqf: !0,
            maxCands: 4
          }), rightCands = encodeFlankCands(index, resolvedRightWis, {
            allowStartHamza: !0,
            allowEndWaqf: !0,
            maxCands: 4
          });
          if (leftCands.length && rightCands.length) {
            let bestWithoutNll = 1 / 0, bestWithoutIds = [...leftCands[0], ...rightCands[0]];
            for (let pIds of leftCands)
              for (let nIds of rightCands) {
                let cand = [...pIds, ...nIds], nll = span.streamSeqNll(cand);
                nll < bestWithoutNll && (bestWithoutNll = nll, bestWithoutIds = cand);
              }
            let bestWithNll = 1 / 0, bestWithIds = [...leftCands[0], ...skipIds, ...rightCands[0]];
            for (let pIds of leftCands)
              for (let nIds of rightCands) {
                let cand = [...pIds, ...skipIds, ...nIds], nll = span.streamSeqNll(cand);
                nll < bestWithNll && (bestWithNll = nll, bestWithIds = cand);
              }
            verifierLlr2 = safeLlr(bestWithNll, bestWithoutNll);
            let sHyp = span.streamPhraseHyp ? [...span.streamPhraseHyp] : [];
            obsStr = sHyp.map((id) => idToChar[id] ?? "").join(""), !Number.isFinite(bestWithNll) && Number.isFinite(bestWithoutNll) ? editRatio2 = 1 : sHyp.length > 0 && (editRatio2 = Math.max(0, Math.min(1, (editDistanceIds(bestWithIds, sHyp) - editDistanceIds(bestWithoutIds, sHyp)) / Math.max(1, skipIds.length))));
          }
        }
        let features = {
          verifierLlr: verifierLlr2,
          streamLlr: span.streamLlr,
          holdDurationRatio: Math.max(0, Math.min(1, occ)),
          holdPeakProb: 1,
          vadRecitationProb: span.vadRecitationProb,
          vadNonSpeechProb: span.vadNonSpeechProb,
          signalQuality: 1,
          verifierEditRatio: editRatio2,
          declaredMode: span.declaredMode
        }, findings2 = [];
        return pushIfEmit(findings2, includePass, span.kind, span.wi, "skipped_passage", features, gateCfg, obsStr), findings2;
      }
      if (span.kind === "unassigned_speech" && crop.trimmedFrames > RELIABLE_ADDED_VERIFIER_FRAMES_10MS) {
        if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length || !span.streamSeqNll)
          return [];
        let leftCands = encodeFlankCands(index, resolvedLeftWis, {
          allowStartHamza: !!(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
          allowEndWaqf: !0,
          maxCands: 4
        }), rightCands = encodeFlankCands(index, resolvedRightWis, {
          allowStartHamza: !0,
          allowEndWaqf: !0,
          maxCands: 4
        });
        if (!leftCands.length || !rightCands.length)
          return [];
        let targetW = index.words[span.wi], basmalahIds = !!targetW && targetW.ayah === 1 && targetW.word === 1 && targetW.surah !== 1 && targetW.surah !== 9 ? basmalahIdsOf(index) : [], restartSeqs = [];
        if (targetW)
          for (let back = 2; back <= 3; back++) {
            let startW = span.wi - back;
            if (startW >= 0 && index.words[startW]?.surah === targetW.surah && index.words[startW]?.ayah === targetW.ayah) {
              let seq = [];
              for (let k = startW; k < span.wi; k++) {
                let w = index.words[k];
                w && w.end > w.start && seq.push(...encode(index.phonemes.slice(w.start, w.end)));
              }
              seq.length >= 4 && restartSeqs.push(seq);
            }
          }
        let bestENll = 1 / 0, bestL = leftCands[0], bestR = rightCands[0], bestEIds = [...bestL, ...bestR];
        for (let lIds of leftCands)
          for (let rIds of rightCands) {
            let lr = [...lIds, ...rIds], repeats = [];
            lIds.length > 0 && repeats.push([0, lIds.length - 1]), rIds.length > 0 && repeats.push([lIds.length, lr.length - 1]);
            let nll = span.streamSeqNll(lr, repeats);
            if (nll < bestENll && (bestENll = nll, bestL = lIds, bestR = rIds, bestEIds = lr), basmalahIds.length > 0) {
              let withBasm = [...lIds, ...basmalahIds, ...rIds], bNll = span.streamSeqNll(withBasm);
              bNll < bestENll && (bestENll = bNll, bestL = lIds, bestR = rIds, bestEIds = withBasm);
            }
            for (let rSeq of restartSeqs) {
              let withRestart = [...lIds, ...rSeq, ...rIds], rNll = span.streamSeqNll(withRestart);
              rNll < bestENll && (bestENll = rNll, bestL = lIds, bestR = rIds, bestEIds = withRestart);
            }
          }
        let sHyp = span.streamPhraseHyp ? [...span.streamPhraseHyp] : [], xCands = [], hintIds = span.observedHint ? encode(span.observedHint) : [];
        if (hintIds.length >= 2 && xCands.push(hintIds), sHyp.length > 0) {
          let baseLR = [...bestL, ...bestR], bPos = bestL.length, ops = editBacktrace(baseLR, sHyp), insAtBoundary = [];
          for (let op of ops)
            op.op === "ins" && op.expIdx >= Math.max(0, bPos - 1) && op.expIdx <= Math.min(baseLR.length, bPos + 1) && insAtBoundary.push(op.hypId);
          insAtBoundary.length && bestL.length && insAtBoundary[0] === bestL[bestL.length - 1] && insAtBoundary.shift(), insAtBoundary.length && bestR.length && insAtBoundary[insAtBoundary.length - 1] === bestR[0] && insAtBoundary.pop(), insAtBoundary.length >= 2 && xCands.push(insAtBoundary);
        }
        let uniqueX = dedupeIdSeqs(xCands, 3);
        if (!uniqueX.length)
          return [];
        let bestANll = 1 / 0, bestAIds = [...bestL, ...uniqueX[0], ...bestR], bestXLen = uniqueX[0].length;
        for (let xIds of uniqueX)
          for (let lIds of leftCands)
            for (let rIds of rightCands) {
              let cand = [...lIds, ...xIds, ...rIds], nll = span.streamSeqNll(cand);
              Number.isFinite(nll) && nll < bestANll && (bestANll = nll, bestAIds = cand, bestXLen = xIds.length);
            }
        if (!Number.isFinite(bestANll))
          return [];
        let verifierLlr2 = safeLlr(bestENll, bestANll), editRatio2 = Number.isFinite(bestENll) ? sHyp.length > 0 ? Math.max(0, Math.min(1, (editDistanceIds(bestEIds, sHyp) - editDistanceIds(bestAIds, sHyp)) / Math.max(1, bestXLen))) : 0.5 : 1, features = {
          verifierLlr: verifierLlr2,
          streamLlr: span.streamLlr,
          holdDurationRatio: 1,
          holdPeakProb: 1,
          vadRecitationProb: span.vadRecitationProb,
          vadNonSpeechProb: span.vadNonSpeechProb,
          signalQuality: 1,
          verifierEditRatio: editRatio2,
          declaredMode: span.declaredMode
        }, findings2 = [];
        return pushIfEmit(findings2, includePass, span.kind, span.wi, "added_word", features, gateCfg, sHyp.map((id) => idToChar[id] ?? "").join("")), findings2;
      }
      if (crop.exceededMaxFrames && span.kind === "word_gap")
        return [];
      let feedKey = "feats_82", feedData = crop.data, feedDim = 82;
      if (useCtxMask) {
        feedKey = "feats_83", feedDim = 83, feedData = new Float32Array(crop.frames * 83);
        let relLo = crop.relLo, relHi = crop.relHi;
        for (let t = 0; t < crop.frames; t++)
          feedData.set(crop.data.subarray(t * 82, (t + 1) * 82), t * 83), feedData[t * 83 + 82] = t >= relLo && t < relHi ? 1 : 0;
      }
      let out = await backend.run({
        [feedKey]: { type: "float32", data: feedData, dims: [1, crop.frames, feedDim] },
        lengths_10ms: { type: "int64", data: BigInt64Array.from([BigInt(crop.frames)]), dims: [1] }
      }), logProbs = out.verifier_phonemes?.data, holds = out.verifier_holds?.data, quality = out.verifier_quality?.data, l20Arr = out.lengths_20ms?.data;
      if (!logProbs || !holds || !quality)
        return [];
      let t20 = l20Arr ? Number(l20Arr[0]) : Math.floor((crop.frames + 1) / 2);
      if (t20 <= 0)
        return [];
      let qSum = 0;
      for (let t = 0; t < t20; t++)
        qSum += quality[t];
      let signalQuality = qSum / t20, rowAt = (f) => logProbs.subarray(f * V, (f + 1) * V), hyp = greedyDecode(logProbs, t20, V, nsId), observedTokens = hyp.map((id) => idToChar[id] ?? "").join(""), findings = [];
      if (span.kind === "word_gap") {
        if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length)
          return [];
        let endWi = Math.max(span.wi, Math.min(index.words.length - 1, span.endWi ?? span.wi)), missingWis = [];
        for (let k = span.wi; k <= endWi; k++)
          index.words[k] && index.words[k].end > index.words[k].start && missingWis.push(k);
        if (!missingWis.length)
          return [];
        let leftCands = encodeFlankCands(index, resolvedLeftWis, {
          allowStartHamza: !!(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
          allowEndWaqf: !0,
          maxCands: 4
        }), rightCands = encodeFlankCands(index, resolvedRightWis, {
          allowStartHamza: !0,
          allowEndWaqf: !0,
          maxCands: 4
        }), missingCands = encodeFlankCands(index, missingWis, {
          allowStartHamza: !0,
          allowEndWaqf: !0,
          maxCands: 4
        });
        if (!leftCands.length || !rightCands.length || !missingCands.length)
          return [];
        let bestWithoutNll = 1 / 0, bestWithoutL = leftCands[0], bestWithoutR = rightCands[0], bestWithoutIds = [...leftCands[0], ...rightCands[0]];
        for (let pIds of leftCands)
          for (let nIds of rightCands) {
            let cand = [...pIds, ...nIds], nll = ctcNll(rowAt, cand, 0, t20);
            nll < bestWithoutNll && (bestWithoutNll = nll, bestWithoutL = pIds, bestWithoutR = nIds, bestWithoutIds = cand);
          }
        let bestWithNll = 1 / 0, bestWithIds = [...leftCands[0], ...missingCands[0], ...rightCands[0]], bestMissingLen = missingCands[0].length;
        for (let pIds of leftCands)
          for (let mIds of missingCands)
            for (let nIds of rightCands) {
              let cand = [...pIds, ...mIds, ...nIds], nll = ctcNll(rowAt, cand, 0, t20);
              nll < bestWithNll && (bestWithNll = nll, bestWithIds = cand, bestMissingLen = mIds.length);
            }
        let verifierLlr2 = safeLlr(bestWithNll, bestWithoutNll), editRatio2 = !Number.isFinite(bestWithNll) && Number.isFinite(bestWithoutNll) ? 1 : Math.max(0, Math.min(1, (editDistanceIds(bestWithIds, hyp) - editDistanceIds(bestWithoutIds, hyp)) / Math.max(1, bestMissingLen))), errorHypEditRatio = Math.min(2, editDistanceIds(bestWithoutIds, hyp) / Math.max(1, bestWithoutIds.length)), flankFitRatio = computeFlankFit(bestWithoutL, bestWithoutR, hyp), llrPerPhoneme = Math.max(-10, Math.min(15, verifierLlr2 / Math.max(1, bestMissingLen))), features = {
          verifierLlr: verifierLlr2,
          streamLlr: span.streamLlr,
          holdDurationRatio: 1,
          holdPeakProb: 1,
          vadRecitationProb: span.vadRecitationProb,
          vadNonSpeechProb: span.vadNonSpeechProb,
          signalQuality,
          verifierEditRatio: editRatio2,
          declaredMode: span.declaredMode,
          errorHypEditRatio,
          flankFitRatio,
          llrPerPhoneme
        };
        return pushIfEmit(findings, includePass, span.kind, span.wi, "omitted_word", features, gateCfg, observedTokens), findings;
      }
      if (span.kind === "unassigned_speech") {
        if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length)
          return [];
        let leftCands = encodeFlankCands(index, resolvedLeftWis, {
          allowStartHamza: !!(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
          allowEndWaqf: !0,
          maxCands: 4
        }), rightCands = encodeFlankCands(index, resolvedRightWis, {
          allowStartHamza: !0,
          allowEndWaqf: !0,
          maxCands: 4
        });
        if (!leftCands.length || !rightCands.length)
          return [];
        let targetW = index.words[span.wi], basmalahIds = !!targetW && targetW.ayah === 1 && targetW.word === 1 && targetW.surah !== 1 && targetW.surah !== 9 ? basmalahIdsOf(index) : [], restartSeqs = [];
        if (targetW) {
          for (let back = 2; back <= 3; back++) {
            let startW = span.wi - back;
            if (startW >= 0 && index.words[startW]?.surah === targetW.surah && index.words[startW]?.ayah === targetW.ayah) {
              let seq = [];
              for (let k = startW; k < span.wi; k++) {
                let w = index.words[k];
                w && w.end > w.start && seq.push(...encode(index.phonemes.slice(w.start, w.end)));
              }
              seq.length >= 4 && restartSeqs.push(seq);
            }
          }
          if (targetW.word === 1 && span.wi >= 1) {
            let prevAyahEnd = index.words[span.wi - 1];
            if (prevAyahEnd && prevAyahEnd.end > prevAyahEnd.start) {
              let seq = encode(index.phonemes.slice(prevAyahEnd.start, prevAyahEnd.end));
              seq.length >= 2 && restartSeqs.push(seq);
            }
          }
        }
        let bestENll = 1 / 0, bestL = leftCands[0], bestR = rightCands[0], bestEIds = [...bestL, ...bestR];
        for (let lIds of leftCands)
          for (let rIds of rightCands) {
            let lr = [...lIds, ...rIds], repeats = [];
            lIds.length > 0 && repeats.push([0, lIds.length - 1]), rIds.length > 0 && repeats.push([lIds.length, lr.length - 1]);
            let nll = ctcNll(rowAt, lr, 0, t20, repeats);
            if (nll < bestENll && (bestENll = nll, bestL = lIds, bestR = rIds, bestEIds = lr), rIds.length >= 4) {
              let maxPref = Math.min(5, rIds.length - 1);
              for (let k = 2; k <= maxPref; k++) {
                let withStumble = [...lIds, ...rIds.slice(0, k), ...rIds], sNll = ctcNll(rowAt, withStumble, 0, t20);
                sNll < bestENll && (bestENll = sNll, bestL = lIds, bestR = rIds, bestEIds = withStumble);
              }
            }
            if (basmalahIds.length > 0) {
              let withBasm = [...lIds, ...basmalahIds, ...rIds], bNll = ctcNll(rowAt, withBasm, 0, t20);
              bNll < bestENll && (bestENll = bNll, bestL = lIds, bestR = rIds, bestEIds = withBasm);
            }
            for (let rSeq of restartSeqs) {
              let withRestart = [...lIds, ...rSeq, ...rIds], rNll = ctcNll(rowAt, withRestart, 0, t20);
              rNll < bestENll && (bestENll = rNll, bestL = lIds, bestR = rIds, bestEIds = withRestart);
            }
          }
        let xCands = [], hintIds = span.observedHint ? encode(span.observedHint) : [];
        hintIds.length >= 2 && xCands.push(hintIds);
        let baseLR = [...bestL, ...bestR], bPos = bestL.length, ops = editBacktrace(baseLR, hyp), insAtBoundary = [];
        for (let op of ops)
          op.op === "ins" && op.expIdx >= Math.max(0, bPos - 1) && op.expIdx <= Math.min(baseLR.length, bPos + 1) && insAtBoundary.push(op.hypId);
        insAtBoundary.length && bestL.length && insAtBoundary[0] === bestL[bestL.length - 1] && insAtBoundary.shift(), insAtBoundary.length && bestR.length && insAtBoundary[insAtBoundary.length - 1] === bestR[0] && insAtBoundary.pop(), insAtBoundary.length >= 2 && xCands.push(insAtBoundary);
        let uniqueX = dedupeIdSeqs(xCands, 3);
        if (!uniqueX.length)
          return [];
        let bestANll = 1 / 0, bestAL = bestL, bestAR = bestR, bestAIds = [...bestL, ...uniqueX[0], ...bestR], bestXLen = uniqueX[0].length;
        for (let xIds of uniqueX)
          for (let lIds of leftCands)
            for (let rIds of rightCands) {
              let cand = [...lIds, ...xIds, ...rIds], nll = ctcNll(rowAt, cand, 0, t20);
              Number.isFinite(nll) && nll < bestANll && (bestANll = nll, bestAL = lIds, bestAR = rIds, bestAIds = cand, bestXLen = xIds.length);
            }
        if (!Number.isFinite(bestANll))
          return [];
        let verifierLlr2 = safeLlr(bestENll, bestANll), editRatio2 = !Number.isFinite(bestENll) && Number.isFinite(bestANll) ? 1 : Math.max(0, Math.min(1, (editDistanceIds(bestEIds, hyp) - editDistanceIds(bestAIds, hyp)) / Math.max(1, bestXLen))), errorHypEditRatio = Math.min(2, editDistanceIds(bestAIds, hyp) / Math.max(1, bestAIds.length)), flankFitRatio = computeFlankFit(bestAL, bestAR, hyp), llrPerPhoneme = Math.max(-10, Math.min(15, verifierLlr2 / Math.max(1, bestXLen))), features = {
          verifierLlr: verifierLlr2,
          streamLlr: span.streamLlr,
          holdDurationRatio: 1,
          holdPeakProb: 1,
          vadRecitationProb: span.vadRecitationProb,
          vadNonSpeechProb: span.vadNonSpeechProb,
          signalQuality,
          verifierEditRatio: editRatio2,
          declaredMode: span.declaredMode,
          errorHypEditRatio,
          flankFitRatio,
          llrPerPhoneme
        };
        return pushIfEmit(findings, includePass, span.kind, span.wi, "added_word", features, gateCfg, observedTokens), findings;
      }
      if (span.kind === "skipped_span") {
        if (!usePhraseCtx || !resolvedLeftWis.length || !resolvedRightWis.length)
          return [];
        let endWi = Math.max(span.wi, Math.min(index.words.length - 1, span.endWi ?? span.wi + 1)), skipIds = [];
        for (let k = span.wi; k <= endWi; k++) {
          let w = index.words[k];
          w && w.end > w.start && skipIds.push(...encode(index.phonemes.slice(w.start, w.end)));
        }
        if (!skipIds.length)
          return [];
        let leftCands = encodeFlankCands(index, resolvedLeftWis, {
          allowStartHamza: !!(span.prevPausedBefore ?? index.words[resolvedLeftWis[0]]?.word === 1),
          allowEndWaqf: !0,
          maxCands: 4
        }), rightCands = encodeFlankCands(index, resolvedRightWis, {
          allowStartHamza: !0,
          allowEndWaqf: !0,
          maxCands: 4
        });
        if (!leftCands.length || !rightCands.length)
          return [];
        let bestWithoutNll = 1 / 0, bestWithoutL = leftCands[0], bestWithoutR = rightCands[0], bestWithoutIds = [...leftCands[0], ...rightCands[0]];
        for (let pIds of leftCands)
          for (let nIds of rightCands) {
            let cand = [...pIds, ...nIds], nll = ctcNll(rowAt, cand, 0, t20);
            nll < bestWithoutNll && (bestWithoutNll = nll, bestWithoutL = pIds, bestWithoutR = nIds, bestWithoutIds = cand);
          }
        let bestWithNll = 1 / 0, bestWithIds = [...leftCands[0], ...skipIds, ...rightCands[0]];
        for (let pIds of leftCands)
          for (let nIds of rightCands) {
            let cand = [...pIds, ...skipIds, ...nIds], nll = ctcNll(rowAt, cand, 0, t20);
            nll < bestWithNll && (bestWithNll = nll, bestWithIds = cand);
          }
        let verifierLlr2 = safeLlr(bestWithNll, bestWithoutNll), editRatio2 = !Number.isFinite(bestWithNll) && Number.isFinite(bestWithoutNll) ? 1 : Math.max(0, Math.min(1, (editDistanceIds(bestWithIds, hyp) - editDistanceIds(bestWithoutIds, hyp)) / Math.max(1, skipIds.length))), occ = span.occupancyRatio ?? 1, errorHypEditRatio = Math.min(2, editDistanceIds(bestWithoutIds, hyp) / Math.max(1, bestWithoutIds.length)), flankFitRatio = computeFlankFit(bestWithoutL, bestWithoutR, hyp), llrPerPhoneme = Math.max(-10, Math.min(15, verifierLlr2 / Math.max(1, skipIds.length))), features = {
          verifierLlr: verifierLlr2,
          streamLlr: span.streamLlr,
          holdDurationRatio: Math.max(0, Math.min(1, occ)),
          holdPeakProb: 1,
          vadRecitationProb: span.vadRecitationProb,
          vadNonSpeechProb: span.vadNonSpeechProb,
          signalQuality,
          verifierEditRatio: editRatio2,
          declaredMode: span.declaredMode,
          errorHypEditRatio,
          flankFitRatio,
          llrPerPhoneme
        };
        return pushIfEmit(findings, includePass, span.kind, span.wi, "skipped_passage", features, gateCfg, observedTokens), findings;
      }
      let ayahEnd = isAyahEndWord(index, span.wi), isWaqf = span.pausedAfter ?? ayahEnd, isPhraseStart = span.pausedBefore ?? (span.prevWi == null || index.words[span.wi].word === 1), legal = legalFormsOf(index, span.wi, isWaqf, isPhraseStart).map(encode).filter((ids) => ids.length > 0);
      if (!legal.length)
        return [];
      let prevCands = usePhraseCtx && span.leftWis && span.leftWis.length ? encodeFlankCands(index, span.leftWis, {
        allowStartHamza: !!(span.prevPausedBefore ?? index.words[span.leftWis[0]]?.word === 1),
        allowEndWaqf: !0,
        maxCands: 4
      }) : usePhraseCtx && span.prevWi != null && span.prevWi >= 0 && span.prevWi < index.words.length ? legalFormsOf(index, span.prevWi, !1, !!(span.prevPausedBefore ?? index.words[span.prevWi].word === 1)).map(encode).filter((ids) => ids.length > 0) : [[]], nextCands = usePhraseCtx && span.rightWis && span.rightWis.length ? encodeFlankCands(index, span.rightWis, {
        allowStartHamza: !0,
        allowEndWaqf: !0,
        maxCands: 4
      }) : usePhraseCtx && span.nextWi != null && span.nextWi >= 0 && span.nextWi < index.words.length ? legalFormsOf(index, span.nextWi, span.nextPausedAfter ?? isAyahEndWord(index, span.nextWi), !1).map(encode).filter((ids) => ids.length > 0) : [[]];
      prevCands.length || prevCands.push([]), nextCands.length || nextCands.push([]);
      let prevIds = prevCands[0] ?? [], nextIds = nextCands[0] ?? [], bestExpIds = legal[0], bestPhraseIds = [...prevIds, ...legal[0], ...nextIds], bestExpNll = 1 / 0;
      for (let pIds of prevCands)
        for (let ids of legal)
          for (let nIds of nextCands) {
            let phr = pIds.length || nIds.length ? [...pIds, ...ids, ...nIds] : ids, nll = ctcNll(rowAt, phr, 0, t20);
            nll < bestExpNll && (bestExpNll = nll, prevIds = pIds, nextIds = nIds, bestExpIds = ids, bestPhraseIds = phr);
          }
      let midLo = prevIds.length, midHi = prevIds.length + bestExpIds.length, midOps = [], midHypIds = hyp;
      if (prevIds.length || nextIds.length) {
        let fullOps = editBacktrace(bestPhraseIds, hyp), byPos = /* @__PURE__ */ new Map();
        for (let op of fullOps) {
          let list = byPos.get(op.expIdx) ?? [];
          list.push(op), byPos.set(op.expIdx, list);
        }
        midHypIds = [];
        for (let p = midLo; p < midHi; p++) {
          let opsAt = byPos.get(p) ?? [];
          for (let op of opsAt)
            if (op.op === "ins") {
              if (p === midLo && prevIds.length && op.hypId === prevIds[prevIds.length - 1])
                continue;
              midHypIds.push(op.hypId), midOps.push({ ...op, expIdx: p - midLo });
            }
          let subOrDel = opsAt.find((o) => o.op === "sub" || o.op === "del");
          subOrDel ? subOrDel.op === "sub" ? (midHypIds.push(subOrDel.hypId), midOps.push({ ...subOrDel, expIdx: p - midLo })) : midOps.push({ ...subOrDel, expIdx: p - midLo }) : midHypIds.push(bestPhraseIds[p]);
        }
        for (let op of byPos.get(midHi) ?? [])
          if (op.op === "ins") {
            if (nextIds.length && op.hypId === nextIds[0])
              continue;
            midHypIds.push(op.hypId), midOps.push({ ...op, expIdx: bestExpIds.length });
          }
      } else
        midOps = editBacktrace(bestExpIds, hyp), midHypIds = hyp;
      let midObsTokens = midHypIds.map((id) => idToChar[id] ?? "").join(""), hypPhrase = prevIds.length || nextIds.length ? [...prevIds, ...midHypIds, ...nextIds] : midHypIds, hypNll = ctcNll(rowAt, hypPhrase, 0, t20), verifierLlr = safeLlr(bestExpNll, hypNll), editDist = editDistanceIds(bestExpIds, midHypIds), editRatio = editDist / Math.max(1, bestExpIds.length), wwValid = editRatio <= 1.8;
      if (includePass || wwValid && editRatio >= 0.35 && verifierLlr > 0) {
        let effLlr = wwValid ? verifierLlr : 0, errorHypEditRatio = Math.min(2, editDistanceIds(hypPhrase, hyp) / Math.max(1, hypPhrase.length)), flankFitRatio = computeFlankFit(prevIds, nextIds, hyp), llrPerPhoneme = Math.max(-10, Math.min(15, effLlr / Math.max(1, bestExpIds.length))), features = {
          verifierLlr: effLlr,
          streamLlr: wwValid ? span.streamLlr : 0,
          holdDurationRatio: 1,
          holdPeakProb: 1,
          vadRecitationProb: span.vadRecitationProb,
          vadNonSpeechProb: span.vadNonSpeechProb,
          signalQuality,
          verifierEditRatio: Math.min(editRatio, 2),
          declaredMode: span.declaredMode,
          errorHypEditRatio,
          flankFitRatio,
          llrPerPhoneme
        };
        pushIfEmit(findings, includePass, span.kind, span.wi, "wrong_word", features, gateCfg, midObsTokens);
      }
      let wordHeard = editRatio <= 0.67;
      if (wordHeard) {
        let streamBestExpNll = span.streamSeqNll ? span.streamSeqNll(bestExpIds) : NaN, pairStreamLlrFor = (altIds) => {
          if (span.streamSeqNll && Number.isFinite(streamBestExpNll)) {
            let altNll = span.streamSeqNll(altIds);
            if (Number.isFinite(altNll))
              return Math.max(0, Math.min(30, streamBestExpNll - altNll));
          }
          return span.streamLlr;
        }, bestByClass = /* @__PURE__ */ new Map(), recordBest = (pClass, siteLlr, pStreamLlr, expCh, hypCh, altWordIds) => {
          let prev = bestByClass.get(pClass);
          (!prev || siteLlr + 0.25 * pStreamLlr > prev.siteLlr + 0.25 * prev.streamLlr) && bestByClass.set(pClass, {
            siteLlr,
            streamLlr: pStreamLlr,
            expCh,
            hypCh,
            altWordStr: altWordIds ? altWordIds.map((id) => idToChar[id] ?? "").join("") : void 0
          });
        };
        if (editDist >= 1 && verifierLlr > 0)
          for (let op of midOps) {
            let expCh = op.expId ? idToChar[op.expId] ?? "" : "", hypCh = op.hypId ? idToChar[op.hypId] ?? "" : "", pClass = classifyPhonemeEdit(expCh, hypCh), altWordIds = applySingleEdit(bestExpIds, op);
            if (altWordIds.length === 0)
              continue;
            let altPhraseIds = prevIds.length || nextIds.length ? [...prevIds, ...altWordIds, ...nextIds] : altWordIds, siteLlr = bestExpNll - ctcNll(rowAt, altPhraseIds, 0, t20);
            isWaqf && ayahEnd && op.expIdx >= bestExpIds.length - 1 && (pClass === "tafkheem" || pClass === "qalqalah") && (siteLlr -= 2.5), recordBest(pClass, siteLlr, pairStreamLlrFor(altWordIds), expCh || void 0, hypCh || void 0, altWordIds);
          }
        let svIds = ["a", "i", "u"].map((c) => charToId.get(c)).filter((id) => id !== void 0 && id > 0);
        if (svIds.length === 3 && bestExpIds.length >= 2)
          for (let vi = 0; vi < bestExpIds.length; vi++) {
            let expId = bestExpIds[vi];
            if (!svIds.includes(expId))
              continue;
            let isFinalVowel = vi === bestExpIds.length - 1;
            if (!(isWaqf && isFinalVowel))
              for (let altId of svIds) {
                if (altId === expId)
                  continue;
                let altWordIds = bestExpIds.slice();
                altWordIds[vi] = altId;
                let altPhraseIds = prevIds.length || nextIds.length ? [...prevIds, ...altWordIds, ...nextIds] : altWordIds, siteLlr = bestExpNll - ctcNll(rowAt, altPhraseIds, 0, t20), pStreamLlr = pairStreamLlrFor(altWordIds);
                (siteLlr > 0 || pStreamLlr >= 1.5 && siteLlr > -1.5 || includePass && pStreamLlr >= 0.5 && siteLlr > -2.5) && recordBest("short_vowel", siteLlr, pStreamLlr, idToChar[expId], idToChar[altId], altWordIds);
              }
          }
        let lvIds = ["\u0101", "\u012B", "\u016B"].map((c) => charToId.get(c)).filter((id) => id !== void 0 && id > 0);
        if (lvIds.length === 3 && bestExpIds.length >= 2)
          for (let vi = 0; vi < bestExpIds.length; vi++) {
            let expId = bestExpIds[vi];
            if (lvIds.includes(expId))
              for (let altId of lvIds) {
                if (altId === expId)
                  continue;
                let altWordIds = bestExpIds.slice();
                altWordIds[vi] = altId;
                let altPhraseIds = prevIds.length || nextIds.length ? [...prevIds, ...altWordIds, ...nextIds] : altWordIds, siteLlr = bestExpNll - ctcNll(rowAt, altPhraseIds, 0, t20), pStreamLlr = pairStreamLlrFor(altWordIds);
                (siteLlr > 0 || pStreamLlr >= 1.5 && siteLlr > -1.5) && recordBest("long_vowel", siteLlr, pStreamLlr, idToChar[expId], idToChar[altId], altWordIds);
              }
          }
        let lastPos = bestExpIds.length - 1, plainBa = charToId.get("\u0628");
        if (ayahEnd && plainBa && lastPos > 0 && idToChar[bestExpIds[lastPos]] === "B") {
          let altWordIds = [...bestExpIds.slice(0, lastPos), plainBa], altPhraseIds = prevIds.length || nextIds.length ? [...prevIds, ...altWordIds, ...nextIds] : altWordIds, siteLlr = bestExpNll - ctcNll(rowAt, altPhraseIds, 0, t20) + BA_RELEASE_LLR;
          recordBest("qalqalah", siteLlr, pairStreamLlrFor(altWordIds), "B", "\u0628", altWordIds);
        }
        let classResults = [];
        for (let [pClass, best] of bestByClass.entries()) {
          if (!includePass && best.siteLlr <= 0 && best.streamLlr < 1.5)
            continue;
          let features = {
            verifierLlr: best.siteLlr,
            streamLlr: best.streamLlr,
            holdDurationRatio: 1,
            holdPeakProb: 1,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality,
            verifierEditRatio: Math.max(editRatio, 1 / Math.max(1, bestExpIds.length)),
            declaredMode: span.declaredMode
          }, gate = evaluateV6Gate(pClass, features, gateCfg);
          pClass === "makharij" && gate.state !== "confirmed" && signalQuality >= gateCfg.classes.makharij.minSignalQuality && best.siteLlr >= WAW_FA_LLR && isWawFaSwap(index, span.wi, best.expCh, best.hypCh, best.altWordStr) && (gate = { state: "confirmed", probability: 1 / (1 + Math.exp(-best.siteLlr)), logit: best.siteLlr, reason: "confirmed" }), classResults.push({
            pClass,
            features,
            gate,
            expectedToken: best.expCh,
            observedToken: best.hypCh,
            altWordStr: best.altWordStr
          });
        }
        let lexicalPromotion = includePass ? void 0 : classResults.find((r) => r.gate.state === "confirmed" && isAttestedLexicalWordSwap(index, span.wi, r.pClass, r.expectedToken, r.observedToken, r.altWordStr));
        if (lexicalPromotion)
          findings.push({
            kind: span.kind,
            wi: span.wi,
            errorClass: "wrong_word",
            gate: lexicalPromotion.gate,
            features: lexicalPromotion.features,
            verifierLlr: lexicalPromotion.features.verifierLlr,
            verifierEditRatio: lexicalPromotion.features.verifierEditRatio,
            holdPeakProb: lexicalPromotion.features.holdPeakProb,
            holdDurationRatio: lexicalPromotion.features.holdDurationRatio,
            signalQuality: lexicalPromotion.features.signalQuality,
            observedTokens: lexicalPromotion.altWordStr || midObsTokens,
            lexicalWordSwap: !0,
            ...lexicalPromotion.expectedToken ? { expectedToken: lexicalPromotion.expectedToken } : {},
            ...lexicalPromotion.observedToken ? { observedToken: lexicalPromotion.observedToken } : {}
          });
        else {
          let hasConfirmedPhonemic = classResults.some((r) => r.gate.state === "confirmed" && (r.pClass === "short_vowel" || r.pClass === "long_vowel" || r.pClass === "makharij"));
          for (let r of classResults)
            hasConfirmedPhonemic && r.pClass === "tafkheem" && !includePass || (includePass || r.gate.state !== "pass") && findings.push({
              kind: span.kind,
              wi: span.wi,
              errorClass: r.pClass,
              gate: r.gate,
              features: r.features,
              verifierLlr: r.features.verifierLlr,
              verifierEditRatio: r.features.verifierEditRatio,
              holdPeakProb: r.features.holdPeakProb,
              holdDurationRatio: r.features.holdDurationRatio,
              signalQuality: r.features.signalQuality,
              observedTokens: r.altWordStr || midObsTokens,
              ...r.expectedToken ? { expectedToken: r.expectedToken } : {},
              ...r.observedToken ? { observedToken: r.observedToken } : {}
            });
        }
      }
      if (index.holds && wordHeard) {
        let w = index.words[span.wi], gemSlice = index.holds.gem.slice(w.start, w.end), nasalSlice = index.holds.nasal.slice(w.start, w.end), maddSlice = index.holds.madd.slice(w.start, w.end), from = isPhraseStart && index.isolatedWordForms?.[span.wi]?.[0] === index.phonemes[w.start] ? 1 : 0, gemInterior = gemSlice.slice(from, isWaqf ? Math.max(0, gemSlice.length - 1) : void 0), nasalEffective = nasalSlice.slice(from, isWaqf ? Math.max(0, nasalSlice.length - 1) : void 0), hasGem = gemInterior.includes("1"), hasNasal = nasalEffective.includes("1"), maxMaddClass = 0;
        for (let k = 0; k < maddSlice.length; k++) {
          let d = maddSlice.charCodeAt(k) - 48;
          d > maxMaddClass && d <= 5 && (maxMaddClass = d);
        }
        let holdLo20 = usePhraseCtx ? Math.max(0, Math.floor((tgtStart - s10) / 2) - 2) : 0, holdHi20 = usePhraseCtx ? Math.min(t20, Math.ceil((tgtEnd - s10) / 2) + 2) : t20, peakGem = 0, sumGem = 0, peakNasal = 0, sumNasal = 0, peakMadd = 0, sumMadd = 0;
        for (let t = holdLo20; t < holdHi20; t++) {
          let g = holds[t * 3 + 0], n = holds[t * 3 + 1], m = holds[t * 3 + 2];
          g > peakGem && (peakGem = g), n > peakNasal && (peakNasal = n), m > peakMadd && (peakMadd = m), sumGem += g, sumNasal += n, sumMadd += m;
        }
        if (hasGem) {
          let features = {
            verifierLlr: 0,
            streamLlr: 0,
            holdDurationRatio: Math.min(2, sumGem / 7),
            holdPeakProb: peakGem,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality,
            verifierEditRatio: editRatio,
            declaredMode: span.declaredMode
          };
          pushIfEmit(findings, includePass, span.kind, span.wi, "shadda", features, gateCfg, observedTokens);
        }
        if (hasNasal) {
          let features = {
            verifierLlr: 0,
            streamLlr: 0,
            holdDurationRatio: Math.min(2, sumNasal / 10),
            holdPeakProb: peakNasal,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality,
            verifierEditRatio: editRatio,
            declaredMode: span.declaredMode
          };
          pushIfEmit(findings, includePass, span.kind, span.wi, "ghunna", features, gateCfg, observedTokens);
        }
        if (maxMaddClass > 0) {
          let holdDurationRatio = Math.min(2, sumMadd / (maxMaddClass === 4 ? 24 : maxMaddClass === 3 ? 18 : 10)), maddLlr = 0;
          for (let pos = 0; pos < bestExpIds.length; pos++) {
            let ch = idToChar[bestExpIds[pos]] ?? "", shortCh = LONG_TO_SHORT[ch];
            if (!shortCh)
              continue;
            let shortId = charToId.get(shortCh);
            if (!shortId)
              continue;
            let shortAlt = bestExpIds.slice();
            shortAlt[pos] = shortId;
            let shortPhrase = prevIds.length || nextIds.length ? [...prevIds, ...shortAlt, ...nextIds] : shortAlt, llr = bestExpNll - ctcNll(rowAt, shortPhrase, 0, t20);
            llr > maddLlr && (maddLlr = llr);
          }
          let features = {
            verifierLlr: maddLlr,
            streamLlr: span.streamLlr,
            holdDurationRatio,
            holdPeakProb: peakMadd,
            vadRecitationProb: span.vadRecitationProb,
            vadNonSpeechProb: span.vadNonSpeechProb,
            signalQuality,
            verifierEditRatio: editRatio,
            declaredMode: span.declaredMode
          };
          pushIfEmit(findings, includePass, span.kind, span.wi, "madd_natural", features, gateCfg, observedTokens);
        }
      }
      return findings;
    },
    release: () => backend.release()
  };
}

// node_modules/@tilawa/core/dist/runtime/capabilities.js
var MEMORIZATION_CLASSES = ["wrong_word", "omitted_word", "added_word", "skipped_passage"], ALL_CLASSES = [
  ...MEMORIZATION_CLASSES,
  "short_vowel",
  "long_vowel",
  "vowel_length",
  "consonant_h_ha",
  "consonant_ain_hamza",
  "consonant_sad_sin",
  "consonant_dad_dal",
  "consonant_ta_ta",
  "consonant_qaf_kaf",
  "consonant_dhal_zay",
  "consonant_tha_sin",
  "consonant_zha_dhal",
  "consonant_kha_ha",
  "consonant_shin_sin",
  "consonant_other",
  "missing_shadda",
  "madd_natural",
  "tafkheem",
  "ghunna",
  "qalqalah"
];
function capabilities(supported) {
  let s = new Set(supported);
  return { supported: ALL_CLASSES.filter((c) => s.has(c)), unsupported: ALL_CLASSES.filter((c) => !s.has(c)) };
}

// node_modules/@tilawa/core/dist/runtime/fbank.js
var EPS = 11920928955078125e-23, mel = (hz) => 1127 * Math.log(1 + hz / 700), povey = Float64Array.from({ length: 400 }, (_, i) => Math.pow(0.5 - 0.5 * Math.cos(2 * Math.PI * i / 399), 0.85)), makeMelBank = (highFrequency) => {
  let lo2 = mel(20), step = (mel(highFrequency) - lo2) / 81;
  return Array.from({ length: 80 }, (_, m) => {
    let [l, c, r] = [lo2 + m * step, lo2 + (m + 1) * step, lo2 + (m + 2) * step], bins = [], weights = [];
    for (let k = 0; k < 512 / 2; k++) {
      let f = mel(k * 16e3 / 512), v = Math.min((f - l) / (c - l), (r - f) / (r - c));
      v > 0 && (bins.push(k), weights.push(v));
    }
    return { start: bins[0] ?? 0, weights: Float64Array.from(weights) };
  });
}, melBank = makeMelBank(16e3 / 2 - 400), cos = Float64Array.from({ length: 512 / 2 }, (_, k) => Math.cos(-2 * Math.PI * k / 512)), sin = Float64Array.from({ length: 512 / 2 }, (_, k) => Math.sin(-2 * Math.PI * k / 512)), reversed = Uint16Array.from({ length: 512 }, (_, i) => {
  let r = 0;
  for (let b = 1, x = i; b < 512; b <<= 1, x >>= 1)
    r = r << 1 | x & 1;
  return r;
});
function fft(re, im) {
  for (let i = 0; i < 512; i++) {
    let j = reversed[i];
    if (i < j) {
      let r = re[i];
      re[i] = re[j], re[j] = r;
    }
  }
  for (let a = 0; a < 512; a += 2) {
    let xr2 = re[a + 1];
    re[a + 1] = re[a] - xr2, re[a] += xr2;
  }
  {
    let wr2 = cos[128], wi = sin[512 / 4];
    for (let a = 0; a < 512; a += 4) {
      let b = a + 2, xr2 = re[b];
      re[b] = re[a] - xr2, re[a] += xr2;
      let c = a + 1, e = a + 3, yr2 = re[e] * wr2, yi = re[e] * wi;
      re[e] = re[c] - yr2, im[e] = -yi, re[c] += yr2, im[c] = yi;
    }
  }
  for (let len = 8; len < 512; len <<= 1) {
    let half2 = len >> 1, stride = 512 / len;
    for (let a = 0; a < 512; a += len) {
      let b = a + half2, xr2 = re[b], xi = im[b];
      re[b] = re[a] - xr2, im[b] = im[a] - xi, re[a] += xr2, im[a] += xi;
    }
    for (let k = 1; k < half2; k++) {
      let wr2 = cos[k * stride], wi = sin[k * stride];
      for (let a = k; a < 512; a += len) {
        let b = a + half2, xr2 = re[b] * wr2 - im[b] * wi, xi = re[b] * wi + im[b] * wr2;
        re[b] = re[a] - xr2, im[b] = im[a] - xi, re[a] += xr2, im[a] += xi;
      }
    }
  }
  let half = 256;
  re[0] += re[half], im[0] += im[half];
  for (let a = 1; a < half; a++) {
    let b = a + half, wr2 = cos[a], wi = sin[a];
    re[a] += re[b] * wr2 - im[b] * wi, im[a] += re[b] * wi + im[b] * wr2;
  }
}
var Fbank = class {
  bank;
  /** The bank's weights end to end, and each filter's first and last-plus-one bin: one array read a weight. */
  flat;
  constructor(options = {}) {
    this.bank = options.highFrequency === void 0 ? melBank : makeMelBank(options.highFrequency);
    let starts = Int32Array.from(this.bank, (b) => b.start), ends = Int32Array.from(this.bank, (b) => b.start + b.weights.length), weights = new Float64Array(this.bank.reduce((n, b) => n + b.weights.length, 0)), at = 0;
    for (let b of this.bank)
      weights.set(b.weights, at), at += b.weights.length;
    this.flat = { starts, ends, weights };
  }
  pending = new Float32Array(0);
  re = new Float64Array(512);
  im = new Float64Array(512);
  /** Accepts 16 kHz float samples in [-1, 1]; returns every newly complete frame. */
  push(samples) {
    let buf = new Float32Array(this.pending.length + samples.length);
    buf.set(this.pending), buf.set(samples, this.pending.length);
    let { re, im } = this, out = [], off = 0;
    for (; off + 400 <= buf.length; off += 160) {
      re.fill(0, 400), im.fill(0);
      let mean = 0;
      for (let i = 0; i < 400; i++)
        mean += buf[off + i];
      mean /= 400;
      let prev = buf[off] - mean;
      for (let i = 0; i < 400; i++) {
        let x = buf[off + i] - mean;
        re[i] = (x - 0.97 * prev) * povey[i], prev = x;
      }
      fft(re, im);
      let frame = new Float32Array(80), { starts, ends, weights } = this.flat;
      for (let m = 0, w = 0; m < 80; m++) {
        let e = 0;
        for (let k = starts[m], end = ends[m]; k < end; k++, w++)
          e += weights[w] * (re[k] * re[k] + im[k] * im[k]);
        frame[m] = Math.log(Math.max(e, EPS));
      }
      out.push(frame);
    }
    return this.pending = buf.slice(off), out;
  }
};

// node_modules/@tilawa/core/dist/runtime/v6-cmvn.js
var RunningCmvnBuffer = class {
  maxFrames;
  windowFrames;
  raw;
  speech;
  sumX = new Float64Array(80);
  sumX2 = new Float64Array(80);
  speechCount = 0;
  totalFrames = 0;
  // Store pre-computed normalized 82-dim frames in a ring/growable buffer for O(1) crop slicing!
  norm82;
  capacity;
  prevLogE = 0;
  constructor(options = {}) {
    this.windowFrames = options.windowFrames ?? 1e3, this.maxFrames = this.windowFrames, this.raw = new Float32Array(this.maxFrames * 80), this.speech = new Uint8Array(this.maxFrames), this.capacity = options.initialCapacity ?? 4096, this.norm82 = new Float32Array(this.capacity * 82);
  }
  get length() {
    return this.totalFrames;
  }
  ensureCapacity(needed) {
    if (needed <= this.capacity)
      return;
    let next = this.capacity;
    for (; next < needed; )
      next *= 2;
    let grown = new Float32Array(next * 82);
    grown.set(this.norm82.subarray(0, this.totalFrames * 82)), this.norm82 = grown, this.capacity = next;
  }
  /**
   * Push one or more 10 ms 80-dim fbank frames (`fbank.length === nFrames * 80`)
   * with optional per-frame speech mask (`isSpeech[t] === 1` updates running CMVN).
   */
  push(fbank80, isSpeech) {
    let nFrames = Math.floor(fbank80.length / 80);
    if (nFrames <= 0)
      return;
    this.ensureCapacity(this.totalFrames + nFrames);
    let priorX = -400, priorX2 = 4e3;
    for (let t = 0; t < nFrames; t++) {
      let srcOff = t * 80, slot = this.totalFrames % this.maxFrames;
      if (this.totalFrames >= this.maxFrames && this.speech[slot] === 1) {
        let oldOff = slot * 80;
        for (let m = 0; m < 80; m++) {
          let v = this.raw[oldOff + m];
          this.sumX[m] -= v, this.sumX2[m] -= v * v;
        }
        this.speechCount--;
      }
      let eSum = 0;
      for (let m = 0; m < 80; m++)
        eSum += fbank80[srcOff + m];
      let frameMean = eSum / 80, spFlag = isSpeech !== void 0 ? isSpeech[t] ? 1 : 0 : frameMean >= -13.5 ? 1 : 0, dstRawOff = slot * 80;
      for (let m = 0; m < 80; m++) {
        let v = fbank80[srcOff + m];
        this.raw[dstRawOff + m] = v, spFlag === 1 && (this.sumX[m] += v, this.sumX2[m] += v * v);
      }
      this.speech[slot] = spFlag, spFlag === 1 && this.speechCount++;
      let totN = this.speechCount + 50, outOff = this.totalFrames * 82;
      for (let m = 0; m < 80; m++) {
        let mean = (this.sumX[m] + priorX) / totN, ex2 = (this.sumX2[m] + priorX2) / totN, variance = Math.max(0.01, ex2 - mean * mean);
        this.norm82[outOff + m] = (fbank80[srcOff + m] - mean) / Math.sqrt(variance);
      }
      let logE = (frameMean - -8) * 0.25, deltaE = this.totalFrames > 0 ? logE - this.prevLogE : 0;
      this.prevLogE = logE, this.norm82[outOff + 80] = logE, this.norm82[outOff + 81] = deltaE, this.totalFrames++;
    }
  }
  /** Slice a pre-normalized `[start10, end10)` crop with padding if shorter than `minFrames`. */
  slice(start10, end10, minFrames = 16, maxFrames = 420) {
    if (this.totalFrames === 0)
      return null;
    let s = Math.max(0, Math.min(start10, this.totalFrames - 1)), e = Math.max(s + 1, Math.min(end10, this.totalFrames));
    e - s > maxFrames && (e = s + maxFrames);
    let rawFrames = e - s, outFrames = Math.max(minFrames, rawFrames), out = new Float32Array(outFrames * 82);
    return out.set(this.norm82.subarray(s * 82, e * 82)), { data: out, frames: outFrames };
  }
  /**
   * Slice `[start10, end10)` capped at `maxFrames` (default 600 = 6.0 s).
   * Whenever the raw span exceeds `trimAboveFrames` (default 350 = 3.5 s) and 20 ms VAD is supplied,
   * compresses contiguous non-speech runs (`vadRec < 0.30`) longer than `maxSilenceRun10`
   * (default 30 = 300 ms) down to `maxSilenceRun10`, keeping cross-ayah pauses inside the verifier's
   * reliable training horizon without truncating flanking speech.
   */
  sliceWithSilenceTrim(start10, end10, maskStart10, maskEnd10, vad20, total20 = 0, minFrames = 16, maxFrames = 600, maxSilenceRun10 = 30, trimAboveFrames = 350) {
    if (this.totalFrames === 0)
      return null;
    let s = Math.max(0, Math.min(start10, this.totalFrames - 1)), e = Math.max(s + 1, Math.min(end10, this.totalFrames)), rawFrames = e - s;
    if (rawFrames <= trimAboveFrames || !vad20 || total20 <= 0) {
      let exceededMaxFrames2 = rawFrames > maxFrames, effEnd = exceededMaxFrames2 ? s + maxFrames : e, keepFrames = effEnd - s, outFrames2 = Math.max(minFrames, keepFrames), out2 = new Float32Array(outFrames2 * 82);
      out2.set(this.norm82.subarray(s * 82, effEnd * 82));
      let relLo2 = Math.max(0, Math.min(outFrames2, maskStart10 - s)), relHi2 = Math.max(relLo2, Math.min(outFrames2, maskEnd10 - s));
      return { data: out2, frames: outFrames2, rawFrames, trimmedFrames: rawFrames, relLo: relLo2, relHi: relHi2, exceededMaxFrames: exceededMaxFrames2 };
    }
    let kept = [], silenceRun = 0, relLo = -1, relHi = 0;
    for (let t = s; t < e; t++) {
      let f20 = Math.min(total20 - 1, Math.max(0, Math.floor(t / 2)));
      if (vad20[f20 * 3 + 1] >= 0.3)
        silenceRun = 0;
      else if (silenceRun++, silenceRun > maxSilenceRun10)
        continue;
      let outIdx = kept.length;
      relLo < 0 && t >= maskStart10 && (relLo = outIdx), t < maskEnd10 && (relHi = outIdx + 1), kept.push(t);
    }
    let trimmedFrames = kept.length, exceededMaxFrames = trimmedFrames > maxFrames, keepCount = exceededMaxFrames ? maxFrames : trimmedFrames, outFrames = Math.max(minFrames, keepCount), out = new Float32Array(outFrames * 82);
    for (let i = 0; i < keepCount; i++) {
      let srcOff = kept[i] * 82;
      out.set(this.norm82.subarray(srcOff, srcOff + 82), i * 82);
    }
    let finalLo = relLo < 0 ? 0 : Math.min(outFrames, relLo), finalHi = Math.max(finalLo, Math.min(outFrames, relHi));
    return { data: out, frames: outFrames, rawFrames, trimmedFrames, relLo: finalLo, relHi: finalHi, exceededMaxFrames };
  }
};

// node_modules/@tilawa/core/dist/runtime/v6-listener.js
function makeZeroTensor(shape, dtype) {
  let n = shape.reduce((a, b) => a * b, 1);
  return dtype === "int64" ? { type: "int64", data: new BigInt64Array(n), dims: shape } : { type: "float32", data: new Float32Array(n), dims: shape };
}
function createV6StreamListener(manifest, backend, options = {}) {
  let topK = options.topK ?? 5, resetOnPauseMs = options.resetOnPauseMs ?? 0, pauseFrames40 = resetOnPauseMs > 0 ? Math.max(4, Math.round(resetOnPauseMs / 40)) : 0, blankFallbackFrames40 = resetOnPauseMs > 0 ? Math.max(16, pauseFrames40 + 6) : 0, V = manifest.vocabSize, win10 = manifest.inputWindow10ms, stride10 = manifest.stride10ms, chunk40 = manifest.chunkFrames20ms >> 1, idToChar = [""], nsId = -1;
  for (let i = 0; i < manifest.tokens.length; i++) {
    let ch = manifest.tokens[i];
    idToChar.push(ch), ch === "\xA7" && (nsId = i + 1);
  }
  let fbank = new Fbank(), resampler = null, cmvn = new RunningCmvnBuffer(), states = [], pending10 = [], pendingCount = 0, frame40 = 0, frame20 = 0, prevTok = 0, prevStart = 0, prevPeak = 0, consecPause40 = 0, consecBlank40 = 0, speechSinceReset = !1, initStates = () => {
    states = manifest.stateShapes.map((sh, i) => makeZeroTensor(sh, manifest.stateDtypes[i] ?? "float32"));
  };
  initStates();
  let reset = () => {
    fbank = new Fbank(), resampler = null, cmvn = new RunningCmvnBuffer(), pending10 = [], pendingCount = 0, frame40 = 0, frame20 = 0, prevTok = 0, prevStart = 0, prevPeak = 0, consecPause40 = 0, consecBlank40 = 0, speechSinceReset = !1, initStates();
  };
  async function runOneChunk(window80, emit40 = chunk40) {
    let emit20 = emit40 * 2, emit10 = Math.min(stride10, emit40 * 4), feeds = {
      fbank: { type: "float32", data: window80, dims: [1, win10, 80] }
    };
    for (let i = 0; i < states.length; i++)
      feeds[manifest.inputNames[i + 1]] = states[i];
    let out = await backend.run(feeds), streamLp = out.stream_phonemes.data, vadLp = out.vad_probs.data, holds = out.prosody_holds.data, sigQ = out.signal_quality.data;
    for (let i = 0; i < states.length; i++)
      states[i] = out[manifest.outputNames[i + 4]];
    let vadProbs = new Float32Array(emit20 * 3), speechMask10 = new Uint8Array(emit10);
    for (let t = 0; t < emit20; t++) {
      let p0 = Math.exp(vadLp[t * 3 + 0]), p1 = Math.exp(vadLp[t * 3 + 1]), p2 = Math.exp(vadLp[t * 3 + 2]);
      vadProbs[t * 3 + 0] = p0, vadProbs[t * 3 + 1] = p1, vadProbs[t * 3 + 2] = p2;
      let isRec = p1 >= 0.5 ? 1 : 0;
      t * 2 < emit10 && (speechMask10[t * 2] = isRec), t * 2 + 1 < emit10 && (speechMask10[t * 2 + 1] = isRec);
    }
    cmvn.push(window80.subarray(0, emit10 * 80), speechMask10);
    let phonemes = [], ids = new Uint16Array(emit40 * topK), probs = new Float32Array(emit40 * topK);
    for (let t = 0; t < emit40; t++) {
      let off = t * V, bestId = 0, bestLp = streamLp[off], topIds = new Int32Array(topK).fill(0), topLps = new Float32Array(topK).fill(-1 / 0);
      for (let v = 0; v < V; v++) {
        let lp = streamLp[off + v];
        if (lp > bestLp && (bestLp = lp, bestId = v), lp > topLps[topK - 1]) {
          let pos = topK - 1;
          for (; pos > 0 && lp > topLps[pos - 1]; )
            topLps[pos] = topLps[pos - 1], topIds[pos] = topIds[pos - 1], pos--;
          topLps[pos] = lp, topIds[pos] = v;
        }
      }
      for (let k = 0; k < topK; k++)
        ids[t * topK + k] = topIds[k], probs[t * topK + k] = Math.exp(topLps[k]);
      let absF = frame40 + t, prob = Math.exp(bestLp), effId = bestId === nsId ? 0 : bestId, vadRec = 0.5 * (vadProbs[t * 6 + 1] + vadProbs[t * 6 + 4]);
      effId === 0 ? (consecBlank40++, vadRec < 0.35 ? consecPause40++ : consecPause40 = 0) : (consecBlank40 = 0, consecPause40 = 0, speechSinceReset = !0), effId !== prevTok ? (prevTok !== 0 && phonemes.push({ p: idToChar[prevTok], start: prevStart, end: absF - 1, conf: prevPeak }), prevTok = effId, prevStart = absF, prevPeak = prob) : effId !== 0 && prob > prevPeak && (prevPeak = prob);
    }
    pauseFrames40 > 0 && speechSinceReset && (consecPause40 >= pauseFrames40 || consecBlank40 >= blankFallbackFrames40) && (initStates(), consecPause40 = 0, consecBlank40 = 0, speechSinceReset = !1);
    let chunk = {
      evidence: {
        inventory: manifest.inventory,
        frameMs: 40,
        phonemes,
        posteriors: { k: topK, startFrame: frame40, nFrames: emit40, ids: Array.from(ids), probs: Array.from(probs) }
      },
      vadProbs20ms: vadProbs,
      prosodyHolds20ms: Float32Array.from(holds.subarray(0, emit20 * 3)),
      signalQuality40ms: Float32Array.from(sigQ.subarray(0, emit40 * 2)),
      startFrame20ms: frame20,
      nFrames20ms: emit20
    };
    return frame40 += emit40, frame20 += emit20, chunk;
  }
  async function drainAvailable(flushAll) {
    let out = [];
    for (; pendingCount >= win10; ) {
      let win = Float32Array.from(pending10.slice(0, win10 * 80));
      pending10 = pending10.slice(stride10 * 80), pendingCount -= stride10, out.push(await runOneChunk(win, chunk40));
    }
    if (flushAll) {
      for (; pendingCount > 0; ) {
        let padded = new Float32Array(win10 * 80).fill(-15), take = Math.min(pendingCount, win10);
        padded.set(pending10.slice(0, take * 80));
        let emit40 = pendingCount >= stride10 ? chunk40 : Math.max(1, Math.round(pendingCount / 4));
        pendingCount > stride10 ? (pending10 = pending10.slice(stride10 * 80), pendingCount -= stride10) : (pending10 = [], pendingCount = 0), out.push(await runOneChunk(padded, emit40));
      }
      if (prevTok !== 0) {
        let last = out.at(-1);
        last ? last.evidence.phonemes.push({ p: idToChar[prevTok], start: prevStart, end: Math.max(prevStart, frame40 - 1), conf: prevPeak }) : out.push({
          evidence: {
            inventory: manifest.inventory,
            frameMs: 40,
            phonemes: [{ p: idToChar[prevTok], start: prevStart, end: Math.max(prevStart, frame40 - 1), conf: prevPeak }]
          },
          vadProbs20ms: new Float32Array(0),
          prosodyHolds20ms: new Float32Array(0),
          signalQuality40ms: new Float32Array(0),
          startFrame20ms: frame20,
          nFrames20ms: 0
        }), prevTok = 0;
      }
    }
    return out;
  }
  return {
    manifest,
    get cmvn() {
      return cmvn;
    },
    async pushAudio(samples, sampleRate) {
      let pcm = samples;
      sampleRate !== 16e3 && ((!resampler || resampler.from !== sampleRate) && (resampler = new Resampler(sampleRate, 16e3)), pcm = resampler.push(samples));
      let frames = fbank.push(pcm);
      for (let f of frames) {
        for (let m = 0; m < 80; m++)
          pending10.push(f[m]);
        pendingCount++;
      }
      return drainAvailable(!1);
    },
    async end() {
      if (resampler) {
        let tail = resampler.flush();
        if (tail.length) {
          let frames = fbank.push(tail);
          for (let f of frames) {
            for (let m = 0; m < 80; m++)
              pending10.push(f[m]);
            pendingCount++;
          }
        }
      }
      if (pendingCount > 0 || frame40 > 0)
        for (let t = 0; t < 12; t++) {
          for (let m = 0; m < 80; m++)
            pending10.push(-15);
          pendingCount++;
        }
      return drainAvailable(!0);
    },
    reset
  };
}

// node_modules/@tilawa/core/dist/runtime/v6-session.js
var v6WordKey = (w) => `${w.surah}:${w.ayah}:${w.word}`;
function v6StreamConfToLlr(conf) {
  let p = Math.max(0.05, Math.min(0.995, Number.isFinite(conf) ? conf : 0.75));
  return 2 + Math.log(p / (1 - p));
}
function v6VadStats(vad20, total20, s10, e10) {
  if (total20 <= 0)
    return { rec: 0.9, nonSpeech: 0.05 };
  let s20 = Math.max(0, Math.min(total20 - 1, Math.floor(s10 / 2))), e20 = Math.max(s20 + 1, Math.min(total20, Math.ceil(e10 / 2))), rec = 0, ns2 = 0, n = 0;
  for (let t = s20; t < e20; t++)
    rec += vad20[t * 3 + 1], ns2 += vad20[t * 3 + 2], n++;
  return { rec: n ? rec / n : 0.9, nonSpeech: n ? ns2 / n : 0.05 };
}
function v6PauseProbAfter(vad20, total20, end10, nextStart10 = null) {
  if (nextStart10 !== null) {
    let gap10 = nextStart10 - end10;
    if (gap10 >= 30)
      return !0;
    if (gap10 < 18 || total20 <= 0)
      return !1;
    let s202 = Math.max(0, Math.min(total20 - 1, Math.floor(end10 / 2))), e202 = Math.max(s202 + 1, Math.min(total20, Math.ceil(nextStart10 / 2))), pause2 = 0;
    for (let t = s202; t < e202; t++)
      pause2 += vad20[t * 3 + 0];
    return pause2 / (e202 - s202) >= 0.7;
  }
  if (total20 <= 0)
    return !0;
  let s20 = Math.max(0, Math.min(total20 - 1, Math.floor(end10 / 2))), e20 = Math.min(total20, s20 + 16);
  if (e20 <= s20)
    return !0;
  let pause = 0;
  for (let t = s20; t < e20; t++)
    pause += vad20[t * 3 + 0];
  return pause / (e20 - s20) >= 0.65;
}
function v6PhraseWindowFor(timeline, idx) {
  let cur = timeline[idx], prev = idx > 0 ? timeline[idx - 1] : null, next = idx + 1 < timeline.length ? timeline[idx + 1] : null, usePrev = !!(prev && prev.wi === cur.wi - 1 && cur.start10 - prev.end10 <= 25 && cur.end10 - prev.start10 <= 380), useNext = !!(next && next.wi === cur.wi + 1 && next.start10 - cur.end10 <= 25 && next.end10 - cur.start10 <= 380), pStart = usePrev ? prev.start10 : cur.start10, pEnd = useNext ? next.end10 : cur.end10;
  return pEnd - pStart > 400 ? usePrev && cur.end10 - prev.start10 <= 400 ? { prevWi: prev.wi, nextWi: null, phraseStart10ms: prev.start10, phraseEnd10ms: cur.end10 } : useNext && next.end10 - cur.start10 <= 400 ? { prevWi: null, nextWi: next.wi, phraseStart10ms: cur.start10, phraseEnd10ms: next.end10 } : { prevWi: null, nextWi: null } : {
    prevWi: usePrev ? prev.wi : null,
    nextWi: useNext ? next.wi : null,
    phraseStart10ms: usePrev || useNext ? pStart : void 0,
    phraseEnd10ms: usePrev || useNext ? pEnd : void 0
  };
}
var DEFAULT_V6_SHIFT_10MS = -8, SEAM_WORDS = 2, SEAM_OVERLAP_10MS = 8;
function refineV6TimelineFromPosteriorFrames(pf, rawTimeline, index, tokenToId, opts = {}) {
  if (!rawTimeline.length || !pf || pf.endFrame <= pf.startFrame)
    return [...rawTimeline];
  let minWi = opts.minWi ?? 0, maxWi = opts.maxWi ?? 1 / 0, fillGaps = !!opts.fillGaps, shift10ms = opts.shift10ms ?? DEFAULT_V6_SHIFT_10MS, chunks = [], cur = [];
  for (let node of rawTimeline) {
    let prev = cur.at(-1);
    prev && (node.wi < prev.wi || node.wi - prev.wi > 4 || cur.length >= 25) ? (chunks.push(cur), cur = [node]) : cur.push(node);
  }
  cur.length && chunks.push(cur);
  let parts = [], toNode = (a) => {
    let w = index.words[a.wi];
    return { wi: a.wi, t10: a.end10, start10: a.start10, end10: a.end10, ref: { surah: w.surah, ayah: w.ayah, word: w.word }, aligned: !0 };
  };
  for (let ci = 0; ci < chunks.length; ci++) {
    let ch = chunks[ci], prevChunk = ci > 0 ? chunks[ci - 1] : null, nextChunk = ci + 1 < chunks.length ? chunks[ci + 1] : null, fStart = prevChunk ? Math.max(pf.startFrame, Math.floor((prevChunk.at(-1).t10 - 10) / 4)) : Math.max(pf.startFrame, Math.floor((ch[0].t10 - 400) / 4)), fEnd = nextChunk ? Math.min(pf.endFrame, Math.ceil((nextChunk[0].t10 + 40) / 4)) : pf.endFrame, chWis = ci === 0 ? backfillPrefixWordsCtc(pf, index, ch.map((x) => x.wi), fStart, fEnd, { maxBackfill: 5, minWi, tokenToId }) : ch.map((x) => x.wi);
    fillGaps && (chWis = fillSpokenGapsCtc(pf, index, chWis, fStart, fEnd, { tokenToId }));
    let aligned = alignWordsCtc40ms(pf, index, chWis, fStart, fEnd, { shift10ms, tokenToId }), whole = aligned !== null && aligned.length === chWis.length;
    parts.push({ nodes: whole ? aligned.map(toNode) : ch.map((node) => ({ ...node, aligned: !1 })), fStart, fEnd });
  }
  let nllOf = (wis, f0, f1) => pf.nll(wis.flatMap((wi) => [...index.phonemes.slice(index.words[wi].start, index.words[wi].end)].map((p) => tokenToId.get(p) ?? 0)).filter((id) => id > 0), f0, f1);
  for (let ci = 1; ci < parts.length; ci++) {
    let before = parts[ci - 1], after = parts[ci], last = before.nodes.at(-1), first = after.nodes[0];
    if (!last?.aligned || !first?.aligned || first.start10 >= last.end10 - SEAM_OVERLAP_10MS)
      continue;
    let left = before.nodes.slice(-SEAM_WORDS), right = after.nodes.slice(0, SEAM_WORDS), outer = before.nodes.at(-SEAM_WORDS - 1), next = after.nodes[SEAM_WORDS], f0 = outer ? Math.floor((outer.end10 - shift10ms) / 4) : before.fStart, f1 = next ? Math.ceil((next.start10 - shift10ms) / 4) : after.fEnd, said = left.map((n) => n.wi), then = right.map((n) => n.wi);
    last.wi !== first.wi - 1 && nllOf([...said.slice(0, -1), ...then], f0, f1) < nllOf([...said, ...then], f0, f1) && said.pop();
    let joint = alignWordsCtc40ms(pf, index, [...said, ...then], f0, f1, { shift10ms, tokenToId });
    !joint || joint.length !== said.length + then.length || (before.nodes.splice(-left.length, left.length, ...joint.slice(0, said.length).map(toNode)), after.nodes.splice(0, right.length, ...joint.slice(said.length).map(toNode)));
  }
  return parts.flatMap((p) => p.nodes).filter((n) => n.wi >= minWi && n.wi <= maxWi);
}
function buildV6WordSpanIndex(timeline) {
  let byWi = /* @__PURE__ */ new Map();
  for (let i = 0; i < timeline.length; i++) {
    let wi = timeline[i].wi, list = byWi.get(wi);
    list ? list.push({ node: timeline[i], idx: i }) : byWi.set(wi, [{ node: timeline[i], idx: i }]);
  }
  return byWi;
}
function nearestWordSpan(wordSpanByWi, wi, t10, maxDelta10 = 1 / 0) {
  let list = wordSpanByWi.get(wi);
  if (!list || !list.length)
    return;
  let best, bestDist = 1 / 0;
  for (let entry of list) {
    let mid = 0.5 * (entry.node.start10 + entry.node.end10), d = Math.abs(mid - t10);
    d <= maxDelta10 && d < bestDist && (bestDist = d, best = entry);
  }
  return best;
}
function resolveExactEndWi(index, wi, expected) {
  let last = wi;
  if (expected && expected.length > 0 && wi >= 0 && wi < index.words.length) {
    let endP = index.words[wi].start + expected.length;
    for (; last + 1 < index.words.length && index.words[last].end < endP; )
      last++;
  }
  return last;
}
function wordPhonemeCount(index, wi) {
  let w = index.words[wi];
  return w && w.end > w.start ? w.end - w.start : 0;
}
function totalPhonemesInRange(index, wis) {
  let n = 0;
  for (let wi of wis)
    n += wordPhonemeCount(index, wi);
  return n;
}
function v6SpeechFrames10ms(vad20, total20, from10, to10) {
  let f0 = Math.max(0, Math.floor(from10 / 2)), f1 = Math.min(total20, Math.ceil(to10 / 2)), speech20 = 0;
  for (let f = f0; f < f1; f++)
    vad20[f * 3 + 1] >= 0.35 && speech20++;
  return speech20 * 2;
}
function localFramesPerPhoneme(timeline, index, nearIdx) {
  let lo2 = Math.max(0, nearIdx - 12), hi = Math.min(timeline.length, nearIdx + 12), rates = [];
  for (let i = lo2; i < hi; i++) {
    let n = timeline[i], ph = wordPhonemeCount(index, n.wi), dur = n.end10 - n.start10;
    ph >= 3 && dur > 0 && rates.push(dur / ph);
  }
  if (rates.length < 3)
    return 8;
  rates.sort((a, b) => a - b);
  let med = rates[Math.floor(rates.length / 2)];
  return Math.max(4, Math.min(18, med));
}
function findTwoSidedAnchors(timeline, index, first, last, t10, pf, tokenToId, shift10ms = DEFAULT_V6_SHIFT_10MS, maxRadius = 4, minWi = 0, maxWi = 1 / 0) {
  let leftLo = Math.max(minWi, first - maxRadius), leftHi = first - 1, rightLo = last + 1, rightHi = Math.min(index.words.length - 1, maxWi, last + maxRadius);
  if (leftHi < minWi || rightLo > Math.min(index.words.length - 1, maxWi))
    return null;
  let buildRange = (lo2, hi) => {
    let out = [];
    for (let k = lo2; k <= hi; k++)
      wordPhonemeCount(index, k) > 0 && out.push(k);
    return out;
  }, encodeWis = (wis) => {
    if (!tokenToId)
      return [];
    let ids = [];
    for (let wIdx of wis) {
      let w = index.words[wIdx];
      if (!(!w || w.end <= w.start))
        for (let p = w.start; p < w.end; p++) {
          let id = tokenToId.get(index.phonemes[p]);
          id !== void 0 && id > 0 && ids.push(id);
        }
    }
    return ids;
  }, leftCands = [], rightCands = [];
  for (let i = 0; i < timeline.length; i++) {
    let n = timeline[i];
    n.wi >= leftLo && n.wi <= leftHi && n.start10 <= t10 + 200 && leftCands.push({ node: n, idx: i }), n.wi >= rightLo && n.wi <= rightHi && rightCands.push({ node: n, idx: i });
  }
  let bestL = null, bestR = null, bestScore = 1 / 0;
  for (let l of leftCands)
    for (let r of rightCands) {
      if (r.idx <= l.idx || r.node.end10 < l.node.start10 || r.node.start10 - l.node.end10 > 2500)
        continue;
      let wordGap = leftHi - l.node.wi + (r.node.wi - rightLo), mid10 = 0.5 * (l.node.end10 + r.node.start10), timeDist = Math.abs(mid10 - t10), score = wordGap * 400 + timeDist;
      score < bestScore && (bestScore = score, bestL = l, bestR = r);
    }
  if ((!bestL || !bestR) && rightCands.length > 0 && pf && tokenToId) {
    let pickR = rightCands[0], pickRScore = 1 / 0;
    for (let r of rightCands) {
      let s = (r.node.wi - rightLo) * 400 + Math.abs(r.node.start10 - t10);
      s < pickRScore && (pickRScore = s, pickR = r);
    }
    let innerR = pickR, rEntry2 = innerR, rightWis2 = buildRange(rightLo, rEntry2.node.wi);
    if (totalPhonemesInRange(index, rightWis2) < 4 && rEntry2.node.wi + 1 < index.words.length && rEntry2.idx + 1 < timeline.length) {
      let next = timeline[rEntry2.idx + 1];
      next.wi === rEntry2.node.wi + 1 && next.start10 - rEntry2.node.end10 <= 250 && (rEntry2 = { node: next, idx: rEntry2.idx + 1 }, rightWis2 = buildRange(rightLo, rEntry2.node.wi));
    }
    let rightIds = encodeWis(rightWis2), refSurah = index.words[first]?.surah, prevNode = innerR.idx > 0 ? timeline[innerR.idx - 1] : null, lower10 = prevNode ? Math.max(0, prevNode.end10 - 16) : 0, searchStart10 = Math.max(lower10, innerR.node.start10 - 600), f0 = Math.max(pf.startFrame, Math.floor((searchStart10 - shift10ms) / 4)), f1 = Math.min(pf.endFrame, Math.ceil((rEntry2.node.end10 + 20 - shift10ms) / 4));
    if (rightIds.length > 0 && f1 > f0 + 4 && rEntry2.node.end10 - searchStart10 <= 1500) {
      let nllRight = pf.nll(rightIds, f0, f1), baseRightLp = alignWordsCtc40ms(pf, index, rightWis2, f0, f1, { tokenToId, shift10ms })?.[0]?.meanLogProb ?? -10, effLeftHi = leftHi;
      for (; effLeftHi >= leftLo && wordPhonemeCount(index, effLeftHi) === 0; )
        effLeftHi--;
      let candLeftLists = [];
      if (effLeftHi >= leftLo && index.words[effLeftHi]?.surah === refSurah) {
        if (wordPhonemeCount(index, effLeftHi) < 4 && effLeftHi - 1 >= leftLo && index.words[effLeftHi - 1]?.surah === refSurah) {
          let two = buildRange(effLeftHi - 1, effLeftHi);
          two.length >= 2 && candLeftLists.push(two);
        }
        candLeftLists.push([effLeftHi]);
      }
      for (let leftWis2 of candLeftLists) {
        let leftIds = encodeWis(leftWis2);
        if (!leftIds.length || f1 - f0 < leftIds.length + rightIds.length)
          continue;
        let nllBoth = pf.nll([...leftIds, ...rightIds], f0, f1), minGain = Math.max(8, 2 * leftIds.length);
        if (!(nllBoth < nllRight - minGain))
          continue;
        let flankWis = [...leftWis2, ...rightWis2], aligned = alignWordsCtc40ms(pf, index, flankWis, f0, f1, { tokenToId, shift10ms });
        if (!aligned || aligned.length !== flankWis.length)
          continue;
        let leftOk = !0;
        for (let pi = 0; pi < leftWis2.length; pi++)
          if (aligned[pi].meanLogProb < -1.25 || aligned[pi].end40 - aligned[pi].start40 < 2) {
            leftOk = !1;
            break;
          }
        if (!leftOk)
          continue;
        let aLeftFirst = aligned[0], aLeftLast = aligned[leftWis2.length - 1], aRightFirst = aligned[leftWis2.length], aRightLast = aligned[aligned.length - 1];
        if (aRightFirst.meanLogProb < baseRightLp - 0.5 || aLeftLast.end10 > aRightFirst.start10 + 16 || aRightFirst.start10 - aLeftLast.end10 > 350)
          continue;
        let phraseStart102 = aLeftFirst.start10, phraseEnd102 = Math.min(rEntry2.node.end10 + 20, Math.max(innerR.node.start10, aRightLast.end10));
        if (phraseEnd102 <= phraseStart102)
          continue;
        let gapStart102 = Math.max(phraseStart102, aLeftLast.end10), gapEnd102 = Math.max(gapStart102 + 4, Math.min(phraseEnd102, aRightFirst.start10)), lw = index.words[leftWis2[0]];
        return {
          leftNode: {
            wi: leftWis2[0],
            t10: aLeftLast.end10,
            start10: aLeftFirst.start10,
            end10: aLeftLast.end10,
            ref: { surah: lw.surah, ayah: lw.ayah, word: lw.word },
            aligned: !0
          },
          leftIdx: prevNode ? innerR.idx : 0,
          rightNode: rEntry2.node,
          rightIdx: rEntry2.idx,
          leftWis: leftWis2,
          rightWis: rightWis2,
          phraseStart10: phraseStart102,
          phraseEnd10: phraseEnd102,
          gapStart10: gapStart102,
          gapEnd10: gapEnd102
        };
      }
    }
  }
  if ((!bestL || !bestR) && leftCands.length > 0 && pf && tokenToId) {
    let pickL = leftCands[0], pickLScore = 1 / 0;
    for (let l of leftCands) {
      let s = (leftHi - l.node.wi) * 400 + Math.abs(l.node.end10 - t10);
      s < pickLScore && (pickLScore = s, pickL = l);
    }
    let innerL = pickL, lEntry2 = innerL, leftWis2 = buildRange(lEntry2.node.wi, leftHi);
    if (totalPhonemesInRange(index, leftWis2) < 4 && lEntry2.node.wi > 0 && lEntry2.idx > 0) {
      let prev = timeline[lEntry2.idx - 1];
      prev.wi === lEntry2.node.wi - 1 && lEntry2.node.start10 - prev.end10 <= 250 && (lEntry2 = { node: prev, idx: lEntry2.idx - 1 }, leftWis2 = buildRange(lEntry2.node.wi, leftHi));
    }
    let leftIds = encodeWis(leftWis2), refSurah = index.words[last]?.surah ?? index.words[first]?.surah, nextNode = innerL.idx + 1 < timeline.length ? timeline[innerL.idx + 1] : null, upper10 = nextNode ? nextNode.start10 + 16 : innerL.node.end10 + 600, searchEnd10 = Math.min(upper10, innerL.node.end10 + 600), f0 = Math.max(pf.startFrame, Math.floor((lEntry2.node.start10 - 20 - shift10ms) / 4)), f1 = Math.min(pf.endFrame, Math.ceil((searchEnd10 - shift10ms) / 4));
    if (leftIds.length > 0 && f1 > f0 + 4 && searchEnd10 - lEntry2.node.start10 <= 1500) {
      let nllLeft = pf.nll(leftIds, f0, f1), baseLeftLp = alignWordsCtc40ms(pf, index, leftWis2, f0, f1, { tokenToId, shift10ms })?.[leftWis2.length - 1]?.meanLogProb ?? -10, effRightLo = rightLo;
      for (; effRightLo <= rightHi && wordPhonemeCount(index, effRightLo) === 0; )
        effRightLo++;
      let candRightLists = [];
      if (effRightLo <= rightHi && index.words[effRightLo]?.surah === refSurah) {
        if (wordPhonemeCount(index, effRightLo) < 4 && effRightLo + 1 <= rightHi && index.words[effRightLo + 1]?.surah === refSurah) {
          let two = buildRange(effRightLo, effRightLo + 1);
          two.length >= 2 && candRightLists.push(two);
        }
        candRightLists.push([effRightLo]);
      }
      for (let rightWis2 of candRightLists) {
        let rightIds = encodeWis(rightWis2);
        if (!rightIds.length || f1 - f0 < leftIds.length + rightIds.length)
          continue;
        let nllBoth = pf.nll([...leftIds, ...rightIds], f0, f1), minGain = Math.max(8, 2 * rightIds.length);
        if (!(nllBoth < nllLeft - minGain))
          continue;
        let flankWis = [...leftWis2, ...rightWis2], aligned = alignWordsCtc40ms(pf, index, flankWis, f0, f1, { tokenToId, shift10ms });
        if (!aligned || aligned.length !== flankWis.length)
          continue;
        let rightOk = !0;
        for (let pi = leftWis2.length; pi < flankWis.length; pi++)
          if (aligned[pi].meanLogProb < -1.25 || aligned[pi].end40 - aligned[pi].start40 < 2) {
            rightOk = !1;
            break;
          }
        if (!rightOk)
          continue;
        let aLeftFirst = aligned[0], aLeftLast = aligned[leftWis2.length - 1], aRightFirst = aligned[leftWis2.length], aRightLast = aligned[aligned.length - 1];
        if (aLeftLast.meanLogProb < baseLeftLp - 0.5 || aLeftLast.end10 > aRightFirst.start10 + 16 || aRightFirst.start10 - aLeftLast.end10 > 350)
          continue;
        let phraseStart102 = Math.max(lEntry2.node.start10 - 20, Math.min(innerL.node.end10, aLeftFirst.start10)), phraseEnd102 = aRightLast.end10;
        if (phraseEnd102 <= phraseStart102)
          continue;
        let gapStart102 = Math.max(phraseStart102, aLeftLast.end10), gapEnd102 = Math.max(gapStart102 + 4, Math.min(phraseEnd102, aRightFirst.start10)), rw = index.words[rightWis2[0]], rightNode = {
          wi: rightWis2[0],
          t10: aRightLast.end10,
          start10: aRightFirst.start10,
          end10: aRightLast.end10,
          ref: { surah: rw.surah, ayah: rw.ayah, word: rw.word },
          aligned: !0
        };
        return {
          leftNode: lEntry2.node,
          leftIdx: lEntry2.idx,
          rightNode,
          rightIdx: nextNode ? innerL.idx : timeline.length,
          leftWis: leftWis2,
          rightWis: rightWis2,
          phraseStart10: phraseStart102,
          phraseEnd10: phraseEnd102,
          gapStart10: gapStart102,
          gapEnd10: gapEnd102
        };
      }
    }
  }
  if (!bestL || !bestR)
    return null;
  let lEntry = bestL, rEntry = bestR, leftWis = buildRange(lEntry.node.wi, leftHi), rightWis = buildRange(rightLo, rEntry.node.wi);
  if (totalPhonemesInRange(index, leftWis) < 4 && lEntry.node.wi > 0 && lEntry.idx > 0) {
    let prev = timeline[lEntry.idx - 1];
    prev.wi === lEntry.node.wi - 1 && lEntry.node.start10 - prev.end10 <= 250 && (lEntry = { node: prev, idx: lEntry.idx - 1 }, leftWis = buildRange(lEntry.node.wi, leftHi));
  }
  if (totalPhonemesInRange(index, rightWis) < 4 && rEntry.node.wi + 1 < index.words.length && rEntry.idx + 1 < timeline.length) {
    let next = timeline[rEntry.idx + 1];
    next.wi === rEntry.node.wi + 1 && next.start10 - rEntry.node.end10 <= 250 && (rEntry = { node: next, idx: rEntry.idx + 1 }, rightWis = buildRange(rightLo, rEntry.node.wi));
  }
  if (!leftWis.length || !rightWis.length)
    return null;
  let phraseStart10 = lEntry.node.start10, phraseEnd10 = rEntry.node.end10, gapStart10 = Math.max(0, lEntry.node.end10), gapEnd10 = Math.max(gapStart10 + 4, rEntry.node.start10);
  if (pf && tokenToId && phraseEnd10 - phraseStart10 <= 1500) {
    let flankWis = [...leftWis, ...rightWis], f0 = Math.max(pf.startFrame, Math.floor((phraseStart10 - 20 - shift10ms) / 4)), f1 = Math.min(pf.endFrame, Math.ceil((phraseEnd10 + 20 - shift10ms) / 4)), aligned = alignWordsCtc40ms(pf, index, flankWis, f0, f1, { tokenToId, shift10ms });
    if (aligned && aligned.length === flankWis.length) {
      let aLeftFirst = aligned[0], aLeftLast = aligned[leftWis.length - 1], aRightFirst = aligned[leftWis.length], aRightLast = aligned[aligned.length - 1];
      phraseStart10 = Math.max(lEntry.node.start10 - 20, Math.min(lEntry.node.end10, aLeftFirst.start10)), phraseEnd10 = Math.min(rEntry.node.end10 + 20, Math.max(rEntry.node.start10, aRightLast.end10)), phraseEnd10 <= phraseStart10 ? (phraseStart10 = lEntry.node.start10, phraseEnd10 = rEntry.node.end10) : (gapStart10 = Math.max(phraseStart10, aLeftLast.end10), gapEnd10 = Math.max(gapStart10 + 4, Math.min(phraseEnd10, aRightFirst.start10)));
    }
  }
  return {
    leftNode: lEntry.node,
    leftIdx: lEntry.idx,
    rightNode: rEntry.node,
    rightIdx: rEntry.idx,
    leftWis,
    rightWis,
    phraseStart10,
    phraseEnd10,
    gapStart10,
    gapEnd10
  };
}
function makeStreamPhraseScorer(pf, start10, end10, tokenToId, shift10ms = DEFAULT_V6_SHIFT_10MS) {
  if (!pf || pf.endFrame <= pf.startFrame)
    return {};
  let f0 = Math.max(pf.startFrame, Math.floor((start10 - shift10ms) / 4)), f1 = Math.min(pf.endFrame, Math.ceil((end10 - shift10ms) / 4));
  if (f1 <= f0)
    return {};
  let nsId = tokenToId?.get("\xA7") ?? -1, hyp = [], prev = 0;
  for (let f = f0; f < f1; f++) {
    let row = pf.row(f), bestId = 0, bestLp = row[0];
    for (let v = 1; v < row.length; v++)
      row[v] > bestLp && (bestLp = row[v], bestId = v);
    let eff = bestId === nsId ? 0 : bestId;
    eff !== prev && (eff > 0 && hyp.push(eff), prev = eff);
  }
  return {
    seqNll: (ids, repeats) => pf.nll(ids, f0, f1, repeats),
    hyp
  };
}
async function vetSingleV6MemorizationEvent(opts) {
  let { ev, timeline, wordSpanByWi, vad20, total20, cmvn, verifier, index, wordMap, gateCfg, declaredMode, pf, tokenToId, shift10ms = DEFAULT_V6_SHIFT_10MS, minWi = 0, maxWi = 1 / 0, onCandidate } = opts, wi = ev.location ? wordMap.get(v6WordKey(ev.location)) : void 0, t10 = Math.round((ev.timeMs ?? 0) / 10);
  if (wi !== void 0 && ev.errorClass === "wrong_word") {
    let hit = nearestWordSpan(wordSpanByWi, wi, t10), s10, e10, pw = { prevWi: null, nextWi: null }, leftWis, rightWis, pausedBefore, pausedAfter, prevPausedBefore, nextPausedAfter;
    if (hit) {
      s10 = hit.node.start10, e10 = hit.node.end10, pw = v6PhraseWindowFor(timeline, hit.idx);
      let prevNode = hit.idx > 0 ? timeline[hit.idx - 1] : null, nextNode = hit.idx + 1 < timeline.length ? timeline[hit.idx + 1] : null, nextNextNode = hit.idx + 2 < timeline.length ? timeline[hit.idx + 2] : null;
      if (pausedBefore = !prevNode || v6PauseProbAfter(vad20, total20, prevNode.end10, hit.node.start10), pausedAfter = v6PauseProbAfter(vad20, total20, hit.node.end10, nextNode?.start10 ?? null), pw.prevWi != null && hit.idx > 0) {
        let prevPrev = hit.idx > 1 ? timeline[hit.idx - 2] : null;
        prevPausedBefore = !prevPrev || v6PauseProbAfter(vad20, total20, prevPrev.end10, prevNode.start10);
      }
      pw.nextWi != null && nextNode && (nextPausedAfter = v6PauseProbAfter(vad20, total20, nextNode.end10, nextNextNode?.start10 ?? null));
    } else {
      let anchor = findTwoSidedAnchors(timeline, index, wi, wi, t10, pf, tokenToId, shift10ms, 4, minWi, maxWi);
      if (!anchor)
        return onCandidate && onCandidate("wrong_word", ev.location, ev.timeMs ?? 0, {
          verifierLlr: -60,
          streamLlr: v6StreamConfToLlr(ev.confidence),
          holdDurationRatio: 1,
          holdPeakProb: 1,
          vadRecitationProb: 0,
          vadNonSpeechProb: 0,
          signalQuality: 0,
          verifierEditRatio: 0,
          declaredMode
        }, { unanchored: !0, reason: "wrong_word_no_anchor" }), { keep: !1, vetted: !0 };
      s10 = anchor.gapStart10, e10 = anchor.gapEnd10, leftWis = anchor.leftWis, rightWis = anchor.rightWis, pw = {
        prevWi: anchor.leftWis[anchor.leftWis.length - 1],
        nextWi: anchor.rightWis[0],
        phraseStart10ms: anchor.phraseStart10,
        phraseEnd10ms: anchor.phraseEnd10
      };
      let prevPrev = anchor.leftIdx > 0 ? timeline[anchor.leftIdx - 1] : null, nextNext = anchor.rightIdx + 1 < timeline.length ? timeline[anchor.rightIdx + 1] : null;
      prevPausedBefore = !prevPrev || v6PauseProbAfter(vad20, total20, prevPrev.end10, anchor.leftNode.start10), nextPausedAfter = v6PauseProbAfter(vad20, total20, anchor.rightNode.end10, nextNext?.start10 ?? null);
    }
    let vs2 = v6VadStats(vad20, total20, s10, e10), match = (await verifier.verifyCandidate({
      kind: "aligned_word",
      wi,
      prevWi: pw.prevWi,
      nextWi: pw.nextWi,
      leftWis,
      rightWis,
      start10ms: s10,
      end10ms: e10,
      phraseStart10ms: pw.phraseStart10ms,
      phraseEnd10ms: pw.phraseEnd10ms,
      vad20,
      total20,
      streamLlr: v6StreamConfToLlr(ev.confidence),
      vadRecitationProb: vs2.rec,
      vadNonSpeechProb: vs2.nonSpeech,
      declaredMode,
      pausedBefore,
      pausedAfter,
      prevPausedBefore,
      nextPausedAfter
    }, cmvn, index, gateCfg, { includePass: !0 })).find((f) => f.errorClass === "wrong_word");
    return match && onCandidate && onCandidate("wrong_word", ev.location, ev.timeMs ?? 0, match.features, {
      anchorLeftWis: leftWis,
      anchorRightWis: rightWis,
      cropFrames: Math.max(0, (pw.phraseEnd10ms ?? e10) - (pw.phraseStart10ms ?? s10)),
      observed: match.observedTokens
    }), match ? { keep: match.gate.state === "confirmed" && match.features.verifierLlr > 0, vetted: !0 } : { keep: !1, vetted: !0 };
  }
  if (wi !== void 0 && (ev.errorClass === "omitted_word" || ev.errorClass === "skipped_passage" || ev.errorClass === "added_word")) {
    let isAdded = ev.errorClass === "added_word", isSkip = ev.errorClass === "skipped_passage", endWi = isAdded ? wi - 1 : resolveExactEndWi(index, wi, ev.expected), spanCount = isAdded ? 0 : endWi - wi + 1, anchor = findTwoSidedAnchors(timeline, index, wi, endWi, t10, pf, tokenToId, shift10ms, isSkip ? 6 : 4, minWi, maxWi);
    if (!anchor)
      return onCandidate && onCandidate(ev.errorClass, ev.location, ev.timeMs ?? 0, {
        verifierLlr: -60,
        streamLlr: v6StreamConfToLlr(ev.confidence),
        holdDurationRatio: 1,
        holdPeakProb: 1,
        vadRecitationProb: 0,
        vadNonSpeechProb: 0,
        signalQuality: 0,
        verifierEditRatio: 0,
        declaredMode
      }, { spanCount, unanchored: !0, reason: "no_two_sided_anchor" }), { keep: !1, vetted: !0 };
    let prevPrev = anchor.leftIdx > 0 ? timeline[anchor.leftIdx - 1] : null, nextNext = anchor.rightIdx + 1 < timeline.length ? timeline[anchor.rightIdx + 1] : null, prevPausedBefore = !prevPrev || v6PauseProbAfter(vad20, total20, prevPrev.end10, anchor.leftNode.start10), nextPausedAfter = v6PauseProbAfter(vad20, total20, anchor.rightNode.end10, nextNext?.start10 ?? null), vs2 = v6VadStats(vad20, total20, anchor.gapStart10, anchor.gapEnd10), occ;
    if (isSkip) {
      let fpp = localFramesPerPhoneme(timeline, index, anchor.leftIdx), leftPh = totalPhonemesInRange(index, anchor.leftWis), rightPh = totalPhonemesInRange(index, anchor.rightWis), skipWis = [];
      for (let k = wi; k <= endWi; k++)
        skipWis.push(k);
      let skipPh = totalPhonemesInRange(index, skipWis), denom = Math.max(8, skipPh * fpp), outerSpeech10 = v6SpeechFrames10ms(vad20, total20, anchor.phraseStart10, anchor.phraseEnd10), innerSpeech10 = v6SpeechFrames10ms(vad20, total20, anchor.gapStart10, anchor.gapEnd10), occOuter = Math.max(0, Math.min(2, (outerSpeech10 - (leftPh + rightPh) * fpp) / denom)), occInner = Math.max(0, Math.min(2, innerSpeech10 / denom));
      occ = Math.min(occOuter, occInner);
    }
    let kind = ev.errorClass === "omitted_word" ? "word_gap" : ev.errorClass === "skipped_passage" ? "skipped_span" : "unassigned_speech", streamPhrase = makeStreamPhraseScorer(pf, anchor.phraseStart10, anchor.phraseEnd10, tokenToId, shift10ms), findings = await verifier.verifyCandidate({
      kind,
      wi,
      endWi: isAdded ? void 0 : endWi,
      prevWi: anchor.leftWis[anchor.leftWis.length - 1],
      nextWi: anchor.rightWis[0],
      leftWis: anchor.leftWis,
      rightWis: anchor.rightWis,
      observedHint: isAdded ? ev.observed : void 0,
      occupancyRatio: occ,
      vad20,
      total20,
      start10ms: anchor.gapStart10,
      end10ms: anchor.gapEnd10,
      phraseStart10ms: anchor.phraseStart10,
      phraseEnd10ms: anchor.phraseEnd10,
      streamLlr: v6StreamConfToLlr(ev.confidence),
      streamSeqNll: streamPhrase.seqNll,
      streamPhraseHyp: streamPhrase.hyp,
      vadRecitationProb: vs2.rec,
      vadNonSpeechProb: vs2.nonSpeech,
      declaredMode,
      prevPausedBefore,
      nextPausedAfter
    }, cmvn, index, gateCfg, { includePass: !0 }), targetCls = ev.errorClass, match = findings.find((f) => f.errorClass === targetCls);
    if (match && onCandidate && onCandidate(targetCls, ev.location, ev.timeMs ?? 0, match.features, {
      anchorLeftWis: anchor.leftWis,
      anchorRightWis: anchor.rightWis,
      spanCount,
      cropFrames: Math.max(0, anchor.phraseEnd10 - anchor.phraseStart10),
      occ,
      observed: match.observedTokens
    }), match) {
      let verifierAgrees = !isAdded || match.features.verifierLlr > 0;
      return { keep: match.gate.state === "confirmed" && verifierAgrees, vetted: !0 };
    }
    return onCandidate && onCandidate(targetCls, ev.location, ev.timeMs ?? 0, {
      verifierLlr: -60,
      streamLlr: v6StreamConfToLlr(ev.confidence),
      holdDurationRatio: occ !== void 0 ? Math.max(0, Math.min(1, occ)) : 1,
      holdPeakProb: 1,
      vadRecitationProb: vs2.rec,
      vadNonSpeechProb: vs2.nonSpeech,
      signalQuality: 0,
      verifierEditRatio: 0,
      declaredMode
    }, {
      anchorLeftWis: anchor.leftWis,
      anchorRightWis: anchor.rightWis,
      spanCount,
      cropFrames: Math.max(0, anchor.phraseEnd10 - anchor.phraseStart10),
      occ,
      unanchored: !0,
      reason: "verifier_no_finding"
    }), { keep: !1, vetted: !0 };
  }
  return { keep: !0, vetted: !1 };
}
function computeStreamWordLlr(pf, index, wi, start10, end10, tokenToId, shift10ms = DEFAULT_V6_SHIFT_10MS) {
  if (!pf || pf.endFrame <= pf.startFrame)
    return 0;
  let w = index.words[wi];
  if (!w || w.end <= w.start)
    return 0;
  let f0 = Math.max(pf.startFrame, Math.floor((start10 - shift10ms) / 4)), f1 = Math.min(pf.endFrame, Math.ceil((end10 - shift10ms) / 4));
  if (f1 <= f0)
    return 0;
  let nsId = tokenToId.get("\xA7") ?? -1, heardIds = [], prev = 0;
  for (let f = f0; f < f1; f++) {
    let row = pf.row(f), bestId = 0, bestLp = row[0];
    for (let v = 1; v < row.length; v++)
      row[v] > bestLp && (bestLp = row[v], bestId = v);
    let eff = bestId === nsId ? 0 : bestId;
    eff !== prev && (eff > 0 && heardIds.push(eff), prev = eff);
  }
  if (heardIds.length === 0)
    return 0;
  let heardNll = pf.nll(heardIds, f0, f1);
  if (!Number.isFinite(heardNll))
    return 0;
  let formSet = /* @__PURE__ */ new Set(), base = index.phonemes.slice(w.start, w.end);
  base && formSet.add(base);
  for (let s of index.waqfForms?.[wi] ?? [])
    s && formSet.add(s);
  for (let s of index.waslForms?.[wi] ?? [])
    s && formSet.add(s);
  let iso = index.isolatedWordForms?.[wi];
  iso && formSet.add(iso);
  let bestExpNll = 1 / 0;
  for (let form2 of formSet) {
    let ids = [];
    for (let ch of form2) {
      let id = tokenToId.get(ch);
      id !== void 0 && id > 0 && id !== nsId && ids.push(id);
    }
    if (ids.length === 0)
      continue;
    let nll = pf.nll(ids, f0, f1);
    Number.isFinite(nll) && nll < bestExpNll && (bestExpNll = nll);
  }
  return Number.isFinite(bestExpNll) ? Math.max(0, Math.min(30, bestExpNll - heardNll)) : 0;
}
function makeStreamWordSeqNll(pf, start10, end10, shift10ms = DEFAULT_V6_SHIFT_10MS) {
  if (!pf || pf.endFrame <= pf.startFrame)
    return;
  let f0 = Math.max(pf.startFrame, Math.floor((start10 - shift10ms) / 4) - 1), f1 = Math.min(pf.endFrame, Math.ceil((end10 - shift10ms) / 4) + 1);
  if (!(f1 <= f0))
    return (ids) => pf.nll(ids, f0, f1);
}
async function verifyV6PronunciationNode(opts) {
  let { timeline, idx, vad20, total20, cmvn, verifier, index, gateCfg, declaredMode, confirmedMemWords, includePass, pf, tokenToId, shift10ms, nextSeq, allowedClasses } = opts, sp = timeline[idx], w = index.words[sp.wi], wk = v6WordKey(w);
  if (confirmedMemWords?.has(wk))
    return { findings: [], events: [] };
  let prevSp = idx > 0 ? timeline[idx - 1] : null, nextSp = idx + 1 < timeline.length ? timeline[idx + 1] : null, nextNextSp = idx + 2 < timeline.length ? timeline[idx + 2] : null, pw = v6PhraseWindowFor(timeline, idx), vs2 = v6VadStats(vad20, total20, sp.start10, sp.end10), pausedBefore = !prevSp || v6PauseProbAfter(vad20, total20, prevSp.end10, sp.start10), pausedAfter = v6PauseProbAfter(vad20, total20, sp.end10, nextSp?.start10 ?? null), prevPausedBefore;
  if (pw.prevWi != null && prevSp) {
    let prevPrev = idx > 1 ? timeline[idx - 2] : null;
    prevPausedBefore = !prevPrev || v6PauseProbAfter(vad20, total20, prevPrev.end10, prevSp.start10);
  }
  let nextPausedAfter;
  pw.nextWi != null && nextSp && (nextPausedAfter = v6PauseProbAfter(vad20, total20, nextSp.end10, nextNextSp?.start10 ?? null));
  let streamLlr = pf && tokenToId ? computeStreamWordLlr(pf, index, sp.wi, sp.start10, sp.end10, tokenToId, shift10ms) : 0, streamSeqNll = makeStreamWordSeqNll(pf, sp.start10, sp.end10, shift10ms), findings = await verifier.verifyCandidate({
    kind: "aligned_word",
    wi: sp.wi,
    prevWi: pw.prevWi,
    nextWi: pw.nextWi,
    start10ms: sp.start10,
    end10ms: sp.end10,
    phraseStart10ms: pw.phraseStart10ms,
    phraseEnd10ms: pw.phraseEnd10ms,
    streamLlr,
    streamSeqNll,
    vadRecitationProb: vs2.rec,
    vadNonSpeechProb: vs2.nonSpeech,
    declaredMode,
    pausedBefore,
    pausedAfter,
    prevPausedBefore,
    nextPausedAfter
  }, cmvn, index, gateCfg, { includePass: !!includePass }), outFindings = [], outEvents = [], lexicalSwap = findings.find((f) => f.errorClass === "wrong_word" && f.lexicalWordSwap && f.gate.state === "confirmed");
  if (lexicalSwap)
    return outFindings.push(lexicalSwap), outEvents.push({
      type: "checker",
      v: 1,
      id: `v6-lex-${nextSeq()}`,
      state: "confirmed",
      errorClass: "wrong_word",
      location: { surah: w.surah, ayah: w.ayah, word: w.word },
      timeMs: sp.end10 * 10,
      confidence: lexicalSwap.gate.probability,
      expected: index.phonemes.slice(w.start, w.end),
      observed: lexicalSwap.observedTokens
    }), { findings: outFindings, events: outEvents };
  for (let f of findings)
    if (f.errorClass !== "wrong_word" && (outFindings.push(f), f.gate.state === "confirmed" || f.gate.state === "uncertain")) {
      let errorClass = mapV6FindingToErrorClass(f);
      if (allowedClasses && !allowedClasses.has(errorClass))
        continue;
      outEvents.push({
        type: "checker",
        v: 1,
        id: `v6-pron-${nextSeq()}`,
        state: f.gate.state,
        errorClass,
        location: { surah: w.surah, ayah: w.ayah, word: w.word },
        timeMs: sp.end10 * 10,
        confidence: f.gate.probability,
        expected: index.phonemes.slice(w.start, w.end),
        observed: f.observedTokens
      });
    }
  return { findings: outFindings, events: outEvents };
}
function mapV6FindingToErrorClass(f) {
  let cls = f.errorClass;
  if (cls === "shadda")
    return "missing_shadda";
  if (cls === "madd_natural")
    return "madd_natural";
  if (cls === "makharij") {
    let mapped = f.expectedToken && f.observedToken ? confusionClass(f.expectedToken, f.observedToken) : null;
    return mapped && mapped.startsWith("consonant_") ? mapped : "consonant_other";
  }
  return cls === "long_vowel" ? (f.expectedToken && f.observedToken ? confusionClass(f.expectedToken, f.observedToken) : null) === "vowel_length" ? "vowel_length" : "long_vowel" : cls;
}
function createV6Session(opts) {
  let { index, phrases, model, streamManifest, verifier, mode, passage, policy, capabilities: capabilities2 } = opts, gateCfg = opts.gate ?? defaultV6GateConfig(), pronAllowedClasses = policy.pronunciation && typeof policy.pronunciation == "object" && Array.isArray(policy.pronunciation.classes) ? new Set(policy.pronunciation.classes) : null, pronEnabled = !!policy.pronunciation && (pronAllowedClasses === null || pronAllowedClasses.size > 0), shift10ms = opts.shift10ms ?? streamManifest.shift10ms ?? DEFAULT_V6_SHIFT_10MS, listener = createV6StreamListener(streamManifest, model.backend, { topK: 5 }), wordMap = /* @__PURE__ */ new Map();
  for (let i = 0; i < index.words.length; i++)
    wordMap.set(v6WordKey(index.words[i]), i);
  let tokenToId = /* @__PURE__ */ new Map();
  for (let i = 0; i < streamManifest.tokens.length; i++)
    tokenToId.set(streamManifest.tokens[i], i + 1);
  let pMinWi = passage ? wordMap.get(v6WordKey(passage.from)) ?? 0 : 0, pMaxWi = passage ? wordMap.get(v6WordKey(passage.to)) ?? 1 / 0 : 1 / 0, tracker = createTracker(index, {
    mode,
    phrases,
    acquireMs: TRACKER_ACQUIRE_MS,
    refinements: policy.refinements,
    ...passage && { passage }
  }), checker = createChecker(index, {
    phrases,
    policy: {
      countResolved: policy.countSelfCorrections ?? !1,
      confirm: policy.confirm,
      confirmOmission: policy.confirmOmission,
      minConfidence: policy.minConfidence,
      refinements: policy.refinements
    },
    ...passage && { passage }
  }), subscribers = /* @__PURE__ */ new Set(), pf = new PosteriorFrames(streamManifest.vocabSize), vad20Buf = new Float32Array(3e3), total20 = 0, rawTimeline = [], recorded = [], pendingVet = [], latestChecker = /* @__PURE__ */ new Map(), confirmedMemWords = /* @__PURE__ */ new Set(), verifiedPronStartsByWi = /* @__PURE__ */ new Map(), wasPronVerified = (wi, start10) => {
    let prev = verifiedPronStartsByWi.get(wi);
    return prev !== void 0 && prev.some((t) => Math.abs(t - start10) <= 80);
  }, markPronVerified = (wi, start10) => {
    let prev = verifiedPronStartsByWi.get(wi);
    prev || (prev = [], verifiedPronStartsByWi.set(wi, prev)), prev.push(start10);
  }, pronSeq = 0, nextPronSeq = () => ++pronSeq, lastPronRawLen = 0, alignedPrefixFrozen = [], frozenRawStart = 0, usedAudio = !1, finalMistakes = [], queue = Promise.resolve(), openingChunks = [], openingReplayed = mode !== "free", openingReplaySeq = 0, OPENING_BUFFER_MAX_MS = 5e3, LIVE_VET_LOOKAHEAD_10MS = 50, LIVE_PRON_PAD_10MS = 30, appendChunkBuffers = (ch) => {
    if (ch.evidence.posteriors && pf.append(ch.evidence.posteriors), ch.nFrames20ms > 0) {
      let need = (total20 + ch.nFrames20ms) * 3;
      if (need > vad20Buf.length) {
        let cap = vad20Buf.length;
        for (; cap < need; )
          cap *= 2;
        let next = new Float32Array(cap);
        next.set(vad20Buf.subarray(0, total20 * 3)), vad20Buf = next;
      }
      vad20Buf.set(ch.vadProbs20ms, total20 * 3), total20 += ch.nFrames20ms;
    }
  }, emit = (events) => {
    let audioMs = pf.endFrame * streamManifest.frameMs;
    usedAudio && audioMs > 0 && (events = events.map((e) => e.type === "position" ? { ...e, audioMs } : e));
    for (let e of events) {
      e.type === "checker" && latestChecker.set(e.id, e);
      for (let s of subscribers)
        s(e);
    }
    return events.some((e) => e.type === "checker") && (finalMistakes = [...latestChecker.values()].filter((e) => e.state === "confirmed" || policy.countSelfCorrections && e.state === "resolved")), events;
  }, stepEvidence = (ev) => {
    opts.recordEvidence && recorded.push(ev), openingReplayed || ((ev.posteriors ? ev.posteriors.startFrame + ev.posteriors.nFrames : ev.phonemes.at(-1)?.end ?? 0) * ev.frameMs <= OPENING_BUFFER_MAX_MS ? openingChunks.push(ev) : (openingReplayed = !0, openingChunks.length = 0));
    let te = tracker.push(trackerInput(ev)), ce = checker.push(ev, te), out = [...te, ...ce], wasEmpty = rawTimeline.length === 0;
    for (let e of te)
      if (e.type === "position" && e.state === "locked" && e.expected) {
        let wi = wordMap.get(v6WordKey(e.expected));
        if (wi !== void 0) {
          let t10 = Math.round((e.timeMs ?? 0) / 10), prev = rawTimeline.at(-1);
          !prev || prev.wi !== wi ? rawTimeline.push({ wi, t10, start10: Math.max(0, t10 - 60), end10: t10 + 10, ref: e.expected, aligned: !1 }) : (prev.t10 = Math.max(prev.t10, t10), prev.end10 = Math.max(prev.end10, t10 + 10));
        }
      }
    if (!openingReplayed && wasEmpty && rawTimeline.length > 0 && verifier && usedAudio) {
      openingReplayed = !0;
      let firstNode = rawTimeline[0], replayBuf = openingChunks.splice(0);
      if (firstNode.ref.word >= 2 && firstNode.ref.word <= 6 && replayBuf.length >= 2) {
        let startWi = firstNode.wi - (firstNode.ref.word - 1), startWord = index.words[startWi];
        if (startWord && startWord.surah === firstNode.ref.surah && startWord.ayah === firstNode.ref.ayah && startWord.word === 1) {
          let endWi = Math.min(index.words.length - 1, firstNode.wi + 2), openingPassage = { from: startWord, to: index.words[endWi] }, rTracker = createTracker(index, {
            mode: "memorization",
            phrases,
            acquireMs: TRACKER_ACQUIRE_MS,
            refinements: policy.refinements,
            passage: openingPassage
          }), rChecker = createChecker(index, {
            phrases,
            policy: {
              countResolved: policy.countSelfCorrections ?? !1,
              confirm: policy.confirm,
              confirmOmission: policy.confirmOmission,
              minConfidence: policy.minConfidence,
              refinements: policy.refinements
            },
            passage: openingPassage
          }), prefixNodes = [], replayChecks = [];
          for (let chunk of replayBuf) {
            let rte = rTracker.push(trackerInput(chunk)), rce = rChecker.push(chunk, rte);
            for (let re of rte)
              if (re.type === "position" && re.state === "locked" && re.expected) {
                let rwi = wordMap.get(v6WordKey(re.expected));
                if (rwi !== void 0 && rwi >= startWi && rwi < firstNode.wi) {
                  let rt10 = Math.round((re.timeMs ?? 0) / 10), rprev = prefixNodes.at(-1);
                  !rprev || rprev.wi !== rwi ? prefixNodes.push({ wi: rwi, t10: rt10, start10: Math.max(0, rt10 - 60), end10: rt10 + 10, ref: re.expected, aligned: !1 }) : (rprev.t10 = Math.max(rprev.t10, rt10), rprev.end10 = Math.max(rprev.end10, rt10 + 10));
                }
              }
            replayChecks.push(...rce);
          }
          let rteEnd = rTracker.end();
          if (replayChecks.push(...rChecker.end(rteEnd)), prefixNodes.some((n) => n.wi === startWi)) {
            rawTimeline.unshift(...prefixNodes);
            let seenLoc = /* @__PURE__ */ new Set();
            for (let rce of replayChecks)
              if (rce.state === "confirmed" && (rce.errorClass === "wrong_word" || rce.errorClass === "omitted_word" || rce.errorClass === "added_word") && rce.location.surah === firstNode.ref.surah && rce.location.ayah === firstNode.ref.ayah && rce.location.word >= 2 && rce.location.word < firstNode.ref.word) {
                let lk = `${rce.errorClass}@${v6WordKey(rce.location)}`;
                if (seenLoc.has(lk))
                  continue;
                seenLoc.add(lk), pendingVet.push({ ...rce, id: `v6-open-${++openingReplaySeq}` });
              }
          }
        }
      }
    }
    if (verifier && usedAudio) {
      let live2 = [];
      for (let e of out)
        if (e.type === "checker" && e.state === "confirmed")
          pendingVet.push(e);
        else {
          if (e.type === "checker" && e.state === "resolved" && pendingVet.length)
            for (let i = pendingVet.length - 1; i >= 0; i--)
              pendingVet[i].id === e.id && pendingVet.splice(i, 1);
          live2.push(e);
        }
      return emit(live2);
    }
    return emit(out);
  }, effectiveMaxWi = () => {
    if (!Number.isFinite(pMaxWi))
      return pMaxWi;
    let hi = pMaxWi;
    for (let i = rawTimeline.length - 1; i >= 0 && i >= rawTimeline.length - 12; i--)
      rawTimeline[i].wi > hi && (hi = rawTimeline[i].wi);
    return hi;
  }, getAlignedTimeline = (fillGaps) => {
    if (!rawTimeline.length)
      return [];
    let curMaxWi = effectiveMaxWi();
    if (fillGaps) {
      let tailRaw = rawTimeline.slice(frozenRawStart), tailAligned = refineV6TimelineFromPosteriorFrames(pf, tailRaw, index, tokenToId, {
        minWi: pMinWi,
        maxWi: curMaxWi,
        fillGaps: !0,
        shift10ms
      });
      return alignedPrefixFrozen.length ? [...alignedPrefixFrozen, ...tailAligned] : tailAligned;
    }
    let tailStart = Math.max(0, rawTimeline.length - 80);
    return refineV6TimelineFromPosteriorFrames(pf, rawTimeline.slice(tailStart), index, tokenToId, {
      minWi: pMinWi,
      maxWi: curMaxWi,
      fillGaps: !1,
      shift10ms
    });
  }, flushPendingVet = async (forceAll) => {
    if (!verifier || !pendingVet.length)
      return [];
    let audioEnd10 = total20 * 2, ready2 = [], keepPending = [];
    for (let ev of pendingVet) {
      let t10 = Math.round((ev.timeMs ?? 0) / 10);
      forceAll || audioEnd10 >= t10 + LIVE_VET_LOOKAHEAD_10MS ? ready2.push(ev) : keepPending.push(ev);
    }
    if (!ready2.length)
      return [];
    pendingVet.length = 0, pendingVet.push(...keepPending);
    let alignedTimeline = getAlignedTimeline(!1), wordSpanByWi = buildV6WordSpanIndex(alignedTimeline), vettedOut = [];
    for (let ev of ready2)
      (await vetSingleV6MemorizationEvent({
        ev,
        timeline: alignedTimeline,
        wordSpanByWi,
        vad20: vad20Buf,
        total20,
        cmvn: listener.cmvn,
        verifier,
        index,
        wordMap,
        gateCfg,
        declaredMode: mode === "memorization",
        pf,
        tokenToId,
        shift10ms,
        minWi: pMinWi,
        maxWi: effectiveMaxWi(),
        onCandidate: opts.onCandidate
      })).keep ? (vettedOut.push(ev), ev.location && confirmedMemWords.add(v6WordKey(ev.location))) : vettedOut.push({ ...ev, state: "uncertain" });
    return emit(vettedOut);
  }, flushIncrementalPronunciation = async (forceAll) => {
    if (!verifier || !pronEnabled || !rawTimeline.length)
      return [];
    if (!forceAll && rawTimeline.length === lastPronRawLen)
      return [];
    lastPronRawLen = rawTimeline.length;
    let audioEnd10 = total20 * 2;
    if (!forceAll && rawTimeline.length - frozenRawStart >= 30) {
      let cutRawIdx = frozenRawStart + 25, cutNode = rawTimeline[cutRawIdx - 1], tailRaw = rawTimeline.slice(frozenRawStart), tailAligned = refineV6TimelineFromPosteriorFrames(pf, tailRaw, index, tokenToId, {
        minWi: pMinWi,
        maxWi: effectiveMaxWi(),
        fillGaps: !0,
        shift10ms
      }), splitIdx = -1;
      for (let i = tailAligned.length - 1; i >= 0; i--)
        if (tailAligned[i].wi === cutNode.wi && tailAligned[i].start10 <= cutNode.end10 + 40) {
          splitIdx = i;
          break;
        }
      splitIdx >= 0 && (alignedPrefixFrozen = [...alignedPrefixFrozen, ...tailAligned.slice(0, splitIdx + 1)], frozenRawStart = cutRawIdx);
    }
    let aligned = getAlignedTimeline(!0), pendingMemWis = /* @__PURE__ */ new Set();
    for (let ev of pendingVet)
      if (ev.location) {
        let w = wordMap.get(v6WordKey(ev.location));
        w !== void 0 && pendingMemWis.add(w);
      }
    let maxIdx = forceAll ? aligned.length : Math.max(0, aligned.length - 2), pronEvents = [];
    for (let idx = 0; idx < maxIdx; idx++) {
      let sp = aligned[idx];
      if (wasPronVerified(sp.wi, sp.start10))
        continue;
      if (!forceAll) {
        let nextSp = aligned[idx + 1];
        if (!nextSp || audioEnd10 < nextSp.end10 + LIVE_PRON_PAD_10MS)
          break;
        if (pendingMemWis.has(sp.wi))
          continue;
      }
      markPronVerified(sp.wi, sp.start10);
      let res = await verifyV6PronunciationNode({
        timeline: aligned,
        idx,
        vad20: vad20Buf,
        total20,
        cmvn: listener.cmvn,
        verifier,
        index,
        gateCfg,
        declaredMode: mode === "memorization",
        confirmedMemWords,
        pf,
        tokenToId,
        shift10ms,
        nextSeq: nextPronSeq,
        allowedClasses: pronAllowedClasses
      });
      if (res.events.length) {
        for (let ev of res.events)
          ev.errorClass === "wrong_word" && ev.location && confirmedMemWords.add(v6WordKey(ev.location));
        pronEvents.push(...res.events);
      }
    }
    return pronEvents.length ? emit(pronEvents) : [];
  }, serial = (f) => {
    let run = queue.then(f);
    return queue = run.then(() => {
    }, () => {
    }), run;
  };
  return {
    mode,
    passage,
    capabilities: capabilities2,
    subscribe(fn2) {
      return subscribers.add(fn2), fn2(capabilities2), () => subscribers.delete(fn2);
    },
    pushAudio: (samples, sampleRate) => serial(async () => {
      usedAudio = !0;
      let outChunks = await listener.pushAudio(samples, sampleRate), emitted = [];
      for (let ch of outChunks)
        appendChunkBuffers(ch), emitted.push(...stepEvidence(ch.evidence));
      return verifier && pendingVet.length && emitted.push(...await flushPendingVet(!1)), verifier && pronEnabled && emitted.push(...await flushIncrementalPronunciation(!1)), emitted;
    }),
    end: () => serial(async () => {
      let tailChunks = await listener.end(), emitted = [];
      for (let ch of tailChunks)
        appendChunkBuffers(ch), emitted.push(...stepEvidence(ch.evidence));
      let teEnd = tracker.end(), ceEnd = checker.end(teEnd);
      for (let e of teEnd)
        if (e.type === "position" && e.state === "locked" && e.expected) {
          let wi = wordMap.get(v6WordKey(e.expected));
          if (wi !== void 0) {
            let t10 = Math.round((e.timeMs ?? 0) / 10), prev = rawTimeline.at(-1);
            !prev || prev.wi !== wi ? rawTimeline.push({ wi, t10, start10: Math.max(0, t10 - 60), end10: t10 + 10, ref: e.expected, aligned: !1 }) : (prev.t10 = Math.max(prev.t10, t10), prev.end10 = Math.max(prev.end10, t10 + 10));
          }
        }
      if (emitted.push(...emit(teEnd)), !verifier)
        return emitted.push(...emit(ceEnd)), finalMistakes = checker.mistakes(), emitted;
      let nonConfirmedEnd = [];
      for (let e of ceEnd)
        e.state === "confirmed" ? pendingVet.push(e) : nonConfirmedEnd.push(e);
      return nonConfirmedEnd.length && emitted.push(...emit(nonConfirmedEnd)), emitted.push(...await flushPendingVet(!0)), pronEnabled && emitted.push(...await flushIncrementalPronunciation(!0)), emitted;
    }),
    pushEvidence: (e) => {
      if (usedAudio)
        throw new Error("Cannot mix pushEvidence() with pushAudio() in the same session");
      return stepEvidence(e);
    },
    endEvidence: () => {
      if (usedAudio)
        throw new Error("Cannot call endEvidence() after pushAudio(); use await session.end() for acoustic verification");
      let te = tracker.end(), ce = checker.end(te);
      return finalMistakes = checker.mistakes(), emit([...te, ...ce]);
    },
    mistakes: () => finalMistakes,
    evidence: () => opts.recordEvidence ? recorded : []
  };
}

// node_modules/@tilawa/core/dist/runtime/session.js
function createEngine(options) {
  let { reference: index, phrases, model } = options, streamManifest = model.v6Stream?.manifest ?? model.manifest, verifier = model.verifier ?? model.v6Stream?.verifier, gate = model.gate ?? model.v6Stream?.gate, shift10ms = model.shift10ms ?? model.v6Stream?.shift10ms;
  if (streamManifest.schema !== 3)
    throw new Error(`Unsupported model manifest schema ${String(streamManifest.schema)}: Tilawa v6 requires schema 3`);
  if (streamManifest.inventory !== index.inventoryId)
    throw new Error(`Model inventory ${streamManifest.inventory} does not match reference ${index.inventoryId}`);
  if (streamManifest.tokens.length !== streamManifest.vocabSize - 1)
    throw new Error(`Model token length ${streamManifest.tokens.length} does not match vocabSize - 1 (${streamManifest.vocabSize - 1})`);
  let expectedTokens = [...index.tokens].join("");
  if (streamManifest.tokens !== expectedTokens)
    throw new Error(`Model token ordering does not match reference ${index.inventoryId}`);
  if (verifier) {
    if (verifier.manifest.inventory !== index.inventoryId || verifier.manifest.vocabSize !== streamManifest.vocabSize)
      throw new Error(`Verifier inventory ${verifier.manifest.inventory}/${verifier.manifest.vocabSize} does not match stream ${streamManifest.inventory}/${streamManifest.vocabSize}`);
    if (verifier.manifest.tokens !== expectedTokens)
      throw new Error(`Verifier token ordering does not match reference ${index.inventoryId}`);
  }
  if (options.requireVerifier) {
    if (!verifier)
      throw new Error("Tilawa v6 requires a loaded acoustic verifier");
    if (!gate)
      throw new Error("Tilawa v6 requires a calibrated confirmation gate");
  }
  let caps = {
    type: "capabilities",
    v: 1,
    modelVersion: streamManifest.id,
    referenceVersion: index.version,
    ...capabilities(model.supported)
  };
  function declare(p) {
    let legacy = "surah" in p, { from, to: to2 } = legacy ? {
      from: { surah: p.surah, ayah: p.fromAyah },
      to: { surah: p.surah, ayah: p.toAyah }
    } : p;
    if (!from || !to2)
      throw new RangeError("A memorization range needs both ayah endpoints");
    let words = (ayah) => index.words.filter((w) => w.surah === ayah.surah && w.ayah === ayah.ayah && w.end > w.start), first = words(from)[0], last = words(to2).at(-1);
    if (!first || !last || to2.surah < from.surah || to2.surah === from.surah && to2.ayah < from.ayah) {
      let label = legacy ? `${p.surah}:${p.fromAyah}-${p.toAyah}` : `${from.surah}:${from.ayah}-${to2.surah}:${to2.ayah}`;
      throw new RangeError(`No passage ${label}`);
    }
    let ref2 = (w) => ({ surah: w.surah, ayah: w.ayah, word: w.word });
    return { from: ref2(first), to: ref2(last) };
  }
  function start(mode, passage, policy = {}) {
    return createV6Session({
      index,
      phrases,
      model,
      streamManifest,
      verifier,
      gate,
      shift10ms,
      mode,
      passage,
      policy,
      capabilities: caps,
      recordEvidence: options.recordEvidence
    });
  }
  return {
    startMemorization(passage, policy) {
      return start("memorization", declare(passage), policy);
    },
    startFreeRecitation(policy) {
      return start("free", null, policy);
    }
  };
}

// node_modules/@tilawa/core/dist/runtime/registry.js
function withBase(r, base) {
  let root = base.endsWith("/") ? base : `${base}/`, resolve = (u) => /^[a-z]+:/.test(u) ? u : root + u;
  return {
    ...r,
    tiers: r.tiers.map((t) => ({ ...t, base: resolve(t.base) })),
    verifier: { ...r.verifier, base: resolve(r.verifier.base) }
  };
}

// node_modules/@tilawa/core/dist/runtime/web.js
function cacheStorage(name = "tilawa-models-v6") {
  let url = (k) => `https://tilawa.models/${k}`;
  return {
    async get(k) {
      let r = await (await caches.open(name)).match(url(k));
      return r ? new Uint8Array(await r.arrayBuffer()) : null;
    },
    async put(k, b) {
      await (await caches.open(name)).put(url(k), new Response(b, { headers: { "content-length": String(b.length) } }));
    },
    async delete(k) {
      await (await caches.open(name)).delete(url(k));
    },
    async keys() {
      return (await (await caches.open(name)).keys()).map((r) => new URL(r.url).pathname.slice(1));
    }
  };
}
async function loadWebModel(o) {
  let storage = o.storage ?? cacheStorage(), { tier, bytes, fromCache } = await fetchModel({
    tier: o.tier ?? "lite",
    registry: o.registry,
    storage,
    allowOverBudget: o.allowOverBudget,
    onProgress: o.onProgress
  }), { verifier: vSpec, bytes: vBytes } = await fetchV6Verifier({
    verifier: o.registry.verifier,
    storage
  });
  o.wasmPaths && (Y.wasm.wasmPaths = o.wasmPaths), Y.wasm.numThreads = globalThis.crossOriginIsolated ? o.threads ?? 1 : 1;
  let providers = o.providers ?? ["wasm"], errors = [];
  for (let p of providers) {
    if (p === "webgpu" && !("gpu" in navigator)) {
      errors.push("webgpu: navigator.gpu missing");
      continue;
    }
    try {
      let backend = await ortBackend(ort_wasm_bundle_min_exports, bytes, `onnxruntime-web/${p}`, { executionProviders: [p] });
      await warmupV6Stream(backend, tier.manifest);
      let vBackend = await ortBackend(ort_wasm_bundle_min_exports, vBytes, `onnxruntime-web/${p}`, { executionProviders: [p] }), releaseStream = backend.release.bind(backend);
      return backend.release = async () => {
        await vBackend.release(), await releaseStream();
      }, {
        manifest: tier.manifest,
        backend,
        supported: tier.supported,
        verifier: createV6Verifier(vSpec.manifest, vBackend),
        gate: o.registry.gate,
        shift10ms: tier.manifest.shift10ms,
        fromCache,
        fallbacks: errors
      };
    } catch (e) {
      errors.push(`${p}: ${e.message}`);
    }
  }
  throw new Error(`No onnxruntime-web provider could run the model (${errors.join("; ")})`);
}
async function warmupV6Stream(backend, m) {
  let feeds = {
    [m.inputNames[0]]: { type: "float32", data: new Float32Array(m.inputWindow10ms * 80), dims: [1, m.inputWindow10ms, 80] }
  };
  for (let i = 0; i < m.stateShapes.length; i++) {
    let shape = m.stateShapes[i], dtype = m.stateDtypes[i], n = shape.reduce((a, b) => a * b, 1);
    feeds[m.inputNames[i + 1]] = dtype === "int64" ? { type: "int64", data: new BigInt64Array(n), dims: shape } : { type: "float32", data: new Float32Array(n), dims: shape };
  }
  await backend.run(feeds);
}

// node_modules/@tilawa/core/dist/models-v6.json
var models_v6_default = {
  schema: 2,
  tiers: [
    {
      tier: "lite",
      id: "tilawa-v6-lite-int8",
      version: "2",
      base: "models/tilawa-v6-lite-int8/2/",
      bytes: 25730001,
      sha256: "fa3afec750979740f4477cee9837f9fbe07290eea239e11743baddb06f19d8a0",
      supported: [
        "wrong_word",
        "omitted_word",
        "added_word",
        "skipped_passage",
        "short_vowel",
        "long_vowel",
        "vowel_length",
        "consonant_h_ha",
        "consonant_ain_hamza",
        "consonant_sad_sin",
        "consonant_dad_dal",
        "consonant_ta_ta",
        "consonant_qaf_kaf",
        "consonant_dhal_zay",
        "consonant_tha_sin",
        "consonant_zha_dhal",
        "consonant_kha_ha",
        "consonant_shin_sin",
        "consonant_other",
        "missing_shadda",
        "madd_natural",
        "tafkheem",
        "ghunna",
        "qalqalah"
      ],
      manifest: {
        schema: 3,
        id: "tilawa-v6-lite-int8",
        file: "model.onnx",
        sha256: "fa3afec750979740f4477cee9837f9fbe07290eea239e11743baddb06f19d8a0",
        bytes: 25730001,
        checkpointFile: "latest.pt",
        checkpointSha256: "54e0ebf87fda55a7ffc25f100046706beebf7aae1ef9b214e5a5ec1be1280edc",
        inventory: "tilawa-hafs-v6-45",
        vocabSize: 45,
        tokens: "\u0621\u0647\u0639\u062D\u063A\u062E\u0642\u0643\u062C\u0634\u064A\u0636\u0644\u026B\u0631\u0280\u0646\u0645\u062A\u062F\u0637\u0633\u0632\u0635\u062B\u0630\u0638\u0641\u0628\u0648\u014B\u0271aiu\u0101\u012B\u016B\xA7QTBJD",
        sampleRate: 16e3,
        frameMs: 40,
        auxFrameMs: 20,
        chunkFrames20ms: 16,
        leftContextFrames20ms: 128,
        rightContextFrames20ms: 0,
        inputWindow10ms: 45,
        stride10ms: 32,
        shift10ms: -8,
        inputNames: [
          "fbank",
          "state_in_0",
          "state_in_1",
          "state_in_2",
          "state_in_3",
          "state_in_4",
          "state_in_5",
          "state_in_6",
          "state_in_7",
          "state_in_8",
          "state_in_9",
          "state_in_10",
          "state_in_11",
          "state_in_12",
          "state_in_13",
          "state_in_14",
          "state_in_15",
          "state_in_16",
          "state_in_17",
          "state_in_18",
          "state_in_19",
          "state_in_20",
          "state_in_21",
          "state_in_22",
          "state_in_23",
          "state_in_24",
          "state_in_25",
          "state_in_26",
          "state_in_27",
          "state_in_28",
          "state_in_29",
          "state_in_30",
          "state_in_31",
          "state_in_32",
          "state_in_33",
          "state_in_34",
          "state_in_35",
          "state_in_36",
          "state_in_37",
          "state_in_38",
          "state_in_39",
          "state_in_40",
          "state_in_41",
          "state_in_42",
          "state_in_43",
          "state_in_44",
          "state_in_45",
          "state_in_46",
          "state_in_47",
          "state_in_48",
          "state_in_49",
          "state_in_50",
          "state_in_51",
          "state_in_52",
          "state_in_53",
          "state_in_54",
          "state_in_55",
          "state_in_56",
          "state_in_57",
          "state_in_58",
          "state_in_59",
          "state_in_60",
          "state_in_61",
          "state_in_62",
          "state_in_63",
          "state_in_64",
          "state_in_65",
          "state_in_66",
          "state_in_67",
          "state_in_68",
          "state_in_69",
          "state_in_70",
          "state_in_71",
          "state_in_72",
          "state_in_73",
          "state_in_74",
          "state_in_75",
          "state_in_76",
          "state_in_77",
          "state_in_78",
          "state_in_79"
        ],
        outputNames: [
          "stream_phonemes",
          "vad_probs",
          "prosody_holds",
          "signal_quality",
          "state_out_0",
          "state_out_1",
          "state_out_2",
          "state_out_3",
          "state_out_4",
          "state_out_5",
          "state_out_6",
          "state_out_7",
          "state_out_8",
          "state_out_9",
          "state_out_10",
          "state_out_11",
          "state_out_12",
          "state_out_13",
          "state_out_14",
          "state_out_15",
          "state_out_16",
          "state_out_17",
          "state_out_18",
          "state_out_19",
          "state_out_20",
          "state_out_21",
          "state_out_22",
          "state_out_23",
          "state_out_24",
          "state_out_25",
          "state_out_26",
          "state_out_27",
          "state_out_28",
          "state_out_29",
          "state_out_30",
          "state_out_31",
          "state_out_32",
          "state_out_33",
          "state_out_34",
          "state_out_35",
          "state_out_36",
          "state_out_37",
          "state_out_38",
          "state_out_39",
          "state_out_40",
          "state_out_41",
          "state_out_42",
          "state_out_43",
          "state_out_44",
          "state_out_45",
          "state_out_46",
          "state_out_47",
          "state_out_48",
          "state_out_49",
          "state_out_50",
          "state_out_51",
          "state_out_52",
          "state_out_53",
          "state_out_54",
          "state_out_55",
          "state_out_56",
          "state_out_57",
          "state_out_58",
          "state_out_59",
          "state_out_60",
          "state_out_61",
          "state_out_62",
          "state_out_63",
          "state_out_64",
          "state_out_65",
          "state_out_66",
          "state_out_67",
          "state_out_68",
          "state_out_69",
          "state_out_70",
          "state_out_71",
          "state_out_72",
          "state_out_73",
          "state_out_74",
          "state_out_75",
          "state_out_76",
          "state_out_77",
          "state_out_78",
          "state_out_79"
        ],
        stateShapes: [
          [
            128,
            1,
            96
          ],
          [
            1,
            1,
            128,
            120
          ],
          [
            128,
            1,
            48
          ],
          [
            128,
            1,
            48
          ],
          [
            1,
            160,
            15
          ],
          [
            1,
            160,
            15
          ],
          [
            128,
            1,
            96
          ],
          [
            1,
            1,
            128,
            120
          ],
          [
            128,
            1,
            48
          ],
          [
            128,
            1,
            48
          ],
          [
            1,
            160,
            15
          ],
          [
            1,
            160,
            15
          ],
          [
            64,
            1,
            96
          ],
          [
            1,
            1,
            64,
            144
          ],
          [
            64,
            1,
            48
          ],
          [
            64,
            1,
            48
          ],
          [
            1,
            192,
            15
          ],
          [
            1,
            192,
            15
          ],
          [
            64,
            1,
            96
          ],
          [
            1,
            1,
            64,
            144
          ],
          [
            64,
            1,
            48
          ],
          [
            64,
            1,
            48
          ],
          [
            1,
            192,
            15
          ],
          [
            1,
            192,
            15
          ],
          [
            32,
            1,
            96
          ],
          [
            1,
            1,
            32,
            192
          ],
          [
            32,
            1,
            48
          ],
          [
            32,
            1,
            48
          ],
          [
            1,
            256,
            7
          ],
          [
            1,
            256,
            7
          ],
          [
            32,
            1,
            96
          ],
          [
            1,
            1,
            32,
            192
          ],
          [
            32,
            1,
            48
          ],
          [
            32,
            1,
            48
          ],
          [
            1,
            256,
            7
          ],
          [
            1,
            256,
            7
          ],
          [
            16,
            1,
            192
          ],
          [
            1,
            1,
            16,
            240
          ],
          [
            16,
            1,
            96
          ],
          [
            16,
            1,
            96
          ],
          [
            1,
            320,
            7
          ],
          [
            1,
            320,
            7
          ],
          [
            16,
            1,
            192
          ],
          [
            1,
            1,
            16,
            240
          ],
          [
            16,
            1,
            96
          ],
          [
            16,
            1,
            96
          ],
          [
            1,
            320,
            7
          ],
          [
            1,
            320,
            7
          ],
          [
            16,
            1,
            192
          ],
          [
            1,
            1,
            16,
            240
          ],
          [
            16,
            1,
            96
          ],
          [
            16,
            1,
            96
          ],
          [
            1,
            320,
            7
          ],
          [
            1,
            320,
            7
          ],
          [
            32,
            1,
            96
          ],
          [
            1,
            1,
            32,
            192
          ],
          [
            32,
            1,
            48
          ],
          [
            32,
            1,
            48
          ],
          [
            1,
            256,
            7
          ],
          [
            1,
            256,
            7
          ],
          [
            32,
            1,
            96
          ],
          [
            1,
            1,
            32,
            192
          ],
          [
            32,
            1,
            48
          ],
          [
            32,
            1,
            48
          ],
          [
            1,
            256,
            7
          ],
          [
            1,
            256,
            7
          ],
          [
            64,
            1,
            96
          ],
          [
            1,
            1,
            64,
            144
          ],
          [
            64,
            1,
            48
          ],
          [
            64,
            1,
            48
          ],
          [
            1,
            192,
            15
          ],
          [
            1,
            192,
            15
          ],
          [
            64,
            1,
            96
          ],
          [
            1,
            1,
            64,
            144
          ],
          [
            64,
            1,
            48
          ],
          [
            64,
            1,
            48
          ],
          [
            1,
            192,
            15
          ],
          [
            1,
            192,
            15
          ],
          [
            1,
            128,
            3,
            19
          ],
          [
            1
          ]
        ],
        stateDtypes: [
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "float32",
          "int64"
        ],
        heads: {
          stream_phonemes: [
            "B",
            8,
            45
          ],
          vad_probs: [
            "B",
            16,
            3
          ],
          prosody_holds: [
            "B",
            16,
            3
          ],
          signal_quality: [
            "B",
            8,
            2
          ]
        },
        trainingManifestSha256: "a592cf0af403ca8d4e6fe3ba2c8a30cc9fe1e69cedd63e931f7850f5a039bb01",
        augNoiseSha256: "edf6f6f1e9a81df08d854f3a41dbfb38885ccc7ed868eb3dc5acc8534fcb02f9",
        augRirSha256: "5d935410f0bfe95ff782ebbf6ed2e506b35a0cd8450b22bb166098610344a2b7",
        trainingSources: [
          {
            id: "MBZUAI/ArVoice",
            license: "cc-by-4.0",
            manifestSha256: "98ade23b24851329f0a528dac4edc0f453f71121"
          },
          {
            id: "Salama1429/tarteel-ai-everyayah-Quran",
            license: "cc-by-4.0",
            manifestSha256: "f52cc1f0daadb3b69ac1aea519717f4a449b13cd"
          },
          {
            id: "fawazahmed0/quran-audio",
            license: "cc0-1.0",
            manifestSha256: "9d5921942a8358b46ebfe7a32f95522fa96b50c1"
          },
          {
            id: "obadx/muaalem-annotated-v3",
            license: "mit",
            manifestSha256: "8e3fe50ec5efcc4beab054acdbd0178bc690c246"
          },
          {
            id: "rabah2026/Quran-Ayah-Corpus",
            license: "apache-2.0",
            manifestSha256: "80cad1ab411c2e54ba3411553c8bb7fab5f47042"
          },
          {
            id: "tarteel-ai/tlog",
            license: "cc-by-4.0",
            manifestSha256: "9fe4f7e6d1b372c2c11157d6d2f0f91ca344eb51"
          },
          {
            id: "zaibihassan/Quranic-Recitation-Data",
            license: "apache-2.0",
            manifestSha256: "38cd909ac076"
          },
          {
            id: "field-dev-v2",
            license: "consented",
            manifestSha256: "field-dev-v2-2026-11-24"
          },
          {
            id: "help/v1",
            license: "consented",
            manifestSha256: "help-v1-2026-09-30"
          }
        ]
      }
    }
  ],
  verifier: {
    id: "tilawa-v6-verifier-int8",
    version: "2",
    base: "models/tilawa-v6-verifier-int8/2/",
    file: "verifier.onnx",
    bytes: 13692713,
    sha256: "292b3eb01361e3d6c43b4ab07f68770026708e74abd0f9b0a91fc95057299a2a",
    manifest: {
      schema: "tilawa.v6.verifier/1",
      id: "tilawa-v6-verifier-int8",
      inventory: "tilawa-hafs-v6-45",
      vocabSize: 45,
      tokens: "\u0621\u0647\u0639\u062D\u063A\u062E\u0642\u0643\u062C\u0634\u064A\u0636\u0644\u026B\u0631\u0280\u0646\u0645\u062A\u062F\u0637\u0633\u0632\u0635\u062B\u0630\u0638\u0641\u0628\u0648\u014B\u0271aiu\u0101\u012B\u016B\xA7QTBJD",
      frameMs: 20,
      inDim: 83,
      streamShift10ms: 0
    }
  },
  gate: {
    schema: "tilawa.v6.gate/1",
    calibrationSplit: "practice_dual_domain_channel_invariant_5fold_cv_1703.5min",
    classes: {
      skipped_passage: {
        bias: -9.92574,
        wVerifierLlr: 0.04371,
        wStreamLlr: 0.6,
        wHoldDurationDeficit: 2.57153,
        wHoldAbsence: 0,
        wVadRecitation: 0,
        wVadNonSpeech: 0,
        wSignalQuality: 0,
        wVerifierEditRatio: 3.19684,
        wDeclaredBonus: 0,
        wErrorHypEditRatio: 0,
        wFlankFitRatio: 0,
        wLlrPerPhoneme: 0.50217,
        confirmThreshold: 0.2324,
        uncertainThreshold: 0.12782,
        minSignalQuality: 0.25,
        maxVerifierLlr: 60
      },
      wrong_word: {
        bias: -6.49171,
        wVerifierLlr: 0.03404,
        wStreamLlr: 0.77275,
        wHoldDurationDeficit: 0,
        wHoldAbsence: 0,
        wVadRecitation: 0,
        wVadNonSpeech: 0,
        wSignalQuality: 0,
        wVerifierEditRatio: 0,
        wDeclaredBonus: 0,
        wErrorHypEditRatio: -0.86905,
        wFlankFitRatio: 0.55161,
        wLlrPerPhoneme: 0.16317,
        confirmThreshold: 0.51833,
        uncertainThreshold: 0.28508,
        minSignalQuality: 0.25,
        maxVerifierLlr: 60
      },
      omitted_word: {
        bias: -7.04964,
        wVerifierLlr: 0.01143,
        wStreamLlr: 0.67683,
        wHoldDurationDeficit: 0,
        wHoldAbsence: 0,
        wVadRecitation: 0,
        wVadNonSpeech: 0,
        wSignalQuality: 0,
        wVerifierEditRatio: 3.58618,
        wDeclaredBonus: 0,
        wErrorHypEditRatio: -3.40884,
        wFlankFitRatio: 3e-5,
        wLlrPerPhoneme: 0.39032,
        confirmThreshold: 0.2112,
        uncertainThreshold: 0.11616,
        minSignalQuality: 0.25,
        maxVerifierLlr: 60
      },
      added_word: {
        bias: -2.96169,
        wVerifierLlr: 0.08632,
        wStreamLlr: 0.30602,
        wHoldDurationDeficit: 0,
        wHoldAbsence: 0,
        wVadRecitation: 0,
        wVadNonSpeech: 0,
        wSignalQuality: 0,
        wVerifierEditRatio: 23e-5,
        wDeclaredBonus: 0,
        confirmThreshold: 0.39412,
        uncertainThreshold: 0.25,
        minSignalQuality: 0.25
      },
      short_vowel: {
        bias: -1.64498,
        wVerifierLlr: 0.02384,
        wStreamLlr: 0.13311,
        wHoldDurationDeficit: 0,
        wHoldAbsence: 0,
        wVadRecitation: 0.05865,
        wVadNonSpeech: -44e-5,
        wSignalQuality: 0,
        wVerifierEditRatio: 0,
        wDeclaredBonus: 5e-5,
        confirmThreshold: 0.32835,
        uncertainThreshold: 0.25,
        minSignalQuality: 0.3
      },
      makharij: {
        bias: -4.5,
        wVerifierLlr: 0.55,
        wStreamLlr: 0.08,
        wHoldDurationDeficit: 0,
        wHoldAbsence: 0,
        wVadRecitation: 0.4,
        wVadNonSpeech: -2.5,
        wSignalQuality: 1.5,
        wVerifierEditRatio: 1.2,
        wDeclaredBonus: 0.25,
        confirmThreshold: 0.98411,
        uncertainThreshold: 0.54126,
        minSignalQuality: 0.3
      },
      madd_natural: {
        bias: -2.50182,
        wVerifierLlr: 0.42891,
        wStreamLlr: 0.04468,
        wHoldDurationDeficit: 1.31879,
        wHoldAbsence: 1.66513,
        wVadRecitation: 0.16895,
        wVadNonSpeech: -64e-5,
        wSignalQuality: 572e-5,
        wVerifierEditRatio: 1.25663,
        wDeclaredBonus: 0.10148,
        confirmThreshold: 0.76733,
        uncertainThreshold: 0.42203,
        minSignalQuality: 0.3
      },
      long_vowel: {
        bias: -0.90227,
        wVerifierLlr: 0.05765,
        wStreamLlr: 0.26213,
        wHoldDurationDeficit: 0,
        wHoldAbsence: 0,
        wVadRecitation: 0,
        wVadNonSpeech: -3e-5,
        wSignalQuality: 0.13764,
        wVerifierEditRatio: -0.1436,
        wDeclaredBonus: 0,
        confirmThreshold: 0.84604,
        uncertainThreshold: 0.46532,
        minSignalQuality: 0.3
      },
      shadda: {
        bias: -3.8,
        wVerifierLlr: 0.15,
        wStreamLlr: 0.05,
        wHoldDurationDeficit: 2.6,
        wHoldAbsence: 3.2,
        wVadRecitation: 0.3,
        wVadNonSpeech: -2.5,
        wSignalQuality: 1.4,
        wVerifierEditRatio: 0,
        wDeclaredBonus: 0.2,
        confirmThreshold: 0.86606,
        uncertainThreshold: 0.47633,
        minSignalQuality: 0.32
      },
      ghunna: {
        bias: -3.8,
        wVerifierLlr: 0.15,
        wStreamLlr: 0.05,
        wHoldDurationDeficit: 2.6,
        wHoldAbsence: 3.2,
        wVadRecitation: 0.3,
        wVadNonSpeech: -2.5,
        wSignalQuality: 1.4,
        wVerifierEditRatio: 0,
        wDeclaredBonus: 0.2,
        confirmThreshold: 0.95753,
        uncertainThreshold: 0.52664,
        minSignalQuality: 0.32
      },
      tafkheem: {
        bias: -4.1,
        wVerifierLlr: 0.55,
        wStreamLlr: 0.08,
        wHoldDurationDeficit: 0,
        wHoldAbsence: 0,
        wVadRecitation: 0.4,
        wVadNonSpeech: -2.5,
        wSignalQuality: 1.5,
        wVerifierEditRatio: 1.2,
        wDeclaredBonus: 0.25,
        confirmThreshold: 0.78,
        uncertainThreshold: 0.429,
        minSignalQuality: 0.3
      },
      qalqalah: {
        bias: -4.1,
        wVerifierLlr: 0.55,
        wStreamLlr: 0.08,
        wHoldDurationDeficit: 0,
        wHoldAbsence: 0,
        wVadRecitation: 0.4,
        wVadNonSpeech: -2.5,
        wSignalQuality: 1.5,
        wVerifierEditRatio: 1.2,
        wDeclaredBonus: 0.25,
        confirmThreshold: 0.78,
        uncertainThreshold: 0.429,
        minSignalQuality: 0.3
      }
    }
  }
};

// node_modules/@tilawa/core/dist/registry.js
var MODEL_REGISTRY = models_v6_default;

// node_modules/@tilawa/core/dist/errors.js
var SessionEndedError = class extends Error {
  name = "SessionEndedError";
  constructor(message = "The session has ended") {
    super(message);
  }
}, TilawaLoadError = class extends Error {
  stage;
  cause;
  name = "TilawaLoadError";
  constructor(stage, cause) {
    super(`Could not load the ${stage}: ${cause instanceof Error ? cause.message : String(cause)}`, { cause }), this.stage = stage, this.cause = cause;
  }
}, MicrophoneError = class extends Error {
  reason;
  name = "MicrophoneError";
  constructor(reason, message, options) {
    super(message, options), this.reason = reason;
  }
};
function abortError(signal) {
  return signal?.reason instanceof Error ? signal.reason : typeof DOMException == "function" ? new DOMException("The operation was aborted", "AbortError") : Object.assign(new Error("The operation was aborted"), { name: "AbortError" });
}
var isAbortError = (e) => e instanceof Error && e.name === "AbortError";

// node_modules/@tilawa/core/dist/engine/phrases-v1.json
var phrases_v1_default = {
  version: "phrases-v1",
  profile: {
    rewaya: "hafs",
    madd_monfasel_len: 4,
    madd_mottasel_len: 4,
    madd_mottasel_waqf: 4,
    madd_aared_len: 2
  },
  phrases: [
    {
      name: "istiadha",
      text: "\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0671\u0644\u0644\u0651\u064E\u0647\u0650 \u0645\u0650\u0646\u064E \u0671\u0644\u0634\u0651\u064E\u064A\u0652\u0637\u064E\u0640\u0670\u0646\u0650 \u0671\u0644\u0631\u0651\u064E\u062C\u0650\u064A\u0645\u0650",
      p: "\u0621\u064E\u0639\u064F\u06E5\u06E5\u0630\u064F\u0628\u0650\u0644\u0644\u064E\u0627\u0627\u0647\u0650\u0645\u0650\u0646\u064E\u0634\u0634\u064E\u064A\u0637\u064E\u0627\u0627\u0646\u0650\u0631\u0631\u064E\u062C\u0650\u06E6\u06E6\u0645"
    },
    {
      name: "takbir",
      text: "\u0671\u0644\u0644\u0651\u064E\u0647\u064F \u0623\u064E\u0643\u0652\u0628\u064E\u0631\u064F",
      p: "\u0621\u064E\u0644\u0644\u064E\u0627\u0627\u0647\u064F\u0621\u064E\u0643\u0628\u064E\u0631"
    },
    {
      name: "tasmi",
      text: "\u0633\u064E\u0645\u0650\u0639\u064E \u0671\u0644\u0644\u0651\u064E\u0647\u064F \u0644\u0650\u0645\u064E\u0646\u0652 \u062D\u064E\u0645\u0650\u062F\u064E\u0647\u064F\u06E5",
      p: "\u0633\u064E\u0645\u0650\u0639\u064E\u0644\u0644\u064E\u0627\u0627\u0647\u064F\u0644\u0650\u0645\u064E\u0646\u062D\u064E\u0645\u0650\u062F\u064E\u0647"
    },
    {
      name: "tahmid",
      text: "\u0631\u064E\u0628\u0651\u064E\u0646\u064E\u0627 \u0648\u064E\u0644\u064E\u0643\u064E \u0671\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F",
      p: "\u0631\u064E\u0628\u0628\u064E\u0646\u064E\u0627\u0627\u0648\u064E\u0644\u064E\u0643\u064E\u0644\u062D\u064E\u0645\u062F\u0687"
    },
    {
      name: "ruku",
      text: "\u0633\u064F\u0628\u0652\u062D\u064E\u0640\u0670\u0646\u064E \u0631\u064E\u0628\u0651\u0650\u0649\u064E \u0671\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u0650",
      p: "\u0633\u064F\u0628\u0687\u062D\u064E\u0627\u0627\u0646\u064E\u0631\u064E\u0628\u0628\u0650\u064A\u064E\u0644\u0639\u064E\u0638\u0650\u06E6\u06E6\u0645"
    },
    {
      name: "sujud",
      text: "\u0633\u064F\u0628\u0652\u062D\u064E\u0640\u0670\u0646\u064E \u0631\u064E\u0628\u0651\u0650\u0649\u064E \u0671\u0644\u0652\u0623\u064E\u0639\u0652\u0644\u064E\u0649\u0670",
      p: "\u0633\u064F\u0628\u0687\u062D\u064E\u0627\u0627\u0646\u064E\u0631\u064E\u0628\u0628\u0650\u064A\u064E\u0644\u0621\u064E\u0639\u0644\u064E\u0627\u0627"
    },
    {
      name: "taslim",
      text: "\u0671\u0644\u0633\u0651\u064E\u0644\u064E\u0640\u0670\u0645\u064F \u0639\u064E\u0644\u064E\u064A\u0652\u0643\u064F\u0645\u0652 \u0648\u064E\u0631\u064E\u062D\u0652\u0645\u064E\u0629\u064F \u0671\u0644\u0644\u0651\u064E\u0647\u0650",
      p: "\u0621\u064E\u0633\u0633\u064E\u0644\u064E\u0627\u0627\u0645\u064F\u0639\u064E\u0644\u064E\u064A\u0643\u064F\u0645\u0648\u064E\u0631\u064E\u062D\u0645\u064E\u062A\u064F\u0644\u0644\u064E\u0627\u0627\u0647"
    },
    {
      name: "amin",
      text: "\u0621\u064E\u0627\u0645\u0650\u064A\u0646\u064E",
      p: "\u0621\u064E\u0627\u0627\u0645\u0650\u06E6\u06E6\u0646"
    }
  ]
};

// node_modules/@tilawa/core/dist/defaults.js
var REFERENCES = Object.freeze({
  "tilawa-hafs-v6-45": Object.freeze({
    version: "ref-v6-45",
    path: "reference/ref-v6-45.json",
    bytes: 2274422,
    sha256: "09d628ac59dde4dd5f2c6cb159a3019f1ac95761c012d2eea347991aadc8ee08"
  })
}), REFERENCE = REFERENCES["tilawa-hafs-v6-45"], DEFAULTS = Object.freeze({
  /** Models at `models/<id>/<version>/...`, reference at `reference/ref-v6-45.json`, ORT wasm at `runtime/ort/<ortVersion>/`. */
  assetBase: "https://tilawa.dev/v6/",
  tier: "lite",
  /** Cache API cache (web) holding model, verifier and reference bytes. */
  cacheName: "tilawa-models-v6",
  /** `listen()` gates audio with the VAD only when asked. */
  vad: !1,
  policy: Object.freeze({
    countSelfCorrections: !1,
    confirm: Object.freeze({ after: "delay", ms: 2500 }),
    minConfidence: 0.6
  })
});

// node_modules/@tilawa/core/dist/util.js
function uuid() {
  let c = globalThis.crypto;
  if (typeof c?.randomUUID == "function")
    try {
      return c.randomUUID();
    } catch {
    }
  let b = new Uint8Array(16);
  if (typeof c?.getRandomValues == "function")
    c.getRandomValues(b);
  else
    for (let i = 0; i < 16; i++)
      b[i] = Math.floor(Math.random() * 256);
  b[6] = b[6] & 15 | 64, b[8] = b[8] & 63 | 128;
  let h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
async function sha256Hex(bytes) {
  let subtle = globalThis.crypto?.subtle;
  if (!subtle)
    return null;
  let d = new Uint8Array(await subtle.digest("SHA-256", bytes));
  return Array.from(d, (x) => x.toString(16).padStart(2, "0")).join("");
}

// node_modules/@tilawa/core/dist/version.js
var SDK_VERSION = "3.1.0";

// node_modules/@tilawa/core/dist/session.js
var internals = /* @__PURE__ */ new WeakMap();
function resolvePolicy(p = {}, frameMs) {
  return {
    countSelfCorrections: p.countSelfCorrections ?? DEFAULTS.policy.countSelfCorrections,
    confirm: p.confirm ? { ...p.confirm } : { ...DEFAULTS.policy.confirm },
    minConfidence: p.minConfidence ?? DEFAULTS.policy.minConfidence,
    evidenceMs: p.evidenceMs ?? frameMs
  };
}
function createAudioQueue() {
  let audioJobs = [], drainingAudio = !1;
  return (work) => new Promise((resolve, reject) => {
    audioJobs.push(async () => {
      try {
        resolve(await work());
      } catch (e) {
        reject(e);
      }
    }), !drainingAudio && (drainingAudio = !0, (async () => {
      for (; audioJobs.length; )
        await audioJobs.shift()();
      drainingAudio = !1;
    })());
  });
}
function createQueuedEngine(options, runAudio2) {
  let inner = createEngine(options), { model } = options, info = options.info ?? {}, backend = info.backend ?? model.backend.name, modelSha256 = info.modelSha256 ?? model.manifest.sha256, caps = null, capsOf = (s) => caps ??= {
    ...s.capabilities,
    sdkVersion: SDK_VERSION,
    ...info.modelRelease && { modelRelease: info.modelRelease },
    ...modelSha256 && { modelSha256 },
    ...info.tier && { tier: info.tier },
    ...backend && { backend }
  }, frameMs = model.manifest.frameMs, rate = model.manifest.sampleRate;
  return {
    get capabilities() {
      return caps ?? capsOf(inner.startFreeRecitation());
    },
    startMemorization(passage, policy) {
      let s = inner.startMemorization(passage, policy), p = s.passage, declared = {
        surah: p.from.surah,
        fromAyah: p.from.ayah,
        ...p.to.surah !== p.from.surah ? { toSurah: p.to.surah } : {},
        toAyah: p.to.ayah,
        from: p.from,
        to: p.to
      };
      return wrap(s, declared, resolvePolicy(policy, frameMs), capsOf(s), rate, runAudio2);
    },
    startFreeRecitation(policy) {
      let s = inner.startFreeRecitation(policy);
      return wrap(s, null, resolvePolicy(policy, frameMs), capsOf(s), rate, runAudio2);
    }
  };
}
var raise = (e) => queueMicrotask(() => {
  throw e;
});
function wrap(research, passage, policy, capabilities2, rate, runAudio2) {
  let inner = research, state = "active", failed = !1, vad = !1, startedAt = null, delivered = 0, subscribers = /* @__PURE__ */ new Set(), taps = /* @__PURE__ */ new Set(), closers = [], jobs = [], running = !1, scheduled = !1, idlers = [], ending = null, onFail = () => {
  }, attached = !1;
  research.subscribe((e) => {
    if (attached)
      for (let s of [...subscribers])
        try {
          s(e);
        } catch (err) {
          raise(err);
        }
  }), attached = !0;
  let resampler = null, tapIn = (samples, sampleRate) => {
    let pcm = samples;
    sampleRate !== rate && ((!resampler || resampler.from !== sampleRate) && (resampler = new Resampler(sampleRate, rate)), pcm = resampler.push(samples)), deliver(pcm);
  }, deliver = (pcm) => {
    let startMs = delivered * 1e3 / rate;
    if (delivered += pcm.length, !taps.size || !pcm.length)
      return;
    let copy = Float32Array.from(pcm);
    for (let t of [...taps])
      try {
        t(copy, startMs);
      } catch (err) {
        raise(err);
      }
  }, close = () => {
    for (let f of closers.splice(0))
      f();
  }, pump = () => {
    running || scheduled || !jobs.length || (scheduled = !0, runAudio2(async () => {
      scheduled = !1;
      let job = jobs.shift();
      if (job) {
        running = !0;
        try {
          job.resolve(await job.run());
        } catch (e) {
          job.reject(e);
        }
        if (running = !1, jobs.length)
          pump();
        else
          for (let f of idlers.splice(0))
            f();
      }
    }));
  }, enqueue = (run) => new Promise((resolve, reject) => {
    jobs.push({ run, resolve, reject }), pump();
  }), ended = (why) => new SessionEndedError(why), session = {
    id: uuid(),
    mode: research.mode,
    passage,
    policy: Object.freeze(policy),
    capabilities: capabilities2,
    get state() {
      return state;
    },
    get startedAt() {
      return startedAt;
    },
    get vad() {
      return vad;
    },
    now: () => delivered * 1e3 / rate,
    subscribe(fn2) {
      return state === "disposed" ? () => {
      } : (subscribers.add(fn2), fn2(capabilities2), () => {
        subscribers.delete(fn2);
      });
    },
    onAudio(fn2) {
      return state === "disposed" ? () => {
      } : (taps.add(fn2), () => {
        taps.delete(fn2);
      });
    },
    pushAudio(samples, sampleRate) {
      return state !== "active" ? Promise.reject(ended(`pushAudio after the session ${state === "disposed" ? "was disposed" : "ended"}`)) : !Number.isFinite(sampleRate) || sampleRate <= 0 ? Promise.reject(new RangeError(`sampleRate must be a finite number above 0, got ${sampleRate}`)) : (startedAt === null && samples.length && (startedAt = (/* @__PURE__ */ new Date()).toISOString()), enqueue(async () => {
        let active = inner;
        if (failed || !active)
          throw ended("The session ended after an earlier inference failure");
        tapIn(samples, sampleRate);
        try {
          return await active.pushAudio(samples, sampleRate);
        } catch (e) {
          throw failed = !0, state !== "disposed" && (state = "ended"), onFail(e), close(), e;
        }
      }));
    },
    end() {
      return ending || (state === "disposed" ? Promise.reject(ended("end() after the session was disposed")) : state === "ended" ? ending = Promise.resolve([]) : (state = "ending", ending = enqueue(async () => {
        let active = inner;
        if (failed || !active)
          return [];
        resampler && deliver(resampler.flush());
        try {
          return await active.end();
        } catch (e) {
          throw onFail(e), e;
        }
      }), ending.then(() => {
        state !== "disposed" && (state = "ended"), close();
      }, () => {
        state !== "disposed" && (state = "ended"), close();
      }), ending));
    },
    dispose() {
      if (state !== "disposed") {
        state = "disposed", subscribers.clear(), taps.clear();
        for (let job of jobs.splice(0))
          job.reject(ended("The session was disposed"));
        if (!running)
          for (let f of idlers.splice(0))
            f();
        inner = null, close();
      }
    },
    pushEvidence(e) {
      if (state !== "active" || !inner)
        throw ended("pushEvidence after the session ended");
      return inner.pushEvidence(e);
    },
    endEvidence() {
      if (state !== "active" || !inner)
        throw ended("endEvidence after the session ended");
      let events = inner.endEvidence();
      return state = "ended", ending = Promise.resolve(events), close(), events;
    },
    idle: () => running || jobs.length ? new Promise((r) => {
      idlers.push(r);
    }) : Promise.resolve(),
    onEnded(fn2) {
      if (state === "ended" || state === "disposed")
        return fn2(), () => {
        };
      let on2 = !0;
      return closers.push(() => on2 && fn2()), () => {
        on2 = !1;
      };
    },
    mistakes: () => inner?.mistakes() ?? [],
    evidence: () => inner?.evidence() ?? []
  };
  return internals.set(session, {
    setVad: (on2) => {
      vad = on2;
    },
    onClose: (fn2) => state === "ended" || state === "disposed" ? fn2() : void closers.push(fn2),
    onFail: (fn2) => {
      onFail = fn2;
    }
  }), session;
}

// node_modules/@tilawa/core/dist/telemetry.js
var TELEMETRY_ENDPOINT = "https://tilawa.dev/api/v1/telemetry", ID_KEY = "tilawa.telemetry.installId", UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/, MAX_EVENTS = 100, OFF = { model: null, send() {
}, error() {
}, close() {
} }, memoryId = null, envOf = () => globalThis.process?.env ?? {};
function createTelemetry(option, defaults) {
  try {
    if (option === !1)
      return OFF;
    let env = envOf();
    if (/^(0|false|off|no)$/i.test(env.TILAWA_TELEMETRY ?? ""))
      return OFF;
    let quiet = !!env.CI || !!env.VITEST || env.NODE_ENV === "test", doFetch = option?.fetch ?? (quiet ? void 0 : globalThis.fetch?.bind(globalThis));
    if (typeof doFetch != "function")
      return OFF;
    let d = defaults();
    return live(doFetch, option?.endpoint ?? TELEMETRY_ENDPOINT, {
      platform: clip(option?.platform || d.platform, 32),
      app: clip(option?.app || d.app, 128) || "unknown",
      store: option?.store ?? d.store
    });
  } catch {
    return OFF;
  }
}
function live(doFetch, endpoint, d) {
  let installId = null, queue = [], soon = !1, flush = () => {
    if (!queue.length)
      return;
    let events = queue;
    queue = [];
    let model = t.model;
    (installId ??= readId(d.store)).then((id) => {
      let payload = { installId: id, app: d.app, platform: d.platform, sdkVersion: SDK_VERSION, model, events };
      return doFetch(endpoint, {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: JSON.stringify(payload),
        keepalive: !0,
        signal: globalThis.AbortSignal?.timeout?.(1e4)
      });
    }).catch(() => {
    });
  }, doc = globalThis.document, onHide = () => doc?.visibilityState === "hidden" && flush();
  doc?.addEventListener?.("visibilitychange", onHide);
  let t = {
    model: null,
    send(event) {
      try {
        queue.length >= MAX_EVENTS && queue.shift(), queue.push(event), soon || (soon = !0, Promise.resolve().then(() => {
          soon = !1, flush();
        }));
      } catch {
      }
    },
    error(e) {
      try {
        t.send({ type: "error", ...describeError(e) });
      } catch {
      }
    },
    close() {
      try {
        doc?.removeEventListener?.("visibilitychange", onHide), flush();
      } catch {
      }
    }
  };
  return t;
}
async function readId(store) {
  if (!store)
    return memoryId ??= uuid();
  try {
    let kept = await store.get(ID_KEY);
    if (kept && UUID.test(kept))
      return kept;
    let id = uuid();
    return await store.set(ID_KEY, id), id;
  } catch {
    return memoryId ??= uuid();
  }
}
var clip = (s, n) => s.length > n ? s.slice(0, n) : s, SCRUB = /([A-Za-z][A-Za-z0-9+.-]*):\/\/([^\s/?#'"`()<>]*)([^\s?#'"`()<>]*)(?:\?[^\s#'"`()<>]*)?(?:#[^\s'"`()<>]*)?|(['"`])((?:file:\/\/)?(?:[A-Za-z]:)?[\\/][^'"`\r\n]*)\4|(^|[\s(=,[@])((?:[A-Za-z]:)?(?:[\\/][^\s\\/()'"`<>]+(?: +[^\s\\/()'"`<>]+)*(?=[\\/]))*[\\/][^\s\\/()'"`<>]*)/g;
function scrubPath(path) {
  let body = path.replace(/^file:\/\/[^/]*/, "").replace(/^[\\/]?[A-Za-z]:/, ""), dirs = body.split(/[\\/]+/).filter(Boolean), last = /[\\/]$/.test(body) ? "" : dirs.pop();
  return dirs.length >= 2 || last === "" ? `\u2026/${last}` : "\u2026";
}
var scrubPaths = (s) => s.replace(SCRUB, (m, scheme, host, urlPath, quote, quoted, lead, path) => {
  if (quote)
    return quote + scrubPath(quoted) + quote;
  if (path !== void 0)
    return /[^\\/:]/.test(path.replace(/^[A-Za-z]:/, "")) ? lead + scrubPath(path) : m;
  if (scheme.toLowerCase() === "file")
    return scrubPath(m);
  let segs = urlPath.split("/").filter(Boolean), last = segs.pop();
  return `${scheme}://${host.replace(/^.*@/, "")}${last === void 0 ? "" : segs.length ? `/\u2026/${last}` : `/${last}`}`;
});
function describeError(e) {
  let err = e instanceof Error ? e : null, detail = e?.stage ?? e?.reason, name = err?.name || typeof e, code = clip(typeof detail == "string" ? `${name}:${detail}` : name, 100), message = clip(scrubPaths(err ? err.message : String(e)), 500), lines = (err?.cause instanceof Error ? err.cause : err)?.stack?.split(`
`).filter((l) => /^\s*at |@/.test(l)).slice(0, 10).map((l) => l.trim()), stack = lines?.length ? clip(scrubPaths(lines.join(`
`)), 2e3) : void 0;
  return stack ? { code, message, stack } : { code, message };
}

// node_modules/@tilawa/core/dist/tilawa.js
var BUNDLED_PHRASES = phrases_v1_default, passThrough = (e) => isAbortError(e) || e instanceof ModelIntegrityError || e instanceof ModelBudgetError || e instanceof TilawaLoadError, asLoadError = (stage, e) => passThrough(e) ? e : new TilawaLoadError(stage, e);
function infoFor(model, registry, fallbacks = []) {
  let t = [registry, MODEL_REGISTRY].flatMap((r) => r.tiers).find((x) => x.id === model.manifest.id && x.sha256 === model.manifest.sha256), vSpec = [registry.verifier, MODEL_REGISTRY.verifier].find((x) => model.verifier && x.id === model.verifier.manifest.id);
  return {
    id: model.manifest.id,
    version: t?.version ?? null,
    sha256: model.manifest.sha256 ?? null,
    tier: t?.tier ?? null,
    backend: model.backend.name,
    fallbacks,
    ...model.verifier ? {
      verifier: {
        id: model.verifier.manifest.id,
        version: vSpec?.version ?? null,
        sha256: vSpec?.sha256 ?? null
      }
    } : { verifier: null }
  };
}
async function createTilawaWith(platform, o) {
  let telemetry = createTelemetry(o.telemetry, () => platform.telemetry?.(o) ?? { platform: "unknown", app: "unknown" });
  try {
    return await load(platform, o, telemetry);
  } catch (e) {
    throw isAbortError(e) || telemetry.error(e), telemetry.close(), e;
  }
}
async function load(platform, o, telemetry) {
  let signal = o.signal;
  if (signal?.aborted)
    throw abortError(signal);
  let assetBase = (o.assetBase ?? DEFAULTS.assetBase).replace(/\/?$/, "/"), tier = o.tier ?? platform.autoTier(), ctx = {
    assetBase,
    registry: withBase(MODEL_REGISTRY, assetBase),
    tier,
    signal,
    fetch: (url) => fetch(url, signal ? { signal } : void 0),
    progress: (stage2, loaded, total, fromCache) => o.onProgress?.({ stage: stage2, loaded, total, fraction: total > 0 ? Math.min(1, loaded / total) : 1, fromCache })
  }, stage = async (name, f) => {
    try {
      return await f();
    } catch (e) {
      throw asLoadError(name, e);
    }
  }, loadReference = (inventory) => o.reference ? Promise.resolve(o.reference) : stage("reference", async () => {
    let ref2 = inventory === void 0 ? void 0 : REFERENCES[inventory];
    if (!ref2)
      throw new Error(`No reference for model inventory ${inventory}`);
    return platform.loadReference(o, ctx, ref2);
  }), expected = o.model?.manifest.inventory ?? ctx.registry.tiers.find((t) => t.tier === ctx.tier)?.manifest.inventory;
  if (o.reference && expected && o.reference.inventory.id !== expected)
    throw new TilawaLoadError("reference", new Error(`The reference is for ${o.reference.inventory.id}, the model for ${expected}`));
  let [m, first] = await Promise.allSettled([
    o.model ? Promise.resolve({ model: o.model, info: infoFor(o.model, ctx.registry) }) : stage("model", () => platform.loadModel(o, ctx)),
    loadReference(expected)
  ]), owned = !o.model && m.status === "fulfilled" ? m.value.model : null, runAudio2 = platform.runAudio ?? createAudioQueue(), release = async () => {
    await owned?.backend.release();
  }, fail = async (e) => {
    throw owned && await runAudio2(release).catch(() => {
    }), e;
  };
  if (m.status === "rejected")
    return fail(m.reason);
  let { model: loadedModel, info: rawInfo } = m.value, model = {
    ...loadedModel,
    ...o.verifier && { verifier: o.verifier },
    ...o.gate && { gate: o.gate }
  }, info = o.verifier ? infoFor(model, ctx.registry, rawInfo.fallbacks) : rawInfo, r = model.manifest.inventory === expected ? first : (await Promise.allSettled([loadReference(model.manifest.inventory)]))[0];
  if (r.status === "rejected")
    return fail(r.reason);
  if (signal?.aborted)
    return fail(abortError(signal));
  let requireVerifier = !o.model, engine;
  try {
    engine = createQueuedEngine({
      reference: loadReferenceIndex(r.value),
      phrases: o.phrases ?? BUNDLED_PHRASES,
      model,
      recordEvidence: o.recordEvidence,
      requireVerifier,
      info: {
        backend: info.backend,
        ...info.tier && { tier: info.tier },
        ...info.version && { modelRelease: info.version },
        ...info.sha256 && { modelSha256: info.sha256 }
      }
    }, runAudio2);
  } catch (e) {
    return fail(new TilawaLoadError("reference", e));
  }
  telemetry.model = { id: info.id, version: info.version };
  let sessions = /* @__PURE__ */ new Set(), disposal, track = (s) => {
    sessions.add(s), telemetry.send({ type: "session_start", mode: s.mode });
    let hooks = internals.get(s);
    return hooks.onFail((e) => telemetry.error(e)), hooks.onClose(() => {
      sessions.delete(s), telemetry.send({ type: "session_end", mode: s.mode, durationMs: Math.round(s.now()) });
    }), s;
  }, live2 = () => {
    if (disposal)
      throw new Error("This Tilawa instance was disposed");
  };
  return {
    startFreeRecitation: (policy) => (live2(), track(engine.startFreeRecitation(policy))),
    startMemorization: (passage, policy) => (live2(), track(engine.startMemorization(passage, policy))),
    listen: (session, options) => platform.listen(session, options).catch((e) => {
      throw e instanceof SessionEndedError || telemetry.error(e), e;
    }),
    get capabilities() {
      return engine.capabilities;
    },
    model: info,
    async dispose() {
      if (disposal)
        return disposal;
      disposal = Promise.resolve().then(() => runAudio2(release));
      for (let s of [...sessions])
        s.dispose();
      return telemetry.close(), disposal;
    }
  };
}
async function fetchReference(ctx, storage, ref2) {
  let key = ref2.path, bytes = await storage.get(key), fromCache = !1;
  if (bytes && bytes.length === ref2.bytes) {
    let cachedDigest = await sha256Hex(bytes);
    (cachedDigest === null || cachedDigest === ref2.sha256) && (fromCache = !0);
  }
  if (!fromCache) {
    bytes && await storage.delete(key);
    let url = ctx.assetBase + ref2.path, res = await ctx.fetch(url);
    if (!res.ok)
      throw new Error(`${res.status} fetching ${url}`);
    if (bytes = await readBody(res, ref2.bytes, (n) => ctx.progress("reference", n, ref2.bytes, !1)), bytes.length !== ref2.bytes)
      throw new ModelIntegrityError(`Truncated ${key}: ${bytes.length} of ${ref2.bytes} bytes`);
    let digest = await sha256Hex(bytes);
    if (digest !== null && digest !== ref2.sha256)
      throw new ModelIntegrityError(`Checksum mismatch for ${key}`);
    await storage.put(key, bytes);
  }
  return ctx.progress("reference", bytes.length, bytes.length, fromCache), JSON.parse(new TextDecoder().decode(bytes));
}
async function readBody(res, total, onProgress) {
  if (!res.body)
    return new Uint8Array(await res.arrayBuffer());
  let parts = [], n = 0, reader = res.body.getReader();
  for (; ; ) {
    let { done, value } = await reader.read();
    if (done)
      break;
    if (parts.push(value), n += value.length, n > total)
      throw new ModelIntegrityError(`Download larger than the expected ${total} bytes`);
    onProgress(n);
  }
  let out = new Uint8Array(n), o = 0;
  for (let p of parts)
    out.set(p, o), o += p.length;
  return out;
}
function holding(entries) {
  return {
    get: async (k) => entries[k] ?? null,
    put: async () => {
    },
    delete: async () => {
    },
    keys: async () => Object.keys(entries)
  };
}
var tierKey = modelKey;

// node_modules/@tilawa/core/dist/web.js
var loadWebModel2 = (o = {}) => runAudio(() => loadWebModel({ ...o, registry: o.registry ?? MODEL_REGISTRY }));
function createTilawa(options = {}) {
  return createTilawaWith(web, options);
}
var defaultStorage = () => typeof caches < "u" ? cacheStorage(DEFAULTS.cacheName) : memoryStorage(), runAudio = createAudioQueue(), web = {
  runAudio,
  autoTier: () => "lite",
  async loadModel(o, ctx) {
    let storage = o.storage ?? defaultStorage(), tierSpec = ctx.registry.tiers.find((t2) => t2.tier === ctx.tier), vSpec = ctx.registry.verifier, totalBytes = (tierSpec?.bytes ?? 0) + vSpec.bytes, streamLoaded = 0, verifierLoaded = 0, emitProgress = (fromCache) => ctx.progress("model", streamLoaded + verifierLoaded, totalBytes, fromCache), fetched = await fetchModel({
      tier: ctx.tier,
      registry: ctx.registry,
      storage,
      fetch: ctx.fetch,
      onProgress: (n) => {
        streamLoaded = n, emitProgress(!1);
      }
    });
    streamLoaded = fetched.bytes.length;
    let vf = await fetchV6Verifier({
      verifier: vSpec,
      storage,
      fetch: ctx.fetch,
      onProgress: (n) => {
        verifierLoaded = n, emitProgress(!1);
      }
    });
    verifierLoaded = vf.bytes.length;
    let allCached = fetched.fromCache && vf.fromCache;
    emitProgress(allCached), ctx.progress("warmup", 0, 1, allCached);
    let version = Y.versions?.web, model = await loadWebModel2({
      tier: ctx.tier,
      registry: ctx.registry,
      storage: holding({
        [tierKey(fetched.tier)]: fetched.bytes,
        [verifierKey(vSpec)]: vf.bytes
      }),
      providers: o.providers ?? ["wasm"],
      threads: o.threads,
      wasmPaths: o.wasmPaths ?? (version ? `${ctx.assetBase}runtime/ort/${version}/` : void 0)
    });
    ctx.progress("warmup", 1, 1, allCached);
    let t = fetched.tier;
    return {
      model,
      info: {
        id: t.id,
        version: t.version,
        sha256: t.sha256,
        tier: t.tier,
        backend: model.backend.name,
        fallbacks: model.fallbacks,
        verifier: { id: vSpec.id, version: vSpec.version, sha256: vSpec.sha256 }
      }
    };
  },
  loadReference: (o, ctx, ref2) => fetchReference(ctx, o.storage ?? defaultStorage(), ref2),
  listen: startMicrophone,
  telemetry: () => ({ platform: "web", app: globalThis.location?.hostname || "web", store: localStore })
}, localStore = {
  get(key) {
    try {
      return globalThis.localStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      globalThis.localStorage?.setItem(key, value);
    } catch {
    }
  }
}, CONSTRAINTS = {
  audio: { channelCount: 1, echoCancellation: !1, noiseSuppression: !1, autoGainControl: !1 }
}, WORKLET = `registerProcessor("tilawa-tap", class extends AudioWorkletProcessor {
  process(inputs) { const c = inputs[0] && inputs[0][0]; if (c) this.port.postMessage(c.slice(0)); return true; }
});`;
function micApi() {
  let nav = globalThis.navigator;
  if (!nav?.mediaDevices?.getUserMedia)
    throw globalThis.isSecureContext === !1 ? new MicrophoneError("insecure-context", "The microphone needs a secure context (https or localhost)") : new MicrophoneError("unavailable", "No microphone API in this environment");
  return nav.mediaDevices;
}
async function startMicrophone(session, o = {}) {
  if (session.state !== "active")
    throw o.prepared?.release(), new SessionEndedError("listen() on a session that has ended");
  let stream, ctx;
  try {
    o.prepared ? (ctx = o.prepared.context, stream = await o.prepared.stream) : (stream = await micApi().getUserMedia(CONSTRAINTS), ctx = new AudioContext()), ctx.state === "suspended" && await ctx.resume().catch(() => {
    });
    let url = URL.createObjectURL(new Blob([WORKLET], { type: "application/javascript" }));
    try {
      await ctx.audioWorklet.addModule(url);
    } finally {
      URL.revokeObjectURL(url);
    }
    if (session.state !== "active")
      throw new SessionEndedError("The session ended during microphone startup");
    return attachMicrophone(ctx, stream, session, o);
  } catch (e) {
    throw o.prepared ? o.prepared.release() : releaseCapture(ctx, stream), e instanceof SessionEndedError ? e : microphoneError(e);
  }
}
function releaseCapture(ctx, stream) {
  stream?.getTracks().forEach((t) => t.stop()), ctx?.close().catch(() => {
  });
}
function attachMicrophone(ctx, stream, session, o) {
  let vadOptions = o.vad === !0 ? {} : o.vad ?? DEFAULTS.vad, onError = o.onError ?? ((e) => {
    e instanceof SessionEndedError || console.error("@tilawa/core: audio push failed", e);
  }), source = ctx.createMediaStreamSource(stream), tap = new AudioWorkletNode(ctx, "tilawa-tap"), resampler = new Resampler(ctx.sampleRate, 16e3), vad = vadOptions === !1 ? null : new Vad(vadOptions), mute = ctx.createGain();
  mute.gain.value = 0, source.connect(tap), tap.connect(mute).connect(ctx.destination);
  let pending = Promise.resolve(), levelAcc = 0, levelN = 0, stopped = !1, stopTracks = () => {
    stopped || (stopped = !0, tap.port.onmessage = null, releaseCapture(ctx, stream));
  };
  tap.port.onmessage = (ev) => {
    if (stopped || session.state !== "active")
      return;
    let raw = ev.data;
    for (let i = 0; i < raw.length; i++)
      levelAcc += raw[i] * raw[i];
    levelN += raw.length, levelN >= ctx.sampleRate / 50 && (o.onLevel?.(10 * Math.log10(levelAcc / levelN + 1e-12)), levelAcc = levelN = 0);
    let pcm = resampler.push(raw), gated = vad ? vad.push(pcm) : pcm;
    gated.length && (pending = session.pushAudio(gated, 16e3).then((events) => events.length && o.onEvents?.(events), onError));
  };
  let hooks = internals.get(session);
  return hooks?.setVad(!!vad), hooks?.onClose(stopTracks), {
    sampleRate: ctx.sampleRate,
    get speaking() {
      return vad?.active ?? !0;
    },
    async stop() {
      if (stopTracks(), await pending, session.state === "disposed")
        return [];
      let events = await session.end();
      return events.length && o.onEvents?.(events), events;
    }
  };
}
function microphoneError(e) {
  if (e instanceof MicrophoneError)
    return e;
  let name = e?.name;
  return name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError" ? new MicrophoneError("denied", "Microphone permission denied", { cause: e }) : new MicrophoneError("unavailable", e?.message || "No microphone found", { cause: e });
}

// src/listen.js
var ready;
function loadEngine(onProgress) {
  return ready ??= createTilawa({
    reference: ref,
    telemetry: !1,
    wasmPaths: new URL("ort/", location.href).href,
    onProgress: (p) => onProgress?.(p)
  }).catch((e) => {
    throw ready = null, e;
  }), ready;
}
var TAP = 'registerProcessor("tap",class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(1024);this.n=0}process(i){const c=i[0]&&i[0][0];if(c){for(const x of c){this.b[this.n++]=x;if(this.n===1024){this.port.postMessage(this.b.slice(0));this.n=0}}}return true}})';
function openMic(deviceId) {
  if (!navigator.mediaDevices?.getUserMedia || !window.AudioWorkletNode) throw new Error("nomic");
  try {
    navigator.audioSession && (navigator.audioSession.type = "play-and-record");
  } catch {
  }
  let ctx = new AudioContext();
  ctx.resume();
  let stream = navigator.mediaDevices.getUserMedia({ audio: { ...deviceId ? { deviceId: { ideal: deviceId } } : {}, channelCount: 1, echoCancellation: !1, noiseSuppression: !1, autoGainControl: !1 } }), mic = { onAudio: null, onLevel: null, closed: !1, rate: ctx.sampleRate, label: "" };
  return mic.ready = (async () => {
    let st = await stream;
    if (mic.closed) return st.getTracks().forEach((t) => t.stop());
    mic.label = st.getAudioTracks()[0]?.label || "Default microphone";
    for (let k of ["ended", "mute"]) st.getAudioTracks()[0]?.addEventListener(k, () => setTimeout(() => {
      let t = st.getAudioTracks()[0];
      !mic.closed && (t.muted || t.readyState === "ended") && mic.onCut?.();
    }, 700));
    let url = URL.createObjectURL(new Blob([TAP], { type: "application/javascript" }));
    await ctx.audioWorklet.addModule(url), URL.revokeObjectURL(url);
    let src = ctx.createMediaStreamSource(st), node = new AudioWorkletNode(ctx, "tap"), mute = ctx.createGain();
    mute.gain.value = 0, src.connect(node).connect(mute).connect(ctx.destination), node.port.onmessage = ({ data }) => {
      if (mic.closed) return;
      let e = 0;
      for (let x of data) e += x * x;
      mic.onLevel?.(Math.sqrt(e / data.length)), mic.onAudio?.(data, ctx.sampleRate);
    }, ctx.state !== "running" && await ctx.resume();
  })(), mic.close = () => {
    if (!mic.closed) {
      mic.closed = !0, stream.then((s) => s.getTracks().forEach((t) => t.stop()), () => {
      }), ctx.close().catch(() => {
      });
      try {
        navigator.audioSession && (navigator.audioSession.type = "playback");
      } catch {
      }
    }
  }, mic;
}
function wav(chunks, rate = 16e3) {
  let n = chunks.reduce((a, c) => a + c.length, 0), b = new DataView(new ArrayBuffer(44)), s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  return s(0, "RIFF"), b.setUint32(4, 36 + n * 2, !0), s(8, "WAVEfmt "), b.setUint32(16, 16, !0), b.setUint16(20, 1, !0), b.setUint16(22, 1, !0), b.setUint32(24, rate, !0), b.setUint32(28, rate * 2, !0), b.setUint16(32, 2, !0), b.setUint16(34, 16, !0), s(36, "data"), b.setUint32(40, n * 2, !0), URL.createObjectURL(new Blob([b.buffer, ...chunks], { type: "audio/wav" }));
}
export {
  loadEngine,
  openMic,
  wav
};
/*! Bundled license information:

onnxruntime-web/dist/ort.wasm.bundle.min.mjs:
  (*!
   * ONNX Runtime Web v1.30.0
   * Copyright (c) Microsoft Corporation. All rights reserved.
   * Licensed under the MIT License.
   *)
*/
