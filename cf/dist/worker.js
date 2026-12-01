// nhatro-api 2.0.0-b2.11 — file gộp để dán vào Cloudflare (Edit code). Sinh bởi: npm run bundle. Không sửa tay.
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// node_modules/@neondatabase/serverless/index.mjs
var Ro = Object.create;
var Ie = Object.defineProperty;
var Lo = Object.getOwnPropertyDescriptor;
var Bo = Object.getOwnPropertyNames;
var Fo = Object.getPrototypeOf;
var Mo = Object.prototype.hasOwnProperty;
var ko = /* @__PURE__ */ __name((r, e, t) => e in r ? Ie(r, e, { enumerable: true, configurable: true, writable: true, value: t }) : r[e] = t, "ko");
var a = /* @__PURE__ */ __name((r, e) => Ie(r, "name", { value: e, configurable: true }), "a");
var K = /* @__PURE__ */ __name((r, e, t) => () => {
  if (t)
    throw t[0];
  try {
    return r && (e = r(r = 0)), e;
  } catch (n) {
    throw t = [n], n;
  }
}, "K");
var T = /* @__PURE__ */ __name((r, e) => () => {
  try {
    return e || r((e = { exports: {} }).exports, e), e.exports;
  } catch (t) {
    throw e = 0, t;
  }
}, "T");
var se = /* @__PURE__ */ __name((r, e) => {
  for (var t in e)
    Ie(r, t, { get: e[t], enumerable: true });
}, "se");
var Dn = /* @__PURE__ */ __name((r, e, t, n) => {
  if (e && typeof e == "object" || typeof e == "function")
    for (let i of Bo(e))
      !Mo.call(r, i) && i !== t && Ie(r, i, { get: () => e[i], enumerable: !(n = Lo(e, i)) || n.enumerable });
  return r;
}, "Dn");
var we = /* @__PURE__ */ __name((r, e, t) => (t = r != null ? Ro(Fo(r)) : {}, Dn(e || !r || !r.__esModule ? Ie(t, "default", { value: r, enumerable: true }) : t, r)), "we");
var O = /* @__PURE__ */ __name((r) => Dn(Ie({}, "__esModule", { value: true }), r), "O");
var E = /* @__PURE__ */ __name((r, e, t) => ko(r, typeof e != "symbol" ? e + "" : e, t), "E");
var Nn = T((lt) => {
  "use strict";
  h();
  lt.byteLength = Uo;
  lt.toByteArray = Qo;
  lt.fromByteArray = Wo;
  var le = [], X = [], Oo = typeof Uint8Array < "u" ? Uint8Array : Array, qt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for (Ae = 0, Qn = qt.length; Ae < Qn; ++Ae)
    le[Ae] = qt[Ae], X[qt.charCodeAt(Ae)] = Ae;
  var Ae, Qn;
  X[45] = 62;
  X[95] = 63;
  function qn(r) {
    var e = r.length;
    if (e % 4 > 0)
      throw new Error("Invalid string. Length must be a multiple of 4");
    var t = r.indexOf("=");
    t === -1 && (t = e);
    var n = t === e ? 0 : 4 - t % 4;
    return [t, n];
  }
  __name(qn, "qn");
  a(qn, "getLens");
  function Uo(r) {
    var e = qn(r), t = e[0], n = e[1];
    return (t + n) * 3 / 4 - n;
  }
  __name(Uo, "Uo");
  a(Uo, "byteLength");
  function Do(r, e, t) {
    return (e + t) * 3 / 4 - t;
  }
  __name(Do, "Do");
  a(Do, "_byteLength");
  function Qo(r) {
    var e, t = qn(r), n = t[0], i = t[1], s = new Oo(Do(r, n, i)), o = 0, u = i > 0 ? n - 4 : n, c;
    for (c = 0; c < u; c += 4)
      e = X[r.charCodeAt(c)] << 18 | X[r.charCodeAt(c + 1)] << 12 | X[r.charCodeAt(c + 2)] << 6 | X[r.charCodeAt(
        c + 3
      )], s[o++] = e >> 16 & 255, s[o++] = e >> 8 & 255, s[o++] = e & 255;
    return i === 2 && (e = X[r.charCodeAt(c)] << 2 | X[r.charCodeAt(
      c + 1
    )] >> 4, s[o++] = e & 255), i === 1 && (e = X[r.charCodeAt(c)] << 10 | X[r.charCodeAt(c + 1)] << 4 | X[r.charCodeAt(c + 2)] >> 2, s[o++] = e >> 8 & 255, s[o++] = e & 255), s;
  }
  __name(Qo, "Qo");
  a(Qo, "toByteArray");
  function qo(r) {
    return le[r >> 18 & 63] + le[r >> 12 & 63] + le[r >> 6 & 63] + le[r & 63];
  }
  __name(qo, "qo");
  a(qo, "tripletToBase64");
  function No(r, e, t) {
    for (var n, i = [], s = e; s < t; s += 3)
      n = (r[s] << 16 & 16711680) + (r[s + 1] << 8 & 65280) + (r[s + 2] & 255), i.push(qo(n));
    return i.join("");
  }
  __name(No, "No");
  a(No, "encodeChunk");
  function Wo(r) {
    for (var e, t = r.length, n = t % 3, i = [], s = 16383, o = 0, u = t - n; o < u; o += s)
      i.push(No(r, o, o + s > u ? u : o + s));
    return n === 1 ? (e = r[t - 1], i.push(le[e >> 2] + le[e << 4 & 63] + "==")) : n === 2 && (e = (r[t - 2] << 8) + r[t - 1], i.push(le[e >> 10] + le[e >> 4 & 63] + le[e << 2 & 63] + "=")), i.join("");
  }
  __name(Wo, "Wo");
  a(Wo, "fromByteArray");
});
var Wn = T((Nt) => {
  h();
  Nt.read = function(r, e, t, n, i) {
    var s, o, u = i * 8 - n - 1, c = (1 << u) - 1, l = c >> 1, f = -7, m = t ? i - 1 : 0, g = t ? -1 : 1, w = r[e + m];
    for (m += g, s = w & (1 << -f) - 1, w >>= -f, f += u; f > 0; s = s * 256 + r[e + m], m += g, f -= 8)
      ;
    for (o = s & (1 << -f) - 1, s >>= -f, f += n; f > 0; o = o * 256 + r[e + m], m += g, f -= 8)
      ;
    if (s === 0)
      s = 1 - l;
    else {
      if (s === c)
        return o ? NaN : (w ? -1 : 1) * (1 / 0);
      o = o + Math.pow(2, n), s = s - l;
    }
    return (w ? -1 : 1) * o * Math.pow(2, s - n);
  };
  Nt.write = function(r, e, t, n, i, s) {
    var o, u, c, l = s * 8 - i - 1, f = (1 << l) - 1, m = f >> 1, g = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, w = n ? 0 : s - 1, S = n ? 1 : -1, k = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (u = isNaN(e) ? 1 : 0, o = f) : (o = Math.floor(Math.log(e) / Math.LN2), e * (c = Math.pow(2, -o)) < 1 && (o--, c *= 2), o + m >= 1 ? e += g / c : e += g * Math.pow(2, 1 - m), e * c >= 2 && (o++, c /= 2), o + m >= f ? (u = 0, o = f) : o + m >= 1 ? (u = (e * c - 1) * Math.pow(2, i), o = o + m) : (u = e * Math.pow(2, m - 1) * Math.pow(2, i), o = 0)); i >= 8; r[t + w] = u & 255, w += S, u /= 256, i -= 8)
      ;
    for (o = o << i | u, l += i; l > 0; r[t + w] = o & 255, w += S, o /= 256, l -= 8)
      ;
    r[t + w - S] |= k * 128;
  };
});
var si = T((Be) => {
  "use strict";
  h();
  var Wt = Nn(), Re = Wn(), Hn = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
  Be.Buffer = p;
  Be.SlowBuffer = Vo;
  Be.INSPECT_MAX_BYTES = 50;
  var ft = 2147483647;
  Be.kMaxLength = ft;
  p.TYPED_ARRAY_SUPPORT = Ho();
  !p.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function Ho() {
    try {
      let r = new Uint8Array(1), e = { foo: a(function() {
        return 42;
      }, "foo") };
      return Object.setPrototypeOf(e, Uint8Array.prototype), Object.setPrototypeOf(r, e), r.foo() === 42;
    } catch {
      return false;
    }
  }
  __name(Ho, "Ho");
  a(Ho, "typedArraySupport");
  Object.defineProperty(p.prototype, "parent", { enumerable: true, get: a(function() {
    if (p.isBuffer(this))
      return this.buffer;
  }, "get") });
  Object.defineProperty(p.prototype, "offset", { enumerable: true, get: a(function() {
    if (p.isBuffer(
      this
    ))
      return this.byteOffset;
  }, "get") });
  function pe(r) {
    if (r > ft)
      throw new RangeError('The value "' + r + '" is invalid for option "size"');
    let e = new Uint8Array(r);
    return Object.setPrototypeOf(e, p.prototype), e;
  }
  __name(pe, "pe");
  a(pe, "createBuffer");
  function p(r, e, t) {
    if (typeof r == "number") {
      if (typeof e == "string")
        throw new TypeError(
          'The "string" argument must be of type string. Received type number'
        );
      return Gt(r);
    }
    return Kn(r, e, t);
  }
  __name(p, "p");
  a(p, "Buffer");
  p.poolSize = 8192;
  function Kn(r, e, t) {
    if (typeof r == "string")
      return $o(r, e);
    if (ArrayBuffer.isView(r))
      return Go(r);
    if (r == null)
      throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
    if (fe(r, ArrayBuffer) || r && fe(r.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (fe(r, SharedArrayBuffer) || r && fe(
      r.buffer,
      SharedArrayBuffer
    )))
      return jt(r, e, t);
    if (typeof r == "number")
      throw new TypeError('The "value" argument must not be of type number. Received type number');
    let n = r.valueOf && r.valueOf();
    if (n != null && n !== r)
      return p.from(n, e, t);
    let i = Ko(r);
    if (i)
      return i;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof r[Symbol.toPrimitive] == "function")
      return p.from(r[Symbol.toPrimitive]("string"), e, t);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
  }
  __name(Kn, "Kn");
  a(Kn, "from");
  p.from = function(r, e, t) {
    return Kn(r, e, t);
  };
  Object.setPrototypeOf(
    p.prototype,
    Uint8Array.prototype
  );
  Object.setPrototypeOf(p, Uint8Array);
  function Vn(r) {
    if (typeof r != "number")
      throw new TypeError(
        '"size" argument must be of type number'
      );
    if (r < 0)
      throw new RangeError('The value "' + r + '" is invalid for option "size"');
  }
  __name(Vn, "Vn");
  a(Vn, "assertSize");
  function jo(r, e, t) {
    return Vn(r), r <= 0 ? pe(r) : e !== void 0 ? typeof t == "string" ? pe(r).fill(e, t) : pe(r).fill(e) : pe(r);
  }
  __name(jo, "jo");
  a(jo, "alloc");
  p.alloc = function(r, e, t) {
    return jo(r, e, t);
  };
  function Gt(r) {
    return Vn(r), pe(r < 0 ? 0 : Kt(r) | 0);
  }
  __name(Gt, "Gt");
  a(Gt, "allocUnsafe");
  p.allocUnsafe = function(r) {
    return Gt(
      r
    );
  };
  p.allocUnsafeSlow = function(r) {
    return Gt(r);
  };
  function $o(r, e) {
    if ((typeof e != "string" || e === "") && (e = "utf8"), !p.isEncoding(e))
      throw new TypeError("Unknown encoding: " + e);
    let t = zn(r, e) | 0, n = pe(t), i = n.write(
      r,
      e
    );
    return i !== t && (n = n.slice(0, i)), n;
  }
  __name($o, "$o");
  a($o, "fromString");
  function Ht(r) {
    let e = r.length < 0 ? 0 : Kt(r.length) | 0, t = pe(e);
    for (let n = 0; n < e; n += 1)
      t[n] = r[n] & 255;
    return t;
  }
  __name(Ht, "Ht");
  a(Ht, "fromArrayLike");
  function Go(r) {
    if (fe(r, Uint8Array)) {
      let e = new Uint8Array(r);
      return jt(e.buffer, e.byteOffset, e.byteLength);
    }
    return Ht(r);
  }
  __name(Go, "Go");
  a(Go, "fromArrayView");
  function jt(r, e, t) {
    if (e < 0 || r.byteLength < e)
      throw new RangeError('"offset" is outside of buffer bounds');
    if (r.byteLength < e + (t || 0))
      throw new RangeError('"length" is outside of buffer bounds');
    let n;
    return e === void 0 && t === void 0 ? n = new Uint8Array(r) : t === void 0 ? n = new Uint8Array(r, e) : n = new Uint8Array(
      r,
      e,
      t
    ), Object.setPrototypeOf(n, p.prototype), n;
  }
  __name(jt, "jt");
  a(jt, "fromArrayBuffer");
  function Ko(r) {
    if (p.isBuffer(r)) {
      let e = Kt(r.length) | 0, t = pe(e);
      return t.length === 0 || r.copy(t, 0, 0, e), t;
    }
    if (r.length !== void 0)
      return typeof r.length != "number" || zt(r.length) ? pe(0) : Ht(r);
    if (r.type === "Buffer" && Array.isArray(r.data))
      return Ht(r.data);
  }
  __name(Ko, "Ko");
  a(Ko, "fromObject");
  function Kt(r) {
    if (r >= ft)
      throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + ft.toString(16) + " bytes");
    return r | 0;
  }
  __name(Kt, "Kt");
  a(Kt, "checked");
  function Vo(r) {
    return +r != r && (r = 0), p.alloc(+r);
  }
  __name(Vo, "Vo");
  a(Vo, "SlowBuffer");
  p.isBuffer = a(function(e) {
    return e != null && e._isBuffer === true && e !== p.prototype;
  }, "isBuffer");
  p.compare = a(function(e, t) {
    if (fe(e, Uint8Array) && (e = p.from(e, e.offset, e.byteLength)), fe(t, Uint8Array) && (t = p.from(t, t.offset, t.byteLength)), !p.isBuffer(e) || !p.isBuffer(t))
      throw new TypeError(
        'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
      );
    if (e === t)
      return 0;
    let n = e.length, i = t.length;
    for (let s = 0, o = Math.min(n, i); s < o; ++s)
      if (e[s] !== t[s]) {
        n = e[s], i = t[s];
        break;
      }
    return n < i ? -1 : i < n ? 1 : 0;
  }, "compare");
  p.isEncoding = a(function(e) {
    switch (String(e).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return true;
      default:
        return false;
    }
  }, "isEncoding");
  p.concat = a(function(e, t) {
    if (!Array.isArray(e))
      throw new TypeError(
        '"list" argument must be an Array of Buffers'
      );
    if (e.length === 0)
      return p.alloc(0);
    let n;
    if (t === void 0)
      for (t = 0, n = 0; n < e.length; ++n)
        t += e[n].length;
    let i = p.allocUnsafe(t), s = 0;
    for (n = 0; n < e.length; ++n) {
      let o = e[n];
      if (fe(o, Uint8Array))
        s + o.length > i.length ? (p.isBuffer(o) || (o = p.from(o)), o.copy(i, s)) : Uint8Array.prototype.set.call(i, o, s);
      else if (p.isBuffer(o))
        o.copy(i, s);
      else
        throw new TypeError('"list" argument must be an Array of Buffers');
      s += o.length;
    }
    return i;
  }, "concat");
  function zn(r, e) {
    if (p.isBuffer(r))
      return r.length;
    if (ArrayBuffer.isView(r) || fe(r, ArrayBuffer))
      return r.byteLength;
    if (typeof r != "string")
      throw new TypeError(
        'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof r
      );
    let t = r.length, n = arguments.length > 2 && arguments[2] === true;
    if (!n && t === 0)
      return 0;
    let i = false;
    for (; ; )
      switch (e) {
        case "ascii":
        case "latin1":
        case "binary":
          return t;
        case "utf8":
        case "utf-8":
          return $t(r).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return t * 2;
        case "hex":
          return t >>> 1;
        case "base64":
          return ii(r).length;
        default:
          if (i)
            return n ? -1 : $t(r).length;
          e = ("" + e).toLowerCase(), i = true;
      }
  }
  __name(zn, "zn");
  a(zn, "byteLength");
  p.byteLength = zn;
  function zo(r, e, t) {
    let n = false;
    if ((e === void 0 || e < 0) && (e = 0), e > this.length || ((t === void 0 || t > this.length) && (t = this.length), t <= 0) || (t >>>= 0, e >>>= 0, t <= e))
      return "";
    for (r || (r = "utf8"); ; )
      switch (r) {
        case "hex":
          return sa(this, e, t);
        case "utf8":
        case "utf-8":
          return Zn(this, e, t);
        case "ascii":
          return na(this, e, t);
        case "latin1":
        case "binary":
          return ia(
            this,
            e,
            t
          );
        case "base64":
          return ta(this, e, t);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return oa(
            this,
            e,
            t
          );
        default:
          if (n)
            throw new TypeError("Unknown encoding: " + r);
          r = (r + "").toLowerCase(), n = true;
      }
  }
  __name(zo, "zo");
  a(
    zo,
    "slowToString"
  );
  p.prototype._isBuffer = true;
  function Ce(r, e, t) {
    let n = r[e];
    r[e] = r[t], r[t] = n;
  }
  __name(Ce, "Ce");
  a(Ce, "swap");
  p.prototype.swap16 = a(function() {
    let e = this.length;
    if (e % 2 !== 0)
      throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (let t = 0; t < e; t += 2)
      Ce(this, t, t + 1);
    return this;
  }, "swap16");
  p.prototype.swap32 = a(function() {
    let e = this.length;
    if (e % 4 !== 0)
      throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (let t = 0; t < e; t += 4)
      Ce(this, t, t + 3), Ce(this, t + 1, t + 2);
    return this;
  }, "swap32");
  p.prototype.swap64 = a(
    function() {
      let e = this.length;
      if (e % 8 !== 0)
        throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (let t = 0; t < e; t += 8)
        Ce(this, t, t + 7), Ce(this, t + 1, t + 6), Ce(this, t + 2, t + 5), Ce(this, t + 3, t + 4);
      return this;
    },
    "swap64"
  );
  p.prototype.toString = a(function() {
    let e = this.length;
    return e === 0 ? "" : arguments.length === 0 ? Zn(
      this,
      0,
      e
    ) : zo.apply(this, arguments);
  }, "toString");
  p.prototype.toLocaleString = p.prototype.toString;
  p.prototype.equals = a(function(e) {
    if (!p.isBuffer(e))
      throw new TypeError("Argument must be a Buffer");
    return this === e ? true : p.compare(this, e) === 0;
  }, "equals");
  p.prototype.inspect = a(function() {
    let e = "", t = Be.INSPECT_MAX_BYTES;
    return e = this.toString("hex", 0, t).replace(/(.{2})/g, "$1 ").trim(), this.length > t && (e += " ... "), "<Buffer " + e + ">";
  }, "inspect");
  Hn && (p.prototype[Hn] = p.prototype.inspect);
  p.prototype.compare = a(function(e, t, n, i, s) {
    if (fe(e, Uint8Array) && (e = p.from(e, e.offset, e.byteLength)), !p.isBuffer(e))
      throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e);
    if (t === void 0 && (t = 0), n === void 0 && (n = e ? e.length : 0), i === void 0 && (i = 0), s === void 0 && (s = this.length), t < 0 || n > e.length || i < 0 || s > this.length)
      throw new RangeError("out of range index");
    if (i >= s && t >= n)
      return 0;
    if (i >= s)
      return -1;
    if (t >= n)
      return 1;
    if (t >>>= 0, n >>>= 0, i >>>= 0, s >>>= 0, this === e)
      return 0;
    let o = s - i, u = n - t, c = Math.min(o, u), l = this.slice(
      i,
      s
    ), f = e.slice(t, n);
    for (let m = 0; m < c; ++m)
      if (l[m] !== f[m]) {
        o = l[m], u = f[m];
        break;
      }
    return o < u ? -1 : u < o ? 1 : 0;
  }, "compare");
  function Yn(r, e, t, n, i) {
    if (r.length === 0)
      return -1;
    if (typeof t == "string" ? (n = t, t = 0) : t > 2147483647 ? t = 2147483647 : t < -2147483648 && (t = -2147483648), t = +t, zt(t) && (t = i ? 0 : r.length - 1), t < 0 && (t = r.length + t), t >= r.length) {
      if (i)
        return -1;
      t = r.length - 1;
    } else if (t < 0)
      if (i)
        t = 0;
      else
        return -1;
    if (typeof e == "string" && (e = p.from(
      e,
      n
    )), p.isBuffer(e))
      return e.length === 0 ? -1 : jn(r, e, t, n, i);
    if (typeof e == "number")
      return e = e & 255, typeof Uint8Array.prototype.indexOf == "function" ? i ? Uint8Array.prototype.indexOf.call(r, e, t) : Uint8Array.prototype.lastIndexOf.call(r, e, t) : jn(r, [e], t, n, i);
    throw new TypeError("val must be string, number or Buffer");
  }
  __name(Yn, "Yn");
  a(Yn, "bidirectionalIndexOf");
  function jn(r, e, t, n, i) {
    let s = 1, o = r.length, u = e.length;
    if (n !== void 0 && (n = String(n).toLowerCase(), n === "ucs2" || n === "ucs-2" || n === "utf16le" || n === "utf-16le")) {
      if (r.length < 2 || e.length < 2)
        return -1;
      s = 2, o /= 2, u /= 2, t /= 2;
    }
    function c(f, m) {
      return s === 1 ? f[m] : f.readUInt16BE(m * s);
    }
    __name(c, "c");
    a(c, "read");
    let l;
    if (i) {
      let f = -1;
      for (l = t; l < o; l++)
        if (c(r, l) === c(e, f === -1 ? 0 : l - f)) {
          if (f === -1 && (f = l), l - f + 1 === u)
            return f * s;
        } else
          f !== -1 && (l -= l - f), f = -1;
    } else
      for (t + u > o && (t = o - u), l = t; l >= 0; l--) {
        let f = true;
        for (let m = 0; m < u; m++)
          if (c(r, l + m) !== c(e, m)) {
            f = false;
            break;
          }
        if (f)
          return l;
      }
    return -1;
  }
  __name(jn, "jn");
  a(jn, "arrayIndexOf");
  p.prototype.includes = a(function(e, t, n) {
    return this.indexOf(
      e,
      t,
      n
    ) !== -1;
  }, "includes");
  p.prototype.indexOf = a(function(e, t, n) {
    return Yn(this, e, t, n, true);
  }, "indexOf");
  p.prototype.lastIndexOf = a(function(e, t, n) {
    return Yn(this, e, t, n, false);
  }, "lastIndexOf");
  function Yo(r, e, t, n) {
    t = Number(t) || 0;
    let i = r.length - t;
    n ? (n = Number(n), n > i && (n = i)) : n = i;
    let s = e.length;
    n > s / 2 && (n = s / 2);
    let o;
    for (o = 0; o < n; ++o) {
      let u = parseInt(e.substr(o * 2, 2), 16);
      if (zt(u))
        return o;
      r[t + o] = u;
    }
    return o;
  }
  __name(Yo, "Yo");
  a(Yo, "hexWrite");
  function Zo(r, e, t, n) {
    return ht($t(e, r.length - t), r, t, n);
  }
  __name(Zo, "Zo");
  a(Zo, "utf8Write");
  function Jo(r, e, t, n) {
    return ht(la(e), r, t, n);
  }
  __name(Jo, "Jo");
  a(
    Jo,
    "asciiWrite"
  );
  function Xo(r, e, t, n) {
    return ht(ii(e), r, t, n);
  }
  __name(Xo, "Xo");
  a(Xo, "base64Write");
  function ea(r, e, t, n) {
    return ht(
      fa(e, r.length - t),
      r,
      t,
      n
    );
  }
  __name(ea, "ea");
  a(ea, "ucs2Write");
  p.prototype.write = a(function(e, t, n, i) {
    if (t === void 0)
      i = "utf8", n = this.length, t = 0;
    else if (n === void 0 && typeof t == "string")
      i = t, n = this.length, t = 0;
    else if (isFinite(t))
      t = t >>> 0, isFinite(n) ? (n = n >>> 0, i === void 0 && (i = "utf8")) : (i = n, n = void 0);
    else
      throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    let s = this.length - t;
    if ((n === void 0 || n > s) && (n = s), e.length > 0 && (n < 0 || t < 0) || t > this.length)
      throw new RangeError("Attempt to write outside buffer bounds");
    i || (i = "utf8");
    let o = false;
    for (; ; )
      switch (i) {
        case "hex":
          return Yo(this, e, t, n);
        case "utf8":
        case "utf-8":
          return Zo(this, e, t, n);
        case "ascii":
        case "latin1":
        case "binary":
          return Jo(this, e, t, n);
        case "base64":
          return Xo(this, e, t, n);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return ea(this, e, t, n);
        default:
          if (o)
            throw new TypeError("Unknown encoding: " + i);
          i = ("" + i).toLowerCase(), o = true;
      }
  }, "write");
  p.prototype.toJSON = a(function() {
    return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
  }, "toJSON");
  function ta(r, e, t) {
    return e === 0 && t === r.length ? Wt.fromByteArray(r) : Wt.fromByteArray(r.slice(e, t));
  }
  __name(ta, "ta");
  a(ta, "base64Slice");
  function Zn(r, e, t) {
    t = Math.min(r.length, t);
    let n = [], i = e;
    for (; i < t; ) {
      let s = r[i], o = null, u = s > 239 ? 4 : s > 223 ? 3 : s > 191 ? 2 : 1;
      if (i + u <= t) {
        let c, l, f, m;
        switch (u) {
          case 1:
            s < 128 && (o = s);
            break;
          case 2:
            c = r[i + 1], (c & 192) === 128 && (m = (s & 31) << 6 | c & 63, m > 127 && (o = m));
            break;
          case 3:
            c = r[i + 1], l = r[i + 2], (c & 192) === 128 && (l & 192) === 128 && (m = (s & 15) << 12 | (c & 63) << 6 | l & 63, m > 2047 && (m < 55296 || m > 57343) && (o = m));
            break;
          case 4:
            c = r[i + 1], l = r[i + 2], f = r[i + 3], (c & 192) === 128 && (l & 192) === 128 && (f & 192) === 128 && (m = (s & 15) << 18 | (c & 63) << 12 | (l & 63) << 6 | f & 63, m > 65535 && m < 1114112 && (o = m));
        }
      }
      o === null ? (o = 65533, u = 1) : o > 65535 && (o -= 65536, n.push(o >>> 10 & 1023 | 55296), o = 56320 | o & 1023), n.push(o), i += u;
    }
    return ra(n);
  }
  __name(Zn, "Zn");
  a(Zn, "utf8Slice");
  var $n = 4096;
  function ra(r) {
    let e = r.length;
    if (e <= $n)
      return String.fromCharCode.apply(String, r);
    let t = "", n = 0;
    for (; n < e; )
      t += String.fromCharCode.apply(String, r.slice(n, n += $n));
    return t;
  }
  __name(ra, "ra");
  a(ra, "decodeCodePointsArray");
  function na(r, e, t) {
    let n = "";
    t = Math.min(r.length, t);
    for (let i = e; i < t; ++i)
      n += String.fromCharCode(r[i] & 127);
    return n;
  }
  __name(na, "na");
  a(na, "asciiSlice");
  function ia(r, e, t) {
    let n = "";
    t = Math.min(r.length, t);
    for (let i = e; i < t; ++i)
      n += String.fromCharCode(r[i]);
    return n;
  }
  __name(ia, "ia");
  a(ia, "latin1Slice");
  function sa(r, e, t) {
    let n = r.length;
    (!e || e < 0) && (e = 0), (!t || t < 0 || t > n) && (t = n);
    let i = "";
    for (let s = e; s < t; ++s)
      i += ha[r[s]];
    return i;
  }
  __name(sa, "sa");
  a(sa, "hexSlice");
  function oa(r, e, t) {
    let n = r.slice(e, t), i = "";
    for (let s = 0; s < n.length - 1; s += 2)
      i += String.fromCharCode(n[s] + n[s + 1] * 256);
    return i;
  }
  __name(oa, "oa");
  a(oa, "utf16leSlice");
  p.prototype.slice = a(function(e, t) {
    let n = this.length;
    e = ~~e, t = t === void 0 ? n : ~~t, e < 0 ? (e += n, e < 0 && (e = 0)) : e > n && (e = n), t < 0 ? (t += n, t < 0 && (t = 0)) : t > n && (t = n), t < e && (t = e);
    let i = this.subarray(e, t);
    return Object.setPrototypeOf(i, p.prototype), i;
  }, "slice");
  function U(r, e, t) {
    if (r % 1 !== 0 || r < 0)
      throw new RangeError("offset is not uint");
    if (r + e > t)
      throw new RangeError("Trying to access beyond buffer length");
  }
  __name(U, "U");
  a(U, "checkOffset");
  p.prototype.readUintLE = p.prototype.readUIntLE = a(
    function(e, t, n) {
      e = e >>> 0, t = t >>> 0, n || U(e, t, this.length);
      let i = this[e], s = 1, o = 0;
      for (; ++o < t && (s *= 256); )
        i += this[e + o] * s;
      return i;
    },
    "readUIntLE"
  );
  p.prototype.readUintBE = p.prototype.readUIntBE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || U(
      e,
      t,
      this.length
    );
    let i = this[e + --t], s = 1;
    for (; t > 0 && (s *= 256); )
      i += this[e + --t] * s;
    return i;
  }, "readUIntBE");
  p.prototype.readUint8 = p.prototype.readUInt8 = a(
    function(e, t) {
      return e = e >>> 0, t || U(e, 1, this.length), this[e];
    },
    "readUInt8"
  );
  p.prototype.readUint16LE = p.prototype.readUInt16LE = a(function(e, t) {
    return e = e >>> 0, t || U(
      e,
      2,
      this.length
    ), this[e] | this[e + 1] << 8;
  }, "readUInt16LE");
  p.prototype.readUint16BE = p.prototype.readUInt16BE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 2, this.length), this[e] << 8 | this[e + 1];
  }, "readUInt16BE");
  p.prototype.readUint32LE = p.prototype.readUInt32LE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
  }, "readUInt32LE");
  p.prototype.readUint32BE = p.prototype.readUInt32BE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
  }, "readUInt32BE");
  p.prototype.readBigUInt64LE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24, s = this[++e] + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + n * 2 ** 24;
    return BigInt(i) + (BigInt(s) << BigInt(32));
  }, "readBigUInt64LE"));
  p.prototype.readBigUInt64BE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = t * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e], s = this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n;
    return (BigInt(i) << BigInt(
      32
    )) + BigInt(s);
  }, "readBigUInt64BE"));
  p.prototype.readIntLE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || U(
      e,
      t,
      this.length
    );
    let i = this[e], s = 1, o = 0;
    for (; ++o < t && (s *= 256); )
      i += this[e + o] * s;
    return s *= 128, i >= s && (i -= Math.pow(2, 8 * t)), i;
  }, "readIntLE");
  p.prototype.readIntBE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || U(e, t, this.length);
    let i = t, s = 1, o = this[e + --i];
    for (; i > 0 && (s *= 256); )
      o += this[e + --i] * s;
    return s *= 128, o >= s && (o -= Math.pow(2, 8 * t)), o;
  }, "readIntBE");
  p.prototype.readInt8 = a(function(e, t) {
    return e = e >>> 0, t || U(e, 1, this.length), this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e];
  }, "readInt8");
  p.prototype.readInt16LE = a(function(e, t) {
    e = e >>> 0, t || U(
      e,
      2,
      this.length
    );
    let n = this[e] | this[e + 1] << 8;
    return n & 32768 ? n | 4294901760 : n;
  }, "readInt16LE");
  p.prototype.readInt16BE = a(function(e, t) {
    e = e >>> 0, t || U(e, 2, this.length);
    let n = this[e + 1] | this[e] << 8;
    return n & 32768 ? n | 4294901760 : n;
  }, "readInt16BE");
  p.prototype.readInt32LE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
  }, "readInt32LE");
  p.prototype.readInt32BE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
  }, "readInt32BE");
  p.prototype.readBigInt64LE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = this[e + 4] + this[e + 5] * 2 ** 8 + this[e + 6] * 2 ** 16 + (n << 24);
    return (BigInt(i) << BigInt(
      32
    )) + BigInt(t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24);
  }, "readBigInt64LE"));
  p.prototype.readBigInt64BE = be(a(function(e) {
    e = e >>> 0, Le(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = (t << 24) + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e];
    return (BigInt(i) << BigInt(32)) + BigInt(
      this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n
    );
  }, "readBigInt64BE"));
  p.prototype.readFloatLE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), Re.read(this, e, true, 23, 4);
  }, "readFloatLE");
  p.prototype.readFloatBE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 4, this.length), Re.read(this, e, false, 23, 4);
  }, "readFloatBE");
  p.prototype.readDoubleLE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 8, this.length), Re.read(this, e, true, 52, 8);
  }, "readDoubleLE");
  p.prototype.readDoubleBE = a(function(e, t) {
    return e = e >>> 0, t || U(e, 8, this.length), Re.read(
      this,
      e,
      false,
      52,
      8
    );
  }, "readDoubleBE");
  function V(r, e, t, n, i, s) {
    if (!p.isBuffer(r))
      throw new TypeError('"buffer" argument must be a Buffer instance');
    if (e > i || e < s)
      throw new RangeError('"value" argument is out of bounds');
    if (t + n > r.length)
      throw new RangeError("Index out of range");
  }
  __name(V, "V");
  a(V, "checkInt");
  p.prototype.writeUintLE = p.prototype.writeUIntLE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
      let u = Math.pow(2, 8 * n) - 1;
      V(
        this,
        e,
        t,
        n,
        u,
        0
      );
    }
    let s = 1, o = 0;
    for (this[t] = e & 255; ++o < n && (s *= 256); )
      this[t + o] = e / s & 255;
    return t + n;
  }, "writeUIntLE");
  p.prototype.writeUintBE = p.prototype.writeUIntBE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
      let u = Math.pow(2, 8 * n) - 1;
      V(this, e, t, n, u, 0);
    }
    let s = n - 1, o = 1;
    for (this[t + s] = e & 255; --s >= 0 && (o *= 256); )
      this[t + s] = e / o & 255;
    return t + n;
  }, "writeUIntBE");
  p.prototype.writeUint8 = p.prototype.writeUInt8 = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 1, 255, 0), this[t] = e & 255, t + 1;
  }, "writeUInt8");
  p.prototype.writeUint16LE = p.prototype.writeUInt16LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 65535, 0), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  }, "writeUInt16LE");
  p.prototype.writeUint16BE = p.prototype.writeUInt16BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 65535, 0), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  }, "writeUInt16BE");
  p.prototype.writeUint32LE = p.prototype.writeUInt32LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      4294967295,
      0
    ), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = e & 255, t + 4;
  }, "writeUInt32LE");
  p.prototype.writeUint32BE = p.prototype.writeUInt32BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      4294967295,
      0
    ), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  }, "writeUInt32BE");
  function Jn(r, e, t, n, i) {
    ni(e, n, i, r, t, 7);
    let s = Number(e & BigInt(4294967295));
    r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s;
    let o = Number(e >> BigInt(32) & BigInt(4294967295));
    return r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, t;
  }
  __name(Jn, "Jn");
  a(Jn, "wrtBigUInt64LE");
  function Xn(r, e, t, n, i) {
    ni(e, n, i, r, t, 7);
    let s = Number(e & BigInt(4294967295));
    r[t + 7] = s, s = s >> 8, r[t + 6] = s, s = s >> 8, r[t + 5] = s, s = s >> 8, r[t + 4] = s;
    let o = Number(e >> BigInt(32) & BigInt(4294967295));
    return r[t + 3] = o, o = o >> 8, r[t + 2] = o, o = o >> 8, r[t + 1] = o, o = o >> 8, r[t] = o, t + 8;
  }
  __name(Xn, "Xn");
  a(Xn, "wrtBigUInt64BE");
  p.prototype.writeBigUInt64LE = be(a(function(e, t = 0) {
    return Jn(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
  }, "writeBigUInt64LE"));
  p.prototype.writeBigUInt64BE = be(a(function(e, t = 0) {
    return Xn(this, e, t, BigInt(0), BigInt(
      "0xffffffffffffffff"
    ));
  }, "writeBigUInt64BE"));
  p.prototype.writeIntLE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, !i) {
      let c = Math.pow(2, 8 * n - 1);
      V(this, e, t, n, c - 1, -c);
    }
    let s = 0, o = 1, u = 0;
    for (this[t] = e & 255; ++s < n && (o *= 256); )
      e < 0 && u === 0 && this[t + s - 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
    return t + n;
  }, "writeIntLE");
  p.prototype.writeIntBE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, !i) {
      let c = Math.pow(2, 8 * n - 1);
      V(this, e, t, n, c - 1, -c);
    }
    let s = n - 1, o = 1, u = 0;
    for (this[t + s] = e & 255; --s >= 0 && (o *= 256); )
      e < 0 && u === 0 && this[t + s + 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
    return t + n;
  }, "writeIntBE");
  p.prototype.writeInt8 = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 1, 127, -128), e < 0 && (e = 255 + e + 1), this[t] = e & 255, t + 1;
  }, "writeInt8");
  p.prototype.writeInt16LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 32767, -32768), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  }, "writeInt16LE");
  p.prototype.writeInt16BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  }, "writeInt16BE");
  p.prototype.writeInt32LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      2147483647,
      -2147483648
    ), this[t] = e & 255, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4;
  }, "writeInt32LE");
  p.prototype.writeInt32BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || V(
      this,
      e,
      t,
      4,
      2147483647,
      -2147483648
    ), e < 0 && (e = 4294967295 + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  }, "writeInt32BE");
  p.prototype.writeBigInt64LE = be(a(function(e, t = 0) {
    return Jn(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  }, "writeBigInt64LE"));
  p.prototype.writeBigInt64BE = be(
    a(function(e, t = 0) {
      return Xn(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    }, "writeBigInt64BE")
  );
  function ei(r, e, t, n, i, s) {
    if (t + n > r.length)
      throw new RangeError("Index out of range");
    if (t < 0)
      throw new RangeError("Index out of range");
  }
  __name(ei, "ei");
  a(ei, "checkIEEE754");
  function ti(r, e, t, n, i) {
    return e = +e, t = t >>> 0, i || ei(r, e, t, 4, 34028234663852886e22, -34028234663852886e22), Re.write(r, e, t, n, 23, 4), t + 4;
  }
  __name(ti, "ti");
  a(
    ti,
    "writeFloat"
  );
  p.prototype.writeFloatLE = a(function(e, t, n) {
    return ti(this, e, t, true, n);
  }, "writeFloatLE");
  p.prototype.writeFloatBE = a(function(e, t, n) {
    return ti(this, e, t, false, n);
  }, "writeFloatBE");
  function ri(r, e, t, n, i) {
    return e = +e, t = t >>> 0, i || ei(r, e, t, 8, 17976931348623157e292, -17976931348623157e292), Re.write(
      r,
      e,
      t,
      n,
      52,
      8
    ), t + 8;
  }
  __name(ri, "ri");
  a(ri, "writeDouble");
  p.prototype.writeDoubleLE = a(function(e, t, n) {
    return ri(this, e, t, true, n);
  }, "writeDoubleLE");
  p.prototype.writeDoubleBE = a(function(e, t, n) {
    return ri(this, e, t, false, n);
  }, "writeDoubleBE");
  p.prototype.copy = a(function(e, t, n, i) {
    if (!p.isBuffer(e))
      throw new TypeError("argument should be a Buffer");
    if (n || (n = 0), !i && i !== 0 && (i = this.length), t >= e.length && (t = e.length), t || (t = 0), i > 0 && i < n && (i = n), i === n || e.length === 0 || this.length === 0)
      return 0;
    if (t < 0)
      throw new RangeError("targetStart out of bounds");
    if (n < 0 || n >= this.length)
      throw new RangeError("Index out of range");
    if (i < 0)
      throw new RangeError("sourceEnd out of bounds");
    i > this.length && (i = this.length), e.length - t < i - n && (i = e.length - t + n);
    let s = i - n;
    return this === e && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(t, n, i) : Uint8Array.prototype.set.call(e, this.subarray(n, i), t), s;
  }, "copy");
  p.prototype.fill = a(function(e, t, n, i) {
    if (typeof e == "string") {
      if (typeof t == "string" ? (i = t, t = 0, n = this.length) : typeof n == "string" && (i = n, n = this.length), i !== void 0 && typeof i != "string")
        throw new TypeError("encoding must be a string");
      if (typeof i == "string" && !p.isEncoding(i))
        throw new TypeError(
          "Unknown encoding: " + i
        );
      if (e.length === 1) {
        let o = e.charCodeAt(0);
        (i === "utf8" && o < 128 || i === "latin1") && (e = o);
      }
    } else
      typeof e == "number" ? e = e & 255 : typeof e == "boolean" && (e = Number(e));
    if (t < 0 || this.length < t || this.length < n)
      throw new RangeError("Out of range index");
    if (n <= t)
      return this;
    t = t >>> 0, n = n === void 0 ? this.length : n >>> 0, e || (e = 0);
    let s;
    if (typeof e == "number")
      for (s = t; s < n; ++s)
        this[s] = e;
    else {
      let o = p.isBuffer(e) ? e : p.from(
        e,
        i
      ), u = o.length;
      if (u === 0)
        throw new TypeError('The value "' + e + '" is invalid for argument "value"');
      for (s = 0; s < n - t; ++s)
        this[s + t] = o[s % u];
    }
    return this;
  }, "fill");
  var Pe = {};
  function Vt(r, e, t) {
    var n;
    Pe[r] = (n = /* @__PURE__ */ __name(class extends t {
      constructor() {
        super(), Object.defineProperty(this, "message", { value: e.apply(this, arguments), writable: true, configurable: true }), this.name = `${this.name} [${r}]`, this.stack, delete this.name;
      }
      get code() {
        return r;
      }
      set code(s) {
        Object.defineProperty(
          this,
          "code",
          { configurable: true, enumerable: true, value: s, writable: true }
        );
      }
      toString() {
        return `${this.name} [${r}]: ${this.message}`;
      }
    }, "n"), a(n, "NodeError"), n);
  }
  __name(Vt, "Vt");
  a(Vt, "E");
  Vt("ERR_BUFFER_OUT_OF_BOUNDS", function(r) {
    return r ? `${r} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
  }, RangeError);
  Vt(
    "ERR_INVALID_ARG_TYPE",
    function(r, e) {
      return `The "${r}" argument must be of type number. Received type ${typeof e}`;
    },
    TypeError
  );
  Vt("ERR_OUT_OF_RANGE", function(r, e, t) {
    let n = `The value of "${r}" is out of range.`, i = t;
    return Number.isInteger(t) && Math.abs(t) > 2 ** 32 ? i = Gn(String(t)) : typeof t == "bigint" && (i = String(
      t
    ), (t > BigInt(2) ** BigInt(32) || t < -(BigInt(2) ** BigInt(32))) && (i = Gn(i)), i += "n"), n += ` It must be ${e}. Received ${i}`, n;
  }, RangeError);
  function Gn(r) {
    let e = "", t = r.length, n = r[0] === "-" ? 1 : 0;
    for (; t >= n + 4; t -= 3)
      e = `_${r.slice(t - 3, t)}${e}`;
    return `${r.slice(0, t)}${e}`;
  }
  __name(Gn, "Gn");
  a(Gn, "addNumericalSeparator");
  function aa(r, e, t) {
    Le(e, "offset"), (r[e] === void 0 || r[e + t] === void 0) && We(e, r.length - (t + 1));
  }
  __name(aa, "aa");
  a(aa, "checkBounds");
  function ni(r, e, t, n, i, s) {
    if (r > t || r < e) {
      let o = typeof e == "bigint" ? "n" : "", u;
      throw s > 3 ? e === 0 || e === BigInt(0) ? u = `>= 0${o} and < 2${o} ** ${(s + 1) * 8}${o}` : u = `>= -(2${o} ** ${(s + 1) * 8 - 1}${o}) and < 2 ** ${(s + 1) * 8 - 1}${o}` : u = `>= ${e}${o} and <= ${t}${o}`, new Pe.ERR_OUT_OF_RANGE("value", u, r);
    }
    aa(n, i, s);
  }
  __name(ni, "ni");
  a(ni, "checkIntBI");
  function Le(r, e) {
    if (typeof r != "number")
      throw new Pe.ERR_INVALID_ARG_TYPE(e, "number", r);
  }
  __name(Le, "Le");
  a(Le, "validateNumber");
  function We(r, e, t) {
    throw Math.floor(r) !== r ? (Le(r, t), new Pe.ERR_OUT_OF_RANGE(t || "offset", "an integer", r)) : e < 0 ? new Pe.ERR_BUFFER_OUT_OF_BOUNDS() : new Pe.ERR_OUT_OF_RANGE(t || "offset", `>= ${t ? 1 : 0} and <= ${e}`, r);
  }
  __name(We, "We");
  a(We, "boundsError");
  var ua = /[^+/0-9A-Za-z-_]/g;
  function ca(r) {
    if (r = r.split("=")[0], r = r.trim().replace(ua, ""), r.length < 2)
      return "";
    for (; r.length % 4 !== 0; )
      r = r + "=";
    return r;
  }
  __name(ca, "ca");
  a(ca, "base64clean");
  function $t(r, e) {
    e = e || 1 / 0;
    let t, n = r.length, i = null, s = [];
    for (let o = 0; o < n; ++o) {
      if (t = r.charCodeAt(o), t > 55295 && t < 57344) {
        if (!i) {
          if (t > 56319) {
            (e -= 3) > -1 && s.push(239, 191, 189);
            continue;
          } else if (o + 1 === n) {
            (e -= 3) > -1 && s.push(239, 191, 189);
            continue;
          }
          i = t;
          continue;
        }
        if (t < 56320) {
          (e -= 3) > -1 && s.push(239, 191, 189), i = t;
          continue;
        }
        t = (i - 55296 << 10 | t - 56320) + 65536;
      } else
        i && (e -= 3) > -1 && s.push(239, 191, 189);
      if (i = null, t < 128) {
        if ((e -= 1) < 0)
          break;
        s.push(t);
      } else if (t < 2048) {
        if ((e -= 2) < 0)
          break;
        s.push(t >> 6 | 192, t & 63 | 128);
      } else if (t < 65536) {
        if ((e -= 3) < 0)
          break;
        s.push(t >> 12 | 224, t >> 6 & 63 | 128, t & 63 | 128);
      } else if (t < 1114112) {
        if ((e -= 4) < 0)
          break;
        s.push(t >> 18 | 240, t >> 12 & 63 | 128, t >> 6 & 63 | 128, t & 63 | 128);
      } else
        throw new Error("Invalid code point");
    }
    return s;
  }
  __name($t, "$t");
  a($t, "utf8ToBytes");
  function la(r) {
    let e = [];
    for (let t = 0; t < r.length; ++t)
      e.push(r.charCodeAt(t) & 255);
    return e;
  }
  __name(la, "la");
  a(
    la,
    "asciiToBytes"
  );
  function fa(r, e) {
    let t, n, i, s = [];
    for (let o = 0; o < r.length && !((e -= 2) < 0); ++o)
      t = r.charCodeAt(
        o
      ), n = t >> 8, i = t % 256, s.push(i), s.push(n);
    return s;
  }
  __name(fa, "fa");
  a(fa, "utf16leToBytes");
  function ii(r) {
    return Wt.toByteArray(
      ca(r)
    );
  }
  __name(ii, "ii");
  a(ii, "base64ToBytes");
  function ht(r, e, t, n) {
    let i;
    for (i = 0; i < n && !(i + t >= e.length || i >= r.length); ++i)
      e[i + t] = r[i];
    return i;
  }
  __name(ht, "ht");
  a(ht, "blitBuffer");
  function fe(r, e) {
    return r instanceof e || r != null && r.constructor != null && r.constructor.name != null && r.constructor.name === e.name;
  }
  __name(fe, "fe");
  a(fe, "isInstance");
  function zt(r) {
    return r !== r;
  }
  __name(zt, "zt");
  a(zt, "numberIsNaN");
  var ha = function() {
    let r = "0123456789abcdef", e = new Array(256);
    for (let t = 0; t < 16; ++t) {
      let n = t * 16;
      for (let i = 0; i < 16; ++i)
        e[n + i] = r[t] + r[i];
    }
    return e;
  }();
  function be(r) {
    return typeof BigInt > "u" ? pa : r;
  }
  __name(be, "be");
  a(be, "defineBigIntMethod");
  function pa() {
    throw new Error("BigInt not supported");
  }
  __name(pa, "pa");
  a(pa, "BufferBigIntNotDefined");
});
var b;
var x;
var v;
var d;
var y;
var h = K(() => {
  "use strict";
  b = globalThis, x = globalThis.setImmediate ?? ((r) => setTimeout(r, 0)), v = globalThis.clearImmediate ?? ((r) => clearTimeout(r)), d = typeof globalThis.Buffer == "function" && typeof globalThis.Buffer.allocUnsafe == "function" ? globalThis.Buffer : si().Buffer, y = globalThis.process ?? {};
  y.env ?? (y.env = {});
  try {
    y.nextTick(() => {
    });
  } catch {
    let e = Promise.resolve();
    y.nextTick = e.then.bind(e);
  }
});
var ve = T((Af, Xt) => {
  "use strict";
  h();
  var Fe = typeof Reflect == "object" ? Reflect : null, yi = Fe && typeof Fe.apply == "function" ? Fe.apply : a(function(e, t, n) {
    return Function.prototype.apply.call(e, t, n);
  }, "ReflectApply"), bt;
  Fe && typeof Fe.ownKeys == "function" ? bt = Fe.ownKeys : Object.getOwnPropertySymbols ? bt = a(function(e) {
    return Object.getOwnPropertyNames(e).concat(Object.getOwnPropertySymbols(e));
  }, "ReflectOwnKeys") : bt = a(function(e) {
    return Object.getOwnPropertyNames(e);
  }, "ReflectOwnKeys");
  function Pa(r) {
    console && console.warn && console.warn(r);
  }
  __name(Pa, "Pa");
  a(
    Pa,
    "ProcessEmitWarning"
  );
  var gi = Number.isNaN || a(function(e) {
    return e !== e;
  }, "NumberIsNaN");
  function P() {
    P.init.call(this);
  }
  __name(P, "P");
  a(P, "EventEmitter");
  Xt.exports = P;
  Xt.exports.once = Fa;
  P.EventEmitter = P;
  P.prototype._events = void 0;
  P.prototype._eventsCount = 0;
  P.prototype._maxListeners = void 0;
  var mi = 10;
  function xt(r) {
    if (typeof r != "function")
      throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof r);
  }
  __name(xt, "xt");
  a(xt, "checkListener");
  Object.defineProperty(P, "defaultMaxListeners", { enumerable: true, get: a(function() {
    return mi;
  }, "get"), set: a(
    function(r) {
      if (typeof r != "number" || r < 0 || gi(r))
        throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + r + ".");
      mi = r;
    },
    "set"
  ) });
  P.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  };
  P.prototype.setMaxListeners = a(function(e) {
    if (typeof e != "number" || e < 0 || gi(e))
      throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + e + ".");
    return this._maxListeners = e, this;
  }, "setMaxListeners");
  function wi(r) {
    return r._maxListeners === void 0 ? P.defaultMaxListeners : r._maxListeners;
  }
  __name(wi, "wi");
  a(wi, "_getMaxListeners");
  P.prototype.getMaxListeners = a(function() {
    return wi(this);
  }, "getMaxListeners");
  P.prototype.emit = a(function(e) {
    for (var t = [], n = 1; n < arguments.length; n++)
      t.push(arguments[n]);
    var i = e === "error", s = this._events;
    if (s !== void 0)
      i = i && s.error === void 0;
    else if (!i)
      return false;
    if (i) {
      var o;
      if (t.length > 0 && (o = t[0]), o instanceof Error)
        throw o;
      var u = new Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
      throw u.context = o, u;
    }
    var c = s[e];
    if (c === void 0)
      return false;
    if (typeof c == "function")
      yi(c, this, t);
    else
      for (var l = c.length, f = Ei(c, l), n = 0; n < l; ++n)
        yi(f[n], this, t);
    return true;
  }, "emit");
  function bi(r, e, t, n) {
    var i, s, o;
    if (xt(
      t
    ), s = r._events, s === void 0 ? (s = r._events = /* @__PURE__ */ Object.create(null), r._eventsCount = 0) : (s.newListener !== void 0 && (r.emit("newListener", e, t.listener ? t.listener : t), s = r._events), o = s[e]), o === void 0)
      o = s[e] = t, ++r._eventsCount;
    else if (typeof o == "function" ? o = s[e] = n ? [t, o] : [o, t] : n ? o.unshift(t) : o.push(t), i = wi(r), i > 0 && o.length > i && !o.warned) {
      o.warned = true;
      var u = new Error("Possible EventEmitter memory leak detected. " + o.length + " " + String(e) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      u.name = "MaxListenersExceededWarning", u.emitter = r, u.type = e, u.count = o.length, Pa(u);
    }
    return r;
  }
  __name(bi, "bi");
  a(bi, "_addListener");
  P.prototype.addListener = a(function(e, t) {
    return bi(this, e, t, false);
  }, "addListener");
  P.prototype.on = P.prototype.addListener;
  P.prototype.prependListener = a(function(e, t) {
    return bi(this, e, t, true);
  }, "prependListener");
  function Ra() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = true, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  __name(Ra, "Ra");
  a(Ra, "onceWrapper");
  function xi(r, e, t) {
    var n = {
      fired: false,
      wrapFn: void 0,
      target: r,
      type: e,
      listener: t
    }, i = Ra.bind(n);
    return i.listener = t, n.wrapFn = i, i;
  }
  __name(xi, "xi");
  a(xi, "_onceWrap");
  P.prototype.once = a(function(e, t) {
    return xt(t), this.on(e, xi(this, e, t)), this;
  }, "once");
  P.prototype.prependOnceListener = a(function(e, t) {
    return xt(t), this.prependListener(e, xi(this, e, t)), this;
  }, "prependOnceListener");
  P.prototype.removeListener = a(function(e, t) {
    var n, i, s, o, u;
    if (xt(t), i = this._events, i === void 0)
      return this;
    if (n = i[e], n === void 0)
      return this;
    if (n === t || n.listener === t)
      --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete i[e], i.removeListener && this.emit("removeListener", e, n.listener || t));
    else if (typeof n != "function") {
      for (s = -1, o = n.length - 1; o >= 0; o--)
        if (n[o] === t || n[o].listener === t) {
          u = n[o].listener, s = o;
          break;
        }
      if (s < 0)
        return this;
      s === 0 ? n.shift() : La(n, s), n.length === 1 && (i[e] = n[0]), i.removeListener !== void 0 && this.emit("removeListener", e, u || t);
    }
    return this;
  }, "removeListener");
  P.prototype.off = P.prototype.removeListener;
  P.prototype.removeAllListeners = a(function(e) {
    var t, n, i;
    if (n = this._events, n === void 0)
      return this;
    if (n.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : n[e] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete n[e]), this;
    if (arguments.length === 0) {
      var s = Object.keys(n), o;
      for (i = 0; i < s.length; ++i)
        o = s[i], o !== "removeListener" && this.removeAllListeners(
          o
        );
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (t = n[e], typeof t == "function")
      this.removeListener(e, t);
    else if (t !== void 0)
      for (i = t.length - 1; i >= 0; i--)
        this.removeListener(e, t[i]);
    return this;
  }, "removeAllListeners");
  function vi(r, e, t) {
    var n = r._events;
    if (n === void 0)
      return [];
    var i = n[e];
    return i === void 0 ? [] : typeof i == "function" ? t ? [i.listener || i] : [i] : t ? Ba(i) : Ei(i, i.length);
  }
  __name(vi, "vi");
  a(vi, "_listeners");
  P.prototype.listeners = a(function(e) {
    return vi(this, e, true);
  }, "listeners");
  P.prototype.rawListeners = a(function(e) {
    return vi(this, e, false);
  }, "rawListeners");
  P.listenerCount = function(r, e) {
    return typeof r.listenerCount == "function" ? r.listenerCount(e) : Si.call(r, e);
  };
  P.prototype.listenerCount = Si;
  function Si(r) {
    var e = this._events;
    if (e !== void 0) {
      var t = e[r];
      if (typeof t == "function")
        return 1;
      if (t !== void 0)
        return t.length;
    }
    return 0;
  }
  __name(Si, "Si");
  a(Si, "listenerCount");
  P.prototype.eventNames = a(function() {
    return this._eventsCount > 0 ? bt(this._events) : [];
  }, "eventNames");
  function Ei(r, e) {
    for (var t = new Array(e), n = 0; n < e; ++n)
      t[n] = r[n];
    return t;
  }
  __name(Ei, "Ei");
  a(Ei, "arrayClone");
  function La(r, e) {
    for (; e + 1 < r.length; e++)
      r[e] = r[e + 1];
    r.pop();
  }
  __name(La, "La");
  a(La, "spliceOne");
  function Ba(r) {
    for (var e = new Array(r.length), t = 0; t < e.length; ++t)
      e[t] = r[t].listener || r[t];
    return e;
  }
  __name(Ba, "Ba");
  a(Ba, "unwrapListeners");
  function Fa(r, e) {
    return new Promise(function(t, n) {
      function i(o) {
        r.removeListener(e, s), n(o);
      }
      __name(i, "i");
      a(i, "errorListener");
      function s() {
        typeof r.removeListener == "function" && r.removeListener("error", i), t([].slice.call(arguments));
      }
      __name(s, "s");
      a(s, "resolver"), Ai(r, e, s, { once: true }), e !== "error" && Ma(r, i, { once: true });
    });
  }
  __name(Fa, "Fa");
  a(Fa, "once");
  function Ma(r, e, t) {
    typeof r.on == "function" && Ai(r, "error", e, t);
  }
  __name(Ma, "Ma");
  a(
    Ma,
    "addErrorHandlerIfEventEmitter"
  );
  function Ai(r, e, t, n) {
    if (typeof r.on == "function")
      n.once ? r.once(e, t) : r.on(e, t);
    else if (typeof r.addEventListener == "function")
      r.addEventListener(e, a(/* @__PURE__ */ __name(function i(s) {
        n.once && r.removeEventListener(e, i), t(s);
      }, "i"), "wrapListener"));
    else
      throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof r);
  }
  __name(Ai, "Ai");
  a(Ai, "eventTargetAgnosticAddListener");
});
var Ti = {};
se(Ti, { Socket: () => de, isIP: () => ka });
function ka(r) {
  return 0;
}
__name(ka, "ka");
var _i;
var Ci;
var A;
var de;
var Ge = K(() => {
  "use strict";
  h();
  _i = we(ve(), 1);
  a(ka, "isIP");
  Ci = /^[^.]+\./, A = /* @__PURE__ */ __name(class A2 extends _i.EventEmitter {
    constructor() {
      super(...arguments);
      E(this, "opts", {});
      E(this, "connecting", false);
      E(this, "pending", true);
      E(
        this,
        "writable",
        true
      );
      E(this, "encrypted", false);
      E(this, "authorized", false);
      E(this, "destroyed", false);
      E(this, "ws", null);
      E(this, "writeBuffer");
      E(this, "tlsState", 0);
      E(this, "tlsRead");
      E(this, "tlsWrite");
    }
    static get poolQueryViaFetch() {
      return A2.opts.poolQueryViaFetch ?? A2.defaults.poolQueryViaFetch;
    }
    static set poolQueryViaFetch(t) {
      A2.opts.poolQueryViaFetch = t;
    }
    static get fetchEndpoint() {
      return A2.opts.fetchEndpoint ?? A2.defaults.fetchEndpoint;
    }
    static set fetchEndpoint(t) {
      A2.opts.fetchEndpoint = t;
    }
    static get fetchConnectionCache() {
      return true;
    }
    static set fetchConnectionCache(t) {
      console.warn("The `fetchConnectionCache` option is deprecated (now always `true`)");
    }
    static get fetchFunction() {
      return A2.opts.fetchFunction ?? A2.defaults.fetchFunction;
    }
    static set fetchFunction(t) {
      A2.opts.fetchFunction = t;
    }
    static get webSocketConstructor() {
      return A2.opts.webSocketConstructor ?? A2.defaults.webSocketConstructor;
    }
    static set webSocketConstructor(t) {
      A2.opts.webSocketConstructor = t;
    }
    get webSocketConstructor() {
      return this.opts.webSocketConstructor ?? A2.webSocketConstructor;
    }
    set webSocketConstructor(t) {
      this.opts.webSocketConstructor = t;
    }
    static get wsProxy() {
      return A2.opts.wsProxy ?? A2.defaults.wsProxy;
    }
    static set wsProxy(t) {
      A2.opts.wsProxy = t;
    }
    get wsProxy() {
      return this.opts.wsProxy ?? A2.wsProxy;
    }
    set wsProxy(t) {
      this.opts.wsProxy = t;
    }
    static get coalesceWrites() {
      return A2.opts.coalesceWrites ?? A2.defaults.coalesceWrites;
    }
    static set coalesceWrites(t) {
      A2.opts.coalesceWrites = t;
    }
    get coalesceWrites() {
      return this.opts.coalesceWrites ?? A2.coalesceWrites;
    }
    set coalesceWrites(t) {
      this.opts.coalesceWrites = t;
    }
    static get useSecureWebSocket() {
      return A2.opts.useSecureWebSocket ?? A2.defaults.useSecureWebSocket;
    }
    static set useSecureWebSocket(t) {
      A2.opts.useSecureWebSocket = t;
    }
    get useSecureWebSocket() {
      return this.opts.useSecureWebSocket ?? A2.useSecureWebSocket;
    }
    set useSecureWebSocket(t) {
      this.opts.useSecureWebSocket = t;
    }
    static get forceDisablePgSSL() {
      return A2.opts.forceDisablePgSSL ?? A2.defaults.forceDisablePgSSL;
    }
    static set forceDisablePgSSL(t) {
      A2.opts.forceDisablePgSSL = t;
    }
    get forceDisablePgSSL() {
      return this.opts.forceDisablePgSSL ?? A2.forceDisablePgSSL;
    }
    set forceDisablePgSSL(t) {
      this.opts.forceDisablePgSSL = t;
    }
    static get disableSNI() {
      return A2.opts.disableSNI ?? A2.defaults.disableSNI;
    }
    static set disableSNI(t) {
      A2.opts.disableSNI = t;
    }
    get disableSNI() {
      return this.opts.disableSNI ?? A2.disableSNI;
    }
    set disableSNI(t) {
      this.opts.disableSNI = t;
    }
    static get disableWarningInBrowsers() {
      return A2.opts.disableWarningInBrowsers ?? A2.defaults.disableWarningInBrowsers;
    }
    static set disableWarningInBrowsers(t) {
      A2.opts.disableWarningInBrowsers = t;
    }
    get disableWarningInBrowsers() {
      return this.opts.disableWarningInBrowsers ?? A2.disableWarningInBrowsers;
    }
    set disableWarningInBrowsers(t) {
      this.opts.disableWarningInBrowsers = t;
    }
    static get pipelineConnect() {
      return A2.opts.pipelineConnect ?? A2.defaults.pipelineConnect;
    }
    static set pipelineConnect(t) {
      A2.opts.pipelineConnect = t;
    }
    get pipelineConnect() {
      return this.opts.pipelineConnect ?? A2.pipelineConnect;
    }
    set pipelineConnect(t) {
      this.opts.pipelineConnect = t;
    }
    static get subtls() {
      return A2.opts.subtls ?? A2.defaults.subtls;
    }
    static set subtls(t) {
      A2.opts.subtls = t;
    }
    get subtls() {
      return this.opts.subtls ?? A2.subtls;
    }
    set subtls(t) {
      this.opts.subtls = t;
    }
    static get pipelineTLS() {
      return A2.opts.pipelineTLS ?? A2.defaults.pipelineTLS;
    }
    static set pipelineTLS(t) {
      A2.opts.pipelineTLS = t;
    }
    get pipelineTLS() {
      return this.opts.pipelineTLS ?? A2.pipelineTLS;
    }
    set pipelineTLS(t) {
      this.opts.pipelineTLS = t;
    }
    static get rootCerts() {
      return A2.opts.rootCerts ?? A2.defaults.rootCerts;
    }
    static set rootCerts(t) {
      A2.opts.rootCerts = t;
    }
    get rootCerts() {
      return this.opts.rootCerts ?? A2.rootCerts;
    }
    set rootCerts(t) {
      this.opts.rootCerts = t;
    }
    wsProxyAddrForHost(t, n) {
      let i = this.wsProxy;
      if (i === void 0)
        throw new Error("No WebSocket proxy is configured. Please see https://github.com/neondatabase/serverless/blob/main/CONFIG.md#wsproxy-string--host-string-port-number--string--string");
      return typeof i == "function" ? i(t, n) : `${i}?address=${t}:${n}`;
    }
    setNoDelay() {
      return this;
    }
    setKeepAlive() {
      return this;
    }
    ref() {
      return this;
    }
    unref() {
      return this;
    }
    connect(t, n, i) {
      this.connecting = true, i && this.once("connect", i);
      let s = a(() => {
        this.connecting = false, this.pending = false, this.emit("connect"), this.emit("ready");
      }, "handleWebSocketOpen"), o = a((c, l = false) => {
        c.binaryType = "arraybuffer", c.addEventListener("error", (f) => {
          this.emit("error", f), this.emit("close");
        }), c.addEventListener("message", (f) => {
          if (this.tlsState === 0) {
            let m = d.from(f.data);
            this.emit("data", m);
          }
        }), c.addEventListener("close", () => {
          this.destroyed = true, this.emit("close");
        }), l ? s() : c.addEventListener("open", s);
      }, "configureWebSocket"), u;
      try {
        u = this.wsProxyAddrForHost(n, typeof t == "string" ? parseInt(t, 10) : t);
      } catch (c) {
        this.emit("error", c), this.emit("close");
        return;
      }
      try {
        let l = (this.useSecureWebSocket ? "wss:" : "ws:") + "//" + u;
        if (this.webSocketConstructor !== void 0)
          this.ws = new this.webSocketConstructor(l), o(this.ws);
        else
          try {
            this.ws = new WebSocket(l), o(this.ws);
          } catch {
            this.ws = new __unstable_WebSocket(l), o(
              this.ws
            );
          }
      } catch (c) {
        let f = (this.useSecureWebSocket ? "https:" : "http:") + "//" + u;
        fetch(f, { headers: { Upgrade: "websocket" } }).then((m) => {
          if (this.ws = m.webSocket, this.ws == null)
            throw c;
          this.ws.accept(), o(this.ws, true);
        }).catch((m) => {
          this.emit("error", new Error(`All attempts to open a WebSocket to connect to the database failed. Please refer to https://github.com/neondatabase/serverless/blob/main/CONFIG.md#websocketconstructor-typeof-websocket--undefined. Details: ${m}`)), this.emit("close");
        });
      }
    }
    async startTls(t) {
      if (this.subtls === void 0)
        throw new Error("For Postgres SSL connections, you must set `neonConfig.subtls` to the subtls library. See https://github.com/neondatabase/serverless/blob/main/CONFIG.md for more information.");
      this.tlsState = 1;
      let n = await this.subtls.TrustedCert.databaseFromPEM(this.rootCerts), i = new this.subtls.WebSocketReadQueue(this.ws), s = i.read.bind(i), o = this.rawWrite.bind(this), { read: u, write: c } = await this.subtls.startTls(t, n, s, o, { useSNI: !this.disableSNI, expectPreData: this.pipelineTLS ? new Uint8Array([83]) : void 0 });
      this.tlsRead = u, this.tlsWrite = c, this.tlsState = 2, this.encrypted = true, this.authorized = true, this.emit(
        "secureConnection",
        this
      ), this.tlsReadLoop().catch((l) => {
        this.destroyed || (this.destroyed = true, this.emit("error", l), this.ws?.close());
      });
    }
    async tlsReadLoop() {
      for (; ; ) {
        let t = await this.tlsRead();
        if (t === void 0)
          break;
        {
          let n = d.from(t);
          this.emit("data", n);
        }
      }
    }
    rawWrite(t) {
      if (!this.coalesceWrites) {
        this.ws && this.ws.send(t);
        return;
      }
      if (this.writeBuffer === void 0)
        this.writeBuffer = t, setTimeout(() => {
          this.ws && this.ws.send(this.writeBuffer), this.writeBuffer = void 0;
        }, 0);
      else {
        let n = new Uint8Array(this.writeBuffer.length + t.length);
        n.set(this.writeBuffer), n.set(t, this.writeBuffer.length), this.writeBuffer = n;
      }
    }
    write(t, n = "utf8", i = (s) => {
    }) {
      return t.length === 0 ? (i(), true) : (typeof t == "string" && (t = d.from(t, n)), this.tlsState === 0 ? (this.rawWrite(t), i()) : this.tlsState === 1 ? this.once("secureConnection", () => {
        this.write(t, n, i);
      }) : (this.tlsWrite(t), i()), true);
    }
    end(t = d.alloc(0), n = "utf8", i = () => {
    }) {
      return this.write(t, n, () => {
        this.ws?.close(), i();
      }), this;
    }
    destroy() {
      return this.destroyed = true, this.end();
    }
  }, "A");
  a(A, "Socket"), E(A, "defaults", {
    poolQueryViaFetch: false,
    fetchEndpoint: a((t, n, i) => {
      let s;
      return i?.jwtAuth ? s = t.replace(Ci, "apiauth.") : s = t.replace(Ci, "api."), "https://" + s + "/sql";
    }, "fetchEndpoint"),
    fetchConnectionCache: true,
    fetchFunction: void 0,
    webSocketConstructor: void 0,
    wsProxy: a((t) => t + "/v2", "wsProxy"),
    useSecureWebSocket: true,
    forceDisablePgSSL: true,
    coalesceWrites: true,
    pipelineConnect: "password",
    subtls: void 0,
    rootCerts: "",
    pipelineTLS: false,
    disableSNI: false,
    disableWarningInBrowsers: false
  }), E(A, "opts", {});
  de = A;
});
var tr = T((Ii) => {
  "use strict";
  h();
  Ii.parse = function(r, e) {
    return new er(r, e).parse();
  };
  var St = /* @__PURE__ */ __name(class St2 {
    constructor(e, t) {
      this.source = e, this.transform = t || Oa, this.position = 0, this.entries = [], this.recorded = [], this.dimension = 0;
    }
    isEof() {
      return this.position >= this.source.length;
    }
    nextCharacter() {
      var e = this.source[this.position++];
      return e === "\\" ? { value: this.source[this.position++], escaped: true } : { value: e, escaped: false };
    }
    record(e) {
      this.recorded.push(
        e
      );
    }
    newEntry(e) {
      var t;
      (this.recorded.length > 0 || e) && (t = this.recorded.join(""), t === "NULL" && !e && (t = null), t !== null && (t = this.transform(t)), this.entries.push(t), this.recorded = []);
    }
    consumeDimensions() {
      if (this.source[0] === "[")
        for (; !this.isEof(); ) {
          var e = this.nextCharacter();
          if (e.value === "=")
            break;
        }
    }
    parse(e) {
      var t, n, i;
      for (this.consumeDimensions(); !this.isEof(); )
        if (t = this.nextCharacter(), t.value === "{" && !i)
          this.dimension++, this.dimension > 1 && (n = new St2(this.source.substr(this.position - 1), this.transform), this.entries.push(n.parse(
            true
          )), this.position += n.position - 2);
        else if (t.value === "}" && !i) {
          if (this.dimension--, !this.dimension && (this.newEntry(), e))
            return this.entries;
        } else
          t.value === '"' && !t.escaped ? (i && this.newEntry(true), i = !i) : t.value === "," && !i ? this.newEntry() : this.record(t.value);
      if (this.dimension !== 0)
        throw new Error("array dimension not balanced");
      return this.entries;
    }
  }, "St");
  a(St, "ArrayParser");
  var er = St;
  function Oa(r) {
    return r;
  }
  __name(Oa, "Oa");
  a(Oa, "identity");
});
var rr = T((Mf, Pi) => {
  h();
  var Ua = tr();
  Pi.exports = { create: a(function(r, e) {
    return { parse: a(function() {
      return Ua.parse(r, e);
    }, "parse") };
  }, "create") };
});
var Bi = T((Uf, Li) => {
  "use strict";
  h();
  var Da = /(\d{1,})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})(\.\d{1,})?.*?( BC)?$/, Qa = /^(\d{1,})-(\d{2})-(\d{2})( BC)?$/, qa = /([Z+-])(\d{2})?:?(\d{2})?:?(\d{2})?/, Na = /^-?infinity$/;
  Li.exports = a(function(e) {
    if (Na.test(e))
      return Number(e.replace("i", "I"));
    var t = Da.exec(e);
    if (!t)
      return Wa(
        e
      ) || null;
    var n = !!t[8], i = parseInt(t[1], 10);
    n && (i = Ri(i));
    var s = parseInt(t[2], 10) - 1, o = t[3], u = parseInt(
      t[4],
      10
    ), c = parseInt(t[5], 10), l = parseInt(t[6], 10), f = t[7];
    f = f ? 1e3 * parseFloat(f) : 0;
    var m, g = Ha(e);
    return g != null ? (m = new Date(Date.UTC(i, s, o, u, c, l, f)), nr(i) && m.setUTCFullYear(i), g !== 0 && m.setTime(m.getTime() - g)) : (m = new Date(i, s, o, u, c, l, f), nr(i) && m.setFullYear(i)), m;
  }, "parseDate");
  function Wa(r) {
    var e = Qa.exec(r);
    if (e) {
      var t = parseInt(e[1], 10), n = !!e[4];
      n && (t = Ri(t));
      var i = parseInt(e[2], 10) - 1, s = e[3], o = new Date(t, i, s);
      return nr(
        t
      ) && o.setFullYear(t), o;
    }
  }
  __name(Wa, "Wa");
  a(Wa, "getDate");
  function Ha(r) {
    if (r.endsWith("+00"))
      return 0;
    var e = qa.exec(r.split(" ")[1]);
    if (e) {
      var t = e[1];
      if (t === "Z")
        return 0;
      var n = t === "-" ? -1 : 1, i = parseInt(e[2], 10) * 3600 + parseInt(
        e[3] || 0,
        10
      ) * 60 + parseInt(e[4] || 0, 10);
      return i * n * 1e3;
    }
  }
  __name(Ha, "Ha");
  a(Ha, "timeZoneOffset");
  function Ri(r) {
    return -(r - 1);
  }
  __name(Ri, "Ri");
  a(Ri, "bcYearToNegativeYear");
  function nr(r) {
    return r >= 0 && r < 100;
  }
  __name(nr, "nr");
  a(nr, "is0To99");
});
var Mi = T((qf, Fi) => {
  h();
  Fi.exports = $a;
  var ja = Object.prototype.hasOwnProperty;
  function $a(r) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var n in t)
        ja.call(t, n) && (r[n] = t[n]);
    }
    return r;
  }
  __name($a, "$a");
  a($a, "extend");
});
var Ui = T((Hf, Oi) => {
  "use strict";
  h();
  var Ga = Mi();
  Oi.exports = Me;
  function Me(r) {
    if (!(this instanceof Me))
      return new Me(r);
    Ga(this, iu(r));
  }
  __name(Me, "Me");
  a(Me, "PostgresInterval");
  var Ka = [
    "seconds",
    "minutes",
    "hours",
    "days",
    "months",
    "years"
  ];
  Me.prototype.toPostgres = function() {
    var r = Ka.filter(this.hasOwnProperty, this);
    return this.milliseconds && r.indexOf("seconds") < 0 && r.push("seconds"), r.length === 0 ? "0" : r.map(function(e) {
      var t = this[e] || 0;
      return e === "seconds" && this.milliseconds && (t = (t + this.milliseconds / 1e3).toFixed(6).replace(
        /\.?0+$/,
        ""
      )), t + " " + e;
    }, this).join(" ");
  };
  var Va = { years: "Y", months: "M", days: "D", hours: "H", minutes: "M", seconds: "S" }, za = ["years", "months", "days"], Ya = ["hours", "minutes", "seconds"];
  Me.prototype.toISOString = Me.prototype.toISO = function() {
    var r = za.map(t, this).join(""), e = Ya.map(t, this).join("");
    return "P" + r + "T" + e;
    function t(n) {
      var i = this[n] || 0;
      return n === "seconds" && this.milliseconds && (i = (i + this.milliseconds / 1e3).toFixed(6).replace(
        /0+$/,
        ""
      )), i + Va[n];
    }
    __name(t, "t");
  };
  var ir = "([+-]?\\d+)", Za = ir + "\\s+years?", Ja = ir + "\\s+mons?", Xa = ir + "\\s+days?", eu = "([+-])?([\\d]*):(\\d\\d):(\\d\\d)\\.?(\\d{1,6})?", tu = new RegExp([Za, Ja, Xa, eu].map(function(r) {
    return "(" + r + ")?";
  }).join("\\s*")), ki = { years: 2, months: 4, days: 6, hours: 9, minutes: 10, seconds: 11, milliseconds: 12 }, ru = ["hours", "minutes", "seconds", "milliseconds"];
  function nu(r) {
    var e = r + "000000".slice(r.length);
    return parseInt(
      e,
      10
    ) / 1e3;
  }
  __name(nu, "nu");
  a(nu, "parseMilliseconds");
  function iu(r) {
    if (!r)
      return {};
    var e = tu.exec(r), t = e[8] === "-";
    return Object.keys(ki).reduce(function(n, i) {
      var s = ki[i], o = e[s];
      return !o || (o = i === "milliseconds" ? nu(o) : parseInt(o, 10), !o) || (t && ~ru.indexOf(i) && (o *= -1), n[i] = o), n;
    }, {});
  }
  __name(iu, "iu");
  a(iu, "parse");
});
var qi = T((Gf, Qi) => {
  "use strict";
  h();
  var Di = d.from || d;
  Qi.exports = a(function(e) {
    if (/^\\x/.test(e))
      return Di(
        e.substr(2),
        "hex"
      );
    for (var t = "", n = 0; n < e.length; )
      if (e[n] !== "\\")
        t += e[n], ++n;
      else if (/[0-7]{3}/.test(e.substr(n + 1, 3)))
        t += String.fromCharCode(parseInt(e.substr(n + 1, 3), 8)), n += 4;
      else {
        for (var i = 1; n + i < e.length && e[n + i] === "\\"; )
          i++;
        for (var s = 0; s < Math.floor(i / 2); ++s)
          t += "\\";
        n += Math.floor(i / 2) * 2;
      }
    return Di(t, "binary");
  }, "parseBytea");
});
var Ki = T((zf, Gi) => {
  h();
  var Ke = tr(), Ve = rr(), Et = Bi(), Wi = Ui(), Hi = qi();
  function At(r) {
    return a(function(t) {
      return t === null ? t : r(t);
    }, "nullAllowed");
  }
  __name(At, "At");
  a(At, "allowNull");
  function ji(r) {
    return r === null ? r : r === "TRUE" || r === "t" || r === "true" || r === "y" || r === "yes" || r === "on" || r === "1";
  }
  __name(ji, "ji");
  a(ji, "parseBool");
  function su(r) {
    return r ? Ke.parse(r, ji) : null;
  }
  __name(su, "su");
  a(su, "parseBoolArray");
  function ou(r) {
    return parseInt(r, 10);
  }
  __name(ou, "ou");
  a(ou, "parseBaseTenInt");
  function sr(r) {
    return r ? Ke.parse(r, At(ou)) : null;
  }
  __name(sr, "sr");
  a(sr, "parseIntegerArray");
  function au(r) {
    return r ? Ke.parse(r, At(function(e) {
      return $i(e).trim();
    })) : null;
  }
  __name(au, "au");
  a(au, "parseBigIntegerArray");
  var uu = a(function(r) {
    if (!r)
      return null;
    var e = Ve.create(r, function(t) {
      return t !== null && (t = cr(t)), t;
    });
    return e.parse();
  }, "parsePointArray"), or = a(function(r) {
    if (!r)
      return null;
    var e = Ve.create(r, function(t) {
      return t !== null && (t = parseFloat(t)), t;
    });
    return e.parse();
  }, "parseFloatArray"), ee = a(function(r) {
    if (!r)
      return null;
    var e = Ve.create(r);
    return e.parse();
  }, "parseStringArray"), ar = a(function(r) {
    if (!r)
      return null;
    var e = Ve.create(
      r,
      function(t) {
        return t !== null && (t = Et(t)), t;
      }
    );
    return e.parse();
  }, "parseDateArray"), cu = a(function(r) {
    if (!r)
      return null;
    var e = Ve.create(r, function(t) {
      return t !== null && (t = Wi(t)), t;
    });
    return e.parse();
  }, "parseIntervalArray"), lu = a(function(r) {
    return r ? Ke.parse(r, At(Hi)) : null;
  }, "parseByteAArray"), ur = a(function(r) {
    return parseInt(r, 10);
  }, "parseInteger"), $i = a(function(r) {
    var e = String(r);
    return /^\d+$/.test(e) ? e : r;
  }, "parseBigInteger"), Ni = a(function(r) {
    return r ? Ke.parse(r, At(JSON.parse)) : null;
  }, "parseJsonArray"), cr = a(
    function(r) {
      return r[0] !== "(" ? null : (r = r.substring(1, r.length - 1).split(","), { x: parseFloat(r[0]), y: parseFloat(
        r[1]
      ) });
    },
    "parsePoint"
  ), fu = a(function(r) {
    if (r[0] !== "<" && r[1] !== "(")
      return null;
    for (var e = "(", t = "", n = false, i = 2; i < r.length - 1; i++) {
      if (n || (e += r[i]), r[i] === ")") {
        n = true;
        continue;
      } else if (!n)
        continue;
      r[i] !== "," && (t += r[i]);
    }
    var s = cr(e);
    return s.radius = parseFloat(t), s;
  }, "parseCircle"), hu = a(function(r) {
    r(20, $i), r(21, ur), r(23, ur), r(26, ur), r(700, parseFloat), r(701, parseFloat), r(16, ji), r(1082, Et), r(1114, Et), r(1184, Et), r(
      600,
      cr
    ), r(651, ee), r(718, fu), r(1e3, su), r(1001, lu), r(1005, sr), r(1007, sr), r(1028, sr), r(1016, au), r(1017, uu), r(1021, or), r(1022, or), r(1231, or), r(1014, ee), r(1015, ee), r(1008, ee), r(1009, ee), r(1040, ee), r(1041, ee), r(
      1115,
      ar
    ), r(1182, ar), r(1185, ar), r(1186, Wi), r(1187, cu), r(17, Hi), r(114, JSON.parse.bind(JSON)), r(3802, JSON.parse.bind(JSON)), r(199, Ni), r(3807, Ni), r(3907, ee), r(2951, ee), r(791, ee), r(1183, ee), r(1270, ee);
  }, "init");
  Gi.exports = { init: hu };
});
var zi = T((Jf, Vi) => {
  "use strict";
  h();
  var z = 1e6;
  function pu(r) {
    var e = r.readInt32BE(0), t = r.readUInt32BE(
      4
    ), n = "";
    e < 0 && (e = ~e + (t === 0), t = ~t + 1 >>> 0, n = "-");
    var i = "", s, o, u, c, l, f;
    {
      if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0)
        return n + u + i;
      for (c = "", l = 6 - u.length, f = 0; f < l; f++)
        c += "0";
      i = c + u + i;
    }
    {
      if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0)
        return n + u + i;
      for (c = "", l = 6 - u.length, f = 0; f < l; f++)
        c += "0";
      i = c + u + i;
    }
    {
      if (s = e % z, e = e / z >>> 0, o = 4294967296 * s + t, t = o / z >>> 0, u = "" + (o - z * t), t === 0 && e === 0)
        return n + u + i;
      for (c = "", l = 6 - u.length, f = 0; f < l; f++)
        c += "0";
      i = c + u + i;
    }
    return s = e % z, o = 4294967296 * s + t, u = "" + o % z, n + u + i;
  }
  __name(pu, "pu");
  a(pu, "readInt8");
  Vi.exports = pu;
});
var es = T((th, Xi) => {
  h();
  var du = zi(), B = a(function(r, e, t, n, i) {
    t = t || 0, n = n || false, i = i || function(w, S, k) {
      return w * Math.pow(2, k) + S;
    };
    var s = t >> 3, o = a(function(w) {
      return n ? ~w & 255 : w;
    }, "inv"), u = 255, c = 8 - t % 8;
    e < c && (u = 255 << 8 - e & 255, c = e), t && (u = u >> t % 8);
    var l = 0;
    t % 8 + e >= 8 && (l = i(0, o(r[s]) & u, c));
    for (var f = e + t >> 3, m = s + 1; m < f; m++)
      l = i(l, o(
        r[m]
      ), 8);
    var g = (e + t) % 8;
    return g > 0 && (l = i(l, o(r[f]) >> 8 - g, g)), l;
  }, "parseBits"), Ji = a(function(r, e, t) {
    var n = Math.pow(2, t - 1) - 1, i = B(r, 1), s = B(r, t, 1);
    if (s === 0)
      return 0;
    var o = 1, u = a(function(l, f, m) {
      l === 0 && (l = 1);
      for (var g = 1; g <= m; g++)
        o /= 2, (f & 1 << m - g) > 0 && (l += o);
      return l;
    }, "parsePrecisionBits"), c = B(r, e, t + 1, false, u);
    return s == Math.pow(
      2,
      t + 1
    ) - 1 ? c === 0 ? i === 0 ? 1 / 0 : -1 / 0 : NaN : (i === 0 ? 1 : -1) * Math.pow(2, s - n) * c;
  }, "parseFloatFromBits"), yu = a(function(r) {
    return B(r, 1) == 1 ? -1 * (B(r, 15, 1, true) + 1) : B(r, 15, 1);
  }, "parseInt16"), Yi = a(function(r) {
    return B(r, 1) == 1 ? -1 * (B(
      r,
      31,
      1,
      true
    ) + 1) : B(r, 31, 1);
  }, "parseInt32"), mu = a(function(r) {
    return Ji(r, 23, 8);
  }, "parseFloat32"), gu = a(function(r) {
    return Ji(r, 52, 11);
  }, "parseFloat64"), wu = a(function(r) {
    var e = B(r, 16, 32);
    if (e == 49152)
      return NaN;
    for (var t = Math.pow(1e4, B(r, 16, 16)), n = 0, i = [], s = B(r, 16), o = 0; o < s; o++)
      n += B(r, 16, 64 + 16 * o) * t, t /= 1e4;
    var u = Math.pow(10, B(
      r,
      16,
      48
    ));
    return (e === 0 ? 1 : -1) * Math.round(n * u) / u;
  }, "parseNumeric"), Zi = a(function(r, e) {
    var t = B(e, 1), n = B(
      e,
      63,
      1
    ), i = new Date((t === 0 ? 1 : -1) * n / 1e3 + 9466848e5);
    return r || i.setTime(i.getTime() + i.getTimezoneOffset() * 6e4), i.usec = n % 1e3, i.getMicroSeconds = function() {
      return this.usec;
    }, i.setMicroSeconds = function(s) {
      this.usec = s;
    }, i.getUTCMicroSeconds = function() {
      return this.usec;
    }, i;
  }, "parseDate"), ze = a(
    function(r) {
      for (var e = B(
        r,
        32
      ), t = B(r, 32, 32), n = B(r, 32, 64), i = 96, s = [], o = 0; o < e; o++)
        s[o] = B(r, 32, i), i += 32, i += 32;
      var u = a(function(l) {
        var f = B(r, 32, i);
        if (i += 32, f == 4294967295)
          return null;
        var m;
        if (l == 23 || l == 20)
          return m = B(r, f * 8, i), i += f * 8, m;
        if (l == 25)
          return m = r.toString(this.encoding, i >> 3, (i += f << 3) >> 3), m;
        console.log("ERROR: ElementType not implemented: " + l);
      }, "parseElement"), c = a(function(l, f) {
        var m = [], g;
        if (l.length > 1) {
          var w = l.shift();
          for (g = 0; g < w; g++)
            m[g] = c(l, f);
          l.unshift(w);
        } else
          for (g = 0; g < l[0]; g++)
            m[g] = u(f);
        return m;
      }, "parse");
      return c(s, n);
    },
    "parseArray"
  ), bu = a(function(r) {
    return r.toString("utf8");
  }, "parseText"), xu = a(function(r) {
    return r === null ? null : B(r, 8) > 0;
  }, "parseBool"), vu = a(function(r) {
    r(20, du), r(21, yu), r(23, Yi), r(26, Yi), r(1700, wu), r(700, mu), r(701, gu), r(16, xu), r(1114, Zi.bind(null, false)), r(1184, Zi.bind(null, true)), r(1e3, ze), r(1007, ze), r(1016, ze), r(1008, ze), r(1009, ze), r(25, bu);
  }, "init");
  Xi.exports = { init: vu };
});
var rs = T((ih, ts) => {
  h();
  ts.exports = {
    BOOL: 16,
    BYTEA: 17,
    CHAR: 18,
    INT8: 20,
    INT2: 21,
    INT4: 23,
    REGPROC: 24,
    TEXT: 25,
    OID: 26,
    TID: 27,
    XID: 28,
    CID: 29,
    JSON: 114,
    XML: 142,
    PG_NODE_TREE: 194,
    SMGR: 210,
    PATH: 602,
    POLYGON: 604,
    CIDR: 650,
    FLOAT4: 700,
    FLOAT8: 701,
    ABSTIME: 702,
    RELTIME: 703,
    TINTERVAL: 704,
    CIRCLE: 718,
    MACADDR8: 774,
    MONEY: 790,
    MACADDR: 829,
    INET: 869,
    ACLITEM: 1033,
    BPCHAR: 1042,
    VARCHAR: 1043,
    DATE: 1082,
    TIME: 1083,
    TIMESTAMP: 1114,
    TIMESTAMPTZ: 1184,
    INTERVAL: 1186,
    TIMETZ: 1266,
    BIT: 1560,
    VARBIT: 1562,
    NUMERIC: 1700,
    REFCURSOR: 1790,
    REGPROCEDURE: 2202,
    REGOPER: 2203,
    REGOPERATOR: 2204,
    REGCLASS: 2205,
    REGTYPE: 2206,
    UUID: 2950,
    TXID_SNAPSHOT: 2970,
    PG_LSN: 3220,
    PG_NDISTINCT: 3361,
    PG_DEPENDENCIES: 3402,
    TSVECTOR: 3614,
    TSQUERY: 3615,
    GTSVECTOR: 3642,
    REGCONFIG: 3734,
    REGDICTIONARY: 3769,
    JSONB: 3802,
    REGNAMESPACE: 4089,
    REGROLE: 4096
  };
});
var Je = T((Ze) => {
  h();
  var Su = Ki(), Eu = es(), Au = rr(), Cu = rs();
  Ze.getTypeParser = _u;
  Ze.setTypeParser = Tu;
  Ze.arrayParser = Au;
  Ze.builtins = Cu;
  var Ye = { text: {}, binary: {} };
  function ns(r) {
    return String(r);
  }
  __name(ns, "ns");
  a(ns, "noParse");
  function _u(r, e) {
    return e = e || "text", Ye[e] && Ye[e][r] || ns;
  }
  __name(_u, "_u");
  a(_u, "getTypeParser");
  function Tu(r, e, t) {
    typeof e == "function" && (t = e, e = "text"), Ye[e][r] = t;
  }
  __name(Tu, "Tu");
  a(Tu, "setTypeParser");
  Su.init(function(r, e) {
    Ye.text[r] = e;
  });
  Eu.init(function(r, e) {
    Ye.binary[r] = e;
  });
});
var _t = T((ch, is) => {
  "use strict";
  h();
  var Iu = Je();
  function Ct(r) {
    this._types = r || Iu, this.text = {}, this.binary = {};
  }
  __name(Ct, "Ct");
  a(Ct, "TypeOverrides");
  Ct.prototype.getOverrides = function(r) {
    switch (r) {
      case "text":
        return this.text;
      case "binary":
        return this.binary;
      default:
        return {};
    }
  };
  Ct.prototype.setTypeParser = function(r, e, t) {
    typeof e == "function" && (t = e, e = "text"), this.getOverrides(e)[r] = t;
  };
  Ct.prototype.getTypeParser = function(r, e) {
    return e = e || "text", this.getOverrides(e)[r] || this._types.getTypeParser(r, e);
  };
  is.exports = Ct;
});
function Xe(r) {
  let e = 1779033703, t = 3144134277, n = 1013904242, i = 2773480762, s = 1359893119, o = 2600822924, u = 528734635, c = 1541459225, l = 0, f = 0, m = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ], g = a((I, C) => I >>> C | I << 32 - C, "rrot"), w = new Uint32Array(64), S = new Uint8Array(64), k = a(() => {
    for (let R = 0, $ = 0; R < 16; R++, $ += 4)
      w[R] = S[$] << 24 | S[$ + 1] << 16 | S[$ + 2] << 8 | S[$ + 3];
    for (let R = 16; R < 64; R++) {
      let $ = g(w[R - 15], 7) ^ g(w[R - 15], 18) ^ w[R - 15] >>> 3, Ee = g(
        w[R - 2],
        17
      ) ^ g(w[R - 2], 19) ^ w[R - 2] >>> 10;
      w[R] = w[R - 16] + $ + w[R - 7] + Ee | 0;
    }
    let I = e, C = t, re = n, ne = i, j = s, oe = o, ae = u, me = c;
    for (let R = 0; R < 64; R++) {
      let $ = g(j, 6) ^ g(j, 11) ^ g(j, 25), Ee = j & oe ^ ~j & ae, ue = me + $ + Ee + m[R] + w[R] | 0, Te = g(I, 2) ^ g(
        I,
        13
      ) ^ g(I, 22), ce = I & C ^ I & re ^ C & re, G = Te + ce | 0;
      me = ae, ae = oe, oe = j, j = ne + ue | 0, ne = re, re = C, C = I, I = ue + G | 0;
    }
    e = e + I | 0, t = t + C | 0, n = n + re | 0, i = i + ne | 0, s = s + j | 0, o = o + oe | 0, u = u + ae | 0, c = c + me | 0, f = 0;
  }, "process"), Q = a(
    (I) => {
      typeof I == "string" && (I = new TextEncoder().encode(I));
      for (let C = 0; C < I.length; C++)
        S[f++] = I[C], f === 64 && k();
      l += I.length;
    },
    "add"
  ), he = a(() => {
    if (S[f++] = 128, f == 64 && k(), f + 8 > 64) {
      for (; f < 64; )
        S[f++] = 0;
      k();
    }
    for (; f < 58; )
      S[f++] = 0;
    let I = l * 8;
    S[f++] = I / 1099511627776 & 255, S[f++] = I / 4294967296 & 255, S[f++] = I >>> 24, S[f++] = I >>> 16 & 255, S[f++] = I >>> 8 & 255, S[f++] = I & 255, k();
    let C = new Uint8Array(32);
    return C[0] = e >>> 24, C[1] = e >>> 16 & 255, C[2] = e >>> 8 & 255, C[3] = e & 255, C[4] = t >>> 24, C[5] = t >>> 16 & 255, C[6] = t >>> 8 & 255, C[7] = t & 255, C[8] = n >>> 24, C[9] = n >>> 16 & 255, C[10] = n >>> 8 & 255, C[11] = n & 255, C[12] = i >>> 24, C[13] = i >>> 16 & 255, C[14] = i >>> 8 & 255, C[15] = i & 255, C[16] = s >>> 24, C[17] = s >>> 16 & 255, C[18] = s >>> 8 & 255, C[19] = s & 255, C[20] = o >>> 24, C[21] = o >>> 16 & 255, C[22] = o >>> 8 & 255, C[23] = o & 255, C[24] = u >>> 24, C[25] = u >>> 16 & 255, C[26] = u >>> 8 & 255, C[27] = u & 255, C[28] = c >>> 24, C[29] = c >>> 16 & 255, C[30] = c >>> 8 & 255, C[31] = c & 255, C;
  }, "digest");
  return r === void 0 ? { add: Q, digest: he } : (Q(r), he());
}
__name(Xe, "Xe");
var ss = K(() => {
  "use strict";
  h();
  a(Xe, "sha256");
});
var M;
var et;
var os = K(() => {
  "use strict";
  h();
  M = /* @__PURE__ */ __name(class M2 {
    constructor() {
      E(this, "_dataLength", 0);
      E(this, "_bufferLength", 0);
      E(this, "_state", new Int32Array(4));
      E(this, "_buffer", new ArrayBuffer(68));
      E(this, "_buffer8");
      E(this, "_buffer32");
      this._buffer8 = new Uint8Array(this._buffer, 0, 68), this._buffer32 = new Uint32Array(this._buffer, 0, 17), this.start();
    }
    static hashByteArray(e, t = false) {
      return this.onePassHasher.start().appendByteArray(
        e
      ).end(t);
    }
    static hashStr(e, t = false) {
      return this.onePassHasher.start().appendStr(e).end(t);
    }
    static hashAsciiStr(e, t = false) {
      return this.onePassHasher.start().appendAsciiStr(e).end(t);
    }
    static _hex(e) {
      let t = M2.hexChars, n = M2.hexOut, i, s, o, u;
      for (u = 0; u < 4; u += 1)
        for (s = u * 8, i = e[u], o = 0; o < 8; o += 2)
          n[s + 1 + o] = t.charAt(i & 15), i >>>= 4, n[s + 0 + o] = t.charAt(
            i & 15
          ), i >>>= 4;
      return n.join("");
    }
    static _md5cycle(e, t) {
      let n = e[0], i = e[1], s = e[2], o = e[3];
      n += (i & s | ~i & o) + t[0] - 680876936 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[1] - 389564586 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[2] + 606105819 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[3] - 1044525330 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[4] - 176418897 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[5] + 1200080426 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[6] - 1473231341 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[7] - 45705983 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[8] + 1770035416 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[9] - 1958414417 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[10] - 42063 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[11] - 1990404162 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[12] + 1804603682 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[13] - 40341101 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[14] - 1502002290 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[15] + 1236535329 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & o | s & ~o) + t[1] - 165796510 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[6] - 1069501632 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[11] + 643717713 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[0] - 373897302 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[5] - 701558691 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[10] + 38016083 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[15] - 660478335 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[4] - 405537848 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[9] + 568446438 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[14] - 1019803690 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[3] - 187363961 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[8] + 1163531501 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[13] - 1444681467 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[2] - 51403784 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[7] + 1735328473 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[12] - 1926607734 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i ^ s ^ o) + t[5] - 378558 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[8] - 2022574463 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[11] + 1839030562 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[14] - 35309556 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[1] - 1530992060 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[4] + 1272893353 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[7] - 155497632 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[10] - 1094730640 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[13] + 681279174 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[0] - 358537222 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[3] - 722521979 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[6] + 76029189 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[9] - 640364487 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[12] - 421815835 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[15] + 530742520 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[2] - 995338651 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (s ^ (i | ~o)) + t[0] - 198630844 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[7] + 1126891415 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[14] - 1416354905 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[5] - 57434055 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[12] + 1700485571 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[3] - 1894986606 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[10] - 1051523 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[1] - 2054922799 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[8] + 1873313359 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[15] - 30611744 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[6] - 1560198380 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[13] + 1309151649 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[4] - 145523070 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[11] - 1120210379 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[2] + 718787259 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[9] - 343485551 | 0, i = (i << 21 | i >>> 11) + s | 0, e[0] = n + e[0] | 0, e[1] = i + e[1] | 0, e[2] = s + e[2] | 0, e[3] = o + e[3] | 0;
    }
    start() {
      return this._dataLength = 0, this._bufferLength = 0, this._state.set(M2.stateIdentity), this;
    }
    appendStr(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o;
      for (o = 0; o < e.length; o += 1) {
        if (s = e.charCodeAt(o), s < 128)
          t[i++] = s;
        else if (s < 2048)
          t[i++] = (s >>> 6) + 192, t[i++] = s & 63 | 128;
        else if (s < 55296 || s > 56319)
          t[i++] = (s >>> 12) + 224, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
        else {
          if (s = (s - 55296) * 1024 + (e.charCodeAt(++o) - 56320) + 65536, s > 1114111)
            throw new Error(
              "Unicode standard supports code points up to U+10FFFF"
            );
          t[i++] = (s >>> 18) + 240, t[i++] = s >>> 12 & 63 | 128, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
        }
        i >= 64 && (this._dataLength += 64, M2._md5cycle(this._state, n), i -= 64, n[0] = n[16]);
      }
      return this._bufferLength = i, this;
    }
    appendAsciiStr(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
      for (; ; ) {
        for (s = Math.min(e.length - o, 64 - i); s--; )
          t[i++] = e.charCodeAt(o++);
        if (i < 64)
          break;
        this._dataLength += 64, M2._md5cycle(this._state, n), i = 0;
      }
      return this._bufferLength = i, this;
    }
    appendByteArray(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
      for (; ; ) {
        for (s = Math.min(e.length - o, 64 - i); s--; )
          t[i++] = e[o++];
        if (i < 64)
          break;
        this._dataLength += 64, M2._md5cycle(this._state, n), i = 0;
      }
      return this._bufferLength = i, this;
    }
    getState() {
      let e = this._state;
      return { buffer: String.fromCharCode.apply(null, Array.from(this._buffer8)), buflen: this._bufferLength, length: this._dataLength, state: [e[0], e[1], e[2], e[3]] };
    }
    setState(e) {
      let t = e.buffer, n = e.state, i = this._state, s;
      for (this._dataLength = e.length, this._bufferLength = e.buflen, i[0] = n[0], i[1] = n[1], i[2] = n[2], i[3] = n[3], s = 0; s < t.length; s += 1)
        this._buffer8[s] = t.charCodeAt(s);
    }
    end(e = false) {
      let t = this._bufferLength, n = this._buffer8, i = this._buffer32, s = (t >> 2) + 1;
      this._dataLength += t;
      let o = this._dataLength * 8;
      if (n[t] = 128, n[t + 1] = n[t + 2] = n[t + 3] = 0, i.set(M2.buffer32Identity.subarray(s), s), t > 55 && (M2._md5cycle(this._state, i), i.set(M2.buffer32Identity)), o <= 4294967295)
        i[14] = o;
      else {
        let u = o.toString(16).match(/(.*?)(.{0,8})$/);
        if (u === null)
          return;
        let c = parseInt(
          u[2],
          16
        ), l = parseInt(u[1], 16) || 0;
        i[14] = c, i[15] = l;
      }
      return M2._md5cycle(this._state, i), e ? this._state : M2._hex(
        this._state
      );
    }
  }, "M");
  a(M, "Md5"), E(M, "stateIdentity", new Int32Array([1732584193, -271733879, -1732584194, 271733878])), E(M, "buffer32Identity", new Int32Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])), E(M, "hexChars", "0123456789abcdef"), E(M, "hexOut", []), E(M, "onePassHasher", new M());
  et = M;
});
var lr = {};
se(lr, { createHash: () => Ru, createHmac: () => Lu, randomBytes: () => Pu });
function Pu(r) {
  return crypto.getRandomValues(d.alloc(r));
}
__name(Pu, "Pu");
function Ru(r) {
  if (r === "sha256")
    return { update: a(function(e) {
      return { digest: a(
        function() {
          return d.from(Xe(e));
        },
        "digest"
      ) };
    }, "update") };
  if (r === "md5")
    return { update: a(function(e) {
      return {
        digest: a(function() {
          return typeof e == "string" ? et.hashStr(e) : et.hashByteArray(e);
        }, "digest")
      };
    }, "update") };
  throw new Error(`Hash type '${r}' not supported`);
}
__name(Ru, "Ru");
function Lu(r, e) {
  if (r !== "sha256")
    throw new Error(`Only sha256 is supported (requested: '${r}')`);
  return { update: a(function(t) {
    return { digest: a(
      function() {
        typeof e == "string" && (e = new TextEncoder().encode(e)), typeof t == "string" && (t = new TextEncoder().encode(
          t
        ));
        let n = e.length;
        if (n > 64)
          e = Xe(e);
        else if (n < 64) {
          let c = new Uint8Array(64);
          c.set(e), e = c;
        }
        let i = new Uint8Array(
          64
        ), s = new Uint8Array(64);
        for (let c = 0; c < 64; c++)
          i[c] = 54 ^ e[c], s[c] = 92 ^ e[c];
        let o = new Uint8Array(t.length + 64);
        o.set(i, 0), o.set(t, 64);
        let u = new Uint8Array(96);
        return u.set(s, 0), u.set(Xe(o), 64), d.from(Xe(u));
      },
      "digest"
    ) };
  }, "update") };
}
__name(Lu, "Lu");
var fr = K(() => {
  "use strict";
  h();
  ss();
  os();
  a(Pu, "randomBytes");
  a(Ru, "createHash");
  a(Lu, "createHmac");
});
var tt = T((Sh, hr) => {
  "use strict";
  h();
  hr.exports = {
    host: "localhost",
    user: y.platform === "win32" ? y.env.USERNAME : y.env.USER,
    database: void 0,
    password: null,
    connectionString: void 0,
    port: 5432,
    rows: 0,
    binary: false,
    max: 10,
    idleTimeoutMillis: 3e4,
    client_encoding: "",
    ssl: false,
    application_name: void 0,
    fallback_application_name: void 0,
    options: void 0,
    parseInputDatesAsUTC: false,
    statement_timeout: false,
    lock_timeout: false,
    idle_in_transaction_session_timeout: false,
    query_timeout: false,
    connect_timeout: 0,
    keepalives: 1,
    keepalives_idle: 0
  };
  var ke = Je(), Bu = ke.getTypeParser(20, "text"), Fu = ke.getTypeParser(
    1016,
    "text"
  );
  hr.exports.__defineSetter__("parseInt8", function(r) {
    ke.setTypeParser(20, "text", r ? ke.getTypeParser(
      23,
      "text"
    ) : Bu), ke.setTypeParser(1016, "text", r ? ke.getTypeParser(1007, "text") : Fu);
  });
});
var rt = T((Ah, us) => {
  "use strict";
  h();
  var Mu = (fr(), O(lr)), ku = tt();
  function Ou(r) {
    var e = r.replace(
      /\\/g,
      "\\\\"
    ).replace(/"/g, '\\"');
    return '"' + e + '"';
  }
  __name(Ou, "Ou");
  a(Ou, "escapeElement");
  function as(r) {
    for (var e = "{", t = 0; t < r.length; t++)
      t > 0 && (e = e + ","), r[t] === null || typeof r[t] > "u" ? e = e + "NULL" : Array.isArray(r[t]) ? e = e + as(r[t]) : r[t] instanceof d ? e += "\\\\x" + r[t].toString("hex") : e += Ou(Tt(r[t]));
    return e = e + "}", e;
  }
  __name(as, "as");
  a(as, "arrayString");
  var Tt = a(function(r, e) {
    if (r == null)
      return null;
    if (r instanceof d)
      return r;
    if (ArrayBuffer.isView(r)) {
      var t = d.from(r.buffer, r.byteOffset, r.byteLength);
      return t.length === r.byteLength ? t : t.slice(r.byteOffset, r.byteOffset + r.byteLength);
    }
    return r instanceof Date ? ku.parseInputDatesAsUTC ? Qu(r) : Du(r) : Array.isArray(r) ? as(r) : typeof r == "object" ? Uu(r, e) : r.toString();
  }, "prepareValue");
  function Uu(r, e) {
    if (r && typeof r.toPostgres == "function") {
      if (e = e || [], e.indexOf(r) !== -1)
        throw new Error('circular reference detected while preparing "' + r + '" for query');
      return e.push(r), Tt(r.toPostgres(Tt), e);
    }
    return JSON.stringify(r);
  }
  __name(Uu, "Uu");
  a(Uu, "prepareObject");
  function W(r, e) {
    for (r = "" + r; r.length < e; )
      r = "0" + r;
    return r;
  }
  __name(W, "W");
  a(W, "pad");
  function Du(r) {
    var e = -r.getTimezoneOffset(), t = r.getFullYear(), n = t < 1;
    n && (t = Math.abs(t) + 1);
    var i = W(t, 4) + "-" + W(r.getMonth() + 1, 2) + "-" + W(r.getDate(), 2) + "T" + W(
      r.getHours(),
      2
    ) + ":" + W(r.getMinutes(), 2) + ":" + W(r.getSeconds(), 2) + "." + W(r.getMilliseconds(), 3);
    return e < 0 ? (i += "-", e *= -1) : i += "+", i += W(Math.floor(e / 60), 2) + ":" + W(e % 60, 2), n && (i += " BC"), i;
  }
  __name(Du, "Du");
  a(Du, "dateToString");
  function Qu(r) {
    var e = r.getUTCFullYear(), t = e < 1;
    t && (e = Math.abs(e) + 1);
    var n = W(e, 4) + "-" + W(r.getUTCMonth() + 1, 2) + "-" + W(r.getUTCDate(), 2) + "T" + W(r.getUTCHours(), 2) + ":" + W(r.getUTCMinutes(), 2) + ":" + W(r.getUTCSeconds(), 2) + "." + W(
      r.getUTCMilliseconds(),
      3
    );
    return n += "+00:00", t && (n += " BC"), n;
  }
  __name(Qu, "Qu");
  a(Qu, "dateToStringUTC");
  function qu(r, e, t) {
    return r = typeof r == "string" ? { text: r } : r, e && (typeof e == "function" ? r.callback = e : r.values = e), t && (r.callback = t), r;
  }
  __name(qu, "qu");
  a(qu, "normalizeQueryConfig");
  var pr = a(function(r) {
    return Mu.createHash("md5").update(r, "utf-8").digest("hex");
  }, "md5"), Nu = a(
    function(r, e, t) {
      var n = pr(e + r), i = pr(d.concat([d.from(n), t]));
      return "md5" + i;
    },
    "postgresMd5PasswordHash"
  );
  us.exports = {
    prepareValue: a(function(e) {
      return Tt(e);
    }, "prepareValueWrapper"),
    normalizeQueryConfig: qu,
    postgresMd5PasswordHash: Nu,
    md5: pr
  };
});
var nt = {};
se(nt, { default: () => ju });
var ju;
var it = K(() => {
  "use strict";
  h();
  ju = {};
});
var xs = T((qh, bs) => {
  "use strict";
  h();
  var dr = (fr(), O(lr));
  function $u(r) {
    if (r.indexOf("SCRAM-SHA-256") === -1)
      throw new Error("SASL: Only mechanism SCRAM-SHA-256 is currently supported");
    let e = dr.randomBytes(
      18
    ).toString("base64");
    return { mechanism: "SCRAM-SHA-256", clientNonce: e, response: "n,,n=*,r=" + e, message: "SASLInitialResponse" };
  }
  __name($u, "$u");
  a($u, "startSession");
  function Gu(r, e, t) {
    if (r.message !== "SASLInitialResponse")
      throw new Error(
        "SASL: Last message was not SASLInitialResponse"
      );
    if (typeof e != "string")
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string");
    if (typeof t != "string")
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: serverData must be a string");
    let n = zu(t);
    if (n.nonce.startsWith(r.clientNonce)) {
      if (n.nonce.length === r.clientNonce.length)
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
    } else
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
    var i = d.from(n.salt, "base64"), s = Ju(e, i, n.iteration), o = Oe(s, "Client Key"), u = Zu(
      o
    ), c = "n=*,r=" + r.clientNonce, l = "r=" + n.nonce + ",s=" + n.salt + ",i=" + n.iteration, f = "c=biws,r=" + n.nonce, m = c + "," + l + "," + f, g = Oe(u, m), w = ws(o, g), S = w.toString("base64"), k = Oe(s, "Server Key"), Q = Oe(k, m);
    r.message = "SASLResponse", r.serverSignature = Q.toString("base64"), r.response = f + ",p=" + S;
  }
  __name(Gu, "Gu");
  a(Gu, "continueSession");
  function Ku(r, e) {
    if (r.message !== "SASLResponse")
      throw new Error("SASL: Last message was not SASLResponse");
    if (typeof e != "string")
      throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: serverData must be a string");
    let { serverSignature: t } = Yu(
      e
    );
    if (t !== r.serverSignature)
      throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature does not match");
  }
  __name(Ku, "Ku");
  a(Ku, "finalizeSession");
  function Vu(r) {
    if (typeof r != "string")
      throw new TypeError("SASL: text must be a string");
    return r.split("").map((e, t) => r.charCodeAt(t)).every((e) => e >= 33 && e <= 43 || e >= 45 && e <= 126);
  }
  __name(Vu, "Vu");
  a(Vu, "isPrintableChars");
  function ms(r) {
    return /^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(r);
  }
  __name(ms, "ms");
  a(ms, "isBase64");
  function gs(r) {
    if (typeof r != "string")
      throw new TypeError("SASL: attribute pairs text must be a string");
    return new Map(r.split(",").map((e) => {
      if (!/^.=/.test(e))
        throw new Error("SASL: Invalid attribute pair entry");
      let t = e[0], n = e.substring(2);
      return [t, n];
    }));
  }
  __name(gs, "gs");
  a(gs, "parseAttributePairs");
  function zu(r) {
    let e = gs(r), t = e.get("r");
    if (t) {
      if (!Vu(t))
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce must only contain printable characters");
    } else
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing");
    let n = e.get("s");
    if (n) {
      if (!ms(n))
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt must be base64");
    } else
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing");
    let i = e.get("i");
    if (i) {
      if (!/^[1-9][0-9]*$/.test(i))
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: invalid iteration count");
    } else
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration missing");
    let s = parseInt(i, 10);
    return { nonce: t, salt: n, iteration: s };
  }
  __name(zu, "zu");
  a(zu, "parseServerFirstMessage");
  function Yu(r) {
    let t = gs(r).get("v");
    if (t) {
      if (!ms(t))
        throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature must be base64");
    } else
      throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature is missing");
    return { serverSignature: t };
  }
  __name(Yu, "Yu");
  a(Yu, "parseServerFinalMessage");
  function ws(r, e) {
    if (!d.isBuffer(r))
      throw new TypeError("first argument must be a Buffer");
    if (!d.isBuffer(e))
      throw new TypeError(
        "second argument must be a Buffer"
      );
    if (r.length !== e.length)
      throw new Error("Buffer lengths must match");
    if (r.length === 0)
      throw new Error("Buffers cannot be empty");
    return d.from(r.map((t, n) => r[n] ^ e[n]));
  }
  __name(ws, "ws");
  a(ws, "xorBuffers");
  function Zu(r) {
    return dr.createHash("sha256").update(r).digest();
  }
  __name(Zu, "Zu");
  a(Zu, "sha256");
  function Oe(r, e) {
    return dr.createHmac("sha256", r).update(e).digest();
  }
  __name(Oe, "Oe");
  a(Oe, "hmacSha256");
  function Ju(r, e, t) {
    for (var n = Oe(
      r,
      d.concat([e, d.from([0, 0, 0, 1])])
    ), i = n, s = 0; s < t - 1; s++)
      n = Oe(r, n), i = ws(i, n);
    return i;
  }
  __name(Ju, "Ju");
  a(Ju, "Hi");
  bs.exports = { startSession: $u, continueSession: Gu, finalizeSession: Ku };
});
var yr = {};
se(yr, { join: () => Xu });
function Xu(...r) {
  return r.join("/");
}
__name(Xu, "Xu");
var mr = K(() => {
  "use strict";
  h();
  a(
    Xu,
    "join"
  );
});
var gr = {};
se(gr, { stat: () => ec });
function ec(r, e) {
  e(new Error("No filesystem"));
}
__name(ec, "ec");
var wr = K(() => {
  "use strict";
  h();
  a(ec, "stat");
});
var br = {};
se(br, { default: () => tc });
var tc;
var xr = K(() => {
  "use strict";
  h();
  tc = {};
});
var vs = {};
se(vs, { StringDecoder: () => vr });
var Sr;
var vr;
var Ss = K(() => {
  "use strict";
  h();
  Sr = /* @__PURE__ */ __name(class Sr {
    constructor(e) {
      E(this, "td");
      this.td = new TextDecoder(e);
    }
    write(e) {
      return this.td.decode(e, { stream: true });
    }
    end(e) {
      return this.td.decode(e);
    }
  }, "Sr");
  a(Sr, "StringDecoder");
  vr = Sr;
});
var _s = T((Yh, Cs) => {
  "use strict";
  h();
  var { Transform: rc } = (xr(), O(br)), { StringDecoder: nc } = (Ss(), O(vs)), Se = Symbol(
    "last"
  ), It = Symbol("decoder");
  function ic(r, e, t) {
    let n;
    if (this.overflow) {
      if (n = this[It].write(r).split(
        this.matcher
      ), n.length === 1)
        return t();
      n.shift(), this.overflow = false;
    } else
      this[Se] += this[It].write(r), n = this[Se].split(this.matcher);
    this[Se] = n.pop();
    for (let i = 0; i < n.length; i++)
      try {
        As(this, this.mapper(n[i]));
      } catch (s) {
        return t(s);
      }
    if (this.overflow = this[Se].length > this.maxLength, this.overflow && !this.skipOverflow) {
      t(new Error(
        "maximum buffer reached"
      ));
      return;
    }
    t();
  }
  __name(ic, "ic");
  a(ic, "transform");
  function sc(r) {
    if (this[Se] += this[It].end(), this[Se])
      try {
        As(this, this.mapper(this[Se]));
      } catch (e) {
        return r(e);
      }
    r();
  }
  __name(sc, "sc");
  a(sc, "flush");
  function As(r, e) {
    e !== void 0 && r.push(e);
  }
  __name(As, "As");
  a(As, "push");
  function Es(r) {
    return r;
  }
  __name(Es, "Es");
  a(Es, "noop");
  function oc(r, e, t) {
    switch (r = r || /\r?\n/, e = e || Es, t = t || {}, arguments.length) {
      case 1:
        typeof r == "function" ? (e = r, r = /\r?\n/) : typeof r == "object" && !(r instanceof RegExp) && !r[Symbol.split] && (t = r, r = /\r?\n/);
        break;
      case 2:
        typeof r == "function" ? (t = e, e = r, r = /\r?\n/) : typeof e == "object" && (t = e, e = Es);
    }
    t = Object.assign({}, t), t.autoDestroy = true, t.transform = ic, t.flush = sc, t.readableObjectMode = true;
    let n = new rc(t);
    return n[Se] = "", n[It] = new nc("utf8"), n.matcher = r, n.mapper = e, n.maxLength = t.maxLength, n.skipOverflow = t.skipOverflow || false, n.overflow = false, n._destroy = function(i, s) {
      this._writableState.errorEmitted = false, s(i);
    }, n;
  }
  __name(oc, "oc");
  a(oc, "split");
  Cs.exports = oc;
});
var Ps = T((Xh, ye) => {
  "use strict";
  h();
  var Ts = (mr(), O(yr)), ac = (xr(), O(br)).Stream, uc = _s(), Is = (it(), O(nt)), cc = 5432, Pt = y.platform === "win32", st = y.stderr, lc2 = 56, fc = 7, hc = 61440, pc = 32768;
  function dc(r) {
    return (r & hc) == pc;
  }
  __name(dc, "dc");
  a(dc, "isRegFile");
  var Ue = ["host", "port", "database", "user", "password"], Er = Ue.length, yc = Ue[Er - 1];
  function Ar() {
    var r = st instanceof ac && st.writable === true;
    if (r) {
      var e = Array.prototype.slice.call(arguments).concat(`
`);
      st.write(Is.format.apply(Is, e));
    }
  }
  __name(Ar, "Ar");
  a(Ar, "warn");
  Object.defineProperty(ye.exports, "isWin", { get: a(function() {
    return Pt;
  }, "get"), set: a(function(r) {
    Pt = r;
  }, "set") });
  ye.exports.warnTo = function(r) {
    var e = st;
    return st = r, e;
  };
  ye.exports.getFileName = function(r) {
    var e = r || y.env, t = e.PGPASSFILE || (Pt ? Ts.join(e.APPDATA || "./", "postgresql", "pgpass.conf") : Ts.join(e.HOME || "./", ".pgpass"));
    return t;
  };
  ye.exports.usePgPass = function(r, e) {
    return Object.prototype.hasOwnProperty.call(y.env, "PGPASSWORD") ? false : Pt ? true : (e = e || "<unkn>", dc(r.mode) ? r.mode & (lc2 | fc) ? (Ar('WARNING: password file "%s" has group or world access; permissions should be u=rw (0600) or less', e), false) : true : (Ar('WARNING: password file "%s" is not a plain file', e), false));
  };
  var mc = ye.exports.match = function(r, e) {
    return Ue.slice(0, -1).reduce(function(t, n, i) {
      return i == 1 && Number(r[n] || cc) === Number(
        e[n]
      ) ? t && true : t && (e[n] === "*" || e[n] === r[n]);
    }, true);
  };
  ye.exports.getPassword = function(r, e, t) {
    var n, i = e.pipe(
      uc()
    );
    function s(c) {
      var l = gc(c);
      l && wc(l) && mc(r, l) && (n = l[yc], i.end());
    }
    __name(s, "s");
    a(s, "onLine");
    var o = a(function() {
      e.destroy(), t(n);
    }, "onEnd"), u = a(function(c) {
      e.destroy(), Ar("WARNING: error on reading file: %s", c), t(
        void 0
      );
    }, "onErr");
    e.on("error", u), i.on("data", s).on("end", o).on("error", u);
  };
  var gc = ye.exports.parseLine = function(r) {
    if (r.length < 11 || r.match(/^\s+#/))
      return null;
    for (var e = "", t = "", n = 0, i = 0, s = 0, o = {}, u = false, c = a(
      function(f, m, g) {
        var w = r.substring(m, g);
        Object.hasOwnProperty.call(y.env, "PGPASS_NO_DEESCAPE") || (w = w.replace(/\\([:\\])/g, "$1")), o[Ue[f]] = w;
      },
      "addToObj"
    ), l = 0; l < r.length - 1; l += 1) {
      if (e = r.charAt(l + 1), t = r.charAt(
        l
      ), u = n == Er - 1, u) {
        c(n, i);
        break;
      }
      l >= 0 && e == ":" && t !== "\\" && (c(n, i, l + 1), i = l + 2, n += 1);
    }
    return o = Object.keys(o).length === Er ? o : null, o;
  }, wc = ye.exports.isValidEntry = function(r) {
    for (var e = { 0: function(o) {
      return o.length > 0;
    }, 1: function(o) {
      return o === "*" ? true : (o = Number(o), isFinite(o) && o > 0 && o < 9007199254740992 && Math.floor(o) === o);
    }, 2: function(o) {
      return o.length > 0;
    }, 3: function(o) {
      return o.length > 0;
    }, 4: function(o) {
      return o.length > 0;
    } }, t = 0; t < Ue.length; t += 1) {
      var n = e[t], i = r[Ue[t]] || "", s = n(i);
      if (!s)
        return false;
    }
    return true;
  };
});
var Ls = T((np, Cr) => {
  "use strict";
  h();
  var rp = (mr(), O(yr)), Rs = (wr(), O(gr)), Rt = Ps();
  Cr.exports = function(r, e) {
    var t = Rt.getFileName();
    Rs.stat(t, function(n, i) {
      if (n || !Rt.usePgPass(i, t))
        return e(void 0);
      var s = Rs.createReadStream(
        t
      );
      Rt.getPassword(r, s, e);
    });
  };
  Cr.exports.warnTo = Rt.warnTo;
});
var Bs = {};
se(Bs, { default: () => bc });
var bc;
var Fs = K(() => {
  "use strict";
  h();
  bc = {};
});
var Ms = {};
se(Ms, { parse: () => xc });
function xc(r, e = false) {
  let { protocol: t } = new URL(r), n = "http:" + r.substring(
    t.length
  ), { username: i, password: s, host: o, hostname: u, port: c, pathname: l, search: f, searchParams: m, hash: g } = new URL(
    n
  );
  s = decodeURIComponent(s), i = decodeURIComponent(i), l = decodeURIComponent(l);
  let w = i + ":" + s, S = e ? Object.fromEntries(m.entries()) : f;
  return {
    href: r,
    protocol: t,
    auth: w,
    username: i,
    password: s,
    host: o,
    hostname: u,
    port: c,
    pathname: l,
    search: f,
    query: S,
    hash: g
  };
}
__name(xc, "xc");
var ks = K(() => {
  "use strict";
  h();
  a(xc, "parse");
});
var Ir = T((up, Os) => {
  "use strict";
  h();
  var vc = (ks(), O(Ms)), _r = (wr(), O(gr));
  function Tr(r) {
    if (r.charAt(0) === "/") {
      var t = r.split(" ");
      return { host: t[0], database: t[1] };
    }
    var e = vc.parse(/ |%[^a-f0-9]|%[a-f0-9][^a-f0-9]/i.test(r) ? encodeURI(r).replace(/\%25(\d\d)/g, "%$1") : r, true), t = e.query;
    for (var n in t)
      Array.isArray(t[n]) && (t[n] = t[n][t[n].length - 1]);
    var i = (e.auth || ":").split(":");
    if (t.user = i[0], t.password = i.splice(1).join(
      ":"
    ), t.port = e.port, e.protocol == "socket:")
      return t.host = decodeURI(e.pathname), t.database = e.query.db, t.client_encoding = e.query.encoding, t;
    t.host || (t.host = e.hostname);
    var s = e.pathname;
    if (!t.host && s && /^%2f/i.test(s)) {
      var o = s.split("/");
      t.host = decodeURIComponent(o[0]), s = o.splice(1).join("/");
    }
    switch (s && s.charAt(
      0
    ) === "/" && (s = s.slice(1) || null), t.database = s && decodeURI(s), (t.ssl === "true" || t.ssl === "1") && (t.ssl = true), t.ssl === "0" && (t.ssl = false), (t.sslcert || t.sslkey || t.sslrootcert || t.sslmode) && (t.ssl = {}), t.sslcert && (t.ssl.cert = _r.readFileSync(t.sslcert).toString()), t.sslkey && (t.ssl.key = _r.readFileSync(t.sslkey).toString()), t.sslrootcert && (t.ssl.ca = _r.readFileSync(t.sslrootcert).toString()), t.sslmode) {
      case "disable": {
        t.ssl = false;
        break;
      }
      case "prefer":
      case "require":
      case "verify-ca":
      case "verify-full":
        break;
      case "no-verify": {
        t.ssl.rejectUnauthorized = false;
        break;
      }
    }
    return t;
  }
  __name(Tr, "Tr");
  a(Tr, "parse");
  Os.exports = Tr;
  Tr.parse = Tr;
});
var Lt = T((fp, Qs) => {
  "use strict";
  h();
  var Sc = (Fs(), O(Bs)), Ds = tt(), Us = Ir().parse, H = a(function(r, e, t) {
    return t === void 0 ? t = y.env["PG" + r.toUpperCase()] : t === false || (t = y.env[t]), e[r] || t || Ds[r];
  }, "val"), Ec = a(function() {
    switch (y.env.PGSSLMODE) {
      case "disable":
        return false;
      case "prefer":
      case "require":
      case "verify-ca":
      case "verify-full":
        return true;
      case "no-verify":
        return { rejectUnauthorized: false };
    }
    return Ds.ssl;
  }, "readSSLConfigFromEnvironment"), De = a(function(r) {
    return "'" + ("" + r).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
  }, "quoteParamValue"), te2 = a(function(r, e, t) {
    var n = e[t];
    n != null && r.push(t + "=" + De(n));
  }, "add"), Rr = /* @__PURE__ */ __name(class Rr {
    constructor(e) {
      e = typeof e == "string" ? Us(e) : e || {}, e.connectionString && (e = Object.assign({}, e, Us(e.connectionString))), this.user = H("user", e), this.database = H("database", e), this.database === void 0 && (this.database = this.user), this.port = parseInt(H("port", e), 10), this.host = H("host", e), Object.defineProperty(this, "password", {
        configurable: true,
        enumerable: false,
        writable: true,
        value: H("password", e)
      }), this.binary = H("binary", e), this.options = H("options", e), this.ssl = typeof e.ssl > "u" ? Ec() : e.ssl, typeof this.ssl == "string" && this.ssl === "true" && (this.ssl = true), this.ssl === "no-verify" && (this.ssl = { rejectUnauthorized: false }), this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this.client_encoding = H("client_encoding", e), this.replication = H("replication", e), this.isDomainSocket = !(this.host || "").indexOf("/"), this.application_name = H("application_name", e, "PGAPPNAME"), this.fallback_application_name = H("fallback_application_name", e, false), this.statement_timeout = H("statement_timeout", e, false), this.lock_timeout = H("lock_timeout", e, false), this.idle_in_transaction_session_timeout = H("idle_in_transaction_session_timeout", e, false), this.query_timeout = H("query_timeout", e, false), e.connectionTimeoutMillis === void 0 ? this.connect_timeout = y.env.PGCONNECT_TIMEOUT || 0 : this.connect_timeout = Math.floor(e.connectionTimeoutMillis / 1e3), e.keepAlive === false ? this.keepalives = 0 : e.keepAlive === true && (this.keepalives = 1), typeof e.keepAliveInitialDelayMillis == "number" && (this.keepalives_idle = Math.floor(e.keepAliveInitialDelayMillis / 1e3));
    }
    getLibpqConnectionString(e) {
      var t = [];
      te2(t, this, "user"), te2(t, this, "password"), te2(t, this, "port"), te2(t, this, "application_name"), te2(
        t,
        this,
        "fallback_application_name"
      ), te2(t, this, "connect_timeout"), te2(t, this, "options");
      var n = typeof this.ssl == "object" ? this.ssl : this.ssl ? { sslmode: this.ssl } : {};
      if (te2(t, n, "sslmode"), te2(t, n, "sslca"), te2(t, n, "sslkey"), te2(t, n, "sslcert"), te2(t, n, "sslrootcert"), this.database && t.push("dbname=" + De(this.database)), this.replication && t.push("replication=" + De(this.replication)), this.host && t.push("host=" + De(this.host)), this.isDomainSocket)
        return e(null, t.join(" "));
      this.client_encoding && t.push("client_encoding=" + De(this.client_encoding)), Sc.lookup(this.host, function(i, s) {
        return i ? e(i, null) : (t.push("hostaddr=" + De(s)), e(null, t.join(" ")));
      });
    }
  }, "Rr");
  a(Rr, "ConnectionParameters");
  var Pr = Rr;
  Qs.exports = Pr;
});
var Ws = T((dp, Ns) => {
  "use strict";
  h();
  var Ac = Je(), qs = /^([A-Za-z]+)(?: (\d+))?(?: (\d+))?/, Br = /* @__PURE__ */ __name(class Br {
    constructor(e, t) {
      this.command = null, this.rowCount = null, this.oid = null, this.rows = [], this.fields = [], this._parsers = void 0, this._types = t, this.RowCtor = null, this.rowAsArray = e === "array", this.rowAsArray && (this.parseRow = this._parseRowAsArray);
    }
    addCommandComplete(e) {
      var t;
      e.text ? t = qs.exec(e.text) : t = qs.exec(e.command), t && (this.command = t[1], t[3] ? (this.oid = parseInt(
        t[2],
        10
      ), this.rowCount = parseInt(t[3], 10)) : t[2] && (this.rowCount = parseInt(t[2], 10)));
    }
    _parseRowAsArray(e) {
      for (var t = new Array(
        e.length
      ), n = 0, i = e.length; n < i; n++) {
        var s = e[n];
        s !== null ? t[n] = this._parsers[n](s) : t[n] = null;
      }
      return t;
    }
    parseRow(e) {
      for (var t = {}, n = 0, i = e.length; n < i; n++) {
        var s = e[n], o = this.fields[n].name;
        s !== null ? t[o] = this._parsers[n](
          s
        ) : t[o] = null;
      }
      return t;
    }
    addRow(e) {
      this.rows.push(e);
    }
    addFields(e) {
      this.fields = e, this.fields.length && (this._parsers = new Array(e.length));
      for (var t = 0; t < e.length; t++) {
        var n = e[t];
        this._types ? this._parsers[t] = this._types.getTypeParser(n.dataTypeID, n.format || "text") : this._parsers[t] = Ac.getTypeParser(n.dataTypeID, n.format || "text");
      }
    }
  }, "Br");
  a(Br, "Result");
  var Lr = Br;
  Ns.exports = Lr;
});
var Gs = T((gp, $s) => {
  "use strict";
  h();
  var { EventEmitter: Cc } = ve(), Hs = Ws(), js = rt(), Mr = /* @__PURE__ */ __name(class Mr extends Cc {
    constructor(e, t, n) {
      super(), e = js.normalizeQueryConfig(e, t, n), this.text = e.text, this.values = e.values, this.rows = e.rows, this.types = e.types, this.name = e.name, this.binary = e.binary, this.portal = e.portal || "", this.callback = e.callback, this._rowMode = e.rowMode, y.domain && e.callback && (this.callback = y.domain.bind(e.callback)), this._result = new Hs(this._rowMode, this.types), this._results = this._result, this.isPreparedStatement = false, this._canceledDueToError = false, this._promise = null;
    }
    requiresPreparation() {
      return this.name || this.rows ? true : !this.text || !this.values ? false : this.values.length > 0;
    }
    _checkForMultirow() {
      this._result.command && (Array.isArray(this._results) || (this._results = [this._result]), this._result = new Hs(this._rowMode, this.types), this._results.push(this._result));
    }
    handleRowDescription(e) {
      this._checkForMultirow(), this._result.addFields(e.fields), this._accumulateRows = this.callback || !this.listeners("row").length;
    }
    handleDataRow(e) {
      let t;
      if (!this._canceledDueToError) {
        try {
          t = this._result.parseRow(
            e.fields
          );
        } catch (n) {
          this._canceledDueToError = n;
          return;
        }
        this.emit("row", t, this._result), this._accumulateRows && this._result.addRow(t);
      }
    }
    handleCommandComplete(e, t) {
      this._checkForMultirow(), this._result.addCommandComplete(
        e
      ), this.rows && t.sync();
    }
    handleEmptyQuery(e) {
      this.rows && e.sync();
    }
    handleError(e, t) {
      if (this._canceledDueToError && (e = this._canceledDueToError, this._canceledDueToError = false), this.callback)
        return this.callback(e);
      this.emit("error", e);
    }
    handleReadyForQuery(e) {
      if (this._canceledDueToError)
        return this.handleError(
          this._canceledDueToError,
          e
        );
      if (this.callback)
        try {
          this.callback(null, this._results);
        } catch (t) {
          y.nextTick(() => {
            throw t;
          });
        }
      this.emit(
        "end",
        this._results
      );
    }
    submit(e) {
      if (typeof this.text != "string" && typeof this.name != "string")
        return new Error(
          "A query must have either text or a name. Supplying neither is unsupported."
        );
      let t = e.parsedStatements[this.name];
      return this.text && t && this.text !== t ? new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`) : this.values && !Array.isArray(this.values) ? new Error("Query values must be an array") : (this.requiresPreparation() ? this.prepare(e) : e.query(this.text), null);
    }
    hasBeenParsed(e) {
      return this.name && e.parsedStatements[this.name];
    }
    handlePortalSuspended(e) {
      this._getRows(e, this.rows);
    }
    _getRows(e, t) {
      e.execute({ portal: this.portal, rows: t }), t ? e.flush() : e.sync();
    }
    prepare(e) {
      this.isPreparedStatement = true, this.hasBeenParsed(e) || e.parse({ text: this.text, name: this.name, types: this.types });
      try {
        e.bind({ portal: this.portal, statement: this.name, values: this.values, binary: this.binary, valueMapper: js.prepareValue });
      } catch (t) {
        this.handleError(t, e);
        return;
      }
      e.describe({ type: "P", name: this.portal || "" }), this._getRows(e, this.rows);
    }
    handleCopyInResponse(e) {
      e.sendCopyFail("No source stream defined");
    }
    handleCopyData(e, t) {
    }
  }, "Mr");
  a(Mr, "Query");
  var Fr = Mr;
  $s.exports = Fr;
});
var ln = T((_) => {
  "use strict";
  h();
  Object.defineProperty(_, "__esModule", { value: true });
  _.NoticeMessage = _.DataRowMessage = _.CommandCompleteMessage = _.ReadyForQueryMessage = _.NotificationResponseMessage = _.BackendKeyDataMessage = _.AuthenticationMD5Password = _.ParameterStatusMessage = _.ParameterDescriptionMessage = _.RowDescriptionMessage = _.Field = _.CopyResponse = _.CopyDataMessage = _.DatabaseError = _.copyDone = _.emptyQuery = _.replicationStart = _.portalSuspended = _.noData = _.closeComplete = _.bindComplete = _.parseComplete = void 0;
  _.parseComplete = { name: "parseComplete", length: 5 };
  _.bindComplete = { name: "bindComplete", length: 5 };
  _.closeComplete = { name: "closeComplete", length: 5 };
  _.noData = { name: "noData", length: 5 };
  _.portalSuspended = { name: "portalSuspended", length: 5 };
  _.replicationStart = { name: "replicationStart", length: 4 };
  _.emptyQuery = { name: "emptyQuery", length: 4 };
  _.copyDone = { name: "copyDone", length: 4 };
  var zr = /* @__PURE__ */ __name(class zr extends Error {
    constructor(e, t, n) {
      super(e), this.length = t, this.name = n;
    }
  }, "zr");
  a(zr, "DatabaseError");
  var kr = zr;
  _.DatabaseError = kr;
  var Yr = /* @__PURE__ */ __name(class Yr {
    constructor(e, t) {
      this.length = e, this.chunk = t, this.name = "copyData";
    }
  }, "Yr");
  a(Yr, "CopyDataMessage");
  var Or = Yr;
  _.CopyDataMessage = Or;
  var Zr = /* @__PURE__ */ __name(class Zr {
    constructor(e, t, n, i) {
      this.length = e, this.name = t, this.binary = n, this.columnTypes = new Array(i);
    }
  }, "Zr");
  a(Zr, "CopyResponse");
  var Ur = Zr;
  _.CopyResponse = Ur;
  var Jr = /* @__PURE__ */ __name(class Jr {
    constructor(e, t, n, i, s, o, u) {
      this.name = e, this.tableID = t, this.columnID = n, this.dataTypeID = i, this.dataTypeSize = s, this.dataTypeModifier = o, this.format = u;
    }
  }, "Jr");
  a(Jr, "Field");
  var Dr = Jr;
  _.Field = Dr;
  var Xr = /* @__PURE__ */ __name(class Xr {
    constructor(e, t) {
      this.length = e, this.fieldCount = t, this.name = "rowDescription", this.fields = new Array(this.fieldCount);
    }
  }, "Xr");
  a(Xr, "RowDescriptionMessage");
  var Qr = Xr;
  _.RowDescriptionMessage = Qr;
  var en = /* @__PURE__ */ __name(class en {
    constructor(e, t) {
      this.length = e, this.parameterCount = t, this.name = "parameterDescription", this.dataTypeIDs = new Array(this.parameterCount);
    }
  }, "en");
  a(en, "ParameterDescriptionMessage");
  var qr = en;
  _.ParameterDescriptionMessage = qr;
  var tn = /* @__PURE__ */ __name(class tn {
    constructor(e, t, n) {
      this.length = e, this.parameterName = t, this.parameterValue = n, this.name = "parameterStatus";
    }
  }, "tn");
  a(tn, "ParameterStatusMessage");
  var Nr = tn;
  _.ParameterStatusMessage = Nr;
  var rn = /* @__PURE__ */ __name(class rn {
    constructor(e, t) {
      this.length = e, this.salt = t, this.name = "authenticationMD5Password";
    }
  }, "rn");
  a(rn, "AuthenticationMD5Password");
  var Wr = rn;
  _.AuthenticationMD5Password = Wr;
  var nn = /* @__PURE__ */ __name(class nn {
    constructor(e, t, n) {
      this.length = e, this.processID = t, this.secretKey = n, this.name = "backendKeyData";
    }
  }, "nn");
  a(nn, "BackendKeyDataMessage");
  var Hr = nn;
  _.BackendKeyDataMessage = Hr;
  var sn = /* @__PURE__ */ __name(class sn {
    constructor(e, t, n, i) {
      this.length = e, this.processId = t, this.channel = n, this.payload = i, this.name = "notification";
    }
  }, "sn");
  a(sn, "NotificationResponseMessage");
  var jr = sn;
  _.NotificationResponseMessage = jr;
  var on = /* @__PURE__ */ __name(class on {
    constructor(e, t) {
      this.length = e, this.status = t, this.name = "readyForQuery";
    }
  }, "on");
  a(on, "ReadyForQueryMessage");
  var $r = on;
  _.ReadyForQueryMessage = $r;
  var an = /* @__PURE__ */ __name(class an {
    constructor(e, t) {
      this.length = e, this.text = t, this.name = "commandComplete";
    }
  }, "an");
  a(an, "CommandCompleteMessage");
  var Gr = an;
  _.CommandCompleteMessage = Gr;
  var un = /* @__PURE__ */ __name(class un {
    constructor(e, t) {
      this.length = e, this.fields = t, this.name = "dataRow", this.fieldCount = t.length;
    }
  }, "un");
  a(un, "DataRowMessage");
  var Kr = un;
  _.DataRowMessage = Kr;
  var cn = /* @__PURE__ */ __name(class cn {
    constructor(e, t) {
      this.length = e, this.message = t, this.name = "notice";
    }
  }, "cn");
  a(cn, "NoticeMessage");
  var Vr = cn;
  _.NoticeMessage = Vr;
});
var Ks = T((Bt) => {
  "use strict";
  h();
  Object.defineProperty(Bt, "__esModule", { value: true });
  Bt.Writer = void 0;
  var hn = /* @__PURE__ */ __name(class hn {
    constructor(e = 256) {
      this.size = e, this.offset = 5, this.headerPosition = 0, this.buffer = d.allocUnsafe(e);
    }
    ensure(e) {
      if (this.buffer.length - this.offset < e) {
        let n = this.buffer, i = n.length + (n.length >> 1) + e;
        this.buffer = d.allocUnsafe(i), n.copy(
          this.buffer
        );
      }
    }
    addInt32(e) {
      return this.ensure(4), this.buffer[this.offset++] = e >>> 24 & 255, this.buffer[this.offset++] = e >>> 16 & 255, this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
    }
    addInt16(e) {
      return this.ensure(2), this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
    }
    addCString(e) {
      if (!e)
        this.ensure(1);
      else {
        let t = d.byteLength(e);
        this.ensure(t + 1), this.buffer.write(e, this.offset, "utf-8"), this.offset += t;
      }
      return this.buffer[this.offset++] = 0, this;
    }
    addString(e = "") {
      let t = d.byteLength(e);
      return this.ensure(t), this.buffer.write(e, this.offset), this.offset += t, this;
    }
    addInt32PrefixedString(e) {
      let t = d.byteLength(e);
      this.ensure(4 + t);
      let n = this.buffer, i = this.offset;
      return n[i++] = t >>> 24 & 255, n[i++] = t >>> 16 & 255, n[i++] = t >>> 8 & 255, n[i++] = t >>> 0 & 255, n.write(e, i, "utf-8"), this.offset = i + t, this;
    }
    add(e) {
      return this.ensure(e.length), e.copy(this.buffer, this.offset), this.offset += e.length, this;
    }
    join(e) {
      if (e) {
        this.buffer[this.headerPosition] = e;
        let t = this.offset - (this.headerPosition + 1);
        this.buffer.writeInt32BE(t, this.headerPosition + 1);
      }
      return this.buffer.slice(e ? 0 : 5, this.offset);
    }
    flush(e) {
      let t = this.join(e);
      return this.offset = 5, this.headerPosition = 0, this.buffer = d.allocUnsafe(this.size), t;
    }
    clear() {
      this.offset = 5, this.headerPosition = 0;
    }
  }, "hn");
  a(hn, "Writer");
  var fn = hn;
  Bt.Writer = fn;
});
var zs = T((Mt) => {
  "use strict";
  h();
  Object.defineProperty(Mt, "__esModule", { value: true });
  Mt.serialize = void 0;
  var pn = Ks(), L = new pn.Writer(), _c = a((r) => {
    L.addInt16(3).addInt16(0);
    for (let n of Object.keys(r))
      L.addCString(
        n
      ).addCString(r[n]);
    L.addCString("client_encoding").addCString("UTF8");
    let e = L.addCString("").flush(), t = e.length + 4;
    return new pn.Writer().addInt32(t).add(e).flush();
  }, "startup"), Tc = a(() => {
    let r = d.allocUnsafe(
      8
    );
    return r.writeInt32BE(8, 0), r.writeInt32BE(80877103, 4), r;
  }, "requestSsl"), Ic = a((r) => L.addCString(r).flush(
    112
  ), "password"), Pc = a(function(r, e) {
    return L.addCString(r).addInt32PrefixedString(e), L.flush(112);
  }, "sendSASLInitialResponseMessage"), Rc = a(function(r) {
    return L.addString(r).flush(112);
  }, "sendSCRAMClientFinalMessage"), Lc = a((r) => L.addCString(r).flush(81), "query"), Vs = [], Bc = a((r) => {
    let e = r.name || "";
    e.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", e, e.length), console.error("This can cause conflicts and silent errors executing queries"));
    let t = r.types || Vs, n = t.length, i = L.addCString(e).addCString(r.text).addInt16(n);
    for (let s = 0; s < n; s++)
      i.addInt32(t[s]);
    return L.flush(80);
  }, "parse"), Qe = new pn.Writer(), Fc = a(function(r, e) {
    for (let t = 0; t < r.length; t++) {
      let n = e ? e(r[t], t) : r[t];
      n == null ? (L.addInt16(0), Qe.addInt32(-1)) : n instanceof d ? (L.addInt16(
        1
      ), Qe.addInt32(n.length), Qe.add(n)) : (L.addInt16(0), Qe.addInt32PrefixedString(n));
    }
  }, "writeValues"), Mc = a(
    (r = {}) => {
      let e = r.portal || "", t = r.statement || "", n = r.binary || false, i = r.values || Vs, s = i.length;
      L.addCString(
        e
      ).addCString(t), L.addInt16(s);
      try {
        Fc(i, r.valueMapper);
      } catch (o) {
        throw L.clear(), Qe.clear(), o;
      }
      return L.addInt16(s), L.add(Qe.flush()), L.addInt16(1), L.addInt16(n ? 1 : 0), L.flush(66);
    },
    "bind"
  ), kc = d.from([
    69,
    0,
    0,
    0,
    9,
    0,
    0,
    0,
    0,
    0
  ]), Oc = a((r) => {
    if (!r || !r.portal && !r.rows)
      return kc;
    let e = r.portal || "", t = r.rows || 0, n = d.byteLength(
      e
    ), i = 4 + n + 1 + 4, s = d.allocUnsafe(1 + i);
    return s[0] = 69, s.writeInt32BE(i, 1), s.write(e, 5, "utf-8"), s[n + 5] = 0, s.writeUInt32BE(t, s.length - 4), s;
  }, "execute"), Uc = a((r, e) => {
    let t = d.allocUnsafe(16);
    return t.writeInt32BE(
      16,
      0
    ), t.writeInt16BE(1234, 4), t.writeInt16BE(5678, 6), t.writeInt32BE(r, 8), t.writeInt32BE(e, 12), t;
  }, "cancel"), dn = a((r, e) => {
    let n = 4 + d.byteLength(e) + 1, i = d.allocUnsafe(1 + n);
    return i[0] = r, i.writeInt32BE(n, 1), i.write(e, 5, "utf-8"), i[n] = 0, i;
  }, "cstringMessage"), Dc = L.addCString("P").flush(68), Qc = L.addCString("S").flush(68), qc = a((r) => r.name ? dn(68, `${r.type}${r.name || ""}`) : r.type === "P" ? Dc : Qc, "describe"), Nc = a((r) => {
    let e = `${r.type}${r.name || ""}`;
    return dn(67, e);
  }, "close"), Wc = a((r) => L.add(r).flush(100), "copyData"), Hc = a((r) => dn(
    102,
    r
  ), "copyFail"), Ft = a((r) => d.from([r, 0, 0, 0, 4]), "codeOnlyBuffer"), jc = Ft(72), $c = Ft(83), Gc = Ft(88), Kc = Ft(99), Vc = {
    startup: _c,
    password: Ic,
    requestSsl: Tc,
    sendSASLInitialResponseMessage: Pc,
    sendSCRAMClientFinalMessage: Rc,
    query: Lc,
    parse: Bc,
    bind: Mc,
    execute: Oc,
    describe: qc,
    close: Nc,
    flush: a(() => jc, "flush"),
    sync: a(() => $c, "sync"),
    end: a(() => Gc, "end"),
    copyData: Wc,
    copyDone: a(() => Kc, "copyDone"),
    copyFail: Hc,
    cancel: Uc
  };
  Mt.serialize = Vc;
});
var Ys = T((kt) => {
  "use strict";
  h();
  Object.defineProperty(kt, "__esModule", { value: true });
  kt.BufferReader = void 0;
  var mn = /* @__PURE__ */ __name(class mn {
    constructor(e = 0) {
      this.offset = e, this.buffer = d.allocUnsafe(0), this.encoding = "utf-8";
    }
    setBuffer(e, t) {
      this.offset = e, this.buffer = t;
    }
    int16() {
      let e = this.buffer.readInt16BE(this.offset);
      return this.offset += 2, e;
    }
    byte() {
      let e = this.buffer[this.offset];
      return this.offset++, e;
    }
    int32() {
      let e = this.buffer.readInt32BE(
        this.offset
      );
      return this.offset += 4, e;
    }
    uint32() {
      let e = this.buffer.readUInt32BE(this.offset);
      return this.offset += 4, e;
    }
    string(e) {
      let t = this.buffer.toString(this.encoding, this.offset, this.offset + e);
      return this.offset += e, t;
    }
    cstring() {
      let e = this.offset, t = e;
      for (; this.buffer[t++]; )
        ;
      return this.offset = t, this.buffer.toString(this.encoding, e, t - 1);
    }
    bytes(e) {
      let t = this.buffer.slice(this.offset, this.offset + e);
      return this.offset += e, t;
    }
  }, "mn");
  a(mn, "BufferReader");
  var yn = mn;
  kt.BufferReader = yn;
});
var eo = T((Ot) => {
  "use strict";
  h();
  Object.defineProperty(Ot, "__esModule", { value: true });
  Ot.Parser = void 0;
  var F = ln(), zc = Ys(), wn = 1, Yc = 4, Zs = wn + Yc, Z = -1, gn = d.allocUnsafe(0), xn = /* @__PURE__ */ __name(class xn {
    constructor(e) {
      if (this.buffer = gn, this.bufferLength = 0, this.bufferOffset = 0, this.reader = new zc.BufferReader(), e?.mode === "binary")
        throw new Error(
          "Binary mode not supported yet"
        );
      this.mode = e?.mode || "text";
    }
    parse(e, t) {
      this.mergeBuffer(e);
      let n = this.bufferOffset + this.bufferLength, i = this.bufferOffset;
      for (; i + Zs <= n; ) {
        let s = this.buffer[i], o = this.buffer.readUInt32BE(i + wn), u = wn + o;
        if (u + i <= n) {
          let c = this.handlePacket(i + Zs, s, o, this.buffer);
          t(c), i += u;
        } else
          break;
      }
      i === n ? (this.buffer = gn, this.bufferLength = 0, this.bufferOffset = 0) : (this.bufferLength = n - i, this.bufferOffset = i);
    }
    mergeBuffer(e) {
      if (this.bufferLength > 0) {
        let t = this.bufferLength + e.byteLength;
        if (t + this.bufferOffset > this.buffer.byteLength) {
          let i;
          if (t <= this.buffer.byteLength && this.bufferOffset >= this.bufferLength)
            i = this.buffer;
          else {
            let s = this.buffer.byteLength * 2;
            for (; t >= s; )
              s *= 2;
            i = d.allocUnsafe(s);
          }
          this.buffer.copy(i, 0, this.bufferOffset, this.bufferOffset + this.bufferLength), this.buffer = i, this.bufferOffset = 0;
        }
        e.copy(
          this.buffer,
          this.bufferOffset + this.bufferLength
        ), this.bufferLength = t;
      } else
        this.buffer = e, this.bufferOffset = 0, this.bufferLength = e.byteLength;
    }
    handlePacket(e, t, n, i) {
      let { reader: s } = this;
      s.setBuffer(e, i);
      let o;
      switch (t) {
        case 50:
          o = F.bindComplete;
          break;
        case 49:
          o = F.parseComplete;
          break;
        case 51:
          o = F.closeComplete;
          break;
        case 110:
          o = F.noData;
          break;
        case 115:
          o = F.portalSuspended;
          break;
        case 99:
          o = F.copyDone;
          break;
        case 87:
          o = F.replicationStart;
          break;
        case 73:
          o = F.emptyQuery;
          break;
        case 68:
          o = ol(s);
          break;
        case 67:
          o = Jc(s);
          break;
        case 90:
          o = Zc(s);
          break;
        case 65:
          o = rl(s);
          break;
        case 82:
          o = cl(s, n);
          break;
        case 83:
          o = al(s);
          break;
        case 75:
          o = ul(s);
          break;
        case 69:
          o = Js(s, "error");
          break;
        case 78:
          o = Js(s, "notice");
          break;
        case 84:
          o = nl(s);
          break;
        case 116:
          o = sl(s);
          break;
        case 71:
          o = el(
            s
          );
          break;
        case 72:
          o = tl(s);
          break;
        case 100:
          o = Xc(s, n);
          break;
        default:
          return new F.DatabaseError("received invalid response: " + t.toString(16), n, "error");
      }
      return s.setBuffer(0, gn), o.length = n, o;
    }
  }, "xn");
  a(xn, "Parser");
  var bn = xn;
  Ot.Parser = bn;
  var Zc = a((r) => {
    let e = r.string(1);
    return new F.ReadyForQueryMessage(Z, e);
  }, "parseReadyForQueryMessage"), Jc = a((r) => {
    let e = r.cstring();
    return new F.CommandCompleteMessage(Z, e);
  }, "parseCommandCompleteMessage"), Xc = a((r, e) => {
    let t = r.bytes(e - 4);
    return new F.CopyDataMessage(Z, t);
  }, "parseCopyData"), el = a((r) => Xs(r, "copyInResponse"), "parseCopyInMessage"), tl = a((r) => Xs(r, "copyOutResponse"), "parseCopyOutMessage"), Xs = a((r, e) => {
    let t = r.byte() !== 0, n = r.int16(), i = new F.CopyResponse(Z, e, t, n);
    for (let s = 0; s < n; s++)
      i.columnTypes[s] = r.int16();
    return i;
  }, "parseCopyMessage"), rl = a((r) => {
    let e = r.int32(), t = r.cstring(), n = r.cstring();
    return new F.NotificationResponseMessage(Z, e, t, n);
  }, "parseNotificationMessage"), nl = a((r) => {
    let e = r.int16(), t = new F.RowDescriptionMessage(Z, e);
    for (let n = 0; n < e; n++)
      t.fields[n] = il(r);
    return t;
  }, "parseRowDescriptionMessage"), il = a((r) => {
    let e = r.cstring(), t = r.uint32(), n = r.int16(), i = r.uint32(), s = r.int16(), o = r.int32(), u = r.int16() === 0 ? "text" : "binary";
    return new F.Field(e, t, n, i, s, o, u);
  }, "parseField"), sl = a((r) => {
    let e = r.int16(), t = new F.ParameterDescriptionMessage(Z, e);
    for (let n = 0; n < e; n++)
      t.dataTypeIDs[n] = r.uint32();
    return t;
  }, "parseParameterDescriptionMessage"), ol = a((r) => {
    let e = r.int16(), t = new Array(e);
    for (let n = 0; n < e; n++) {
      let i = r.int32();
      t[n] = i === -1 ? null : r.string(i);
    }
    return new F.DataRowMessage(Z, t);
  }, "parseDataRowMessage"), al = a((r) => {
    let e = r.cstring(), t = r.cstring();
    return new F.ParameterStatusMessage(Z, e, t);
  }, "parseParameterStatusMessage"), ul = a((r) => {
    let e = r.int32(), t = r.int32();
    return new F.BackendKeyDataMessage(
      Z,
      e,
      t
    );
  }, "parseBackendKeyData"), cl = a((r, e) => {
    let t = r.int32(), n = { name: "authenticationOk", length: e };
    switch (t) {
      case 0:
        break;
      case 3:
        n.length === 8 && (n.name = "authenticationCleartextPassword");
        break;
      case 5:
        if (n.length === 12) {
          n.name = "authenticationMD5Password";
          let i = r.bytes(4);
          return new F.AuthenticationMD5Password(Z, i);
        }
        break;
      case 10:
        {
          n.name = "authenticationSASL", n.mechanisms = [];
          let i;
          do
            i = r.cstring(), i && n.mechanisms.push(i);
          while (i);
        }
        break;
      case 11:
        n.name = "authenticationSASLContinue", n.data = r.string(e - 8);
        break;
      case 12:
        n.name = "authenticationSASLFinal", n.data = r.string(e - 8);
        break;
      default:
        throw new Error("Unknown authenticationOk message type " + t);
    }
    return n;
  }, "parseAuthenticationResponse"), Js = a((r, e) => {
    let t = {}, n = r.string(1);
    for (; n !== "\0"; )
      t[n] = r.cstring(), n = r.string(1);
    let i = t.M, s = e === "notice" ? new F.NoticeMessage(Z, i) : new F.DatabaseError(
      i,
      Z,
      e
    );
    return s.severity = t.S, s.code = t.C, s.detail = t.D, s.hint = t.H, s.position = t.P, s.internalPosition = t.p, s.internalQuery = t.q, s.where = t.W, s.schema = t.s, s.table = t.t, s.column = t.c, s.dataType = t.d, s.constraint = t.n, s.file = t.F, s.line = t.L, s.routine = t.R, s;
  }, "parseErrorMessage");
});
var vn = T((_e) => {
  "use strict";
  h();
  Object.defineProperty(_e, "__esModule", { value: true });
  _e.DatabaseError = _e.serialize = void 0;
  _e.parse = pl;
  var ll = ln();
  Object.defineProperty(_e, "DatabaseError", { enumerable: true, get: a(
    function() {
      return ll.DatabaseError;
    },
    "get"
  ) });
  var fl2 = zs();
  Object.defineProperty(_e, "serialize", {
    enumerable: true,
    get: a(function() {
      return fl2.serialize;
    }, "get")
  });
  var hl = eo();
  function pl(r, e) {
    let t = new hl.Parser();
    return r.on("data", (n) => t.parse(n, e)), new Promise((n) => r.on("end", () => n()));
  }
  __name(pl, "pl");
  a(pl, "parse");
});
var to = {};
se(to, { connect: () => dl });
function dl({ socket: r, servername: e }) {
  return r.startTls(e), r;
}
__name(dl, "dl");
var ro = K(
  () => {
    "use strict";
    h();
    a(dl, "connect");
  }
);
var An = T((qp, so) => {
  "use strict";
  h();
  var no = (Ge(), O(Ti)), yl = ve().EventEmitter, { parse: ml, serialize: D } = vn(), io = D.flush(), gl = D.sync(), wl = D.end(), En = /* @__PURE__ */ __name(class En extends yl {
    constructor(e) {
      super(), e = e || {}, this.stream = e.stream || new no.Socket(), this._keepAlive = e.keepAlive, this._keepAliveInitialDelayMillis = e.keepAliveInitialDelayMillis, this.lastBuffer = false, this.parsedStatements = {}, this.ssl = e.ssl || false, this._ending = false, this._emitMessage = false;
      var t = this;
      this.on("newListener", function(n) {
        n === "message" && (t._emitMessage = true);
      });
    }
    connect(e, t) {
      var n = this;
      this._connecting = true, this.stream.setNoDelay(true), this.stream.connect(e, t), this.stream.once("connect", function() {
        n._keepAlive && n.stream.setKeepAlive(true, n._keepAliveInitialDelayMillis), n.emit("connect");
      });
      let i = a(function(s) {
        n._ending && (s.code === "ECONNRESET" || s.code === "EPIPE") || n.emit("error", s);
      }, "reportStreamError");
      if (this.stream.on("error", i), this.stream.on("close", function() {
        n.emit("end");
      }), !this.ssl)
        return this.attachListeners(
          this.stream
        );
      this.stream.once("data", function(s) {
        var o = s.toString("utf8");
        switch (o) {
          case "S":
            break;
          case "N":
            return n.stream.end(), n.emit("error", new Error("The server does not support SSL connections"));
          default:
            return n.stream.end(), n.emit("error", new Error("There was an error establishing an SSL connection"));
        }
        var u = (ro(), O(to));
        let c = { socket: n.stream };
        n.ssl !== true && (Object.assign(c, n.ssl), "key" in n.ssl && (c.key = n.ssl.key)), no.isIP(t) === 0 && (c.servername = t);
        try {
          n.stream = u.connect(c);
        } catch (l) {
          return n.emit(
            "error",
            l
          );
        }
        n.attachListeners(n.stream), n.stream.on("error", i), n.emit("sslconnect");
      });
    }
    attachListeners(e) {
      e.on(
        "end",
        () => {
          this.emit("end");
        }
      ), ml(e, (t) => {
        var n = t.name === "error" ? "errorMessage" : t.name;
        this._emitMessage && this.emit("message", t), this.emit(n, t);
      });
    }
    requestSsl() {
      this.stream.write(D.requestSsl());
    }
    startup(e) {
      this.stream.write(D.startup(e));
    }
    cancel(e, t) {
      this._send(D.cancel(e, t));
    }
    password(e) {
      this._send(D.password(e));
    }
    sendSASLInitialResponseMessage(e, t) {
      this._send(D.sendSASLInitialResponseMessage(e, t));
    }
    sendSCRAMClientFinalMessage(e) {
      this._send(D.sendSCRAMClientFinalMessage(
        e
      ));
    }
    _send(e) {
      return this.stream.writable ? this.stream.write(e) : false;
    }
    query(e) {
      this._send(D.query(e));
    }
    parse(e) {
      this._send(D.parse(e));
    }
    bind(e) {
      this._send(D.bind(e));
    }
    execute(e) {
      this._send(D.execute(e));
    }
    flush() {
      this.stream.writable && this.stream.write(io);
    }
    sync() {
      this._ending = true, this._send(io), this._send(gl);
    }
    ref() {
      this.stream.ref();
    }
    unref() {
      this.stream.unref();
    }
    end() {
      if (this._ending = true, !this._connecting || !this.stream.writable) {
        this.stream.end();
        return;
      }
      return this.stream.write(wl, () => {
        this.stream.end();
      });
    }
    close(e) {
      this._send(D.close(e));
    }
    describe(e) {
      this._send(D.describe(e));
    }
    sendCopyFromChunk(e) {
      this._send(D.copyData(e));
    }
    endCopyFrom() {
      this._send(D.copyDone());
    }
    sendCopyFail(e) {
      this._send(D.copyFail(e));
    }
  }, "En");
  a(En, "Connection");
  var Sn = En;
  so.exports = Sn;
});
var uo = T((jp, ao) => {
  "use strict";
  h();
  var bl = ve().EventEmitter, Hp = (it(), O(nt)), xl = rt(), Cn = xs(), vl = Ls(), Sl = _t(), El = Lt(), oo = Gs(), Al = tt(), Cl = An(), _n = /* @__PURE__ */ __name(class _n extends bl {
    constructor(e) {
      super(), this.connectionParameters = new El(e), this.user = this.connectionParameters.user, this.database = this.connectionParameters.database, this.port = this.connectionParameters.port, this.host = this.connectionParameters.host, Object.defineProperty(
        this,
        "password",
        { configurable: true, enumerable: false, writable: true, value: this.connectionParameters.password }
      ), this.replication = this.connectionParameters.replication;
      var t = e || {};
      this._Promise = t.Promise || b.Promise, this._types = new Sl(t.types), this._ending = false, this._connecting = false, this._connected = false, this._connectionError = false, this._queryable = true, this.connection = t.connection || new Cl({ stream: t.stream, ssl: this.connectionParameters.ssl, keepAlive: t.keepAlive || false, keepAliveInitialDelayMillis: t.keepAliveInitialDelayMillis || 0, encoding: this.connectionParameters.client_encoding || "utf8" }), this.queryQueue = [], this.binary = t.binary || Al.binary, this.processID = null, this.secretKey = null, this.ssl = this.connectionParameters.ssl || false, this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this._connectionTimeoutMillis = t.connectionTimeoutMillis || 0;
    }
    _errorAllQueries(e) {
      let t = a((n) => {
        y.nextTick(() => {
          n.handleError(e, this.connection);
        });
      }, "enqueueError");
      this.activeQuery && (t(this.activeQuery), this.activeQuery = null), this.queryQueue.forEach(t), this.queryQueue.length = 0;
    }
    _connect(e) {
      var t = this, n = this.connection;
      if (this._connectionCallback = e, this._connecting || this._connected) {
        let i = new Error("Client has already been connected. You cannot reuse a client.");
        y.nextTick(
          () => {
            e(i);
          }
        );
        return;
      }
      this._connecting = true, this.connectionTimeoutHandle, this._connectionTimeoutMillis > 0 && (this.connectionTimeoutHandle = setTimeout(() => {
        n._ending = true, n.stream.destroy(new Error("timeout expired"));
      }, this._connectionTimeoutMillis)), this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
        t.ssl ? n.requestSsl() : n.startup(t.getStartupConf());
      }), n.on("sslconnect", function() {
        n.startup(t.getStartupConf());
      }), this._attachListeners(
        n
      ), n.once("end", () => {
        let i = this._ending ? new Error("Connection terminated") : new Error("Connection terminated unexpectedly");
        clearTimeout(this.connectionTimeoutHandle), this._errorAllQueries(i), this._ending || (this._connecting && !this._connectionError ? this._connectionCallback ? this._connectionCallback(i) : this._handleErrorEvent(i) : this._connectionError || this._handleErrorEvent(i)), y.nextTick(() => {
          this.emit("end");
        });
      });
    }
    connect(e) {
      if (e) {
        this._connect(e);
        return;
      }
      return new this._Promise((t, n) => {
        this._connect((i) => {
          i ? n(i) : t();
        });
      });
    }
    _attachListeners(e) {
      e.on("authenticationCleartextPassword", this._handleAuthCleartextPassword.bind(this)), e.on("authenticationMD5Password", this._handleAuthMD5Password.bind(this)), e.on("authenticationSASL", this._handleAuthSASL.bind(this)), e.on("authenticationSASLContinue", this._handleAuthSASLContinue.bind(this)), e.on("authenticationSASLFinal", this._handleAuthSASLFinal.bind(this)), e.on("backendKeyData", this._handleBackendKeyData.bind(this)), e.on("error", this._handleErrorEvent.bind(this)), e.on("errorMessage", this._handleErrorMessage.bind(this)), e.on("readyForQuery", this._handleReadyForQuery.bind(this)), e.on("notice", this._handleNotice.bind(this)), e.on("rowDescription", this._handleRowDescription.bind(this)), e.on("dataRow", this._handleDataRow.bind(this)), e.on("portalSuspended", this._handlePortalSuspended.bind(
        this
      )), e.on("emptyQuery", this._handleEmptyQuery.bind(this)), e.on("commandComplete", this._handleCommandComplete.bind(this)), e.on("parseComplete", this._handleParseComplete.bind(this)), e.on("copyInResponse", this._handleCopyInResponse.bind(this)), e.on("copyData", this._handleCopyData.bind(this)), e.on("notification", this._handleNotification.bind(this));
    }
    _checkPgPass(e) {
      let t = this.connection;
      typeof this.password == "function" ? this._Promise.resolve().then(() => this.password()).then((n) => {
        if (n !== void 0) {
          if (typeof n != "string") {
            t.emit("error", new TypeError(
              "Password must be a string"
            ));
            return;
          }
          this.connectionParameters.password = this.password = n;
        } else
          this.connectionParameters.password = this.password = null;
        e();
      }).catch((n) => {
        t.emit("error", n);
      }) : this.password !== null ? e() : vl(
        this.connectionParameters,
        (n) => {
          n !== void 0 && (this.connectionParameters.password = this.password = n), e();
        }
      );
    }
    _handleAuthCleartextPassword(e) {
      this._checkPgPass(() => {
        this.connection.password(this.password);
      });
    }
    _handleAuthMD5Password(e) {
      this._checkPgPass(
        () => {
          let t = xl.postgresMd5PasswordHash(this.user, this.password, e.salt);
          this.connection.password(t);
        }
      );
    }
    _handleAuthSASL(e) {
      this._checkPgPass(() => {
        this.saslSession = Cn.startSession(e.mechanisms), this.connection.sendSASLInitialResponseMessage(
          this.saslSession.mechanism,
          this.saslSession.response
        );
      });
    }
    _handleAuthSASLContinue(e) {
      Cn.continueSession(
        this.saslSession,
        this.password,
        e.data
      ), this.connection.sendSCRAMClientFinalMessage(this.saslSession.response);
    }
    _handleAuthSASLFinal(e) {
      Cn.finalizeSession(this.saslSession, e.data), this.saslSession = null;
    }
    _handleBackendKeyData(e) {
      this.processID = e.processID, this.secretKey = e.secretKey;
    }
    _handleReadyForQuery(e) {
      this._connecting && (this._connecting = false, this._connected = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback && (this._connectionCallback(null, this), this._connectionCallback = null), this.emit("connect"));
      let { activeQuery: t } = this;
      this.activeQuery = null, this.readyForQuery = true, t && t.handleReadyForQuery(this.connection), this._pulseQueryQueue();
    }
    _handleErrorWhileConnecting(e) {
      if (!this._connectionError) {
        if (this._connectionError = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback)
          return this._connectionCallback(e);
        this.emit("error", e);
      }
    }
    _handleErrorEvent(e) {
      if (this._connecting)
        return this._handleErrorWhileConnecting(e);
      this._queryable = false, this._errorAllQueries(e), this.emit("error", e);
    }
    _handleErrorMessage(e) {
      if (this._connecting)
        return this._handleErrorWhileConnecting(e);
      let t = this.activeQuery;
      if (!t) {
        this._handleErrorEvent(e);
        return;
      }
      this.activeQuery = null, t.handleError(
        e,
        this.connection
      );
    }
    _handleRowDescription(e) {
      this.activeQuery.handleRowDescription(e);
    }
    _handleDataRow(e) {
      this.activeQuery.handleDataRow(e);
    }
    _handlePortalSuspended(e) {
      this.activeQuery.handlePortalSuspended(this.connection);
    }
    _handleEmptyQuery(e) {
      this.activeQuery.handleEmptyQuery(this.connection);
    }
    _handleCommandComplete(e) {
      this.activeQuery.handleCommandComplete(e, this.connection);
    }
    _handleParseComplete(e) {
      this.activeQuery.name && (this.connection.parsedStatements[this.activeQuery.name] = this.activeQuery.text);
    }
    _handleCopyInResponse(e) {
      this.activeQuery.handleCopyInResponse(this.connection);
    }
    _handleCopyData(e) {
      this.activeQuery.handleCopyData(
        e,
        this.connection
      );
    }
    _handleNotification(e) {
      this.emit("notification", e);
    }
    _handleNotice(e) {
      this.emit("notice", e);
    }
    getStartupConf() {
      var e = this.connectionParameters, t = { user: e.user, database: e.database }, n = e.application_name || e.fallback_application_name;
      return n && (t.application_name = n), e.replication && (t.replication = "" + e.replication), e.statement_timeout && (t.statement_timeout = String(parseInt(e.statement_timeout, 10))), e.lock_timeout && (t.lock_timeout = String(parseInt(e.lock_timeout, 10))), e.idle_in_transaction_session_timeout && (t.idle_in_transaction_session_timeout = String(parseInt(e.idle_in_transaction_session_timeout, 10))), e.options && (t.options = e.options), t;
    }
    cancel(e, t) {
      if (e.activeQuery === t) {
        var n = this.connection;
        this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
          n.cancel(
            e.processID,
            e.secretKey
          );
        });
      } else
        e.queryQueue.indexOf(t) !== -1 && e.queryQueue.splice(e.queryQueue.indexOf(t), 1);
    }
    setTypeParser(e, t, n) {
      return this._types.setTypeParser(e, t, n);
    }
    getTypeParser(e, t) {
      return this._types.getTypeParser(e, t);
    }
    escapeIdentifier(e) {
      return '"' + e.replace(/"/g, '""') + '"';
    }
    escapeLiteral(e) {
      for (var t = false, n = "'", i = 0; i < e.length; i++) {
        var s = e[i];
        s === "'" ? n += s + s : s === "\\" ? (n += s + s, t = true) : n += s;
      }
      return n += "'", t === true && (n = " E" + n), n;
    }
    _pulseQueryQueue() {
      if (this.readyForQuery === true)
        if (this.activeQuery = this.queryQueue.shift(), this.activeQuery) {
          this.readyForQuery = false, this.hasExecuted = true;
          let e = this.activeQuery.submit(this.connection);
          e && y.nextTick(() => {
            this.activeQuery.handleError(e, this.connection), this.readyForQuery = true, this._pulseQueryQueue();
          });
        } else
          this.hasExecuted && (this.activeQuery = null, this.emit("drain"));
    }
    query(e, t, n) {
      var i, s, o, u, c;
      if (e == null)
        throw new TypeError(
          "Client was passed a null or undefined query"
        );
      return typeof e.submit == "function" ? (o = e.query_timeout || this.connectionParameters.query_timeout, s = i = e, typeof t == "function" && (i.callback = i.callback || t)) : (o = this.connectionParameters.query_timeout, i = new oo(e, t, n), i.callback || (s = new this._Promise((l, f) => {
        i.callback = (m, g) => m ? f(m) : l(g);
      }))), o && (c = i.callback, u = setTimeout(() => {
        var l = new Error("Query read timeout");
        y.nextTick(
          () => {
            i.handleError(l, this.connection);
          }
        ), c(l), i.callback = () => {
        };
        var f = this.queryQueue.indexOf(i);
        f > -1 && this.queryQueue.splice(f, 1), this._pulseQueryQueue();
      }, o), i.callback = (l, f) => {
        clearTimeout(u), c(l, f);
      }), this.binary && !i.binary && (i.binary = true), i._result && !i._result._types && (i._result._types = this._types), this._queryable ? this._ending ? (y.nextTick(() => {
        i.handleError(new Error("Client was closed and is not queryable"), this.connection);
      }), s) : (this.queryQueue.push(i), this._pulseQueryQueue(), s) : (y.nextTick(() => {
        i.handleError(new Error("Client has encountered a connection error and is not queryable"), this.connection);
      }), s);
    }
    ref() {
      this.connection.ref();
    }
    unref() {
      this.connection.unref();
    }
    end(e) {
      if (this._ending = true, !this.connection._connecting)
        if (e)
          e();
        else
          return this._Promise.resolve();
      if (this.activeQuery || !this._queryable ? this.connection.stream.destroy() : this.connection.end(), e)
        this.connection.once("end", e);
      else
        return new this._Promise((t) => {
          this.connection.once("end", t);
        });
    }
  }, "_n");
  a(_n, "Client");
  var Ut = _n;
  Ut.Query = oo;
  ao.exports = Ut;
});
var ho = T((Kp, fo) => {
  "use strict";
  h();
  var _l = ve().EventEmitter, co = a(function() {
  }, "NOOP"), lo = a((r, e) => {
    let t = r.findIndex(e);
    return t === -1 ? void 0 : r.splice(t, 1)[0];
  }, "removeWhere"), Pn = /* @__PURE__ */ __name(class Pn {
    constructor(e, t, n) {
      this.client = e, this.idleListener = t, this.timeoutId = n;
    }
  }, "Pn");
  a(Pn, "IdleItem");
  var Tn = Pn, Rn = /* @__PURE__ */ __name(class Rn {
    constructor(e) {
      this.callback = e;
    }
  }, "Rn");
  a(Rn, "PendingItem");
  var qe = Rn;
  function Tl() {
    throw new Error("Release called on client which has already been released to the pool.");
  }
  __name(Tl, "Tl");
  a(Tl, "throwOnDoubleRelease");
  function Dt(r, e) {
    if (e)
      return { callback: e, result: void 0 };
    let t, n, i = a(function(o, u) {
      o ? t(o) : n(u);
    }, "cb"), s = new r(function(o, u) {
      n = o, t = u;
    }).catch((o) => {
      throw Error.captureStackTrace(o), o;
    });
    return { callback: i, result: s };
  }
  __name(Dt, "Dt");
  a(Dt, "promisify");
  function Il(r, e) {
    return a(/* @__PURE__ */ __name(function t(n) {
      n.client = e, e.removeListener("error", t), e.on("error", () => {
        r.log(
          "additional client error after disconnection due to error",
          n
        );
      }), r._remove(e), r.emit("error", n, e);
    }, "t"), "idleListener");
  }
  __name(Il, "Il");
  a(Il, "makeIdleListener");
  var Ln = /* @__PURE__ */ __name(class Ln extends _l {
    constructor(e, t) {
      super(), this.options = Object.assign({}, e), e != null && "password" in e && Object.defineProperty(this.options, "password", {
        configurable: true,
        enumerable: false,
        writable: true,
        value: e.password
      }), e != null && e.ssl && e.ssl.key && Object.defineProperty(this.options.ssl, "key", { enumerable: false }), this.options.max = this.options.max || this.options.poolSize || 10, this.options.min = this.options.min || 0, this.options.maxUses = this.options.maxUses || 1 / 0, this.options.allowExitOnIdle = this.options.allowExitOnIdle || false, this.options.maxLifetimeSeconds = this.options.maxLifetimeSeconds || 0, this.log = this.options.log || function() {
      }, this.Client = this.options.Client || t || ot().Client, this.Promise = this.options.Promise || b.Promise, typeof this.options.idleTimeoutMillis > "u" && (this.options.idleTimeoutMillis = 1e4), this._clients = [], this._idle = [], this._expired = /* @__PURE__ */ new WeakSet(), this._pendingQueue = [], this._endCallback = void 0, this.ending = false, this.ended = false;
    }
    _isFull() {
      return this._clients.length >= this.options.max;
    }
    _isAboveMin() {
      return this._clients.length > this.options.min;
    }
    _pulseQueue() {
      if (this.log("pulse queue"), this.ended) {
        this.log("pulse queue ended");
        return;
      }
      if (this.ending) {
        this.log("pulse queue on ending"), this._idle.length && this._idle.slice().map((t) => {
          this._remove(t.client);
        }), this._clients.length || (this.ended = true, this._endCallback());
        return;
      }
      if (!this._pendingQueue.length) {
        this.log("no queued requests");
        return;
      }
      if (!this._idle.length && this._isFull())
        return;
      let e = this._pendingQueue.shift();
      if (this._idle.length) {
        let t = this._idle.pop();
        clearTimeout(
          t.timeoutId
        );
        let n = t.client;
        n.ref && n.ref();
        let i = t.idleListener;
        return this._acquireClient(n, e, i, false);
      }
      if (!this._isFull())
        return this.newClient(e);
      throw new Error("unexpected condition");
    }
    _remove(e) {
      let t = lo(
        this._idle,
        (n) => n.client === e
      );
      t !== void 0 && clearTimeout(t.timeoutId), this._clients = this._clients.filter(
        (n) => n !== e
      ), e.end(), this.emit("remove", e);
    }
    connect(e) {
      if (this.ending) {
        let i = new Error("Cannot use a pool after calling end on the pool");
        return e ? e(i) : this.Promise.reject(i);
      }
      let t = Dt(this.Promise, e), n = t.result;
      if (this._isFull() || this._idle.length) {
        if (this._idle.length && y.nextTick(() => this._pulseQueue()), !this.options.connectionTimeoutMillis)
          return this._pendingQueue.push(new qe(t.callback)), n;
        let i = a((u, c, l) => {
          clearTimeout(o), t.callback(u, c, l);
        }, "queueCallback"), s = new qe(i), o = setTimeout(() => {
          lo(
            this._pendingQueue,
            (u) => u.callback === i
          ), s.timedOut = true, t.callback(new Error("timeout exceeded when trying to connect"));
        }, this.options.connectionTimeoutMillis);
        return o.unref && o.unref(), this._pendingQueue.push(s), n;
      }
      return this.newClient(new qe(t.callback)), n;
    }
    newClient(e) {
      let t = new this.Client(this.options);
      this._clients.push(
        t
      );
      let n = Il(this, t);
      this.log("checking client timeout");
      let i, s = false;
      this.options.connectionTimeoutMillis && (i = setTimeout(() => {
        this.log("ending client due to timeout"), s = true, t.connection ? t.connection.stream.destroy() : t.end();
      }, this.options.connectionTimeoutMillis)), this.log("connecting new client"), t.connect((o) => {
        if (i && clearTimeout(i), t.on("error", n), o)
          this.log("client failed to connect", o), this._clients = this._clients.filter((u) => u !== t), s && (o = new Error("Connection terminated due to connection timeout", { cause: o })), this._pulseQueue(), e.timedOut || e.callback(o, void 0, co);
        else {
          if (this.log("new client connected"), this.options.maxLifetimeSeconds !== 0) {
            let u = setTimeout(() => {
              this.log("ending client due to expired lifetime"), this._expired.add(t), this._idle.findIndex((l) => l.client === t) !== -1 && this._acquireClient(
                t,
                new qe((l, f, m) => m()),
                n,
                false
              );
            }, this.options.maxLifetimeSeconds * 1e3);
            u.unref(), t.once("end", () => clearTimeout(u));
          }
          return this._acquireClient(t, e, n, true);
        }
      });
    }
    _acquireClient(e, t, n, i) {
      i && this.emit("connect", e), this.emit("acquire", e), e.release = this._releaseOnce(e, n), e.removeListener("error", n), t.timedOut ? i && this.options.verify ? this.options.verify(e, e.release) : e.release() : i && this.options.verify ? this.options.verify(e, (s) => {
        if (s)
          return e.release(s), t.callback(s, void 0, co);
        t.callback(void 0, e, e.release);
      }) : t.callback(void 0, e, e.release);
    }
    _releaseOnce(e, t) {
      let n = false;
      return (i) => {
        n && Tl(), n = true, this._release(e, t, i);
      };
    }
    _release(e, t, n) {
      if (e.on("error", t), e._poolUseCount = (e._poolUseCount || 0) + 1, this.emit("release", n, e), n || this.ending || !e._queryable || e._ending || e._poolUseCount >= this.options.maxUses) {
        e._poolUseCount >= this.options.maxUses && this.log("remove expended client"), this._remove(e), this._pulseQueue();
        return;
      }
      if (this._expired.has(e)) {
        this.log("remove expired client"), this._expired.delete(e), this._remove(e), this._pulseQueue();
        return;
      }
      let s;
      this.options.idleTimeoutMillis && this._isAboveMin() && (s = setTimeout(() => {
        this.log("remove idle client"), this._remove(e);
      }, this.options.idleTimeoutMillis), this.options.allowExitOnIdle && s.unref()), this.options.allowExitOnIdle && e.unref(), this._idle.push(new Tn(
        e,
        t,
        s
      )), this._pulseQueue();
    }
    query(e, t, n) {
      if (typeof e == "function") {
        let s = Dt(this.Promise, e);
        return x(function() {
          return s.callback(new Error("Passing a function as the first parameter to pool.query is not supported"));
        }), s.result;
      }
      typeof t == "function" && (n = t, t = void 0);
      let i = Dt(this.Promise, n);
      return n = i.callback, this.connect((s, o) => {
        if (s)
          return n(s);
        let u = false, c = a((l) => {
          u || (u = true, o.release(l), n(l));
        }, "onError");
        o.once("error", c), this.log("dispatching query");
        try {
          o.query(e, t, (l, f) => {
            if (this.log("query dispatched"), o.removeListener(
              "error",
              c
            ), !u)
              return u = true, o.release(l), l ? n(l) : n(void 0, f);
          });
        } catch (l) {
          return o.release(l), n(l);
        }
      }), i.result;
    }
    end(e) {
      if (this.log("ending"), this.ending) {
        let n = new Error("Called end on pool more than once");
        return e ? e(n) : this.Promise.reject(n);
      }
      this.ending = true;
      let t = Dt(this.Promise, e);
      return this._endCallback = t.callback, this._pulseQueue(), t.result;
    }
    get waitingCount() {
      return this._pendingQueue.length;
    }
    get idleCount() {
      return this._idle.length;
    }
    get expiredCount() {
      return this._clients.reduce((e, t) => e + (this._expired.has(t) ? 1 : 0), 0);
    }
    get totalCount() {
      return this._clients.length;
    }
  }, "Ln");
  a(Ln, "Pool");
  var In = Ln;
  fo.exports = In;
});
var po = {};
se(po, { default: () => Pl });
var Pl;
var yo = K(() => {
  "use strict";
  h();
  Pl = {};
});
var mo = T((Zp, Rl) => {
  Rl.exports = { name: "pg", version: "8.8.0", description: "PostgreSQL client - pure javascript & libpq with the same API", keywords: [
    "database",
    "libpq",
    "pg",
    "postgre",
    "postgres",
    "postgresql",
    "rdbms"
  ], homepage: "https://github.com/brianc/node-postgres", repository: { type: "git", url: "git://github.com/brianc/node-postgres.git", directory: "packages/pg" }, author: "Brian Carlson <brian.m.carlson@gmail.com>", main: "./lib", dependencies: { "buffer-writer": "2.0.0", "packet-reader": "1.0.0", "pg-connection-string": "^2.5.0", "pg-pool": "^3.5.2", "pg-protocol": "^1.5.0", "pg-types": "^2.1.0", pgpass: "1.x" }, devDependencies: {
    async: "2.6.4",
    bluebird: "3.5.2",
    co: "4.6.0",
    "pg-copy-streams": "0.3.0"
  }, peerDependencies: { "pg-native": ">=3.0.1" }, peerDependenciesMeta: { "pg-native": { optional: true } }, scripts: { test: "make test-all" }, files: ["lib", "SPONSORS.md"], license: "MIT", engines: { node: ">= 8.0.0" }, gitHead: "c99fb2c127ddf8d712500db2c7b9a5491a178655" };
});
var bo = T((Jp, wo) => {
  "use strict";
  h();
  var go = ve().EventEmitter, Ll = (it(), O(nt)), Bn = rt(), Ne = wo.exports = function(r, e, t) {
    go.call(this), r = Bn.normalizeQueryConfig(r, e, t), this.text = r.text, this.values = r.values, this.name = r.name, this.callback = r.callback, this.state = "new", this._arrayMode = r.rowMode === "array", this._emitRowEvents = false, this.on("newListener", function(n) {
      n === "row" && (this._emitRowEvents = true);
    }.bind(this));
  };
  Ll.inherits(Ne, go);
  var Bl = { sqlState: "code", statementPosition: "position", messagePrimary: "message", context: "where", schemaName: "schema", tableName: "table", columnName: "column", dataTypeName: "dataType", constraintName: "constraint", sourceFile: "file", sourceLine: "line", sourceFunction: "routine" };
  Ne.prototype.handleError = function(r) {
    var e = this.native.pq.resultErrorFields();
    if (e)
      for (var t in e) {
        var n = Bl[t] || t;
        r[n] = e[t];
      }
    this.callback ? this.callback(r) : this.emit("error", r), this.state = "error";
  };
  Ne.prototype.then = function(r, e) {
    return this._getPromise().then(
      r,
      e
    );
  };
  Ne.prototype.catch = function(r) {
    return this._getPromise().catch(r);
  };
  Ne.prototype._getPromise = function() {
    return this._promise ? this._promise : (this._promise = new Promise(function(r, e) {
      this._once("end", r), this._once("error", e);
    }.bind(this)), this._promise);
  };
  Ne.prototype.submit = function(r) {
    this.state = "running";
    var e = this;
    this.native = r.native, r.native.arrayMode = this._arrayMode;
    var t = a(function(s, o, u) {
      if (r.native.arrayMode = false, x(function() {
        e.emit("_done");
      }), s)
        return e.handleError(s);
      e._emitRowEvents && (u.length > 1 ? o.forEach(
        (c, l) => {
          c.forEach((f) => {
            e.emit("row", f, u[l]);
          });
        }
      ) : o.forEach(function(c) {
        e.emit("row", c, u);
      })), e.state = "end", e.emit("end", u), e.callback && e.callback(null, u);
    }, "after");
    if (y.domain && (t = y.domain.bind(t)), this.name) {
      this.name.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", this.name, this.name.length), console.error("This can cause conflicts and silent errors executing queries"));
      var n = (this.values || []).map(Bn.prepareValue);
      if (r.namedQueries[this.name]) {
        if (this.text && r.namedQueries[this.name] !== this.text) {
          let s = new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);
          return t(s);
        }
        return r.native.execute(this.name, n, t);
      }
      return r.native.prepare(this.name, this.text, n.length, function(s) {
        return s ? t(s) : (r.namedQueries[e.name] = e.text, e.native.execute(e.name, n, t));
      });
    } else if (this.values) {
      if (!Array.isArray(
        this.values
      )) {
        let s = new Error("Query values must be an array");
        return t(s);
      }
      var i = this.values.map(Bn.prepareValue);
      r.native.query(this.text, i, t);
    } else
      r.native.query(this.text, t);
  };
});
var Eo = T((rd, So) => {
  "use strict";
  h();
  var Fl = (yo(), O(po)), Ml = _t(), td2 = mo(), xo = ve().EventEmitter, kl = (it(), O(nt)), Ol = Lt(), vo = bo(), Y = So.exports = function(r) {
    xo.call(this), r = r || {}, this._Promise = r.Promise || b.Promise, this._types = new Ml(r.types), this.native = new Fl({ types: this._types }), this._queryQueue = [], this._ending = false, this._connecting = false, this._connected = false, this._queryable = true;
    var e = this.connectionParameters = new Ol(r);
    this.user = e.user, Object.defineProperty(this, "password", { configurable: true, enumerable: false, writable: true, value: e.password }), this.database = e.database, this.host = e.host, this.port = e.port, this.namedQueries = {};
  };
  Y.Query = vo;
  kl.inherits(Y, xo);
  Y.prototype._errorAllQueries = function(r) {
    let e = a((t) => {
      y.nextTick(() => {
        t.native = this.native, t.handleError(r);
      });
    }, "enqueueError");
    this._hasActiveQuery() && (e(this._activeQuery), this._activeQuery = null), this._queryQueue.forEach(e), this._queryQueue.length = 0;
  };
  Y.prototype._connect = function(r) {
    var e = this;
    if (this._connecting) {
      y.nextTick(() => r(new Error("Client has already been connected. You cannot reuse a client.")));
      return;
    }
    this._connecting = true, this.connectionParameters.getLibpqConnectionString(function(t, n) {
      if (t)
        return r(t);
      e.native.connect(n, function(i) {
        if (i)
          return e.native.end(), r(i);
        e._connected = true, e.native.on("error", function(s) {
          e._queryable = false, e._errorAllQueries(s), e.emit("error", s);
        }), e.native.on("notification", function(s) {
          e.emit("notification", { channel: s.relname, payload: s.extra });
        }), e.emit("connect"), e._pulseQueryQueue(true), r();
      });
    });
  };
  Y.prototype.connect = function(r) {
    if (r) {
      this._connect(r);
      return;
    }
    return new this._Promise((e, t) => {
      this._connect((n) => {
        n ? t(n) : e();
      });
    });
  };
  Y.prototype.query = function(r, e, t) {
    var n, i, s, o, u;
    if (r == null)
      throw new TypeError("Client was passed a null or undefined query");
    if (typeof r.submit == "function")
      s = r.query_timeout || this.connectionParameters.query_timeout, i = n = r, typeof e == "function" && (r.callback = e);
    else if (s = this.connectionParameters.query_timeout, n = new vo(r, e, t), !n.callback) {
      let c, l;
      i = new this._Promise((f, m) => {
        c = f, l = m;
      }), n.callback = (f, m) => f ? l(f) : c(m);
    }
    return s && (u = n.callback, o = setTimeout(() => {
      var c = new Error(
        "Query read timeout"
      );
      y.nextTick(() => {
        n.handleError(c, this.connection);
      }), u(c), n.callback = () => {
      };
      var l = this._queryQueue.indexOf(n);
      l > -1 && this._queryQueue.splice(l, 1), this._pulseQueryQueue();
    }, s), n.callback = (c, l) => {
      clearTimeout(o), u(c, l);
    }), this._queryable ? this._ending ? (n.native = this.native, y.nextTick(() => {
      n.handleError(
        new Error("Client was closed and is not queryable")
      );
    }), i) : (this._queryQueue.push(n), this._pulseQueryQueue(), i) : (n.native = this.native, y.nextTick(() => {
      n.handleError(new Error("Client has encountered a connection error and is not queryable"));
    }), i);
  };
  Y.prototype.end = function(r) {
    var e = this;
    this._ending = true, this._connected || this.once("connect", this.end.bind(this, r));
    var t;
    return r || (t = new this._Promise(function(n, i) {
      r = a((s) => s ? i(s) : n(), "cb");
    })), this.native.end(function() {
      e._errorAllQueries(new Error("Connection terminated")), y.nextTick(() => {
        e.emit("end"), r && r();
      });
    }), t;
  };
  Y.prototype._hasActiveQuery = function() {
    return this._activeQuery && this._activeQuery.state !== "error" && this._activeQuery.state !== "end";
  };
  Y.prototype._pulseQueryQueue = function(r) {
    if (this._connected && !this._hasActiveQuery()) {
      var e = this._queryQueue.shift();
      if (!e) {
        r || this.emit("drain");
        return;
      }
      this._activeQuery = e, e.submit(this);
      var t = this;
      e.once("_done", function() {
        t._pulseQueryQueue();
      });
    }
  };
  Y.prototype.cancel = function(r) {
    this._activeQuery === r ? this.native.cancel(function() {
    }) : this._queryQueue.indexOf(r) !== -1 && this._queryQueue.splice(this._queryQueue.indexOf(r), 1);
  };
  Y.prototype.ref = function() {
  };
  Y.prototype.unref = function() {
  };
  Y.prototype.setTypeParser = function(r, e, t) {
    return this._types.setTypeParser(
      r,
      e,
      t
    );
  };
  Y.prototype.getTypeParser = function(r, e) {
    return this._types.getTypeParser(r, e);
  };
});
var Fn = T((sd, Ao) => {
  "use strict";
  h();
  Ao.exports = Eo();
});
var ot = T((ad, at) => {
  "use strict";
  h();
  var Ul = uo(), Dl = tt(), Ql = An(), ql = ho(), { DatabaseError: Nl } = vn(), Wl = a(
    (r) => {
      var e;
      return e = /* @__PURE__ */ __name(class extends ql {
        constructor(n) {
          super(n, r);
        }
      }, "e"), a(e, "BoundPool"), e;
    },
    "poolFactory"
  ), Mn = a(
    function(r) {
      this.defaults = Dl, this.Client = r, this.Query = this.Client.Query, this.Pool = Wl(this.Client), this._pools = [], this.Connection = Ql, this.types = Je(), this.DatabaseError = Nl;
    },
    "PG"
  );
  typeof y.env.NODE_PG_FORCE_NATIVE < "u" ? at.exports = new Mn(Fn()) : (at.exports = new Mn(Ul), Object.defineProperty(at.exports, "native", {
    configurable: true,
    enumerable: false,
    get() {
      var r = null;
      try {
        r = new Mn(Fn());
      } catch (e) {
        if (e.code !== "MODULE_NOT_FOUND")
          throw e;
      }
      return Object.defineProperty(at.exports, "native", { value: r }), r;
    }
  }));
});
h();
h();
h();
var da = Object.defineProperty;
var ya = Object.defineProperties;
var ma = Object.getOwnPropertyDescriptors;
var oi = Object.getOwnPropertySymbols;
var ga = Object.prototype.hasOwnProperty;
var wa = Object.prototype.propertyIsEnumerable;
var ai = a(
  (r, e, t) => e in r ? da(r, e, { enumerable: true, configurable: true, writable: true, value: t }) : r[e] = t,
  "__defNormalProp"
);
var ba = a((r, e) => {
  for (var t in e || (e = {}))
    ga.call(e, t) && ai(r, t, e[t]);
  if (oi)
    for (var t of oi(e))
      wa.call(e, t) && ai(r, t, e[t]);
  return r;
}, "__spreadValues");
var xa = a((r, e) => ya(r, ma(e)), "__spreadProps");
var va = 1008e3;
var ui = new Uint8Array(
  new Uint16Array([258]).buffer
)[0] === 2;
var Sa = new TextDecoder();
var Yt = new TextEncoder();
var pt = Yt.encode("0123456789abcdef");
var dt = Yt.encode("0123456789ABCDEF");
var Ea = Yt.encode("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/");
var ci = Ea.slice();
ci[62] = 45;
ci[63] = 95;
var He;
var yt;
function Aa(r, { alphabet: e, scratchArr: t } = {}) {
  if (!He)
    if (He = new Uint16Array(256), yt = new Uint16Array(256), ui)
      for (let S = 0; S < 256; S++)
        He[S] = pt[S & 15] << 8 | pt[S >>> 4], yt[S] = dt[S & 15] << 8 | dt[S >>> 4];
    else
      for (let S = 0; S < 256; S++)
        He[S] = pt[S & 15] | pt[S >>> 4] << 8, yt[S] = dt[S & 15] | dt[S >>> 4] << 8;
  r.byteOffset % 4 !== 0 && (r = new Uint8Array(r));
  let n = r.length, i = n >>> 1, s = n >>> 2, o = t || new Uint16Array(n), u = new Uint32Array(
    r.buffer,
    r.byteOffset,
    s
  ), c = new Uint32Array(o.buffer, o.byteOffset, i), l = e === "upper" ? yt : He, f = 0, m = 0, g;
  if (ui)
    for (; f < s; )
      g = u[f++], c[m++] = l[g >>> 8 & 255] << 16 | l[g & 255], c[m++] = l[g >>> 24] << 16 | l[g >>> 16 & 255];
  else
    for (; f < s; )
      g = u[f++], c[m++] = l[g >>> 24] << 16 | l[g >>> 16 & 255], c[m++] = l[g >>> 8 & 255] << 16 | l[g & 255];
  for (f <<= 2; f < n; )
    o[f] = l[r[f++]];
  return Sa.decode(o.subarray(0, n));
}
__name(Aa, "Aa");
a(Aa, "_toHex");
function Ca(r, e = {}) {
  let t = "", n = r.length, i = va >>> 1, s = Math.ceil(n / i), o = new Uint16Array(s > 1 ? i : n), u = xa(ba({}, e), { scratchArr: o });
  for (let c = 0; c < s; c++) {
    let l = c * i, f = l + i;
    t += Aa(r.subarray(l, f), u);
  }
  return t;
}
__name(Ca, "Ca");
a(Ca, "_toHexChunked");
function li(r, e = {}) {
  return e.alphabet !== "upper" && typeof r.toHex == "function" ? r.toHex() : Ca(r, e);
}
__name(li, "li");
a(li, "toHex");
h();
h();
var Zt = /* @__PURE__ */ __name(class Zt2 {
  constructor(e, t, n) {
    E(this, "execute", e);
    E(this, "queryData", t);
    E(this, "opts", n);
  }
  then(e, t) {
    return this.execute(this.queryData, this.opts).then(e, t);
  }
  catch(e) {
    return this.execute(
      this.queryData,
      this.opts
    ).catch(e);
  }
  finally(e) {
    return this.execute(this.queryData, this.opts).finally(e);
  }
}, "Zt");
a(Zt, "NeonQueryPromise");
var xe = Zt;
var mt = /* @__PURE__ */ __name(class mt2 {
  constructor(e, t) {
    E(this, "strings", e);
    E(this, "values", t);
  }
  toParameterizedQuery(e = {
    query: "",
    params: []
  }) {
    let { strings: t, values: n } = this;
    for (let i = 0, s = t.length; i < s; i++)
      if (e.query += t[i], i < n.length) {
        let o = n[i];
        if (o instanceof $e)
          e.query += o.sql;
        else if (o instanceof xe)
          if (o.queryData instanceof mt2)
            o.queryData.toParameterizedQuery(e);
          else {
            if (o.queryData.params?.length)
              throw new Error("This query is not composable");
            e.query += o.queryData.query;
          }
        else {
          let { params: u } = e;
          u.push(o), e.query += "$" + u.length, (o instanceof d || ArrayBuffer.isView(o)) && (e.query += "::bytea");
        }
      }
    return e;
  }
}, "mt");
a(mt, "SqlTemplate");
var je = mt;
var Jt = /* @__PURE__ */ __name(class Jt2 {
  constructor(e) {
    E(this, "sql", e);
  }
}, "Jt");
a(Jt, "UnsafeRawSql");
var $e = Jt;
h();
function gt() {
  typeof window < "u" && typeof document < "u" && typeof console < "u" && typeof console.warn == "function" && console.warn(`          
        ************************************************************
        *                                                          *
        *  WARNING: Running SQL directly from the browser can have *
        *  security implications. Even if your database is         *
        *  protected by Row-Level Security (RLS), use it at your   *
        *  own risk. This approach is great for fast prototyping,  *
        *  but ensure proper safeguards are in place to prevent    *
        *  misuse or execution of expensive SQL queries by your    *
        *  end users.                                              *
        *                                                          *
        *  If you've assessed the risks, suppress this message     *
        *  using the disableWarningInBrowsers configuration        *
        *  parameter.                                              *
        *                                                          *
        ************************************************************`);
}
__name(gt, "gt");
a(gt, "warnIfBrowser");
h();
h();
var wt = /* @__PURE__ */ __name(class wt2 extends Error {
  constructor(t) {
    super(t);
    E(this, "name", "NeonDbError");
    E(this, "severity");
    E(this, "code");
    E(this, "detail");
    E(this, "hint");
    E(this, "position");
    E(this, "internalPosition");
    E(
      this,
      "internalQuery"
    );
    E(this, "where");
    E(this, "schema");
    E(this, "table");
    E(this, "column");
    E(this, "dataType");
    E(this, "constraint");
    E(this, "file");
    E(this, "line");
    E(this, "routine");
    E(this, "sourceError");
    "captureStackTrace" in Error && typeof Error.captureStackTrace == "function" && Error.captureStackTrace(this, wt2);
  }
}, "wt");
a(
  wt,
  "NeonDbError"
);
var N = wt;
var fi = ["severity", "code", "detail", "hint", "position", "internalPosition", "internalQuery", "where", "schema", "table", "column", "dataType", "constraint", "file", "line", "routine"];
function hi(r, e) {
  let t, n;
  try {
    t = new URL(r).protocol, n = new URL("http:" + r.slice(t.length));
  } catch {
    throw new N(
      `Database connection string provided to neon() is not a valid URL (connection string: ${r})`
    );
  }
  let {
    username: i,
    hostname: s,
    pathname: o
  } = n;
  if (t !== "postgres:" && t !== "postgresql:" || e && (!i || !s || s === "-" || !o || o === "/"))
    throw new N(
      "Wrong URL scheme or missing user, host or database in connection parameters"
    );
  return n;
}
__name(hi, "hi");
a(hi, "URLFromPgConnectionString");
function _a(r) {
  return "postgresql:" + r.href.slice(r.protocol.length);
}
__name(_a, "_a");
a(_a, "pgConnectionStringFromURL");
var Ta = ["connectionString", "user", "username", "password", "host", "hostname", "port", "database"];
var Ia = { database: "pathname", user: "username", host: "hostname" };
function pi(...r) {
  let e = {};
  for (let t of r)
    e = t.connectionString !== void 0 ? t : { ...e, ...t };
  return e;
}
__name(pi, "pi");
a(pi, "mergeConnectionParams");
async function di(r = "postgresql://-", e = {}, t = {}) {
  if (e.connectionString !== void 0 && (r = e.connectionString), typeof r == "function" && (r = await r()), typeof r != "string")
    throw new N("Connection string must be a string or a function resolving to one");
  if (e.user !== void 0 && e.username !== void 0)
    throw new N("Please specify one only of user and username");
  if (e.host !== void 0 && e.hostname !== void 0)
    throw new N("Please specify one only of host and hostname");
  let n = hi(r, false);
  await Promise.all(Ta.map(async (u) => {
    if (u === "connectionString")
      return;
    let c = e[u];
    if (typeof c == "function" && (c = await c()), c === void 0)
      return;
    if (typeof c != "string" && !(u === "port" && typeof c == "number")) {
      let f = u === "port" ? " or a number" : "";
      throw new N(`Connection parameter "${u}" must be a string${f} or a function resolving to one`);
    }
    let l = Ia[u] ?? u;
    n[l] = c;
  }));
  let { searchParams: i } = n;
  for (let u in t)
    i.has(u) || i.append(u, t[u]);
  let s = _a(n), o = hi(s, true);
  return { resolvedConnectionString: s, resolvedURL: o };
}
__name(di, "di");
a(di, "resolveConnectionParams");
Ge();
h();
var vt = "pkg:npm/%40neondatabase/serverless@1.2.2";
var ps = we(_t());
var ds = we(rt());
var cs = "transaction() expects an array of queries, or a function returning an array of queries";
function Wu(r) {
  return r instanceof d ? "\\x" + li(r) : r;
}
__name(Wu, "Wu");
a(Wu, "encodeBuffersAsBytea");
function ls(r) {
  return typeof r != "string" ? r : String.prototype.toWellFormed ? r.toWellFormed() : r.replace(
    /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF]|[\uDC00-\uDFFF]/g,
    (e) => e.length === 2 ? e : "\uFFFD"
  );
}
__name(ls, "ls");
a(ls, "stringToWellFormed");
function fs(r) {
  let { query: e, params: t } = r instanceof je ? r.toParameterizedQuery() : r;
  return { query: ls(e), params: t.map((n) => Wu(ls((0, ds.prepareValue)(n)))) };
}
__name(fs, "fs");
a(
  fs,
  "prepareQuery"
);
function ys(r, e = {}) {
  typeof r != "string" && (e = r ?? {}, r = void 0);
  let {
    arrayMode: t,
    fullResults: n,
    fetchOptions: i,
    isolationLevel: s,
    readOnly: o,
    deferrable: u,
    authToken: c,
    disableWarningInBrowsers: l
  } = e;
  function f(g, ...w) {
    if (!(Array.isArray(g) && Array.isArray(g.raw) && Array.isArray(w)))
      throw new Error('This function can now be called only as a tagged-template function: sql`SELECT ${value}`, not sql("SELECT $1", [value], options). For a conventional function call with value placeholders ($1, $2, etc.), use sql.query("SELECT $1", [value], options).');
    return new xe(m, new je(g, w));
  }
  __name(f, "f");
  a(f, "templateFn"), f.query = (g, w, S) => new xe(
    m,
    { query: g, params: w ?? [] },
    S
  ), f.unsafe = (g) => new $e(g), f.transaction = async (g, w) => {
    if (typeof g == "function" && (g = g(f)), !Array.isArray(g))
      throw new Error(cs);
    g.forEach((Q) => {
      if (!(Q instanceof xe))
        throw new Error(cs);
    });
    let S = g.map((Q) => Q.queryData), k = g.map((Q) => Q.opts ?? {});
    return m(S, k, w);
  };
  async function m(g, w, S) {
    let {
      fetchEndpoint: k,
      fetchFunction: Q
    } = de, he = Array.isArray(g) ? { queries: g.map((G) => fs(G)) } : fs(g), I = i ?? {}, C = t ?? false, re = n ?? false, ne = s, j = o, oe = u;
    S !== void 0 && (S.fetchOptions !== void 0 && (I = { ...I, ...S.fetchOptions }), S.arrayMode !== void 0 && (C = S.arrayMode), S.fullResults !== void 0 && (re = S.fullResults), S.isolationLevel !== void 0 && (ne = S.isolationLevel), S.readOnly !== void 0 && (j = S.readOnly), S.deferrable !== void 0 && (oe = S.deferrable)), w !== void 0 && !Array.isArray(
      w
    ) && w.fetchOptions !== void 0 && (I = { ...I, ...w.fetchOptions });
    let ae = c;
    !Array.isArray(w) && w?.authToken !== void 0 && (ae = w.authToken);
    let me = pi(e, S ?? {}, Array.isArray(w) || !w ? {} : w), { resolvedConnectionString: R, resolvedURL: $ } = await di(
      r,
      me,
      { application_name: vt }
    ), Ee = typeof k == "function" ? k($.hostname, $.port, { jwtAuth: ae !== void 0 }) : k, ue = {
      "Neon-Connection-String": R,
      "Neon-Raw-Text-Output": "true",
      "Neon-Array-Mode": "true"
    }, Te = await Hu(ae);
    Te && (ue.Authorization = `Bearer ${Te}`), Array.isArray(g) && (ne !== void 0 && (ue["Neon-Batch-Isolation-Level"] = ne), j !== void 0 && (ue["Neon-Batch-Read-Only"] = String(j)), oe !== void 0 && (ue["Neon-Batch-Deferrable"] = String(
      oe
    ))), l || de.disableWarningInBrowsers || gt();
    let ce;
    try {
      ce = await (Q ?? fetch)(Ee, { method: "POST", body: JSON.stringify(he), headers: ue, ...I });
    } catch (G) {
      let q3 = new N(`Error connecting to database: ${G}`);
      throw q3.sourceError = G, q3;
    }
    if (ce.ok) {
      let G = await ce.json();
      if (Array.isArray(g)) {
        let q3 = G.results;
        if (!Array.isArray(q3))
          throw new N(
            "Neon internal error: unexpected result format"
          );
        return q3.map((ge, J) => {
          let ie = w[J] ?? {}, Qt = ie.arrayMode ?? C, Po = ie.fullResults ?? re;
          return hs(ge, { arrayMode: Qt, fullResults: Po, types: ie.types });
        });
      } else {
        let q3 = w ?? {}, ge = q3.arrayMode ?? C, J = q3.fullResults ?? re;
        return hs(G, { arrayMode: ge, fullResults: J, types: q3.types });
      }
    } else {
      let { status: G } = ce;
      if (G === 400) {
        let q3 = await ce.json(), ge = new N(q3.message);
        for (let J of fi)
          ge[J] = q3[J] ?? void 0;
        throw ge;
      } else {
        let q3 = await ce.text();
        throw new N(`Server error (HTTP status ${G}): ${q3}`);
      }
    }
  }
  __name(m, "m");
  return a(
    m,
    "execute"
  ), f;
}
__name(ys, "ys");
a(ys, "neon");
function hs(r, { arrayMode: e, fullResults: t, types: n }) {
  let i = new ps.default(
    n
  ), s = r.fields.map((c) => c.name), o = r.fields.map((c) => i.getTypeParser(c.dataTypeID)), u = e === true ? r.rows.map((c) => c.map((l, f) => l === null ? null : o[f](l))) : r.rows.map((c) => Object.fromEntries(c.map((l, f) => [s[f], l === null ? null : o[f](l)])));
  return t ? (r.viaNeonFetch = true, r.rowAsArray = e, r.rows = u, r._parsers = o, r._types = i, r) : u;
}
__name(hs, "hs");
a(hs, "processQueryResult");
async function Hu(r) {
  if (typeof r == "string")
    return r;
  if (typeof r == "function")
    try {
      return await Promise.resolve(r());
    } catch (e) {
      let t = new N("Error getting auth token.");
      throw e instanceof Error && (t = new N(`Error getting auth token: ${e.message}`)), t;
    }
}
__name(Hu, "Hu");
a(Hu, "getAuthToken");
h();
h();
var _o = we(ot());
h();
var Co = we(ot());
var kn = /* @__PURE__ */ __name(class kn2 extends Co.Client {
  constructor(t) {
    let n = typeof t == "string" ? { connectionString: t } : {
      ...t,
      ...t && "password" in t ? { password: t.password } : {}
    };
    super({ fallback_application_name: vt, ...n });
    E(this, "config", t);
  }
  get neonConfig() {
    return this.connection.stream;
  }
  connect(t) {
    let { neonConfig: n } = this;
    n.forceDisablePgSSL && (this.ssl = this.connection.ssl = false), this.ssl && n.useSecureWebSocket && console.warn("SSL is enabled for both Postgres (e.g. ?sslmode=require in the connection string + forceDisablePgSSL = false) and the WebSocket tunnel (useSecureWebSocket = true). Double encryption will increase latency and CPU usage. It may be appropriate to disable SSL in the Postgres connection parameters or set forceDisablePgSSL = true.");
    let i = typeof this.config != "string" && this.config?.host !== void 0 || typeof this.config != "string" && this.config?.connectionString !== void 0 || y.env.PGHOST !== void 0, s = y.env.USER ?? y.env.USERNAME;
    if (!i && this.host === "localhost" && this.user === s && this.database === s && this.password === null)
      throw new Error(`No database host or connection string was set, and key parameters have default values (host: localhost, user: ${s}, db: ${s}, password: null). Is an environment variable missing? Alternatively, if you intended to connect with these parameters, please set the host to 'localhost' explicitly.`);
    let o = super.connect(
      t
    ), u = n.pipelineTLS && this.ssl, c = n.pipelineConnect === "password";
    if (!u && !n.pipelineConnect)
      return o;
    let l = this.connection;
    if (u && l.on("connect", () => l.stream.emit("data", "S")), c) {
      l.removeAllListeners("authenticationCleartextPassword"), l.removeAllListeners("readyForQuery"), l.once("readyForQuery", () => l.on("readyForQuery", this._handleReadyForQuery.bind(this)));
      let f = this.password, m = Promise.resolve(typeof f == "function" ? f() : f), g = this.ssl ? "sslconnect" : "connect";
      l.on(g, () => {
        this.neonConfig.disableWarningInBrowsers || gt(), m.then((w) => {
          this.password = w, this._handleAuthCleartextPassword(), this._handleReadyForQuery();
        }).catch(
          (w) => l.emit("error", w)
        );
      });
    }
    return o;
  }
  async _handleAuthSASLContinue(t) {
    if (typeof crypto > "u" || crypto.subtle === void 0 || crypto.subtle.importKey === void 0)
      throw new Error("Cannot use SASL auth when `crypto.subtle` is not defined");
    let n = crypto.subtle, i = this.saslSession, s = this.password, o = t.data;
    if (i.message !== "SASLInitialResponse" || typeof s != "string" || typeof o != "string")
      throw new Error("SASL: protocol error");
    let u = Object.fromEntries(o.split(",").map((J) => {
      if (!/^.=/.test(J))
        throw new Error("SASL: Invalid attribute pair entry");
      let ie = J[0], Qt = J.substring(2);
      return [ie, Qt];
    })), c = u.r, l = u.s, f = u.i;
    if (!c || !/^[!-+--~]+$/.test(c))
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing/unprintable");
    if (!l || !/^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(l))
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing/not base64");
    if (!f || !/^[1-9][0-9]*$/.test(f))
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: missing/invalid iteration count");
    if (!c.startsWith(
      i.clientNonce
    ))
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
    if (c.length === i.clientNonce.length)
      throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
    let m = parseInt(f, 10), g = d.from(l, "base64"), w = new TextEncoder(), S = w.encode(s), k = await n.importKey("raw", S, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), Q = new Uint8Array(await n.sign("HMAC", k, d.concat([g, d.from([0, 0, 0, 1])]))), he = Q;
    for (var I = 0; I < m - 1; I++)
      Q = new Uint8Array(await n.sign("HMAC", k, Q)), he = d.from(he.map((J, ie) => he[ie] ^ Q[ie]));
    let C = he, re = await n.importKey("raw", C, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), ne = new Uint8Array(await n.sign("HMAC", re, w.encode("Client Key"))), j = await n.digest("SHA-256", ne), oe = "n=*,r=" + i.clientNonce, ae = "r=" + c + ",s=" + l + ",i=" + m, me = "c=biws,r=" + c, R = oe + "," + ae + "," + me, $ = await n.importKey("raw", j, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]);
    var Ee = new Uint8Array(await n.sign("HMAC", $, w.encode(R))), ue = d.from(ne.map((J, ie) => ne[ie] ^ Ee[ie])), Te = ue.toString("base64");
    let ce = await n.importKey("raw", C, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), G = await n.sign("HMAC", ce, w.encode("Server Key")), q3 = await n.importKey("raw", G, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]);
    var ge = d.from(await n.sign("HMAC", q3, w.encode(R)));
    i.message = "SASLResponse", i.serverSignature = ge.toString("base64"), i.response = me + ",p=" + Te, this.connection.sendSCRAMClientFinalMessage(
      this.saslSession.response
    );
  }
}, "kn");
a(kn, "NeonClient");
var ut = kn;
Ge();
var To = we(Lt());
var Hl = ["options", "application_name", "fallback_application_name", "replication", "statement_timeout", "lock_timeout", "idle_in_transaction_session_timeout", "query_timeout"];
var Un = /* @__PURE__ */ __name(class Un2 extends _o.Pool {
  constructor() {
    super(...arguments);
    E(this, "Client", ut);
    E(this, "hasFetchUnsupportedListeners", false);
    E(this, "addListener", this.on);
  }
  on(t, n) {
    return t !== "error" && (this.hasFetchUnsupportedListeners = true), super.on(t, n);
  }
  query(t, n, i) {
    if (!de.poolQueryViaFetch || this.hasFetchUnsupportedListeners || typeof t == "function")
      return super.query(
        t,
        n,
        i
      );
    let s;
    try {
      s = new To.default(this.options);
    } catch {
      return super.query(t, n, i);
    }
    if (Hl.some((c) => s[c]))
      return super.query(t, n, i);
    typeof n == "function" && (i = n, n = void 0);
    let o = a(async () => {
      let c = encodeURIComponent, l = encodeURI, f = `postgresql://${c(s.user)}@${c(s.host)}/${l(s.database)}`;
      return ys(f, { password: s.password ?? void 0, fullResults: true, arrayMode: t.rowMode === "array" }).query(typeof t == "string" ? t : t.text, n ?? t.values ?? [], { types: t.types ?? this.options?.types });
    }, "queryViaFetch"), u = new this.Promise((c) => c(o()));
    if (i) {
      u.then(
        (c) => i(void 0, c),
        (c) => i(c)
      );
      return;
    }
    return u;
  }
}, "Un");
a(Un, "NeonPool");
Ge();
var ct = we(ot());
h();
var Io = we(Ir());
function jl(r) {
  return Object.entries(r).reduce((t, [n, i]) => (i != null && (t[n] = i), t), /* @__PURE__ */ Object.create(null));
}
__name(jl, "jl");
a(jl, "toConnectionOptions");
function $l(r) {
  return Object.entries(r).reduce((t, [n, i]) => {
    if (n === "ssl") {
      let s = i;
      typeof s == "boolean" && (t[n] = s), typeof s == "object" && (t[n] = jl(s));
    } else if (i != null)
      if (n === "port") {
        if (i !== "") {
          let s = parseInt(i, 10);
          if (isNaN(s))
            throw new Error(`Invalid ${n}: ${i}`);
          t[n] = s;
        }
      } else
        t[n] = i;
    return t;
  }, /* @__PURE__ */ Object.create(null));
}
__name($l, "$l");
a($l, "toClientConfig");
function Gl(r) {
  return $l((0, Io.parse)(r));
}
__name(Gl, "Gl");
a(
  Gl,
  "parseIntoClientConfig"
);
var export_DatabaseError = ct.DatabaseError;
var export_defaults = ct.defaults;
var export_escapeIdentifier = ct.escapeIdentifier;
var export_escapeLiteral = ct.escapeLiteral;
var export_types = ct.types;

// shared/schema.js
var AUDIT = [["UpdatedAt", "ts"], ["UpdatedBy", "text"]];
var TABLES = [
  // ------------------------------------------------------------------ CONFIG
  ["settings", "Settings", "CONFIG", ["Key"], [
    ["Key", "text"],
    ["Value", "text"],
    ["Note", "text"]
  ]],
  ["users", "Users", "CONFIG", ["Username"], [
    ["Username", "text"],
    ["PasswordHash", "text"],
    ["Salt", "text"],
    ["FullName", "text"],
    ["Phone", "text"],
    ["Role", "text"],
    ["BlockScope", "text"],
    ["Active", "bool"],
    ["LastLogin", "ts"]
  ]],
  ["permissions", "Permissions", "CONFIG", ["Permission"], [
    ["Permission", "text"],
    ["Label", "text"],
    ["ADMIN", "bool"],
    ["MANAGER", "bool"],
    ["ACCOUNTANT", "bool"],
    ["VIEWER", "bool"]
  ]],
  ["blocks", "Blocks", "CONFIG", ["BlockID"], [
    ["BlockID", "text"],
    ["BlockName", "text"],
    ["Address", "text"],
    ["Contact1Name", "text"],
    ["Contact1Phone", "text"],
    ["Contact2Name", "text"],
    ["Contact2Phone", "text"],
    ["BankName", "text"],
    ["BankBin", "text"],
    ["BankAccountNo", "text"],
    ["BankAccountName", "text"],
    ["WaterMode", "text"],
    ["Note", "text"],
    ["Active", "bool"],
    ["DepositDefault", "num"],
    ["PayCycle", "text"],
    ["PayDay", "int"],
    ["ContractTemplate", "text"],
    ["OwnerProfile", "text"],
    ["DepositRefundDays", "int"],
    ["ExtraPersonFee", "num"]
  ]],
  ["rooms", "Rooms", "CONFIG", ["RoomID"], [
    ["RoomID", "text"],
    ["BlockID", "text"],
    ["RoomNo", "text"],
    ["Floor", "text"],
    ["AreaM2", "num"],
    ["MaxPeople", "int"],
    ["BaseRent", "num"],
    ["DepositDefault", "num"],
    ["WifiSSID", "text"],
    ["WifiPassword", "text"],
    ["Amenities", "text"],
    ["Description", "text"],
    ["Status", "text"],
    ["CoverFileId", "text"],
    ["Active", "bool"],
    ["PayCycle", "text"],
    ["PayDay", "int"],
    ["ContractTemplate", "text"]
  ]],
  ["fees", "Fees", "CONFIG", ["FeeID"], [
    ["FeeID", "text"],
    ["Scope", "text"],
    ["ScopeID", "text"],
    ["FeeName", "text"],
    ["CalcType", "text"],
    ["UnitPrice", "num"],
    ["Unit", "text"],
    ["EffectiveFrom", "date"],
    ["Active", "bool"],
    ["Free", "bool"],
    ["Order", "num"]
  ]],
  ["lists", "Lists", "CONFIG", ["ListName", "Value"], [
    ["ListName", "text"],
    ["Value", "text"],
    ["Label", "text"],
    ["Order", "num"]
  ]],
  ["templates", "Templates", "CONFIG", ["TemplateKey"], [
    ["TemplateKey", "text"],
    ["DocId", "text"],
    ["Name", "text"],
    ["Note", "text"]
  ]],
  // ------------------------------------------------------------------ DATA
  ["tenants", "Tenants", "DATA", ["TenantID"], [
    ["TenantID", "text"],
    ["FullName", "text"],
    ["DOB", "date"],
    ["Gender", "text"],
    ["IdNo", "text"],
    ["IdIssueDate", "date"],
    ["IdIssuePlace", "text"],
    ["PermanentAddress", "text"],
    ["Phone", "text"],
    ["Zalo", "text"],
    ["Job", "text"],
    ["VehiclePlate", "text"],
    ["EmergencyContact", "text"],
    ["Note", "text"]
  ]],
  ["contracts", "Contracts", "DATA", ["ContractID"], [
    ["ContractID", "text"],
    ["RoomID", "text"],
    ["BlockID", "text"],
    ["MainTenantID", "text"],
    ["DepositDate", "date"],
    ["DepositAmount", "num"],
    ["StartDate", "date"],
    ["EndDate", "date"],
    ["MoveOutDate", "date"],
    ["RentPrice", "num"],
    ["People", "int"],
    ["OptionalFees", "json"],
    ["Status", "text"],
    ["DepositRefund", "num"],
    ["DepositRefundDate", "date"],
    ["Note", "text"],
    ["DepositRefundDays", "int"],
    ["ExtraPersonFee", "num"],
    ["FeePrices", "json"]
  ]],
  ["contract_versions", "ContractVersions", "DATA", ["VersionID"], [
    ["VersionID", "text"],
    ["ContractID", "text"],
    ["VersionNo", "int"],
    ["Type", "text"],
    ["SignDate", "date"],
    ["EffectiveFrom", "date"],
    ["StartDate", "date"],
    ["EndDate", "date"],
    ["RentPrice", "num"],
    ["DepositAmount", "num"],
    ["OptionalFees", "json"],
    ["FeePrices", "json"],
    ["ExtraPersonFee", "num"],
    ["DepositRefundDays", "int"],
    ["FeesSnapshot", "json"],
    ["Note", "text"],
    ["DocFileId", "text"]
  ]],
  ["contract_members", "ContractMembers", "DATA", ["ContractID", "TenantID"], [
    ["ContractID", "text"],
    ["TenantID", "text"],
    ["Relation", "text"],
    ["JoinDate", "date"],
    ["LeaveDate", "date"]
  ]],
  ["residence", "Residence", "DATA", ["ResID"], [
    ["ResID", "text"],
    ["ContractID", "text"],
    ["TenantID", "text"],
    ["Type", "text"],
    ["Status", "text"],
    ["SubmitDate", "date"],
    ["ApproveDate", "date"],
    ["ExpiryDate", "date"],
    ["MissingDocs", "text"],
    ["Note", "text"],
    ["Done", "bool"],
    ["DoneBy", "text"],
    ["DoneAt", "ts"]
  ]],
  ["handover", "Handover", "DATA", ["HandoverID"], [
    ["HandoverID", "text"],
    ["ContractID", "text"],
    ["Type", "text"],
    ["Date", "date"],
    ["ElecIndex", "num"],
    ["WaterIndex", "num"],
    ["Checklist", "json"],
    ["Damage", "text"],
    ["DeductAmount", "num"],
    ["Note", "text"]
  ]],
  ["meters", "Meters", "DATA", ["Period", "RoomID"], [
    ["Period", "text"],
    ["RoomID", "text"],
    ["ElecOld", "num"],
    ["ElecNew", "num"],
    ["WaterOld", "num"],
    ["WaterNew", "num"],
    ["ReadDate", "date"],
    ["Note", "text"],
    ["ElecMode", "text"],
    ["ElecAmount", "num"],
    ["ElecBillFileId", "text"],
    ["WaterAmount", "num"],
    ["WaterBillFileId", "text"]
  ]],
  ["invoices", "Invoices", "DATA", ["InvoiceID"], [
    ["InvoiceID", "text"],
    ["Period", "text"],
    ["ContractID", "text"],
    ["RoomID", "text"],
    ["BlockID", "text"],
    ["IssueDate", "date"],
    ["DueDate", "date"],
    ["SubTotal", "num"],
    ["Discount", "num"],
    ["PrevDebt", "num"],
    ["Total", "num"],
    ["Paid", "num"],
    ["Balance", "num"],
    ["Status", "text"],
    ["PdfFileId", "text"],
    ["Note", "text"]
  ]],
  ["invoice_lines", "InvoiceLines", "DATA", ["InvoiceID", "LineNo"], [
    ["InvoiceID", "text"],
    ["LineNo", "int"],
    ["FeeID", "text"],
    ["CalcType", "text"],
    ["Description", "text"],
    ["Qty", "num"],
    ["UnitPrice", "num"],
    ["Amount", "num"]
  ]],
  ["payments", "Payments", "DATA", ["PaymentID"], [
    ["PaymentID", "text"],
    ["InvoiceID", "text"],
    ["ContractID", "text"],
    ["PayDate", "date"],
    ["Amount", "num"],
    ["Method", "text"],
    ["RefNo", "text"],
    ["Note", "text"]
  ]],
  ["expenses", "Expenses", "DATA", ["ExpenseID"], [
    ["ExpenseID", "text"],
    ["Period", "text"],
    ["BlockID", "text"],
    ["Category", "text"],
    ["Amount", "num"],
    ["PayDate", "date"],
    ["Note", "text"]
  ]],
  // Files: thêm cột R2 cho app mới. File cũ chuyển từ Drive giữ DriveFileId để đối chiếu.
  ["files", "Files", "DATA", ["FileID"], [
    ["FileID", "text"],
    ["EntityType", "text"],
    ["EntityID", "text"],
    ["DocType", "text"],
    ["DriveFileId", "text"],
    ["FileName", "text"],
    ["MimeType", "text"],
    ["SizeKB", "int"],
    ["R2Key", "text"],
    ["ThumbKey", "text"],
    ["Width", "int"],
    ["Height", "int"],
    ["Sha256", "text"],
    ["Status", "text"]
  ]],
  ["intake", "Intake", "DATA", ["IntakeID"], [
    ["IntakeID", "text"],
    ["Token", "text"],
    ["RoomID", "text"],
    ["BlockID", "text"],
    ["Label", "text"],
    ["Status", "text"],
    ["ExpiresAt", "ts"],
    ["CreatedBy", "text"],
    ["SubmittedAt", "ts"],
    ["FullName", "text"],
    ["Phone", "text"],
    ["Data", "json"],
    ["TenantID", "text"],
    ["ReviewedBy", "text"],
    ["ReviewedAt", "ts"],
    ["Note", "text"]
  ]],
  ["audit_log", "AuditLog", "DATA", null, [
    ["Time", "ts"],
    ["User", "text"],
    ["Action", "text"],
    ["Entity", "text"],
    ["EntityID", "text"],
    ["Detail", "json"]
  ]]
].map(function([table, sheet, book, pk, cols]) {
  const all2 = table === "audit_log" ? cols : cols.concat(AUDIT);
  return { table, sheet, book, pk, cols: all2.map(([name, type]) => ({ name, type, col: col(name) })) };
});
function col(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").replace(/([a-z])([0-9])(?=[A-Z]|$)/g, "$1$2").toLowerCase();
}
__name(col, "col");
var ID_SEQUENCES = {
  F: ["files", "FileID", 6],
  T: ["tenants", "TenantID", 5],
  HD: ["contracts", "ContractID", 5],
  BG: ["handover", "HandoverID", 5],
  TT: ["residence", "ResID", 5],
  PT: ["payments", "PaymentID", 5],
  CP: ["expenses", "ExpenseID", 5],
  DK: ["intake", "IntakeID", 5],
  FEE: ["fees", "FeeID", 3],
  HDM: ["templates", "TemplateKey", 2]
};
var byTable = Object.fromEntries(TABLES.map((t) => [t.table, t]));
var bySheet = Object.fromEntries(TABLES.map((t) => [t.sheet, t]));

// worker/src/db.js
function db(env) {
  if (env.SQL) {
    const f = /* @__PURE__ */ __name((t, p) => env.SQL(t, p || []), "f");
    f.end = async () => {
    };
    return f;
  }
  if (!env.DATABASE_URL)
    throw new Error("Ch\u01B0a c\u1EA5u h\xECnh DATABASE_URL.");
  let client2 = null, ready = null;
  const q3 = /* @__PURE__ */ __name(async (text, params = []) => {
    if (!ready) {
      client2 = new ut({ connectionString: env.DATABASE_URL });
      ready = client2.connect();
    }
    await ready;
    return (await client2.query(text, params)).rows;
  }, "q");
  q3.end = async () => {
    if (ready) {
      try {
        await ready;
        await client2.end();
      } catch (e) {
      }
    }
  };
  return q3;
}
__name(db, "db");
var pad = /* @__PURE__ */ __name((n) => String(n).padStart(2, "0"), "pad");
function toApi(table, row) {
  if (!row)
    return null;
  const t = byTable[table];
  const out = {};
  for (const c of t.cols) {
    let v2 = row[c.col];
    if (v2 instanceof Date) {
      v2 = c.type === "date" ? v2.getUTCFullYear() + "-" + pad(v2.getUTCMonth() + 1) + "-" + pad(v2.getUTCDate()) : v2.toISOString();
    } else if (c.type === "num" && v2 !== null && v2 !== void 0) {
      v2 = Number(v2);
    }
    out[c.name] = v2 === void 0 ? null : v2;
  }
  return out;
}
__name(toApi, "toApi");
function fromApi(table, rec) {
  const t = byTable[table];
  const cols = [], values = [];
  for (const c of t.cols) {
    if (!(c.name in rec))
      continue;
    let v2 = rec[c.name];
    if (v2 === "" && c.type !== "text" && c.type !== "json")
      v2 = null;
    if (c.type === "bool")
      v2 = v2 === true || v2 === "true" || v2 === 1 || v2 === "1";
    cols.push('"' + c.col + '"');
    values.push(v2);
  }
  return { cols, values };
}
__name(fromApi, "fromApi");
async function insert(q3, table, rec, user) {
  const r = Object.assign({}, rec);
  if (table !== "audit_log") {
    r.UpdatedAt = (/* @__PURE__ */ new Date()).toISOString();
    r.UpdatedBy = user ? user.username : "system";
  }
  const { cols, values } = fromApi(table, r);
  const rows = await q3(`INSERT INTO "${table}" (${cols.join(", ")}) VALUES (${values.map((_, i) => "$" + (i + 1)).join(", ")}) RETURNING *`, values);
  return toApi(table, rows[0]);
}
__name(insert, "insert");
async function update(q3, table, keyName, keyValue, patch, user) {
  const r = Object.assign({}, patch, { UpdatedAt: (/* @__PURE__ */ new Date()).toISOString(), UpdatedBy: user ? user.username : "system" });
  const { cols, values } = fromApi(table, r);
  const key = byTable[table].cols.find((c) => c.name === keyName).col;
  const set = cols.map((c, i) => c + " = $" + (i + 1)).join(", ");
  const rows = await q3(`UPDATE "${table}" SET ${set} WHERE "${key}" = $${values.length + 1} RETURNING *`, values.concat([keyValue]));
  return toApi(table, rows[0]);
}
__name(update, "update");
async function findBy(q3, table, keyName, keyValue) {
  const key = byTable[table].cols.find((c) => c.name === keyName).col;
  const rows = await q3(`SELECT * FROM "${table}" WHERE "${key}" = $1 LIMIT 1`, [keyValue]);
  return toApi(table, rows[0]);
}
__name(findBy, "findBy");
async function nextId(q3, prefix) {
  const rows = await q3('UPDATE "id_seq" SET "last" = "last" + 1 WHERE "prefix" = $1 RETURNING "last", "pad"', [prefix]);
  if (!rows[0])
    throw new Error("Ch\u01B0a khai b\xE1o b\u1ED9 \u0111\u1EBFm m\xE3 " + prefix);
  return prefix + String(rows[0].last).padStart(rows[0].pad, "0");
}
__name(nextId, "nextId");
async function audit(q3, user, action, entity, id, detail) {
  try {
    await q3(
      'INSERT INTO "audit_log" ("time", "user", "action", "entity", "entity_id", "detail") VALUES (now(), $1, $2, $3, $4, $5)',
      [user ? user.username : "system", action, entity, id || "", detail ? JSON.stringify(detail).slice(0, 2e3) : ""]
    );
  } catch (e) {
    console.warn("audit failed", e);
  }
}
__name(audit, "audit");
async function upsert(q3, table, rec, user) {
  const t = byTable[table];
  const r = Object.assign({}, rec, { UpdatedAt: (/* @__PURE__ */ new Date()).toISOString(), UpdatedBy: user ? user.username : "system" });
  const { cols, values } = fromApi(table, r);
  const pk = t.pk.map((n) => '"' + t.cols.find((c) => c.name === n).col + '"');
  const set = cols.filter((c) => !pk.includes(c)).map((c) => c + " = EXCLUDED." + c).join(", ");
  const rows = await q3(`INSERT INTO "${table}" (${cols.join(", ")}) VALUES (${values.map((_, i) => "$" + (i + 1)).join(", ")})
    ON CONFLICT (${pk.join(", ")}) DO UPDATE SET ${set} RETURNING *`, values);
  return toApi(table, rows[0]);
}
__name(upsert, "upsert");
async function all(q3, table, where = "", params = [], order = "") {
  const rows = await q3(`SELECT * FROM "${table}"${where ? " WHERE " + where : ""}${order ? " ORDER BY " + order : ""}`, params);
  return rows.map((r) => toApi(table, r));
}
__name(all, "all");
function toNum(v2) {
  if (typeof v2 === "number")
    return v2;
  let s = String(v2 == null ? "" : v2).replace(/[^\d.,-]/g, "");
  if (/^-?\d{1,3}([.,]\d{3})+$/.test(s))
    s = s.replace(/[.,]/g, "");
  else
    s = s.replace(",", ".");
  const n = Number(s);
  return isNaN(n) ? 0 : n;
}
__name(toNum, "toNum");
async function insertMany(q3, table, recs, user) {
  if (!recs.length)
    return [];
  const now = (/* @__PURE__ */ new Date()).toISOString(), by = user ? user.username : "system";
  const built = recs.map((rec) => fromApi(table, Object.assign({}, rec, { UpdatedAt: now, UpdatedBy: by })));
  const cols = built[0].cols, values = [];
  const rows = built.map((b3) => "(" + b3.values.map((v2) => {
    values.push(v2);
    return "$" + values.length;
  }).join(", ") + ")");
  const out = await q3(`INSERT INTO "${table}" (${cols.join(", ")}) VALUES ${rows.join(", ")} RETURNING *`, values);
  return out.map((r) => toApi(table, r));
}
__name(insertMany, "insertMany");

// worker/src/auth.js
var SESSION_HOURS = 12;
var MAX_FAILED = 5;
var LOCK_MINUTES = 15;
var PBKDF2_ITER = 1e5;
var enc = new TextEncoder();
var hex = /* @__PURE__ */ __name((buf) => [...new Uint8Array(buf)].map((b3) => b3.toString(16).padStart(2, "0")).join(""), "hex");
var unhex = /* @__PURE__ */ __name((s) => new Uint8Array(s.match(/../g).map((h2) => parseInt(h2, 16))), "unhex");
var b64url = /* @__PURE__ */ __name((bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64url");
var unb64url = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)), "unb64url");
var AppError = class extends Error {
  constructor(message, code) {
    super(message);
    this.code = code;
  }
};
__name(AppError, "AppError");
var authError = /* @__PURE__ */ __name(() => new AppError("Phi\xEAn \u0111\u0103ng nh\u1EADp \u0111\xE3 h\u1EBFt h\u1EA1n.", "AUTH"), "authError");
async function legacyHash(salt, password) {
  return hex(await crypto.subtle.digest("SHA-256", enc.encode(salt + "|" + password)));
}
__name(legacyHash, "legacyHash");
async function pbkdf2Hash(password, saltHex) {
  const salt = saltHex ? unhex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits2 = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: PBKDF2_ITER }, key, 256);
  return "pbkdf2$" + PBKDF2_ITER + "$" + hex(salt) + "$" + hex(bits2);
}
__name(pbkdf2Hash, "pbkdf2Hash");
function timingSafeEqual(a2, b3) {
  if (a2.length !== b3.length)
    return false;
  let r = 0;
  for (let i = 0; i < a2.length; i++)
    r |= a2.charCodeAt(i) ^ b3.charCodeAt(i);
  return r === 0;
}
__name(timingSafeEqual, "timingSafeEqual");
async function verifyPassword(user, password) {
  const stored = String(user.PasswordHash || "");
  if (stored.startsWith("pbkdf2$")) {
    const [, , saltHex] = stored.split("$");
    return { ok: timingSafeEqual(await pbkdf2Hash(password, saltHex), stored), legacy: false };
  }
  return { ok: timingSafeEqual(await legacyHash(user.Salt || "", password), stored), legacy: true };
}
__name(verifyPassword, "verifyPassword");
async function hmacKey(secret) {
  if (!secret || secret.length < 32)
    throw new Error("JWT_SECRET ch\u01B0a c\u1EA5u h\xECnh ho\u1EB7c qu\xE1 ng\u1EAFn (c\u1EA7n \u2265 32 k\xFD t\u1EF1).");
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
__name(hmacKey, "hmacKey");
async function signJwt(payload, secret) {
  const head = b64url(enc.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(secret), enc.encode(head + "." + body));
  return head + "." + body + "." + b64url(sig);
}
__name(signJwt, "signJwt");
async function verifyJwt(token, secret) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3)
    return null;
  let ok = false;
  try {
    ok = await crypto.subtle.verify("HMAC", await hmacKey(secret), unb64url(parts[2]), enc.encode(parts[0] + "." + parts[1]));
  } catch (e) {
    return null;
  }
  if (!ok)
    return null;
  const p = JSON.parse(new TextDecoder().decode(unb64url(parts[1])));
  if (!p.exp || p.exp * 1e3 < Date.now())
    return null;
  return p;
}
__name(verifyJwt, "verifyJwt");
async function login(q3, env, username, password) {
  username = String(username || "").trim().toLowerCase();
  password = String(password || "");
  const fail = (await q3('SELECT "count", "locked_until" FROM "login_fails" WHERE "username" = $1', [username]))[0];
  if (fail && fail.locked_until && new Date(fail.locked_until) > /* @__PURE__ */ new Date()) {
    throw new AppError("Sai qu\xE1 nhi\u1EC1u l\u1EA7n. Vui l\xF2ng th\u1EED l\u1EA1i sau 15 ph\xFAt.");
  }
  const u = await findBy(q3, "users", "Username", username);
  const check = u && u.Active ? await verifyPassword(u, password) : { ok: false };
  if (!check.ok) {
    await q3(`INSERT INTO "login_fails" ("username", "count") VALUES ($1, 1)
             ON CONFLICT ("username") DO UPDATE SET "count" = CASE WHEN "login_fails"."locked_until" < now() THEN 1 ELSE "login_fails"."count" + 1 END,
             "locked_until" = CASE WHEN (CASE WHEN "login_fails"."locked_until" < now() THEN 1 ELSE "login_fails"."count" + 1 END) >= ${MAX_FAILED}
                              THEN now() + interval '${LOCK_MINUTES} minutes' ELSE NULL END`, [username]);
    throw new AppError("T\xEAn \u0111\u0103ng nh\u1EADp ho\u1EB7c m\u1EADt kh\u1EA9u kh\xF4ng \u0111\xFAng.");
  }
  await q3('DELETE FROM "login_fails" WHERE "username" = $1', [username]);
  const patch = { LastLogin: (/* @__PURE__ */ new Date()).toISOString() };
  if (check.legacy) {
    patch.PasswordHash = await pbkdf2Hash(password);
    patch.Salt = "";
  }
  await update(q3, "users", "Username", u.Username, patch, { username: u.Username });
  const now = Math.floor(Date.now() / 1e3);
  const jti = crypto.randomUUID();
  const token = await signJwt({ sub: u.Username, name: u.FullName, jti, iat: now, exp: now + SESSION_HOURS * 3600 }, env.JWT_SECRET);
  await audit(q3, { username: u.Username }, "LOGIN", "User", u.Username);
  return { token, user: { username: u.Username, fullName: u.FullName, role: u.Role, scope: String(u.BlockScope || "*") } };
}
__name(login, "login");
async function logout(q3, user) {
  await q3('INSERT INTO "revoked_sessions" ("jti", "expires_at") VALUES ($1, to_timestamp($2)) ON CONFLICT DO NOTHING', [user.jti, user.exp]);
}
__name(logout, "logout");
var permCache = { at: 0, rows: null };
async function permissions(q3, force) {
  if (!force && permCache.rows && Date.now() - permCache.at < 3e4)
    return permCache.rows;
  permCache = { at: Date.now(), rows: await q3('SELECT * FROM "permissions"') };
  return permCache.rows;
}
__name(permissions, "permissions");
function clearPermCache() {
  permCache = { at: 0, rows: null };
}
__name(clearPermCache, "clearPermCache");
async function requireAuth(q3, env, token) {
  const p = await verifyJwt(token, env.JWT_SECRET);
  if (!p)
    throw authError();
  const rows = await q3(`SELECT u."username", u."full_name", u."role", u."block_scope", u."active",
      EXISTS (SELECT 1 FROM "revoked_sessions" r WHERE r."jti" = $2) AS revoked
    FROM "users" u WHERE u."username" = $1`, [p.sub, p.jti]);
  const u = rows[0];
  if (!u || !u.active || u.revoked)
    throw authError();
  const role = String(u.role || "").toLowerCase();
  const perms = {};
  for (const r of await permissions(q3))
    if (r[role])
      perms[r.permission] = true;
  return { username: u.username, fullName: u.full_name, role: u.role, scope: String(u.block_scope || "*"), perms, jti: p.jti, exp: p.exp };
}
__name(requireAuth, "requireAuth");
function canSeeBlock(user, blockId) {
  if (user.role === "ADMIN" || user.scope === "*" || user.scope === "")
    return true;
  return user.scope.split(",").map((s) => s.trim().toUpperCase()).includes(String(blockId).toUpperCase());
}
__name(canSeeBlock, "canSeeBlock");
function requirePerm(user, perm, blockId) {
  if (!user.perms[perm])
    throw new AppError("B\u1EA1n kh\xF4ng c\xF3 quy\u1EC1n th\u1EF1c hi\u1EC7n thao t\xE1c n\xE0y (" + perm + ").");
  if (blockId && !canSeeBlock(user, blockId))
    throw new AppError("B\u1EA1n kh\xF4ng \u0111\u01B0\u1EE3c giao qu\u1EA3n l\xFD d\xE3y " + blockId + ".");
}
__name(requirePerm, "requirePerm");

// node_modules/aws4fetch/dist/aws4fetch.esm.mjs
var encoder = new TextEncoder();
var HOST_SERVICES = {
  appstream2: "appstream",
  cloudhsmv2: "cloudhsm",
  email: "ses",
  marketplace: "aws-marketplace",
  mobile: "AWSMobileHubService",
  pinpoint: "mobiletargeting",
  queue: "sqs",
  "git-codecommit": "codecommit",
  "mturk-requester-sandbox": "mturk-requester",
  "personalize-runtime": "personalize"
};
var UNSIGNABLE_HEADERS = /* @__PURE__ */ new Set([
  "authorization",
  "content-type",
  "content-length",
  "user-agent",
  "presigned-expires",
  "expect",
  "x-amzn-trace-id",
  "range",
  "connection"
]);
var AwsClient = class {
  constructor({ accessKeyId, secretAccessKey, sessionToken, service, region, cache, retries, initRetryMs }) {
    if (accessKeyId == null)
      throw new TypeError("accessKeyId is a required option");
    if (secretAccessKey == null)
      throw new TypeError("secretAccessKey is a required option");
    this.accessKeyId = accessKeyId;
    this.secretAccessKey = secretAccessKey;
    this.sessionToken = sessionToken;
    this.service = service;
    this.region = region;
    this.cache = cache || /* @__PURE__ */ new Map();
    this.retries = retries != null ? retries : 10;
    this.initRetryMs = initRetryMs || 50;
  }
  async sign(input, init) {
    if (input instanceof Request) {
      const { method, url: url2, headers, body } = input;
      init = Object.assign({ method, url: url2, headers }, init);
      if (init.body == null && headers.has("Content-Type")) {
        init.body = body != null && headers.has("X-Amz-Content-Sha256") ? body : await input.clone().arrayBuffer();
      }
      input = url2;
    }
    const signer = new AwsV4Signer(Object.assign({ url: input.toString() }, init, this, init && init.aws));
    const signed = Object.assign({}, init, await signer.sign());
    delete signed.aws;
    try {
      return new Request(signed.url.toString(), signed);
    } catch (e) {
      if (e instanceof TypeError) {
        return new Request(signed.url.toString(), Object.assign({ duplex: "half" }, signed));
      }
      throw e;
    }
  }
  async fetch(input, init) {
    for (let i = 0; i <= this.retries; i++) {
      const fetched = fetch(await this.sign(input, init));
      if (i === this.retries) {
        return fetched;
      }
      const res = await fetched;
      if (res.status < 500 && res.status !== 429) {
        return res;
      }
      await new Promise((resolve) => setTimeout(resolve, Math.random() * this.initRetryMs * Math.pow(2, i)));
    }
    throw new Error("An unknown error occurred, ensure retries is not negative");
  }
};
__name(AwsClient, "AwsClient");
var AwsV4Signer = class {
  constructor({ method, url: url2, headers, body, accessKeyId, secretAccessKey, sessionToken, service, region, cache, datetime, signQuery, appendSessionToken, allHeaders, singleEncode }) {
    if (url2 == null)
      throw new TypeError("url is a required option");
    if (accessKeyId == null)
      throw new TypeError("accessKeyId is a required option");
    if (secretAccessKey == null)
      throw new TypeError("secretAccessKey is a required option");
    this.method = method || (body ? "POST" : "GET");
    this.url = new URL(url2);
    this.headers = new Headers(headers || {});
    this.body = body;
    this.accessKeyId = accessKeyId;
    this.secretAccessKey = secretAccessKey;
    this.sessionToken = sessionToken;
    let guessedService, guessedRegion;
    if (!service || !region) {
      [guessedService, guessedRegion] = guessServiceRegion(this.url, this.headers);
    }
    this.service = service || guessedService || "";
    this.region = region || guessedRegion || "us-east-1";
    this.cache = cache || /* @__PURE__ */ new Map();
    this.datetime = datetime || (/* @__PURE__ */ new Date()).toISOString().replace(/[:-]|\.\d{3}/g, "");
    this.signQuery = signQuery;
    this.appendSessionToken = appendSessionToken || this.service === "iotdevicegateway";
    this.headers.delete("Host");
    if (this.service === "s3" && !this.signQuery && !this.headers.has("X-Amz-Content-Sha256")) {
      this.headers.set("X-Amz-Content-Sha256", "UNSIGNED-PAYLOAD");
    }
    const params = this.signQuery ? this.url.searchParams : this.headers;
    params.set("X-Amz-Date", this.datetime);
    if (this.sessionToken && !this.appendSessionToken) {
      params.set("X-Amz-Security-Token", this.sessionToken);
    }
    this.signableHeaders = ["host", ...this.headers.keys()].filter((header) => allHeaders || !UNSIGNABLE_HEADERS.has(header)).sort();
    this.signedHeaders = this.signableHeaders.join(";");
    this.canonicalHeaders = this.signableHeaders.map((header) => header + ":" + (header === "host" ? this.url.host : (this.headers.get(header) || "").replace(/\s+/g, " "))).join("\n");
    this.credentialString = [this.datetime.slice(0, 8), this.region, this.service, "aws4_request"].join("/");
    if (this.signQuery) {
      if (this.service === "s3" && !params.has("X-Amz-Expires")) {
        params.set("X-Amz-Expires", "86400");
      }
      params.set("X-Amz-Algorithm", "AWS4-HMAC-SHA256");
      params.set("X-Amz-Credential", this.accessKeyId + "/" + this.credentialString);
      params.set("X-Amz-SignedHeaders", this.signedHeaders);
    }
    if (this.service === "s3") {
      try {
        this.encodedPath = decodeURIComponent(this.url.pathname.replace(/\+/g, " "));
      } catch (e) {
        this.encodedPath = this.url.pathname;
      }
    } else {
      this.encodedPath = this.url.pathname.replace(/\/+/g, "/");
    }
    if (!singleEncode) {
      this.encodedPath = encodeURIComponent(this.encodedPath).replace(/%2F/g, "/");
    }
    this.encodedPath = encodeRfc3986(this.encodedPath);
    const seenKeys = /* @__PURE__ */ new Set();
    this.encodedSearch = [...this.url.searchParams].filter(([k]) => {
      if (!k)
        return false;
      if (this.service === "s3") {
        if (seenKeys.has(k))
          return false;
        seenKeys.add(k);
      }
      return true;
    }).map((pair) => pair.map((p) => encodeRfc3986(encodeURIComponent(p)))).sort(([k1, v1], [k2, v2]) => k1 < k2 ? -1 : k1 > k2 ? 1 : v1 < v2 ? -1 : v1 > v2 ? 1 : 0).map((pair) => pair.join("=")).join("&");
  }
  async sign() {
    if (this.signQuery) {
      this.url.searchParams.set("X-Amz-Signature", await this.signature());
      if (this.sessionToken && this.appendSessionToken) {
        this.url.searchParams.set("X-Amz-Security-Token", this.sessionToken);
      }
    } else {
      this.headers.set("Authorization", await this.authHeader());
    }
    return {
      method: this.method,
      url: this.url,
      headers: this.headers,
      body: this.body
    };
  }
  async authHeader() {
    return [
      "AWS4-HMAC-SHA256 Credential=" + this.accessKeyId + "/" + this.credentialString,
      "SignedHeaders=" + this.signedHeaders,
      "Signature=" + await this.signature()
    ].join(", ");
  }
  async signature() {
    const date = this.datetime.slice(0, 8);
    const cacheKey = [this.secretAccessKey, date, this.region, this.service].join();
    let kCredentials = this.cache.get(cacheKey);
    if (!kCredentials) {
      const kDate = await hmac("AWS4" + this.secretAccessKey, date);
      const kRegion = await hmac(kDate, this.region);
      const kService = await hmac(kRegion, this.service);
      kCredentials = await hmac(kService, "aws4_request");
      this.cache.set(cacheKey, kCredentials);
    }
    return buf2hex(await hmac(kCredentials, await this.stringToSign()));
  }
  async stringToSign() {
    return [
      "AWS4-HMAC-SHA256",
      this.datetime,
      this.credentialString,
      buf2hex(await hash(await this.canonicalString()))
    ].join("\n");
  }
  async canonicalString() {
    return [
      this.method.toUpperCase(),
      this.encodedPath,
      this.encodedSearch,
      this.canonicalHeaders + "\n",
      this.signedHeaders,
      await this.hexBodyHash()
    ].join("\n");
  }
  async hexBodyHash() {
    let hashHeader = this.headers.get("X-Amz-Content-Sha256") || (this.service === "s3" && this.signQuery ? "UNSIGNED-PAYLOAD" : null);
    if (hashHeader == null) {
      if (this.body && typeof this.body !== "string" && !("byteLength" in this.body)) {
        throw new Error("body must be a string, ArrayBuffer or ArrayBufferView, unless you include the X-Amz-Content-Sha256 header");
      }
      hashHeader = buf2hex(await hash(this.body || ""));
    }
    return hashHeader;
  }
};
__name(AwsV4Signer, "AwsV4Signer");
async function hmac(key, string) {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    typeof key === "string" ? encoder.encode(key) : key,
    { name: "HMAC", hash: { name: "SHA-256" } },
    false,
    ["sign"]
  );
  return crypto.subtle.sign("HMAC", cryptoKey, encoder.encode(string));
}
__name(hmac, "hmac");
async function hash(content) {
  return crypto.subtle.digest("SHA-256", typeof content === "string" ? encoder.encode(content) : content);
}
__name(hash, "hash");
var HEX_CHARS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
function buf2hex(arrayBuffer) {
  const buffer = new Uint8Array(arrayBuffer);
  let out = "";
  for (let idx = 0; idx < buffer.length; idx++) {
    const n = buffer[idx];
    out += HEX_CHARS[n >>> 4 & 15];
    out += HEX_CHARS[n & 15];
  }
  return out;
}
__name(buf2hex, "buf2hex");
function encodeRfc3986(urlEncodedStr) {
  return urlEncodedStr.replace(/[!'()*]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
}
__name(encodeRfc3986, "encodeRfc3986");
function guessServiceRegion(url2, headers) {
  const { hostname, pathname } = url2;
  if (hostname.endsWith(".on.aws")) {
    const match2 = hostname.match(/^[^.]{1,63}\.lambda-url\.([^.]{1,63})\.on\.aws$/);
    return match2 != null ? ["lambda", match2[1] || ""] : ["", ""];
  }
  if (hostname.endsWith(".r2.cloudflarestorage.com")) {
    return ["s3", "auto"];
  }
  if (hostname.endsWith(".backblazeb2.com")) {
    const match2 = hostname.match(/^(?:[^.]{1,63}\.)?s3\.([^.]{1,63})\.backblazeb2\.com$/);
    return match2 != null ? ["s3", match2[1] || ""] : ["", ""];
  }
  const match = hostname.replace("dualstack.", "").match(/([^.]{1,63})\.(?:([^.]{0,63})\.)?amazonaws\.com(?:\.cn)?$/);
  let service = match && match[1] || "";
  let region = match && match[2];
  if (region === "us-gov") {
    region = "us-gov-west-1";
  } else if (region === "s3" || region === "s3-accelerate") {
    region = "us-east-1";
    service = "s3";
  } else if (service === "iot") {
    if (hostname.startsWith("iot.")) {
      service = "execute-api";
    } else if (hostname.startsWith("data.jobs.iot.")) {
      service = "iot-jobs-data";
    } else {
      service = pathname === "/mqtt" ? "iotdevicegateway" : "iotdata";
    }
  } else if (service === "autoscaling") {
    const targetPrefix = (headers.get("X-Amz-Target") || "").split(".")[0];
    if (targetPrefix === "AnyScaleFrontendService") {
      service = "application-autoscaling";
    } else if (targetPrefix === "AnyScaleScalingPlannerFrontendService") {
      service = "autoscaling-plans";
    }
  } else if (region == null && service.startsWith("s3-")) {
    region = service.slice(3).replace(/^fips-|^external-1/, "");
    service = "s3";
  } else if (service.endsWith("-fips")) {
    service = service.slice(0, -5);
  } else if (region && /-\d$/.test(service) && !/-\d$/.test(region)) {
    [service, region] = [region, service];
  }
  return [HOST_SERVICES[service] || service, region || ""];
}
__name(guessServiceRegion, "guessServiceRegion");

// worker/src/r2.js
var PUT_TTL = 300;
var GET_TTL = 300;
function client(env) {
  if (!env.R2_ACCESS_KEY_ID || !env.R2_SECRET_ACCESS_KEY || !env.R2_ACCOUNT_ID) {
    throw new Error("Ch\u01B0a c\u1EA5u h\xECnh kho\xE1 R2 (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY).");
  }
  return new AwsClient({ accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY, service: "s3", region: "auto" });
}
__name(client, "client");
function objectUrl(env, key, ttl) {
  const bucket = env.R2_BUCKET || "nhatro-files";
  const path = key.split("/").map(encodeURIComponent).join("/");
  return `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${bucket}/${path}?X-Amz-Expires=${ttl}`;
}
__name(objectUrl, "objectUrl");
async function presignPut(env, key, contentType) {
  const signed = await client(env).sign(objectUrl(env, key, PUT_TTL), {
    method: "PUT",
    headers: { "Content-Type": contentType },
    aws: { signQuery: true, allHeaders: true }
  });
  return signed.url;
}
__name(presignPut, "presignPut");
async function presignGet(env, key, downloadName) {
  let url2 = objectUrl(env, key, GET_TTL);
  if (downloadName)
    url2 += "&response-content-disposition=" + encodeURIComponent('inline; filename="' + downloadName.replace(/[^\w.-]/g, "_") + '"');
  const signed = await client(env).sign(url2, { method: "GET", aws: { signQuery: true } });
  return signed.url;
}
__name(presignGet, "presignGet");

// worker/src/tenants.js
var CONTRACT_ACTIVE = ["DA_COC", "DANG_THUE"];
var ID_FIELDS = ["DOB", "IdNo", "IdIssueDate", "IdIssuePlace", "PermanentAddress"];
var RES_TYPES = ["TAM_TRU", "TAM_VANG"];
var RES_STATUS = ["CHUA_NOP", "DA_NOP", "THIEU", "DA_DUYET", "HET_HAN", "CAN_XOA"];
var TERM_FIELDS = ["RentPrice", "DepositAmount", "OptionalFees", "FeePrices", "ExtraPersonFee", "DepositRefundDays"];
var isActiveContract = /* @__PURE__ */ __name((c) => CONTRACT_ACTIVE.includes(String(c.Status)), "isActiveContract");
var pad2 = /* @__PURE__ */ __name((n) => String(n).padStart(2, "0"), "pad");
var todayVN = /* @__PURE__ */ __name(() => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), "todayVN");
function parseDate(v2) {
  if (v2 === "" || v2 == null)
    return "";
  if (v2 instanceof Date)
    return isNaN(v2.getTime()) ? "" : new Date(v2.getTime() + 7 * 36e5).toISOString().slice(0, 10);
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v2));
  if (m) {
    const d3 = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d3.getUTCMonth() === +m[2] - 1 ? m[1] + "-" + m[2] + "-" + m[3] : "";
  }
  const d2 = new Date(v2);
  return isNaN(d2.getTime()) ? "" : parseDate(d2);
}
__name(parseDate, "parseDate");
function needDate(v2, label) {
  const d2 = parseDate(v2);
  if (!d2)
    throw new AppError("Nh\u1EADp " + label + ".");
  return d2;
}
__name(needDate, "needDate");
var digits = /* @__PURE__ */ __name((v2) => String(v2 == null ? "" : v2).replace(/\D/g, ""), "digits");
var optNum = /* @__PURE__ */ __name((v2) => v2 === "" || v2 == null ? "" : toNum(v2), "optNum");
function dmyVi(v2) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v2 || ""));
  return m ? m[3] + "/" + m[2] + "/" + m[1] : String(v2 || "");
}
__name(dmyVi, "dmyVi");
function prevDay(s) {
  const d2 = /* @__PURE__ */ new Date(s + "T00:00:00Z");
  d2.setUTCDate(d2.getUTCDate() - 1);
  return d2.getUTCFullYear() + "-" + pad2(d2.getUTCMonth() + 1) + "-" + pad2(d2.getUTCDate());
}
__name(prevDay, "prevDay");
var bool = /* @__PURE__ */ __name((v2) => v2 === true || String(v2).toUpperCase() === "TRUE" || v2 === 1 || v2 === "1", "bool");
function jsonObj(s) {
  try {
    const o = s ? JSON.parse(s) : {};
    return o && typeof o === "object" ? o : {};
  } catch (e) {
    return {};
  }
}
__name(jsonObj, "jsonObj");
async function contractOf(q3, id) {
  const c = await findBy(q3, "contracts", "ContractID", id);
  if (!c)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y h\u1EE3p \u0111\u1ED3ng " + id + ".");
  return c;
}
__name(contractOf, "contractOf");
async function phase2Data(q3, user) {
  if (!user.perms.TENANT_VIEW && !user.perms.RESIDENCE_EDIT)
    throw new AppError("B\u1EA1n kh\xF4ng c\xF3 quy\u1EC1n xem kh\xE1ch thu\xEA.");
  const [contractsAll, membersAll, tenantsAll, residenceAll, handoverAll, versionsAll] = await Promise.all([
    all(q3, "contracts", "", [], '"contract_id"'),
    all(q3, "contract_members", "", [], '"contract_id", "join_date" NULLS FIRST'),
    all(q3, "tenants", "", [], '"tenant_id"'),
    all(q3, "residence", "", [], '"res_id"'),
    all(q3, "handover", "", [], '"handover_id"'),
    all(q3, "contract_versions", "", [], '"contract_id", "version_no"')
  ]);
  const contracts = contractsAll.filter((c) => canSeeBlock(user, c.BlockID));
  const cids = new Set(contracts.map((c) => c.ContractID));
  const members = membersAll.filter((m) => cids.has(m.ContractID));
  const linked = new Set(membersAll.map((m) => m.TenantID));
  const mine = new Set(members.map((m) => m.TenantID));
  const everyone = user.role === "ADMIN" || user.scope === "*" || user.scope === "";
  const idOk = !!user.perms.ID_DOC_VIEW;
  const tenants = tenantsAll.filter((t) => everyone || mine.has(t.TenantID) || !linked.has(t.TenantID)).map((t) => {
    const o = Object.assign({}, t);
    if (!idOk)
      ID_FIELDS.forEach((k) => delete o[k]);
    return o;
  });
  const tids = new Set(tenants.map((t) => t.TenantID));
  return {
    contracts,
    members,
    tenants,
    residence: residenceAll.filter((r) => cids.has(r.ContractID) || !r.ContractID && tids.has(r.TenantID)),
    handover: handoverAll.filter((h2) => cids.has(h2.ContractID)),
    versions: versionsAll.filter((v2) => cids.has(v2.ContractID))
  };
}
__name(phase2Data, "phase2Data");
async function canSeeTenant(q3, user, tenantId) {
  const rows = await q3(`SELECT c."block_id" FROM "contract_members" m JOIN "contracts" c ON c."contract_id" = m."contract_id" WHERE m."tenant_id" = $1`, [tenantId]);
  const orphan = await q3(`SELECT 1 FROM "contract_members" WHERE "tenant_id" = $1 LIMIT 1`, [tenantId]);
  if (!orphan.length)
    return true;
  return rows.some((r) => canSeeBlock(user, r.block_id));
}
__name(canSeeTenant, "canSeeTenant");
async function saveTenant(q3, user, p, opts = {}) {
  if (!String(p.FullName || "").trim())
    throw new AppError("Nh\u1EADp h\u1ECD t\xEAn kh\xE1ch.");
  const idNo = digits(p.IdNo);
  if (idNo && !/^(\d{9}|\d{12})$/.test(idNo))
    throw new AppError("S\u1ED1 CCCD/CMND ph\u1EA3i c\xF3 12 ho\u1EB7c 9 ch\u1EEF s\u1ED1.");
  const phone = digits(p.Phone);
  if (phone && !/^0\d{9,10}$/.test(phone))
    throw new AppError("S\u1ED1 \u0111i\u1EC7n tho\u1EA1i ch\u01B0a \u0111\xFAng (10\u201311 s\u1ED1, b\u1EAFt \u0111\u1EA7u b\u1EB1ng 0).");
  const existing = p.TenantID ? await findBy(q3, "tenants", "TenantID", p.TenantID) : null;
  if (p.TenantID && !existing)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch.");
  if (existing && !await canSeeTenant(q3, user, existing.TenantID))
    throw new AppError("Kh\xE1ch n\xE0y thu\u1ED9c d\xE3y b\u1EA1n kh\xF4ng qu\u1EA3n l\xFD.");
  if (idNo) {
    const dup = (await q3(
      `SELECT "tenant_id", "full_name" FROM "tenants" WHERE regexp_replace(coalesce("id_no", ''), '\\D', '', 'g') = $1 AND "tenant_id" <> $2 LIMIT 1`,
      [idNo, p.TenantID || ""]
    ))[0];
    if (dup)
      throw new AppError("S\u1ED1 CCCD n\xE0y \u0111\xE3 c\xF3: " + dup.full_name + " (" + dup.tenant_id + ").");
  }
  const rec = {
    TenantID: existing ? existing.TenantID : await nextId(q3, "T"),
    FullName: String(p.FullName).trim().replace(/\s+/g, " "),
    Gender: p.Gender || "",
    Phone: phone,
    Zalo: digits(p.Zalo),
    Job: p.Job || "",
    VehiclePlate: String(p.VehiclePlate || "").toUpperCase(),
    EmergencyContact: p.EmergencyContact || "",
    Note: p.Note || ""
  };
  if (user.perms.ID_DOC_VIEW || !existing) {
    rec.DOB = parseDate(p.DOB);
    rec.IdNo = idNo;
    rec.IdIssueDate = parseDate(p.IdIssueDate);
    rec.IdIssuePlace = p.IdIssuePlace || "";
    rec.PermanentAddress = p.PermanentAddress || "";
  }
  const out = await upsert(q3, "tenants", rec, user);
  await audit(q3, user, existing ? "UPDATE" : "CREATE", "Tenant", rec.TenantID, { FullName: rec.FullName });
  return { tenant: out, data: opts.skipData ? null : await phase2Data(q3, user) };
}
__name(saveTenant, "saveTenant");
function optionalFeesJson(o) {
  const out = {};
  Object.keys(o || {}).forEach((k) => {
    const n = Math.round(toNum(o[k]));
    if (n > 0)
      out[String(k).trim()] = n;
  });
  return Object.keys(out).length ? JSON.stringify(out) : "";
}
__name(optionalFeesJson, "optionalFeesJson");
function feePricesJson(o) {
  const out = {};
  Object.keys(o || {}).forEach((k) => {
    const v2 = o[k];
    if (v2 === "" || v2 == null)
      return;
    const n = Math.round(toNum(v2));
    if (n >= 0 && String(k).trim())
      out[String(k).trim()] = n;
  });
  return Object.keys(out).length ? JSON.stringify(out) : "";
}
__name(feePricesJson, "feePricesJson");
var activeMembers = /* @__PURE__ */ __name((q3, contractId) => all(q3, "contract_members", '"contract_id" = $1 AND "leave_date" IS NULL', [contractId], '"join_date" NULLS FIRST'), "activeMembers");
async function activeContractOf(q3, tenantIds, exceptId) {
  const rows = await q3(
    `SELECT m."tenant_id", m."contract_id", t."full_name" FROM "contract_members" m
      JOIN "contracts" c ON c."contract_id" = m."contract_id" LEFT JOIN "tenants" t ON t."tenant_id" = m."tenant_id"
    WHERE m."tenant_id" = ANY($1) AND m."leave_date" IS NULL AND c."status" = ANY($2) AND m."contract_id" <> $3 LIMIT 1`,
    [tenantIds, CONTRACT_ACTIVE, exceptId || ""]
  );
  return rows[0] || null;
}
__name(activeContractOf, "activeContractOf");
async function putMember(q3, user, contractId, tenantId, relation, join) {
  const old = (await q3(`SELECT 1 FROM "contract_members" WHERE "contract_id" = $1 AND "tenant_id" = $2`, [contractId, tenantId]))[0];
  const rec = { ContractID: contractId, TenantID: tenantId, Relation: relation || "", JoinDate: join, LeaveDate: "" };
  if (old)
    return upsert(q3, "contract_members", rec, user);
  return insert(q3, "contract_members", rec, user);
}
__name(putMember, "putMember");
async function createContract(q3, user, p) {
  const room = p.RoomID ? await findBy(q3, "rooms", "RoomID", p.RoomID) : null;
  if (!room)
    throw new AppError("Ch\u1ECDn ph\xF2ng.");
  requirePerm(user, "TENANT_EDIT", room.BlockID);
  if (!p.MainTenantID || !await findBy(q3, "tenants", "TenantID", p.MainTenantID))
    throw new AppError("Ch\u1ECDn kh\xE1ch \u0111\u1EE9ng t\xEAn h\u1EE3p \u0111\u1ED3ng.");
  const moveIn = p.moveIn === true;
  const start = needDate(p.StartDate, "ng\xE0y b\u1EAFt \u0111\u1EA7u t\xEDnh ti\u1EC1n");
  const end = parseDate(p.EndDate);
  if (end && end <= start)
    throw new AppError("Ng\xE0y h\u1EBFt h\u1EA1n ph\u1EA3i sau ng\xE0y b\u1EAFt \u0111\u1EA7u.");
  const rent = toNum(p.RentPrice);
  if (!rent)
    throw new AppError("Nh\u1EADp gi\xE1 thu\xEA.");
  const seen = /* @__PURE__ */ new Set();
  const list2 = [{ TenantID: p.MainTenantID, Relation: "Ch\u1EE7 h\u1EE3p \u0111\u1ED3ng" }].concat((p.members || []).filter((m) => m && m.TenantID && m.TenantID !== p.MainTenantID)).filter((m) => seen.has(m.TenantID) ? false : (seen.add(m.TenantID), true));
  const ids = list2.map((m) => m.TenantID);
  const found = new Set((await q3(`SELECT "tenant_id" FROM "tenants" WHERE "tenant_id" = ANY($1)`, [ids])).map((r2) => r2.tenant_id));
  for (const m of list2)
    if (!found.has(m.TenantID))
      throw new AppError("Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch " + m.TenantID + ".");
  const busy = (await q3(`SELECT "contract_id" FROM "contracts" WHERE "room_id" = $1 AND "status" = ANY($2) LIMIT 1`, [room.RoomID, CONTRACT_ACTIVE]))[0];
  if (busy)
    throw new AppError("Ph\xF2ng " + room.RoomNo + " \u0111ang c\xF3 h\u1EE3p \u0111\u1ED3ng " + busy.contract_id + ".");
  if (room.Status === "BAO_TRI")
    throw new AppError("Ph\xF2ng \u0111ang b\u1EA3o tr\xEC.");
  const other = await activeContractOf(q3, ids);
  if (other)
    throw new AppError((other.full_name || other.tenant_id) + " \u0111ang \u1EDF h\u1EE3p \u0111\u1ED3ng " + other.contract_id + ".");
  const id = await nextId(q3, "HD");
  const c = {
    ContractID: id,
    RoomID: room.RoomID,
    BlockID: room.BlockID,
    MainTenantID: p.MainTenantID,
    DepositDate: parseDate(p.DepositDate) || todayVN(),
    DepositAmount: toNum(p.DepositAmount),
    StartDate: start,
    EndDate: end,
    MoveOutDate: "",
    RentPrice: rent,
    People: list2.length,
    OptionalFees: optionalFeesJson(p.OptionalFees),
    Status: moveIn ? "DANG_THUE" : "DA_COC",
    DepositRefund: "",
    DepositRefundDate: "",
    Note: p.Note || "",
    DepositRefundDays: optNum(p.DepositRefundDays),
    ExtraPersonFee: optNum(p.ExtraPersonFee)
  };
  if (p.FeePrices !== void 0)
    c.FeePrices = feePricesJson(p.FeePrices);
  const contract = await insert(q3, "contracts", c, user);
  for (const m of list2)
    await putMember(q3, user, id, m.TenantID, m.Relation, start);
  if (moveIn) {
    await addHandover(q3, user, id, "NHAN", p);
    await addResidence(q3, user, id, ids);
  }
  const r = await update(q3, "rooms", "RoomID", room.RoomID, { Status: c.Status }, user);
  await audit(q3, user, "CREATE", "Contract", id, { room: room.RoomID, status: c.Status });
  return { contract, room: r, data: await phase2Data(q3, user) };
}
__name(createContract, "createContract");
async function updateContract(q3, user, p) {
  const c = await contractOf(q3, p.ContractID);
  requirePerm(user, "TENANT_EDIT", c.BlockID);
  if (!isActiveContract(c))
    throw new AppError("H\u1EE3p \u0111\u1ED3ng \u0111\xE3 k\u1EBFt th\xFAc, kh\xF4ng s\u1EEDa \u0111\u01B0\u1EE3c.");
  const start = needDate(p.StartDate, "ng\xE0y b\u1EAFt \u0111\u1EA7u t\xEDnh ti\u1EC1n"), end = parseDate(p.EndDate);
  if (end && end <= start)
    throw new AppError("Ng\xE0y h\u1EBFt h\u1EA1n ph\u1EA3i sau ng\xE0y b\u1EAFt \u0111\u1EA7u.");
  const patch = {
    DepositDate: parseDate(p.DepositDate) || c.DepositDate,
    DepositAmount: toNum(p.DepositAmount),
    StartDate: start,
    EndDate: end,
    RentPrice: toNum(p.RentPrice) || c.RentPrice,
    OptionalFees: optionalFeesJson(p.OptionalFees),
    Note: p.Note || ""
  };
  if (p.DepositRefundDays !== void 0)
    patch.DepositRefundDays = optNum(p.DepositRefundDays);
  if (p.ExtraPersonFee !== void 0)
    patch.ExtraPersonFee = optNum(p.ExtraPersonFee);
  if (p.FeePrices !== void 0)
    patch.FeePrices = feePricesJson(p.FeePrices);
  await update(q3, "contracts", "ContractID", c.ContractID, patch, user);
  await syncLatestVersion(q3, user, c, patch);
  await audit(q3, user, "UPDATE", "Contract", c.ContractID, patch);
  return { data: await phase2Data(q3, user) };
}
__name(updateContract, "updateContract");
async function checkinContract(q3, user, p) {
  const c = await contractOf(q3, p.ContractID);
  requirePerm(user, "TENANT_EDIT", c.BlockID);
  if (c.Status !== "DA_COC")
    throw new AppError("Ch\u1EC9 nh\u1EADn ph\xF2ng cho h\u1EE3p \u0111\u1ED3ng \u0111ang \u1EDF tr\u1EA1ng th\xE1i \u0110\xE3 c\u1ECDc.");
  const start = parseDate(p.StartDate) || c.StartDate;
  await update(q3, "contracts", "ContractID", c.ContractID, { Status: "DANG_THUE", StartDate: start }, user);
  await addHandover(q3, user, c.ContractID, "NHAN", p);
  await addResidence(q3, user, c.ContractID, (await activeMembers(q3, c.ContractID)).map((m) => m.TenantID));
  const room = await update(q3, "rooms", "RoomID", c.RoomID, { Status: "DANG_THUE" }, user);
  await audit(q3, user, "CHECKIN", "Contract", c.ContractID, { elec: p.ElecIndex, water: p.WaterIndex });
  return { room, data: await phase2Data(q3, user) };
}
__name(checkinContract, "checkinContract");
async function checkoutContract(q3, user, p) {
  const c = await contractOf(q3, p.ContractID);
  requirePerm(user, "TENANT_EDIT", c.BlockID);
  if (c.Status !== "DANG_THUE")
    throw new AppError("Ch\u1EC9 tr\u1EA3 ph\xF2ng cho h\u1EE3p \u0111\u1ED3ng \u0111ang thu\xEA.");
  const out = needDate(p.MoveOutDate || p.Date, "ng\xE0y tr\u1EA3 ph\xF2ng");
  const deduct = toNum(p.DeductAmount);
  const refund = p.DepositRefund === "" || p.DepositRefund == null ? Math.max(toNum(c.DepositAmount) - deduct, 0) : toNum(p.DepositRefund);
  await update(q3, "contracts", "ContractID", c.ContractID, {
    Status: "DA_TRA",
    MoveOutDate: out,
    DepositRefund: refund,
    DepositRefundDate: parseDate(p.DepositRefundDate) || out
  }, user);
  await addHandover(q3, user, c.ContractID, "TRA", Object.assign({}, p, { Date: out, DeductAmount: deduct }));
  const leaving = await activeMembers(q3, c.ContractID);
  for (const m of leaving)
    await setMemberLeave(q3, user, c.ContractID, m.TenantID, out);
  await markResidenceLeave(q3, user, c.ContractID, leaving.map((m) => m.TenantID));
  const room = await update(q3, "rooms", "RoomID", c.RoomID, { Status: "TRONG" }, user);
  await audit(q3, user, "CHECKOUT", "Contract", c.ContractID, { refund, deduct });
  return { room, data: await phase2Data(q3, user) };
}
__name(checkoutContract, "checkoutContract");
async function cancelContract(q3, user, p) {
  const c = await contractOf(q3, p.ContractID);
  requirePerm(user, "TENANT_EDIT", c.BlockID);
  if (c.Status !== "DA_COC")
    throw new AppError("Ch\u1EC9 hu\u1EF7 \u0111\u01B0\u1EE3c h\u1EE3p \u0111\u1ED3ng \u0111ang \u1EDF tr\u1EA1ng th\xE1i \u0110\xE3 c\u1ECDc.");
  const d2 = parseDate(p.Date) || todayVN();
  await update(q3, "contracts", "ContractID", c.ContractID, {
    Status: "HUY",
    MoveOutDate: d2,
    DepositRefund: toNum(p.DepositRefund),
    DepositRefundDate: d2,
    Note: [c.Note, p.Note ? "Hu\u1EF7: " + p.Note : ""].filter(Boolean).join(" | ")
  }, user);
  for (const m of await activeMembers(q3, c.ContractID))
    await setMemberLeave(q3, user, c.ContractID, m.TenantID, d2);
  const room = await update(q3, "rooms", "RoomID", c.RoomID, { Status: "TRONG" }, user);
  await audit(q3, user, "CANCEL", "Contract", c.ContractID, { refund: p.DepositRefund });
  return { room, data: await phase2Data(q3, user) };
}
__name(cancelContract, "cancelContract");
async function setMemberLeave(q3, user, contractId, tenantId, d2) {
  await q3(`UPDATE "contract_members" SET "leave_date" = $3, "updated_at" = now(), "updated_by" = $4
           WHERE "contract_id" = $1 AND "tenant_id" = $2 AND "leave_date" IS NULL`, [contractId, tenantId, d2, user ? user.username : "system"]);
}
__name(setMemberLeave, "setMemberLeave");
async function countPeople(q3, user, contractId) {
  await update(q3, "contracts", "ContractID", contractId, { People: (await activeMembers(q3, contractId)).length }, user);
}
__name(countPeople, "countPeople");
async function addMember(q3, user, p) {
  const c = await contractOf(q3, p.ContractID);
  requirePerm(user, "TENANT_EDIT", c.BlockID);
  if (!isActiveContract(c))
    throw new AppError("H\u1EE3p \u0111\u1ED3ng \u0111\xE3 k\u1EBFt th\xFAc.");
  const t = p.TenantID ? await findBy(q3, "tenants", "TenantID", p.TenantID) : null;
  if (!t)
    throw new AppError("Ch\u1ECDn kh\xE1ch.");
  const other = await activeContractOf(q3, [p.TenantID]);
  if (other)
    throw new AppError(t.FullName + " \u0111ang \u1EDF h\u1EE3p \u0111\u1ED3ng " + other.contract_id + ".");
  await putMember(q3, user, c.ContractID, p.TenantID, p.Relation, parseDate(p.JoinDate) || todayVN());
  await countPeople(q3, user, c.ContractID);
  if (c.Status === "DANG_THUE")
    await addResidence(q3, user, c.ContractID, [p.TenantID]);
  await audit(q3, user, "ADD_MEMBER", "Contract", c.ContractID, { tenant: p.TenantID });
  return { data: await phase2Data(q3, user) };
}
__name(addMember, "addMember");
async function leaveMember(q3, user, p) {
  const c = await contractOf(q3, p.ContractID);
  requirePerm(user, "TENANT_EDIT", c.BlockID);
  if (p.TenantID === c.MainTenantID)
    throw new AppError("Ng\u01B0\u1EDDi \u0111\u1EE9ng t\xEAn h\u1EE3p \u0111\u1ED3ng kh\xF4ng r\u1EDDi \u0111i ri\xEAng \u0111\u01B0\u1EE3c; h\xE3y l\xE0m tr\u1EA3 ph\xF2ng.");
  await setMemberLeave(q3, user, c.ContractID, p.TenantID, parseDate(p.LeaveDate) || todayVN());
  await countPeople(q3, user, c.ContractID);
  await markResidenceLeave(q3, user, c.ContractID, [p.TenantID]);
  await audit(q3, user, "LEAVE_MEMBER", "Contract", c.ContractID, { tenant: p.TenantID });
  return { data: await phase2Data(q3, user) };
}
__name(leaveMember, "leaveMember");
async function addHandover(q3, user, contractId, type, p) {
  const idx = /* @__PURE__ */ __name((v2) => v2 === "" || v2 == null ? "" : toNum(v2), "idx");
  await insert(q3, "handover", {
    HandoverID: await nextId(q3, "BG"),
    ContractID: contractId,
    Type: type,
    Date: parseDate(p.Date) || todayVN(),
    ElecIndex: idx(p.ElecIndex),
    WaterIndex: idx(p.WaterIndex),
    Checklist: p.Checklist || "",
    Damage: p.Damage || "",
    DeductAmount: toNum(p.DeductAmount) || "",
    Note: p.HandoverNote || ""
  }, user);
}
__name(addHandover, "addHandover");
async function addResidence(q3, user, contractId, tenantIds) {
  const open = new Set((await q3(
    `SELECT "tenant_id" FROM "residence" WHERE "contract_id" = $1 AND "type" = 'TAM_TRU' AND coalesce("status", '') <> 'CAN_XOA'`,
    [contractId]
  )).map((r) => r.tenant_id));
  for (const id of tenantIds) {
    if (open.has(id))
      continue;
    open.add(id);
    await insert(q3, "residence", {
      ResID: await nextId(q3, "TT"),
      ContractID: contractId,
      TenantID: id,
      Type: "TAM_TRU",
      Status: "CHUA_NOP",
      SubmitDate: "",
      ApproveDate: "",
      ExpiryDate: "",
      MissingDocs: "",
      Note: "",
      Done: false,
      DoneBy: "",
      DoneAt: ""
    }, user);
  }
}
__name(addResidence, "addResidence");
async function markResidenceLeave(q3, user, contractId, tenantIds) {
  if (!tenantIds.length)
    return;
  await q3(
    `UPDATE "residence" SET "status" = 'CAN_XOA', "done" = false, "done_by" = '', "done_at" = NULL, "updated_at" = now(), "updated_by" = $3
           WHERE "contract_id" = $1 AND "type" = 'TAM_TRU' AND "tenant_id" = ANY($2) AND coalesce("status", '') <> 'CAN_XOA'`,
    [contractId, tenantIds, user ? user.username : "system"]
  );
}
__name(markResidenceLeave, "markResidenceLeave");
async function saveResidence(q3, user, p) {
  const cur = p.ResID ? await findBy(q3, "residence", "ResID", p.ResID) : null;
  if (p.ResID && !cur)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y h\u1ED3 s\u01A1 t\u1EA1m tr\xFA.");
  const contractId = cur ? cur.ContractID : p.ContractID;
  const c = contractId ? await contractOf(q3, contractId) : null;
  if (c)
    requirePerm(user, "RESIDENCE_EDIT", c.BlockID);
  const tenantId = cur ? cur.TenantID : p.TenantID;
  if (!tenantId || !await findBy(q3, "tenants", "TenantID", tenantId))
    throw new AppError("Ch\u1ECDn kh\xE1ch.");
  if (!c && !await canSeeTenant(q3, user, tenantId))
    throw new AppError("Kh\xE1ch n\xE0y thu\u1ED9c d\xE3y b\u1EA1n kh\xF4ng qu\u1EA3n l\xFD.");
  const type = cur ? cur.Type : RES_TYPES.includes(p.Type) ? p.Type : "TAM_TRU";
  const status = RES_STATUS.includes(p.Status) ? p.Status : cur ? cur.Status : "CHUA_NOP";
  const done = p.Done === true;
  const rec = {
    ResID: cur ? cur.ResID : await nextId(q3, "TT"),
    ContractID: contractId || "",
    TenantID: tenantId,
    Type: type,
    Status: status,
    SubmitDate: parseDate(p.SubmitDate),
    ApproveDate: parseDate(p.ApproveDate),
    ExpiryDate: parseDate(p.ExpiryDate),
    MissingDocs: p.MissingDocs || "",
    Note: p.Note || "",
    Done: done
  };
  if (done && !(cur && bool(cur.Done))) {
    rec.DoneBy = user.username;
    rec.DoneAt = (/* @__PURE__ */ new Date()).toISOString();
  }
  if (!done) {
    rec.DoneBy = "";
    rec.DoneAt = "";
  }
  await upsert(q3, "residence", rec, user);
  await audit(q3, user, cur ? "UPDATE" : "CREATE", "Residence", rec.ResID, { status, done });
  return { data: await phase2Data(q3, user) };
}
__name(saveResidence, "saveResidence");
function effectiveFees(fees, room, d2) {
  const pick = {};
  for (const f of fees) {
    if (!bool(f.Active))
      continue;
    const forRoom = f.Scope === "ROOM" && f.ScopeID === room.RoomID;
    const forBlock = f.Scope === "BLOCK" && f.ScopeID === room.BlockID;
    if (!forRoom && !forBlock)
      continue;
    if (f.EffectiveFrom && f.EffectiveFrom > d2)
      continue;
    const key = String(f.FeeName).trim().toLowerCase();
    const cur = pick[key], rank = forRoom ? 2 : 1;
    if (!cur || rank > cur._rank || rank === cur._rank && String(f.EffectiveFrom || "") > String(cur.EffectiveFrom || ""))
      pick[key] = Object.assign({ _rank: rank }, f);
  }
  return Object.values(pick).sort((a2, b3) => (toNum(a2.Order) || 99) - (toNum(b3.Order) || 99));
}
__name(effectiveFees, "effectiveFees");
function applyFeePrices(fees, feePrices) {
  const p = {}, o = jsonObj(feePrices);
  Object.keys(o).forEach((k) => {
    p[k.trim().toLowerCase()] = toNum(o[k]);
  });
  if (!Object.keys(p).length)
    return fees;
  return fees.map((f) => {
    const k = String(f.FeeName).trim().toLowerCase();
    return k in p ? Object.assign({}, f, { UnitPrice: p[k], _custom: true }) : f;
  });
}
__name(applyFeePrices, "applyFeePrices");
function feesSnapshot(fees, room, d2, feePrices) {
  return JSON.stringify(applyFeePrices(effectiveFees(fees, room, d2), feePrices).map((f) => ({
    FeeName: f.FeeName,
    CalcType: f.CalcType,
    UnitPrice: toNum(f.UnitPrice),
    Unit: f.Unit || "",
    Free: bool(f.Free),
    Order: f.Order,
    FeeID: f.FeeID
  })));
}
__name(feesSnapshot, "feesSnapshot");
var versionsOf = /* @__PURE__ */ __name((q3, contractId) => all(q3, "contract_versions", '"contract_id" = $1', [contractId], '"version_no"'), "versionsOf");
function baseVersion(c, fees, room) {
  return {
    VersionID: c.ContractID + "-1",
    ContractID: c.ContractID,
    VersionNo: 1,
    Type: "GOC",
    SignDate: c.DepositDate || c.StartDate,
    EffectiveFrom: c.StartDate,
    StartDate: c.StartDate,
    EndDate: c.EndDate,
    RentPrice: c.RentPrice,
    DepositAmount: c.DepositAmount,
    OptionalFees: c.OptionalFees || "",
    FeePrices: c.FeePrices || "",
    ExtraPersonFee: c.ExtraPersonFee,
    DepositRefundDays: c.DepositRefundDays,
    FeesSnapshot: feesSnapshot(fees, room, todayVN(), c.FeePrices),
    Note: "",
    DocFileId: ""
  };
}
__name(baseVersion, "baseVersion");
var str = /* @__PURE__ */ __name((v2) => String(v2 == null ? "" : v2), "str");
async function amendContract(q3, user, p) {
  const c = await contractOf(q3, p.ContractID);
  requirePerm(user, "TENANT_EDIT", c.BlockID);
  if (!isActiveContract(c))
    throw new AppError("H\u1EE3p \u0111\u1ED3ng \u0111\xE3 k\u1EBFt th\xFAc, kh\xF4ng gia h\u1EA1n / \u0111\u1ED5i gi\xE1 \u0111\u01B0\u1EE3c.");
  const room = await findBy(q3, "rooms", "RoomID", c.RoomID) || {};
  const fees = await all(q3, "fees");
  const vs2 = await versionsOf(q3, c.ContractID);
  const last = vs2.length ? vs2[vs2.length - 1] : baseVersion(c, fees, room);
  const eff = needDate(p.EffectiveFrom, "ng\xE0y \xE1p d\u1EE5ng");
  const lastEff = last.EffectiveFrom || c.StartDate;
  if (vs2.length && eff <= lastEff)
    throw new AppError("Ng\xE0y \xE1p d\u1EE5ng ph\u1EA3i sau l\u1EA7n k\xFD tr\u01B0\u1EDBc (" + dmyVi(last.EffectiveFrom) + ").");
  if (!vs2.length && c.StartDate && eff <= c.StartDate)
    throw new AppError("Ng\xE0y \xE1p d\u1EE5ng ph\u1EA3i sau ng\xE0y b\u1EAFt \u0111\u1EA7u h\u1EE3p \u0111\u1ED3ng (" + dmyVi(c.StartDate) + "). S\u1EEDa sai s\xF3t th\xEC d\xF9ng n\xFAt S\u1EEDa.");
  const renew = p.renew === true;
  const end = renew ? needDate(p.EndDate, "ng\xE0y h\u1EBFt h\u1EA1n m\u1EDBi") : parseDate(last.EndDate);
  if (renew && last.EndDate && end <= last.EndDate)
    throw new AppError("Ng\xE0y h\u1EBFt h\u1EA1n m\u1EDBi ph\u1EA3i sau " + dmyVi(last.EndDate) + ".");
  if (end && end <= eff)
    throw new AppError("Ng\xE0y h\u1EBFt h\u1EA1n ph\u1EA3i sau ng\xE0y \xE1p d\u1EE5ng.");
  const rent = toNum(p.RentPrice) || toNum(last.RentPrice);
  const next = {
    RentPrice: rent,
    DepositAmount: p.DepositAmount === "" || p.DepositAmount == null ? toNum(last.DepositAmount) : toNum(p.DepositAmount),
    OptionalFees: p.OptionalFees === void 0 ? last.OptionalFees || "" : optionalFeesJson(p.OptionalFees),
    FeePrices: p.FeePrices === void 0 ? last.FeePrices || "" : feePricesJson(p.FeePrices),
    ExtraPersonFee: p.ExtraPersonFee === void 0 ? last.ExtraPersonFee : optNum(p.ExtraPersonFee),
    DepositRefundDays: p.DepositRefundDays === void 0 ? last.DepositRefundDays : optNum(p.DepositRefundDays)
  };
  const norm = /* @__PURE__ */ __name((v3) => typeof v3 === "number" ? String(v3) : str(v3), "norm");
  const priceChanged = TERM_FIELDS.some((k) => norm(next[k]) !== norm(last[k]));
  if (!renew && !priceChanged)
    throw new AppError("Ch\u01B0a c\xF3 thay \u0111\u1ED5i n\xE0o so v\u1EDBi l\u1EA7n k\xFD tr\u01B0\u1EDBc.");
  const type = renew ? priceChanged ? "GIA_HAN_DOI_GIA" : "GIA_HAN" : "DOI_GIA";
  if (!vs2.length)
    await insert(q3, "contract_versions", last, user);
  const no = toNum(last.VersionNo) + 1;
  const v2 = await insert(q3, "contract_versions", Object.assign({
    VersionID: c.ContractID + "-" + no,
    ContractID: c.ContractID,
    VersionNo: no,
    Type: type,
    SignDate: parseDate(p.SignDate) || todayVN(),
    EffectiveFrom: eff,
    StartDate: renew ? eff : last.StartDate || c.StartDate,
    EndDate: end,
    FeesSnapshot: feesSnapshot(fees, room, eff, next.FeePrices),
    Note: p.Note || "",
    DocFileId: ""
  }, next), user);
  await update(q3, "contracts", "ContractID", c.ContractID, Object.assign({ EndDate: end }, next), user);
  await audit(q3, user, "AMEND", "Contract", c.ContractID, { version: no, type, from: eff, rent, end: end || "" });
  return { version: v2, data: await phase2Data(q3, user) };
}
__name(amendContract, "amendContract");
async function syncLatestVersion(q3, user, c, patch) {
  const vs2 = await versionsOf(q3, c.ContractID);
  if (!vs2.length)
    return;
  const last = vs2[vs2.length - 1], vp = { EndDate: patch.EndDate };
  TERM_FIELDS.forEach((k) => {
    if (patch[k] !== void 0)
      vp[k] = patch[k];
  });
  if (vs2.length === 1) {
    vp.StartDate = patch.StartDate;
    vp.EffectiveFrom = patch.StartDate;
  }
  await update(q3, "contract_versions", "VersionID", last.VersionID, vp, user);
}
__name(syncLatestVersion, "syncLatestVersion");

// worker/src/purge.js
var ACTIVE = ["DA_COC", "DANG_THUE"];
function purgeCfg(settings) {
  const m = Math.round(toNum(settings.ID_DOC_RETENTION_MONTHS));
  const d2 = Math.round(toNum(settings.ID_DOC_PURGE_DAY));
  return { months: m > 0 ? m : 0, day: d2 >= 1 && d2 <= 28 ? d2 : 1 };
}
__name(purgeCfg, "purgeCfg");
function normPurgeSettings(p) {
  if (p.ID_DOC_RETENTION_MONTHS != null && String(p.ID_DOC_RETENTION_MONTHS).trim() !== "") {
    const n = Number(p.ID_DOC_RETENTION_MONTHS);
    if (!(Number.isInteger(n) && n >= 0 && n <= 120))
      throw new AppError("S\u1ED1 th\xE1ng gi\u1EEF gi\u1EA5y t\u1EDD tu\u1EF3 th\xE2n: 0 (kh\xF4ng t\u1EF1 xo\xE1) \u0111\u1EBFn 120.");
    p.ID_DOC_RETENTION_MONTHS = String(n);
  }
  if (p.ID_DOC_PURGE_DAY != null && String(p.ID_DOC_PURGE_DAY).trim() !== "") {
    const n = Number(p.ID_DOC_PURGE_DAY);
    if (!(Number.isInteger(n) && n >= 1 && n <= 28))
      throw new AppError("Ng\xE0y ch\u1EA1y t\u1EF1 xo\xE1 ph\u1EA3i t\u1EEB 1 \u0111\u1EBFn 28.");
    p.ID_DOC_PURGE_DAY = String(n);
  }
}
__name(normPurgeSettings, "normPurgeSettings");
function addMonths(d2, n) {
  const [y2, m, day] = d2.split("-").map(Number);
  const t = new Date(Date.UTC(y2, m - 1 + n, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  t.setUTCDate(Math.min(day, last));
  return t.toISOString().slice(0, 10);
}
__name(addMonths, "addMonths");
function nextRunDate(today, day) {
  const cur = today.slice(0, 8) + String(day).padStart(2, "0");
  return cur >= today ? cur : addMonths(cur, 1);
}
__name(nextRunDate, "nextRunDate");
var ymd = /* @__PURE__ */ __name((v2) => v2 ? String(v2 instanceof Date ? v2.toISOString() : v2).slice(0, 10) : "", "ymd");
async function dueTenants(q3, months, asOf) {
  if (!months)
    return [];
  const [tenants, contracts, members, files] = await Promise.all([
    all(q3, "tenants"),
    all(q3, "contracts"),
    all(q3, "contract_members"),
    all(q3, "files", `"entity_type" = 'TENANT' AND "r2_key" IS NOT NULL AND "doc_type" = ANY($1)`, [TENANT_DOC_TYPES], '"file_id"')
  ]);
  const byTenant = {};
  files.filter((f) => !isDeleted(f)).forEach((f) => {
    (byTenant[f.EntityID] = byTenant[f.EntityID] || []).push(f);
  });
  const cById = {};
  contracts.forEach((c) => {
    cById[c.ContractID] = c;
  });
  const links = {};
  const link = /* @__PURE__ */ __name((tid, c, leave) => {
    if (tid && c)
      (links[tid] = links[tid] || []).push({ c, leave: ymd(leave) });
  }, "link");
  contracts.forEach((c) => link(c.MainTenantID, c, ""));
  members.forEach((m) => link(m.TenantID, cById[m.ContractID], m.LeaveDate));
  const out = [];
  for (const t of tenants) {
    const fs2 = byTenant[t.TenantID];
    if (!fs2 || !fs2.length)
      continue;
    const ls2 = links[t.TenantID] || [];
    if (ls2.some((x2) => ACTIVE.includes(String(x2.c.Status)) && !x2.leave))
      continue;
    let left = "";
    for (const x2 of ls2) {
      const d2 = x2.leave || ymd(x2.c.MoveOutDate) || ymd(x2.c.EndDate) || ymd(x2.c.DepositDate) || ymd(x2.c.StartDate);
      if (d2 > left)
        left = d2;
    }
    if (!left)
      left = ymd(t.UpdatedAt) || ymd(t.CreatedAt);
    if (!left)
      continue;
    const due = addMonths(left, months);
    if (due > asOf)
      continue;
    out.push({
      TenantID: t.TenantID,
      FullName: t.FullName,
      leftDate: left,
      dueDate: due,
      files: fs2.map((f) => ({ FileID: f.FileID, DocType: f.DocType, R2Key: f.R2Key, ThumbKey: f.ThumbKey }))
    });
  }
  return out.sort((a2, b3) => a2.leftDate < b3.leftDate ? -1 : 1);
}
__name(dueTenants, "dueTenants");
async function purgePreview(q3, settings, p) {
  const cfg = purgeCfg(Object.assign(
    {},
    settings,
    p && p.months != null && p.months !== "" ? { ID_DOC_RETENTION_MONTHS: p.months } : {},
    p && p.day ? { ID_DOC_PURGE_DAY: p.day } : {}
  ));
  const today = todayVN(), next = nextRunDate(today, cfg.day);
  const list2 = await dueTenants(q3, cfg.months, next);
  return {
    months: cfg.months,
    day: cfg.day,
    nextRun: cfg.months ? next : "",
    today,
    tenants: list2.map((x2) => ({ TenantID: x2.TenantID, FullName: x2.FullName, leftDate: dmyVi(x2.leftDate), dueDate: dmyVi(x2.dueDate), files: x2.files.length })),
    files: list2.reduce((n, x2) => n + x2.files.length, 0)
  };
}
__name(purgePreview, "purgePreview");
async function purgeIdDocs(q3, env, settings, today) {
  const cfg = purgeCfg(settings);
  today = today || todayVN();
  if (!cfg.months || Number(today.slice(8, 10)) !== cfg.day)
    return { ran: false };
  const list2 = await dueTenants(q3, cfg.months, today);
  const files = list2.flatMap((x2) => x2.files);
  if (!files.length)
    return { ran: true, tenants: 0, files: 0 };
  const keys = files.flatMap((f) => [f.R2Key, f.ThumbKey]).filter(Boolean);
  for (let i = 0; i < keys.length; i += 1e3)
    await env.FILES.delete(keys.slice(i, i + 1e3));
  await q3(`UPDATE "files" SET "doc_type" = 'DEL:' || "doc_type", "r2_key" = NULL, "thumb_key" = NULL, "status" = 'PURGED',
           "updated_at" = now(), "updated_by" = 'tu-dong' WHERE "file_id" = ANY($1)`, [files.map((f) => f.FileID)]);
  const sys = { username: "tu-dong" };
  for (const x2 of list2) {
    await audit(q3, sys, "PURGE", "Tenant", x2.TenantID, { files: x2.files.map((f) => f.DocType), left: x2.leftDate, months: cfg.months });
  }
  return { ran: true, tenants: list2.length, files: files.length };
}
__name(purgeIdDocs, "purgeIdDocs");

// worker/src/version.js
var APP_VERSION = "2.0.0-b2.11";

// worker/src/config.js
var ROLES = ["ADMIN", "MANAGER", "ACCOUNTANT", "VIEWER"];
var CALC_TYPES = ["METER_ELEC", "ELEC_EVN", "METER_WATER", "WATER_BILL", "PER_PERSON", "PER_ROOM", "OPTIONAL"];
var DOC_TYPES = [
  ["PHONG", "\u1EA2nh ph\xF2ng \u0111\u0103ng tin"],
  ["CCCD-TRUOC", "CCCD m\u1EB7t tr\u01B0\u1EDBc"],
  ["CCCD-SAU", "CCCD m\u1EB7t sau"],
  ["KETHON", "Gi\u1EA5y \u0111\u0103ng k\xFD k\u1EBFt h\xF4n"],
  ["KHAISINH", "Gi\u1EA5y khai sinh"],
  ["GIAYTO-KHAC", "Gi\u1EA5y t\u1EDD kh\xE1c"],
  ["HOPDONG-KY", "H\u1EE3p \u0111\u1ED3ng \u0111\xE3 k\xFD"],
  ["HOPDONG-IN", "H\u1EE3p \u0111\u1ED3ng in t\u1EEB m\u1EABu"],
  ["PHULUC-KY", "Gia h\u1EA1n / ph\u1EE5 l\u1EE5c \u0111\xE3 k\xFD"],
  ["NHANPHONG", "\u1EA2nh nh\u1EADn ph\xF2ng"],
  ["TRAPHONG", "\u1EA2nh tr\u1EA3 ph\xF2ng"],
  ["TAMTRU", "H\u1ED3 s\u01A1 t\u1EA1m tr\xFA"],
  ["DONGHO", "\u1EA2nh \u0111\u1ED3ng h\u1ED3"],
  ["HOADON-DIEN", "\u1EA2nh ho\xE1 \u0111\u01A1n ti\u1EC1n \u0111i\u1EC7n"],
  ["HOADON-NUOC", "\u1EA2nh ho\xE1 \u0111\u01A1n ti\u1EC1n n\u01B0\u1EDBc"],
  ["HOADON", "Ho\xE1 \u0111\u01A1n PDF"],
  ["CHUNGTU", "Ch\u1EE9ng t\u1EEB chi ph\xED"],
  ["LOGO", "Logo"],
  ["WATERMARK", "Watermark"]
].map(([value, label]) => ({ value, label }));
var REMIND_SETTINGS = {
  REMIND_BASE: ["PAY_DAY", "M\u1ED1c nh\u1EAFc g\u1EEDi ho\xE1 \u0111\u01A1n"],
  PAYDAY_DAU_THANG: ["5", 'K\u1EF3 thu "\u0110\u1EA7u th\xE1ng": thu ch\u1EADm nh\u1EA5t ng\xE0y'],
  DUE_BASE: ["PAY_DAY", "H\u1EA1n thanh to\xE1n ho\xE1 \u0111\u01A1n"],
  REMIND_METER_BEFORE: ["3", "Nh\u1EAFc ch\u1ED1t \u0111i\u1EC7n n\u01B0\u1EDBc tr\u01B0\u1EDBc m\u1ED1c (ng\xE0y)"],
  REMIND_INVOICE_BEFORE: ["2", "Nh\u1EAFc g\u1EEDi ho\xE1 \u0111\u01A1n tr\u01B0\u1EDBc m\u1ED1c (ng\xE0y)"],
  REMIND_PAY_BEFORE: ["2", "Nh\u1EAFc thu ti\u1EC1n tr\u01B0\u1EDBc h\u1EA1n thanh to\xE1n (ng\xE0y)"],
  REMIND_PAY_AFTER: ["0", "B\xE1o qu\xE1 h\u1EA1n thu ti\u1EC1n sau h\u1EA1n thanh to\xE1n (ng\xE0y)"],
  REMIND_CONTRACT_END: ["30", "Nh\u1EAFc h\u1EE3p \u0111\u1ED3ng s\u1EAFp h\u1EBFt h\u1EA1n tr\u01B0\u1EDBc (ng\xE0y)"],
  REMIND_RESIDENCE: ["15", "Nh\u1EAFc t\u1EA1m tr\xFA s\u1EAFp h\u1EBFt h\u1EA1n tr\u01B0\u1EDBc (ng\xE0y)"]
};
var OWNER_KEYS = ["NAME", "DOB", "IDNO", "ID_DATE", "ID_PLACE", "ADDRESS", "PHONE"];
var EDITABLE_SETTINGS = [
  "APP_NAME",
  "WATERMARK_TEXT",
  "BILLING_DAY",
  "INVOICE_DUE_DAYS",
  "LOGO_FILE_ID",
  "WATERMARK_PAID_ID",
  "WATERMARK_UNPAID_ID",
  "EVN_TIERS",
  "EVN_VAT",
  "CONTRACT_TEMPLATE",
  "ID_DOC_RETENTION_MONTHS",
  "ID_DOC_PURGE_DAY"
].concat(["OWNER", "OWNER2", "OWNER3"].flatMap((p) => OWNER_KEYS.map((k) => p + "_" + k)));
var bool2 = /* @__PURE__ */ __name((v2) => v2 === true || v2 === "true" || v2 === 1 || v2 === "1" || v2 === "TRUE", "bool");
async function getConfig(q3) {
  const [settingsRows, blocks, rooms, fees, lists, permissions2] = await Promise.all([
    all(q3, "settings"),
    all(q3, "blocks", "", [], '"block_id"'),
    all(q3, "rooms", "", [], '"block_id", "room_no"'),
    all(q3, "fees", "", [], '"scope", "scope_id", "order" NULLS LAST, "fee_id"'),
    all(q3, "lists", "", [], '"list_name", "order" NULLS LAST'),
    all(q3, "permissions", "", [], '"permission"')
  ]);
  const settings = {};
  for (const r of settingsRows)
    settings[r.Key] = r.Value == null ? "" : r.Value;
  return { settings, Blocks: blocks, Rooms: rooms, Fees: fees, Lists: lists, Permissions: permissions2 };
}
__name(getConfig, "getConfig");
async function fileUrl(q3, env, id) {
  if (!id)
    return "";
  const rows = await q3(`SELECT "r2_key", "thumb_key" FROM "files" WHERE ("file_id" = $1 OR "drive_file_id" = $1) AND "r2_key" IS NOT NULL LIMIT 1`, [id]);
  if (!rows[0])
    return "";
  try {
    return await presignGet(env, rows[0].r2_key);
  } catch (e) {
    return "";
  }
}
__name(fileUrl, "fileUrl");
async function bootstrap(q3, env, user) {
  const cfg = await getConfig(q3);
  const blocks = cfg.Blocks.filter((b3) => canSeeBlock(user, b3.BlockID));
  const blockIds = new Set(blocks.map((b3) => b3.BlockID));
  let rooms = cfg.Rooms.filter((r) => blockIds.has(r.BlockID));
  if (!user.perms.ROOM_VIEW)
    rooms = [];
  const roomIds = new Set(rooms.map((r) => r.RoomID));
  const canConfig = !!user.perms.CONFIG_EDIT;
  return {
    version: APP_VERSION,
    user: { username: user.username, fullName: user.fullName, role: user.role, scope: user.scope, perms: user.perms },
    settings: canConfig ? cfg.settings : { APP_NAME: cfg.settings.APP_NAME, WATERMARK_TEXT: cfg.settings.WATERMARK_TEXT },
    blocks,
    rooms: rooms.map((r) => {
      const o = Object.assign({}, r);
      if (!user.perms.ROOM_EDIT && !user.perms.TENANT_VIEW)
        delete o.WifiPassword;
      return o;
    }),
    fees: cfg.Fees.filter((f) => f.Scope === "BLOCK" ? blockIds.has(f.ScopeID) : roomIds.has(f.ScopeID)),
    lists: cfg.Lists,
    permissions: canConfig ? cfg.Permissions : [],
    roles: ROLES,
    docTypes: DOC_TYPES,
    logo: await fileUrl(q3, env, cfg.settings.LOGO_FILE_ID),
    alerts: null
    // index.js điền khi mở app kèm cảnh báo
  };
}
__name(bootstrap, "bootstrap");
function normEvnTiers(s) {
  const parts = String(s || "").split(/[,;\n]+/).map((x2) => x2.trim()).filter(Boolean);
  if (!parts.length)
    throw new AppError("Nh\u1EADp \xEDt nh\u1EA5t 1 b\u1EADc gi\xE1 \u0111i\u1EC7n.");
  return parts.map((x2, i) => {
    const m = /^(\d*)\s*:\s*([\d.]+)$/.exec(x2.replace(/\s/g, ""));
    if (!m)
      throw new AppError('B\u1EADc gi\xE1 \u0111i\u1EC7n "' + x2 + '" sai d\u1EA1ng. V\xED d\u1EE5: 50:1984');
    const kwh = Number(m[1] || 0), price = Number(String(m[2]).replace(/\./g, ""));
    if (!price)
      throw new AppError("\u0110\u01A1n gi\xE1 b\u1EADc " + (i + 1) + " ph\u1EA3i l\u1EDBn h\u01A1n 0.");
    if (!kwh && i < parts.length - 1)
      throw new AppError("Ch\u1EC9 b\u1EADc cu\u1ED1i \u0111\u01B0\u1EE3c \u0111\u1EC3 0 (ph\u1EA7n c\xF2n l\u1EA1i).");
    return (i === parts.length - 1 ? 0 : kwh) + ":" + price;
  }).join(",");
}
__name(normEvnTiers, "normEvnTiers");
function normRemindSettings(p) {
  for (const k of Object.keys(REMIND_SETTINGS)) {
    if (p[k] == null || String(p[k]).trim() === "")
      continue;
    if (k === "REMIND_BASE") {
      if (!["PAY_DAY", "BILLING_DAY"].includes(p[k]))
        throw new AppError("M\u1ED1c nh\u1EAFc kh\xF4ng h\u1EE3p l\u1EC7.");
      continue;
    }
    if (k === "DUE_BASE") {
      if (!["PAY_DAY", "ISSUE"].includes(p[k]))
        throw new AppError("C\xE1ch t\xEDnh h\u1EA1n thanh to\xE1n kh\xF4ng h\u1EE3p l\u1EC7.");
      continue;
    }
    if (!/^\s*\d+\s*$/.test(String(p[k])))
      throw new AppError(REMIND_SETTINGS[k][1] + ": nh\u1EADp s\u1ED1 ng\xE0y t\u1EEB 0 \u0111\u1EBFn 90.");
    const n = toNum(p[k]);
    if (!(n >= 0 && n <= 90) || Math.round(n) !== n)
      throw new AppError(REMIND_SETTINGS[k][1] + ": nh\u1EADp s\u1ED1 ng\xE0y t\u1EEB 0 \u0111\u1EBFn 90.");
    if (k === "PAYDAY_DAU_THANG" && !(n >= 1 && n <= 28))
      throw new AppError('Ng\xE0y thu "\u0110\u1EA7u th\xE1ng" ph\u1EA3i t\u1EEB 1 \u0111\u1EBFn 28.');
    p[k] = String(n);
  }
}
__name(normRemindSettings, "normRemindSettings");
async function saveSettings(q3, user, p) {
  p = Object.assign({}, p);
  normRemindSettings(p);
  normPurgeSettings(p);
  if (p.EVN_TIERS != null)
    p.EVN_TIERS = normEvnTiers(p.EVN_TIERS);
  if (p.EVN_VAT != null && !(toNum(p.EVN_VAT) >= 0 && toNum(p.EVN_VAT) <= 20))
    throw new AppError("Thu\u1EBF GTGT ti\u1EC1n \u0111i\u1EC7n 0\u201320%.");
  for (const k of Object.keys(p)) {
    if (!EDITABLE_SETTINGS.includes(k) && !Object.prototype.hasOwnProperty.call(REMIND_SETTINGS, k))
      continue;
    const v2 = String(p[k] == null ? "" : p[k]).trim();
    await q3(`INSERT INTO "settings" ("key", "value", "note", "updated_at", "updated_by") VALUES ($1, $2, '', now(), $3)
             ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value", "updated_at" = now(), "updated_by" = EXCLUDED."updated_by"`, [k, v2, user.username]);
  }
  await audit(q3, user, "UPDATE", "Settings", "", p);
  return (await getConfig(q3)).settings;
}
__name(saveSettings, "saveSettings");
function setPayCycle(rec, p) {
  const c = ["DAU_THANG", "CUOI_THANG", "TUY_CHINH"].includes(p.PayCycle) ? p.PayCycle : "DAU_THANG";
  const day = Math.round(toNum(p.PayDay));
  if (c === "TUY_CHINH" && !(day >= 1 && day <= 28))
    throw new AppError("Ng\xE0y thu ti\u1EC1n tu\u1EF3 ch\u1EC9nh ph\u1EA3i t\u1EEB 1 \u0111\u1EBFn 28.");
  rec.PayCycle = c;
  rec.PayDay = c === "TUY_CHINH" ? day : "";
}
__name(setPayCycle, "setPayCycle");
var optNum2 = /* @__PURE__ */ __name((v2) => v2 === "" || v2 == null ? "" : toNum(v2), "optNum");
async function saveBlock(q3, user, p) {
  const id = String(p.BlockID || "").trim().toUpperCase();
  if (!/^[A-Z0-9]{2,10}$/.test(id))
    throw new AppError("M\xE3 d\xE3y 2\u201310 k\xFD t\u1EF1 ch\u1EEF/s\u1ED1, v\xED d\u1EE5 HANI.");
  if (!p.BlockName)
    throw new AppError("Nh\u1EADp t\xEAn d\xE3y.");
  const rec = {
    BlockID: id,
    BlockName: p.BlockName,
    Address: p.Address || "",
    Contact1Name: p.Contact1Name || "",
    Contact1Phone: p.Contact1Phone || "",
    Contact2Name: p.Contact2Name || "",
    Contact2Phone: p.Contact2Phone || "",
    BankName: p.BankName || "",
    BankBin: String(p.BankBin || "").replace(/\D/g, ""),
    BankAccountNo: String(p.BankAccountNo || "").replace(/\s/g, ""),
    BankAccountName: String(p.BankAccountName || "").toUpperCase(),
    Note: p.Note || "",
    Active: p.Active !== false,
    DepositDefault: optNum2(p.DepositDefault)
  };
  setPayCycle(rec, p);
  if (p.ContractTemplate !== void 0)
    rec.ContractTemplate = p.ContractTemplate || "";
  if (p.OwnerProfile !== void 0)
    rec.OwnerProfile = ["1", "2", "3"].includes(String(p.OwnerProfile)) ? String(p.OwnerProfile) : "1";
  if (p.DepositRefundDays !== void 0)
    rec.DepositRefundDays = optNum2(p.DepositRefundDays);
  if (p.ExtraPersonFee !== void 0)
    rec.ExtraPersonFee = optNum2(p.ExtraPersonFee);
  const isNew = !await findBy(q3, "blocks", "BlockID", id);
  if (isNew && p._isNew === false)
    throw new AppError("D\xE3y kh\xF4ng t\u1ED3n t\u1EA1i.");
  if (!isNew && p._isNew)
    throw new AppError("M\xE3 d\xE3y " + id + " \u0111\xE3 t\u1ED3n t\u1EA1i.");
  const out = await upsert(q3, "blocks", rec, user);
  await audit(q3, user, isNew ? "CREATE" : "UPDATE", "Block", id, rec);
  return out;
}
__name(saveBlock, "saveBlock");
async function blockFeeMap(q3, blockId) {
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const map = {};
  for (const f of await all(q3, "fees", `"scope" = 'BLOCK' AND "scope_id" = $1 AND "active"`, [blockId])) {
    if (f.EffectiveFrom && f.EffectiveFrom > today)
      continue;
    const k = String(f.FeeName).trim().toLowerCase();
    if (!map[k] || String(f.EffectiveFrom || "") > String(map[k].EffectiveFrom || ""))
      map[k] = f;
  }
  return map;
}
__name(blockFeeMap, "blockFeeMap");
var roomFeeRows = /* @__PURE__ */ __name((q3, roomId) => all(q3, "fees", `"scope" = 'ROOM' AND "scope_id" = $1`, [roomId], '"order" NULLS LAST, "fee_id"'), "roomFeeRows");
async function saveRoomFees(q3, user, roomId, blockId, list2) {
  const base = await blockFeeMap(q3, blockId);
  const mine = await roomFeeRows(q3, roomId);
  const byName = Object.fromEntries(mine.map((f) => [String(f.FeeName).trim().toLowerCase(), f]));
  const seen = {}, del = [];
  for (const x2 of list2) {
    const name = String(x2.FeeName || "").trim();
    if (!name)
      continue;
    const k = name.toLowerCase();
    seen[k] = true;
    const want = { CalcType: CALC_TYPES.includes(x2.CalcType) ? x2.CalcType : "PER_ROOM", UnitPrice: toNum(x2.UnitPrice), Unit: x2.Unit || "", Free: bool2(x2.Free) };
    const b3 = base[k], cur = byName[k];
    const same = b3 && b3.CalcType === want.CalcType && toNum(b3.UnitPrice) === want.UnitPrice && !!b3.Free === want.Free;
    if (same) {
      if (cur)
        del.push(cur.FeeID);
      continue;
    }
    if (cur)
      await update(q3, "fees", "FeeID", cur.FeeID, Object.assign(want, { Active: true }), user);
    else {
      await insert(q3, "fees", Object.assign({
        FeeID: await nextId(q3, "FEE"),
        Scope: "ROOM",
        ScopeID: roomId,
        FeeName: name,
        EffectiveFrom: null,
        Active: true,
        Order: b3 ? b3.Order : null
      }, want), user);
    }
  }
  for (const f of mine)
    if (!seen[String(f.FeeName).trim().toLowerCase()])
      del.push(f.FeeID);
  if (del.length)
    await q3('DELETE FROM "fees" WHERE "fee_id" = ANY($1)', [del]);
}
__name(saveRoomFees, "saveRoomFees");
async function saveRoom(q3, user, p) {
  p = Object.assign({}, p);
  const blockId = String(p.BlockID || "").toUpperCase();
  const block = await findBy(q3, "blocks", "BlockID", blockId);
  if (!block)
    throw new AppError("Ch\u1ECDn d\xE3y h\u1EE3p l\u1EC7.");
  if (!p.PayCycle) {
    p.PayCycle = block.PayCycle || "DAU_THANG";
    p.PayDay = block.PayDay;
  }
  if ((p.DepositDefault === "" || p.DepositDefault == null) && !p.RoomID)
    p.DepositDefault = block.DepositDefault != null ? block.DepositDefault : p.BaseRent;
  requirePerm(user, "ROOM_EDIT", blockId);
  const roomNo = String(p.RoomNo || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!roomNo)
    throw new AppError("Nh\u1EADp s\u1ED1 ph\xF2ng.");
  const id = p.RoomID || blockId + "-" + roomNo;
  const rec = {
    RoomID: id,
    BlockID: blockId,
    RoomNo: roomNo,
    Floor: p.Floor || "",
    AreaM2: toNum(p.AreaM2) || "",
    MaxPeople: toNum(p.MaxPeople) || "",
    BaseRent: toNum(p.BaseRent),
    DepositDefault: toNum(p.DepositDefault),
    WifiSSID: p.WifiSSID || "",
    WifiPassword: p.WifiPassword || "",
    Amenities: p.Amenities || "",
    Description: p.Description || "",
    Active: p.Active !== false
  };
  setPayCycle(rec, p);
  if (p.Status === "TRONG" || p.Status === "BAO_TRI")
    rec.Status = p.Status;
  if (p.CoverFileId !== void 0)
    rec.CoverFileId = p.CoverFileId;
  if (p.ContractTemplate !== void 0)
    rec.ContractTemplate = p.ContractTemplate || "";
  const existing = await findBy(q3, "rooms", "RoomID", id);
  if (!p.RoomID && existing)
    throw new AppError("Ph\xF2ng " + id + " \u0111\xE3 t\u1ED3n t\u1EA1i.");
  if (existing && existing.BlockID !== blockId)
    throw new AppError("Kh\xF4ng \u0111\u1ED5i d\xE3y c\u1EE7a ph\xF2ng \u0111\xE3 c\xF3.");
  if (existing && (existing.Status === "DA_COC" || existing.Status === "DANG_THUE"))
    delete rec.Status;
  if (!existing && !rec.Status)
    rec.Status = "TRONG";
  const out = await upsert(q3, "rooms", rec, user);
  if (p.fees)
    await saveRoomFees(q3, user, id, blockId, p.fees);
  await audit(q3, user, existing ? "UPDATE" : "CREATE", "Room", id, rec);
  return { room: out, fees: await roomFeeRows(q3, id) };
}
__name(saveRoom, "saveRoom");
async function saveFee(q3, user, p) {
  if (!CALC_TYPES.includes(p.CalcType))
    throw new AppError("C\xE1ch t\xEDnh kh\xF4ng h\u1EE3p l\u1EC7.");
  if (p.Scope !== "BLOCK" && p.Scope !== "ROOM")
    throw new AppError("Ph\u1EA1m vi kh\xF4ng h\u1EE3p l\u1EC7.");
  const scope = p.Scope === "BLOCK" ? await findBy(q3, "blocks", "BlockID", p.ScopeID) : await findBy(q3, "rooms", "RoomID", p.ScopeID);
  if (!scope)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y " + p.ScopeID);
  if (!p.FeeName)
    throw new AppError("Nh\u1EADp t\xEAn kho\u1EA3n ph\xED.");
  const rec = {
    FeeID: p.FeeID || await nextId(q3, "FEE"),
    Scope: p.Scope,
    ScopeID: p.ScopeID,
    FeeName: String(p.FeeName).trim(),
    CalcType: p.CalcType,
    UnitPrice: toNum(p.UnitPrice),
    Unit: p.Unit || "",
    EffectiveFrom: p.EffectiveFrom ? String(p.EffectiveFrom).slice(0, 10) : "",
    Active: p.Active !== false,
    Free: p.Free === true,
    Order: p.Order === "" || p.Order == null ? "" : toNum(p.Order)
  };
  const out = await upsert(q3, "fees", rec, user);
  await audit(q3, user, p.FeeID ? "UPDATE" : "CREATE", "Fee", rec.FeeID, rec);
  return out;
}
__name(saveFee, "saveFee");
async function deleteFee(q3, user, p) {
  const f = await findBy(q3, "fees", "FeeID", p.FeeID);
  if (!f)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y kho\u1EA3n ph\xED.");
  await q3('DELETE FROM "fees" WHERE "fee_id" = $1', [p.FeeID]);
  await audit(q3, user, "DELETE", "Fee", p.FeeID, f);
  return true;
}
__name(deleteFee, "deleteFee");
function validatePassword(pw) {
  if (!pw || String(pw).length < 8)
    throw new AppError("M\u1EADt kh\u1EA9u t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1.");
}
__name(validatePassword, "validatePassword");
async function changePassword(q3, user, p) {
  const u = await findBy(q3, "users", "Username", user.username);
  if (!u || !(await verifyPassword(u, String(p.oldPassword || ""))).ok)
    throw new AppError("M\u1EADt kh\u1EA9u c\u0169 kh\xF4ng \u0111\xFAng.");
  validatePassword(p.newPassword);
  await update(q3, "users", "Username", user.username, { PasswordHash: await pbkdf2Hash(String(p.newPassword)), Salt: "" }, user);
  return true;
}
__name(changePassword, "changePassword");
var hideSecret = /* @__PURE__ */ __name((u) => {
  const o = Object.assign({}, u);
  delete o.PasswordHash;
  delete o.Salt;
  return o;
}, "hideSecret");
async function listUsers(q3) {
  const users = await all(q3, "users", "", [], '"username"');
  const locked = new Set((await q3(`SELECT "username" FROM "login_fails" WHERE "locked_until" > now()`)).map((r) => r.username));
  return users.map((u) => Object.assign(hideSecret(u), { Locked: locked.has(String(u.Username).toLowerCase()) }));
}
__name(listUsers, "listUsers");
async function unlockUser(q3, user, p) {
  const username = String(p.Username || "").trim().toLowerCase();
  if (!username)
    throw new AppError("Thi\u1EBFu t\xEAn \u0111\u0103ng nh\u1EADp.");
  await q3('DELETE FROM "login_fails" WHERE "username" = $1', [username]);
  await audit(q3, user, "UNLOCK", "User", username, {});
  return true;
}
__name(unlockUser, "unlockUser");
async function saveUser(q3, user, p) {
  requirePerm(user, "USER_EDIT");
  const username = String(p.Username || "").trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,30}$/.test(username))
    throw new AppError("T\xEAn \u0111\u0103ng nh\u1EADp 3\u201330 k\xFD t\u1EF1: ch\u1EEF th\u01B0\u1EDDng, s\u1ED1, . _ -");
  if (!ROLES.includes(p.Role))
    throw new AppError("Vai tr\xF2 kh\xF4ng h\u1EE3p l\u1EC7.");
  const existing = await findBy(q3, "users", "Username", username);
  const rec = {
    Username: username,
    FullName: p.FullName || "",
    Phone: p.Phone || "",
    Role: p.Role,
    BlockScope: String(p.BlockScope || "*").toUpperCase().replace(/\s+/g, ""),
    Active: bool2(p.Active)
  };
  if (!existing || p.Password) {
    validatePassword(p.Password);
    rec.PasswordHash = await pbkdf2Hash(String(p.Password));
    rec.Salt = "";
  }
  if (existing && existing.Username === user.username && (!rec.Active || rec.Role !== "ADMIN")) {
    throw new AppError("Kh\xF4ng th\u1EC3 t\u1EF1 kho\xE1 ho\u1EB7c h\u1EA1 quy\u1EC1n t\xE0i kho\u1EA3n \u0111ang \u0111\u0103ng nh\u1EADp.");
  }
  const out = existing ? await update(q3, "users", "Username", username, rec, user) : await insert(q3, "users", rec, user);
  if (!existing || p.Password)
    await q3('DELETE FROM "login_fails" WHERE "username" = $1', [username]);
  await audit(q3, user, existing ? "UPDATE" : "CREATE", "User", username, { role: rec.Role, scope: rec.BlockScope, active: rec.Active });
  return hideSecret(out);
}
__name(saveUser, "saveUser");
async function savePermissions(q3, user, p) {
  const m = p && p.matrix;
  if (!m || typeof m !== "object")
    throw new AppError("Thi\u1EBFu d\u1EEF li\u1EC7u ph\xE2n quy\u1EC1n.");
  const changed = [];
  for (const r of await all(q3, "permissions")) {
    const want = m[r.Permission];
    if (!want)
      continue;
    const patch = {};
    let diff = false;
    for (const role of ROLES) {
      const v2 = role === "ADMIN" ? true : want[role] === true;
      if (v2 !== !!r[role])
        diff = true;
      patch[role] = v2;
    }
    if (!diff)
      continue;
    await update(q3, "permissions", "Permission", r.Permission, patch, user);
    changed.push(r.Permission);
  }
  clearPermCache();
  if (changed.length)
    await audit(q3, user, "UPDATE", "Permissions", "", { changed, matrix: m });
  return { changed: changed.length, permissions: (await getConfig(q3)).Permissions };
}
__name(savePermissions, "savePermissions");

// worker/src/billing.js
var INV_OPEN = ["DA_PHAT_HANH", "TRA_MOT_PHAN"];
var pad3 = /* @__PURE__ */ __name((n) => String(n).padStart(2, "0"), "pad");
var blank = /* @__PURE__ */ __name((v2) => v2 === "" || v2 == null, "blank");
var bool3 = /* @__PURE__ */ __name((v2) => v2 === true || String(v2).toUpperCase() === "TRUE" || v2 === 1 || v2 === "1", "bool");
var pad22 = /* @__PURE__ */ __name((v2) => {
  const t = String(v2 == null ? "" : v2).trim();
  return /^\d$/.test(t) ? "0" + t : t;
}, "pad2");
var fmtNum = /* @__PURE__ */ __name((n) => Math.round(toNum(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."), "fmtNum");
var vnd = /* @__PURE__ */ __name((n) => fmtNum(n) + " \u0111", "vnd");
var numOrBlank = /* @__PURE__ */ __name((v2) => blank(v2) ? "" : toNum(v2), "numOrBlank");
function perStr(v2) {
  const m = /^(\d{4})-(\d{1,2})/.exec(String(v2 == null ? "" : v2).trim());
  return m ? m[1] + "-" + pad3(m[2]) : String(v2 == null ? "" : v2);
}
__name(perStr, "perStr");
function needPeriod(v2) {
  const p = perStr(v2);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(p))
    throw new AppError("Ch\u1ECDn k\u1EF3 (th\xE1ng) h\u1EE3p l\u1EC7.");
  return p;
}
__name(needPeriod, "needPeriod");
function periodRange(p) {
  const [y2, m] = p.split("-").map(Number);
  const days = new Date(Date.UTC(y2, m, 0)).getUTCDate();
  return { start: p + "-01", end: p + "-" + pad3(days), days };
}
__name(periodRange, "periodRange");
var perLabel = /* @__PURE__ */ __name((p) => {
  const a2 = perStr(p).split("-");
  return a2[1] + "/" + a2[0];
}, "perLabel");
var dm = /* @__PURE__ */ __name((d2) => d2.slice(8, 10) + "/" + d2.slice(5, 7), "dm");
var dmy = /* @__PURE__ */ __name((d2) => d2 ? d2.slice(8, 10) + "/" + d2.slice(5, 7) + "/" + d2.slice(0, 4) : "", "dmy");
var dayNo = /* @__PURE__ */ __name((d2) => Date.UTC(+d2.slice(0, 4), +d2.slice(5, 7) - 1, +d2.slice(8, 10)) / 864e5, "dayNo");
function addDays(d2, n) {
  const x2 = new Date(Date.UTC(+d2.slice(0, 4), +d2.slice(5, 7) - 1, +d2.slice(8, 10) + n));
  return x2.getUTCFullYear() + "-" + pad3(x2.getUTCMonth() + 1) + "-" + pad3(x2.getUTCDate());
}
__name(addDays, "addDays");
async function load(q3) {
  const [cfg, contracts, meters, handover, versions, members, tenants, invoices] = await Promise.all([
    getConfig(q3),
    all(q3, "contracts", "", [], '"contract_id"'),
    all(q3, "meters", "", [], '"period", "room_id"'),
    all(q3, "handover", "", [], '"handover_id"'),
    all(q3, "contract_versions", "", [], '"contract_id", "version_no"'),
    all(q3, "contract_members", '"leave_date" IS NULL'),
    all(q3, "tenants"),
    all(q3, "invoices", "", [], '"period", "invoice_id"')
  ]);
  return { cfg, contracts, meters, handover, versions, members, tenants, invoices };
}
__name(load, "load");
function contractsInPeriod(D, blockId, p) {
  const r = periodRange(p);
  return D.contracts.filter((c) => {
    if (blockId && c.BlockID !== blockId)
      return false;
    if (c.Status !== "DANG_THUE" && c.Status !== "DA_TRA")
      return false;
    const s = c.StartDate, o = c.Status === "DA_TRA" ? c.MoveOutDate : null;
    if (!s || s > r.end)
      return false;
    return !o || o >= r.start;
  });
}
__name(contractsInPeriod, "contractsInPeriod");
function meterModes(fees) {
  const on = /* @__PURE__ */ __name((t) => fees.some((f) => f.CalcType === t && !bool3(f.Free)), "on");
  return { elec: on("METER_ELEC") ? "KWH" : on("ELEC_EVN") ? "BILL" : "", water: on("METER_WATER") ? "M3" : on("WATER_BILL") ? "BILL" : "" };
}
__name(meterModes, "meterModes");
var meterRowsOf = /* @__PURE__ */ __name((D, roomId) => D.meters.filter((m) => m.RoomID === roomId).sort((a2, b3) => perStr(a2.Period) < perStr(b3.Period) ? -1 : 1), "meterRowsOf");
var meterOf = /* @__PURE__ */ __name((D, roomId, p) => D.meters.find((m) => m.RoomID === roomId && perStr(m.Period) === p) || null, "meterOf");
function handoverOf(D, contractId, type) {
  return D.handover.filter((h2) => h2.ContractID === contractId && h2.Type === type).sort((a2, b3) => String(b3.Date || "").localeCompare(String(a2.Date || "")))[0] || null;
}
__name(handoverOf, "handoverOf");
function oldIndex(D, c, p, kind) {
  const prev = meterRowsOf(D, c.RoomID).filter((m) => perStr(m.Period) < p && !blank(m[kind + "New"])).pop();
  const nhan = handoverOf(D, c.ContractID, "NHAN");
  const hv = nhan && !blank(nhan[kind + "Index"]) ? toNum(nhan[kind + "Index"]) : "";
  if (!prev)
    return hv;
  if (hv === "")
    return toNum(prev[kind + "New"]);
  const prevDate = prev.ReadDate || periodRange(perStr(prev.Period)).end;
  return (nhan.Date || "") > prevDate ? hv : toNum(prev[kind + "New"]);
}
__name(oldIndex, "oldIndex");
function avgUse(D, roomId, p, kind) {
  const list2 = meterRowsOf(D, roomId).filter((m) => perStr(m.Period) < p && !blank(m[kind + "New"]) && !blank(m[kind + "Old"])).slice(-3).map((m) => toNum(m[kind + "New"]) - toNum(m[kind + "Old"]));
  return list2.length ? Math.round(list2.reduce((s, x2) => s + x2, 0) / list2.length) : "";
}
__name(avgUse, "avgUse");
var tenantName = /* @__PURE__ */ __name((D, id) => (D.tenants.find((t) => t.TenantID === id) || {}).FullName || "", "tenantName");
var versionsOf2 = /* @__PURE__ */ __name((D, contractId) => D.versions.filter((v2) => v2.ContractID === contractId).sort((a2, b3) => toNum(a2.VersionNo) - toNum(b3.VersionNo)), "versionsOf");
function termsAt(c, d2, vs2) {
  if (!vs2.length)
    return c;
  let pick = vs2[0];
  for (let i = 1; i < vs2.length; i++)
    if ((vs2[i].EffectiveFrom || "") <= d2)
      pick = vs2[i];
  return pick;
}
__name(termsAt, "termsAt");
function rentSegments(c, from, to2, vs2) {
  if (!vs2.length)
    return [{ from, to: to2, rent: toNum(c.RentPrice) }];
  const out = [];
  for (let i = 0; i < vs2.length; i++) {
    let s = i === 0 ? from : vs2[i].EffectiveFrom;
    let e = i + 1 < vs2.length ? prevDay(vs2[i + 1].EffectiveFrom) : to2;
    if (s < from)
      s = from;
    if (e > to2)
      e = to2;
    if (s <= e)
      out.push({ from: s, to: e, rent: toNum(vs2[i].RentPrice) });
  }
  return out.length ? out : [{ from, to: to2, rent: toNum(termsAt(c, to2, vs2).RentPrice) }];
}
__name(rentSegments, "rentSegments");
function buildSheet(D, blockId, period) {
  const range = periodRange(period);
  const invByRoom = {};
  D.invoices.forEach((v2) => {
    if (perStr(v2.Period) === period && v2.Status !== "HUY" && v2.Status !== "NHAP")
      invByRoom[v2.RoomID] = v2.Status;
  });
  const byRoom = {};
  contractsInPeriod(D, blockId, period).forEach((c) => {
    const cur = byRoom[c.RoomID];
    if (!cur || c.Status === "DANG_THUE" || c.StartDate > cur.StartDate)
      byRoom[c.RoomID] = c;
  });
  const rows = D.cfg.Rooms.filter((r) => r.BlockID === blockId && byRoom[r.RoomID]).map((room) => {
    const c = byRoom[room.RoomID];
    const modes = meterModes(effectiveFees(D.cfg.Fees, room, range.end));
    const m = meterOf(D, room.RoomID, period);
    const out = c.Status === "DA_TRA" ? c.MoveOutDate : null;
    const tra = out ? handoverOf(D, c.ContractID, "TRA") : null;
    const row = {
      RoomID: room.RoomID,
      RoomNo: room.RoomNo,
      Floor: room.Floor,
      ContractID: c.ContractID,
      tenant: tenantName(D, c.MainTenantID),
      moveOut: out || "",
      elecMode: modes.elec,
      waterMode: modes.water,
      saved: !!m,
      issued: invByRoom[room.RoomID] || "",
      avgElec: avgUse(D, room.RoomID, period, "Elec"),
      avgWater: avgUse(D, room.RoomID, period, "Water")
    };
    if (m) {
      ["ElecOld", "ElecNew", "WaterOld", "WaterNew", "ElecAmount", "ElecBillFileId", "WaterAmount", "WaterBillFileId", "Note"].forEach((k) => {
        row[k] = m[k] == null ? "" : m[k];
      });
      row.ReadDate = m.ReadDate || "";
      if (row.ElecOld === "")
        row.ElecOld = oldIndex(D, c, period, "Elec");
      if (row.WaterOld === "")
        row.WaterOld = oldIndex(D, c, period, "Water");
    } else {
      row.ElecOld = oldIndex(D, c, period, "Elec");
      row.WaterOld = oldIndex(D, c, period, "Water");
      row.ElecNew = tra && !blank(tra.ElecIndex) ? tra.ElecIndex : "";
      row.WaterNew = tra && !blank(tra.WaterIndex) ? tra.WaterIndex : "";
      row.ElecAmount = "";
      row.ElecBillFileId = "";
      row.WaterAmount = "";
      row.WaterBillFileId = "";
      row.Note = "";
      row.ReadDate = "";
    }
    return row;
  }).sort((a2, b3) => String(a2.RoomNo).localeCompare(String(b3.RoomNo), "vi", { numeric: true }));
  return { period, blockId, rows };
}
__name(buildSheet, "buildSheet");
async function meterSheet(q3, user, p) {
  const blockId = String(p.blockId || "");
  requirePerm(user, "METER_EDIT", blockId);
  const period = needPeriod(p.period);
  return buildSheet(await load(q3), blockId, period);
}
__name(meterSheet, "meterSheet");
async function saveMeters(q3, user, p) {
  const blockId = String(p.blockId || "");
  requirePerm(user, "METER_EDIT", blockId);
  const period = needPeriod(p.period);
  const readDate = parseDate(p.ReadDate) || todayVN();
  const D = await load(q3);
  const issued = {};
  D.invoices.forEach((v2) => {
    if (perStr(v2.Period) === period && v2.Status !== "HUY" && v2.Status !== "NHAP")
      issued[v2.RoomID] = v2.InvoiceID;
  });
  const saved = [], errors = [], writes = [];
  for (const x2 of p.rows || []) {
    const room = D.cfg.Rooms.find((r) => r.RoomID === x2.RoomID);
    if (!room || room.BlockID !== blockId)
      continue;
    const rec = {
      ElecOld: numOrBlank(x2.ElecOld),
      ElecNew: numOrBlank(x2.ElecNew),
      WaterOld: numOrBlank(x2.WaterOld),
      WaterNew: numOrBlank(x2.WaterNew),
      ElecAmount: numOrBlank(x2.ElecAmount),
      WaterAmount: numOrBlank(x2.WaterAmount),
      Note: String(x2.Note || "").trim()
    };
    const empty = ["ElecNew", "WaterNew", "ElecAmount", "WaterAmount"].every((k) => rec[k] === "") && !rec.Note;
    const cur = meterOf(D, room.RoomID, period);
    if (empty && !cur)
      continue;
    const label = "P." + room.RoomNo;
    if (issued[room.RoomID]) {
      errors.push(label + ": \u0111\xE3 ph\xE1t h\xE0nh ho\xE1 \u0111\u01A1n " + issued[room.RoomID] + ", hu\u1EF7 ho\xE1 \u0111\u01A1n tr\u01B0\u1EDBc khi s\u1EEDa ch\u1EC9 s\u1ED1.");
      continue;
    }
    if (rec.ElecNew !== "" && rec.ElecOld !== "" && rec.ElecNew < rec.ElecOld) {
      errors.push(label + ": s\u1ED1 \u0111i\u1EC7n m\u1EDBi nh\u1ECF h\u01A1n s\u1ED1 c\u0169.");
      continue;
    }
    if (rec.WaterNew !== "" && rec.WaterOld !== "" && rec.WaterNew < rec.WaterOld) {
      errors.push(label + ": s\u1ED1 n\u01B0\u1EDBc m\u1EDBi nh\u1ECF h\u01A1n s\u1ED1 c\u0169.");
      continue;
    }
    if (rec.ElecAmount !== "" && rec.ElecAmount < 0 || rec.WaterAmount !== "" && rec.WaterAmount < 0) {
      errors.push(label + ": s\u1ED1 ti\u1EC1n kh\xF4ng \u0111\u01B0\u1EE3c \xE2m.");
      continue;
    }
    const modes = meterModes(effectiveFees(D.cfg.Fees, room, periodRange(period).end));
    rec.ElecMode = modes.elec === "BILL" ? "BILL" : "KWH";
    rec.ReadDate = readDate;
    writes.push(cur ? Object.assign({ Period: cur.Period, RoomID: room.RoomID }, rec) : Object.assign({ Period: period, RoomID: room.RoomID, ElecBillFileId: "", WaterBillFileId: "" }, rec));
    saved.push(room.RoomID);
  }
  if (errors.length && !saved.length)
    throw new AppError(errors.join("\n"));
  for (const w of writes)
    await upsert(q3, "meters", w, user);
  const redone = saved.length ? await rebuildDrafts(q3, user, period, saved) : [];
  await audit(q3, user, "SAVE", "Meters", blockId + " " + period, { rooms: saved });
  return { saved: saved.length, errors, redone, sheet: buildSheet(await load(q3), blockId, period) };
}
__name(saveMeters, "saveMeters");
async function attachBill(q3, user, period, roomId, docType, key) {
  const col2 = docType === "HOADON-NUOC" ? "WaterBillFileId" : "ElecBillFileId";
  const cur = await q3(`SELECT * FROM "meters" WHERE "period" = $1 AND "room_id" = $2`, [period, roomId]);
  const prev = cur[0] ? String(cur[0][col2 === "WaterBillFileId" ? "water_bill_file_id" : "elec_bill_file_id"] || "") : "";
  const patch = { Period: period, RoomID: roomId, [col2]: key };
  if (col2 === "ElecBillFileId")
    patch.ElecMode = "BILL";
  if (cur[0])
    await upsert(q3, "meters", patch, user);
  else
    await insert(q3, "meters", Object.assign({ ElecOld: "", ElecNew: "", WaterOld: "", WaterNew: "", ReadDate: todayVN(), Note: "", ElecAmount: "", WaterAmount: "" }, patch), user);
  return prev && prev !== key ? prev : "";
}
__name(attachBill, "attachBill");
function readingFor(D, c, p) {
  const range = periodRange(p);
  const out = c.Status === "DA_TRA" ? c.MoveOutDate : null;
  const m = meterOf(D, c.RoomID, p);
  const others = contractsInPeriod(D, c.BlockID, p).filter((x2) => x2.RoomID === c.RoomID && x2.ContractID !== c.ContractID);
  const movedOut = out && out <= range.end;
  if (movedOut && (others.length || !m)) {
    const tra = handoverOf(D, c.ContractID, "TRA");
    if (!tra)
      return null;
    const v3 = /* @__PURE__ */ __name((x2) => x2 == null ? "" : x2, "v");
    return {
      ElecOld: oldIndex(D, c, p, "Elec"),
      ElecNew: v3(tra.ElecIndex),
      WaterOld: oldIndex(D, c, p, "Water"),
      WaterNew: v3(tra.WaterIndex),
      ElecAmount: "",
      WaterAmount: "",
      src: "TRA"
    };
  }
  if (!m)
    return null;
  const v2 = /* @__PURE__ */ __name((x2) => x2 == null ? "" : x2, "v");
  return {
    ElecOld: v2(m.ElecOld),
    ElecNew: v2(m.ElecNew),
    WaterOld: v2(m.WaterOld),
    WaterNew: v2(m.WaterNew),
    ElecAmount: v2(m.ElecAmount),
    WaterAmount: v2(m.WaterAmount),
    src: "METER"
  };
}
__name(readingFor, "readingFor");
function buildLines(D, c, p) {
  const range = periodRange(p);
  const room = D.cfg.Rooms.find((r) => r.RoomID === c.RoomID);
  if (!room)
    return { lines: [], problems: ["kh\xF4ng t\xECm th\u1EA5y ph\xF2ng " + c.RoomID] };
  const vs2 = versionsOf2(D, c.ContractID);
  const terms = termsAt(c, range.end, vs2);
  const fees = applyFeePrices(effectiveFees(D.cfg.Fees, room, range.end), terms.FeePrices);
  const modes = meterModes(fees);
  const lines = [], problems = [];
  const add = /* @__PURE__ */ __name((o2) => {
    o2.Amount = Math.round(toNum(o2.Qty) * toNum(o2.UnitPrice));
    lines.push(o2);
  }, "add");
  const s = c.StartDate, o = c.Status === "DA_TRA" ? c.MoveOutDate : null;
  const from = s > range.start ? s : range.start, to2 = o && o < range.end ? o : range.end;
  const segs = rentSegments(c, from, to2, vs2);
  segs.forEach((sg) => {
    const days = dayNo(sg.to) - dayNo(sg.from) + 1;
    if (segs.length === 1 && days >= range.days)
      add({ FeeID: "", CalcType: "RENT", Description: "Ti\u1EC1n ph\xF2ng th\xE1ng " + perLabel(p), Qty: 1, UnitPrice: sg.rent });
    else
      add({ FeeID: "", CalcType: "RENT", Description: "Ti\u1EC1n ph\xF2ng th\xE1ng " + perLabel(p) + " (" + dm(sg.from) + "\u2013" + dm(sg.to) + ": " + pad22(days) + "/" + range.days + " ng\xE0y" + (segs.length > 1 ? ", gi\xE1 " + fmtNum(sg.rent) : "") + ")", Qty: 1, UnitPrice: Math.round(sg.rent * days / range.days) });
  });
  const rd = modes.elec || modes.water ? readingFor(D, c, p) : null;
  if ((modes.elec || modes.water) && !rd)
    problems.push("ch\u01B0a ch\u1ED1t \u0111i\u1EC7n n\u01B0\u1EDBc");
  const opt = jsonObj(terms.OptionalFees);
  const optQty = {};
  Object.keys(opt).forEach((k) => {
    optQty[k.trim().toLowerCase()] = toNum(opt[k]);
  });
  const members = D.members.filter((m) => m.ContractID === c.ContractID).length;
  const people = Math.max(1, Math.round(toNum(c.People) || members || 1));
  for (const f of fees) {
    if (bool3(f.Free))
      continue;
    const price = toNum(f.UnitPrice), base = { FeeID: f.FeeID, CalcType: f.CalcType, UnitPrice: price };
    switch (f.CalcType) {
      case "METER_ELEC":
      case "METER_WATER": {
        if (!rd)
          continue;
        const k = f.CalcType === "METER_ELEC" ? "Elec" : "Water", unit = f.Unit || (k === "Elec" ? "kWh" : "m3");
        if (rd[k + "New"] === "" || rd[k + "Old"] === "") {
          problems.push("thi\u1EBFu ch\u1EC9 s\u1ED1 " + (k === "Elec" ? "\u0111i\u1EC7n" : "n\u01B0\u1EDBc"));
          continue;
        }
        const a2 = toNum(rd[k + "Old"]), b3 = toNum(rd[k + "New"]);
        add(Object.assign(base, { Description: f.FeeName + " (" + fmtNum(a2) + " \u2192 " + fmtNum(b3) + " " + unit + ")", Qty: Math.max(0, b3 - a2) }));
        continue;
      }
      case "ELEC_EVN":
      case "WATER_BILL": {
        if (!rd)
          continue;
        const ek = f.CalcType === "ELEC_EVN", amt = ek ? rd.ElecAmount : rd.WaterAmount;
        if (amt === "" && rd.src === "TRA") {
          add(Object.assign(base, { Description: f.FeeName + " (theo ho\xE1 \u0111\u01A1n " + (ek ? "\u0111i\u1EC7n" : "n\u01B0\u1EDBc") + " \u2013 nh\u1EADp s\u1ED1 ti\u1EC1n)", Qty: 1, UnitPrice: 0 }));
          continue;
        }
        if (amt === "") {
          problems.push("ch\u01B0a nh\u1EADp ti\u1EC1n " + (ek ? "\u0111i\u1EC7n" : "n\u01B0\u1EDBc") + " theo ho\xE1 \u0111\u01A1n");
          continue;
        }
        add(Object.assign(base, { Description: f.FeeName + " (theo ho\xE1 \u0111\u01A1n " + (ek ? "\u0111i\u1EC7n" : "n\u01B0\u1EDBc") + ")", Qty: 1, UnitPrice: toNum(amt) }));
        continue;
      }
      case "PER_PERSON":
        add(Object.assign(base, { Description: f.FeeName + " (" + pad22(people) + " ng\u01B0\u1EDDi)", Qty: people }));
        continue;
      case "OPTIONAL": {
        const n = optQty[String(f.FeeName).trim().toLowerCase()] || 0;
        if (n > 0)
          add(Object.assign(base, { Description: f.FeeName + (f.Unit ? " (" + pad22(n) + " " + f.Unit + ")" : ""), Qty: n }));
        continue;
      }
      default:
        add(Object.assign(base, { Description: f.FeeName, Qty: 1 }));
    }
  }
  lines.forEach((l, i) => {
    l.LineNo = i + 1;
  });
  return { lines, problems };
}
__name(buildLines, "buildLines");
function remindCfg(settings) {
  const o = {};
  Object.keys(REMIND_SETTINGS).forEach((k) => {
    const v2 = settings && settings[k] != null && String(settings[k]).trim() !== "" ? String(settings[k]).trim() : REMIND_SETTINGS[k][0];
    if (k === "REMIND_BASE")
      o[k] = v2 === "BILLING_DAY" ? "BILLING_DAY" : "PAY_DAY";
    else if (k === "DUE_BASE")
      o[k] = v2 === "ISSUE" ? "ISSUE" : "PAY_DAY";
    else
      o[k] = Math.max(0, Math.round(toNum(v2)));
  });
  if (!(o.PAYDAY_DAU_THANG >= 1 && o.PAYDAY_DAU_THANG <= 28))
    o.PAYDAY_DAU_THANG = 5;
  return o;
}
__name(remindCfg, "remindCfg");
function payDayOf(cfg, room, p, rc) {
  const r = periodRange(p);
  const block = cfg.Blocks.find((b3) => b3.BlockID === (room && room.BlockID)) || {};
  const src = room && room.PayCycle ? room : block;
  const cyc = src.PayCycle || "DAU_THANG";
  if (cyc === "CUOI_THANG")
    return r.end;
  const day = cyc === "TUY_CHINH" && toNum(src.PayDay) ? toNum(src.PayDay) : rc.PAYDAY_DAU_THANG;
  return p + "-" + pad3(Math.min(day, r.days));
}
__name(payDayOf, "payDayOf");
function dueDate(cfg, room, p, issue) {
  let n = cfg.settings.INVOICE_DUE_DAYS === "" || cfg.settings.INVOICE_DUE_DAYS == null ? NaN : Number(cfg.settings.INVOICE_DUE_DAYS);
  if (!(n >= 0))
    n = 5;
  const rc = remindCfg(cfg.settings);
  if (rc.DUE_BASE === "PAY_DAY" && room) {
    const want = payDayOf(cfg, room, p, rc);
    if (want >= issue)
      return want;
  }
  return addDays(issue, n);
}
__name(dueDate, "dueDate");
function newInvoiceId(D, p, roomId, taken) {
  const base = "INV" + p.replace("-", "").slice(2) + "-" + roomId;
  let id = base, n = 1;
  while (taken[id] || D.invoices.some((v2) => v2.InvoiceID === id))
    id = base + "-" + ++n;
  return id;
}
__name(newInvoiceId, "newInvoiceId");
var invoiceOfContract = /* @__PURE__ */ __name((D, contractId, p) => D.invoices.find((v2) => v2.ContractID === contractId && perStr(v2.Period) === p && v2.Status !== "HUY") || null, "invoiceOfContract");
async function createDrafts(q3, user, D, contracts, p, keep) {
  const invs = [], lines = [], skipped = [], taken = {};
  const today = todayVN();
  for (const c of contracts) {
    const room = D.cfg.Rooms.find((r) => r.RoomID === c.RoomID);
    const b3 = buildLines(D, c, p);
    const label = "P." + (room ? room.RoomNo : c.RoomID);
    if (b3.problems.length) {
      skipped.push(label + ": " + b3.problems.join(", "));
      continue;
    }
    const k = keep && keep[c.ContractID] || {};
    const ls2 = b3.lines.concat((k.extra || []).map((x2) => Object.assign({}, x2)));
    ls2.forEach((l, i) => {
      l.LineNo = i + 1;
    });
    const sub = ls2.reduce((s, l) => s + toNum(l.Amount), 0);
    const disc = toNum(k.Discount);
    const id = newInvoiceId(D, p, c.RoomID, taken);
    taken[id] = true;
    invs.push({
      InvoiceID: id,
      Period: p,
      ContractID: c.ContractID,
      RoomID: c.RoomID,
      BlockID: c.BlockID,
      IssueDate: today,
      DueDate: dueDate(D.cfg, room, p, today),
      SubTotal: sub,
      Discount: disc,
      PrevDebt: 0,
      Total: sub - disc,
      Paid: 0,
      Balance: sub - disc,
      Status: "NHAP",
      PdfFileId: "",
      Note: k.Note || ""
    });
    ls2.forEach((l) => lines.push({
      InvoiceID: id,
      LineNo: l.LineNo,
      FeeID: l.FeeID || "",
      CalcType: l.CalcType || "",
      Description: l.Description,
      Qty: toNum(l.Qty),
      UnitPrice: toNum(l.UnitPrice),
      Amount: toNum(l.Amount)
    }));
  }
  await insertMany(q3, "invoices", invs, user);
  for (let i = 0; i < lines.length; i += 500)
    await insertMany(q3, "invoice_lines", lines.slice(i, i + 500), user);
  return { created: invs.map((v2) => v2.InvoiceID), skipped };
}
__name(createDrafts, "createDrafts");
async function deleteInvoiceRows(q3, ids) {
  if (!ids.length)
    return;
  await q3('DELETE FROM "invoice_lines" WHERE "invoice_id" = ANY($1)', [ids]);
  await q3('DELETE FROM "invoices" WHERE "invoice_id" = ANY($1)', [ids]);
}
__name(deleteInvoiceRows, "deleteInvoiceRows");
async function rebuildDrafts(q3, user, p, roomIds) {
  const D = await load(q3);
  const drafts = D.invoices.filter((v2) => v2.Status === "NHAP" && perStr(v2.Period) === p && roomIds.includes(v2.RoomID));
  if (!drafts.length)
    return [];
  const ids = drafts.map((v2) => v2.InvoiceID);
  const extra = await all(q3, "invoice_lines", `"invoice_id" = ANY($1) AND "calc_type" = 'KHAC'`, [ids], '"invoice_id", "line_no"');
  const keep = {};
  drafts.forEach((v2) => {
    keep[v2.ContractID] = { Discount: v2.Discount, Note: v2.Note, extra: extra.filter((l) => l.InvoiceID === v2.InvoiceID) };
  });
  const contracts = drafts.map((v2) => D.contracts.find((c) => c.ContractID === v2.ContractID)).filter(Boolean);
  await deleteInvoiceRows(q3, ids);
  D.invoices = D.invoices.filter((v2) => !ids.includes(v2.InvoiceID));
  return (await createDrafts(q3, user, D, contracts, p, keep)).created;
}
__name(rebuildDrafts, "rebuildDrafts");
async function generateInvoices(q3, user, p) {
  const blockId = String(p.blockId || "");
  requirePerm(user, "INVOICE_EDIT", blockId);
  const period = needPeriod(p.period);
  const D = await load(q3);
  const list2 = contractsInPeriod(D, blockId, period);
  const had = list2.filter((c) => invoiceOfContract(D, c.ContractID, period));
  const todo = list2.filter((c) => !invoiceOfContract(D, c.ContractID, period));
  const res = await createDrafts(q3, user, D, todo, period);
  await audit(q3, user, "GENERATE", "Invoice", blockId + " " + period, { created: res.created, skipped: res.skipped });
  return { created: res.created.length, existed: had.length, skipped: res.skipped, list: await invoiceList(q3, user, { blockId, period }) };
}
__name(generateInvoices, "generateInvoices");
async function invoiceList(q3, user, p) {
  const period = needPeriod(p.period), blockId = String(p.blockId || "");
  const D = await load(q3);
  const rooms = {};
  D.cfg.Rooms.forEach((r) => {
    rooms[r.RoomID] = r;
  });
  const contracts = {};
  D.contracts.forEach((c) => {
    contracts[c.ContractID] = c;
  });
  const tn = {};
  D.tenants.forEach((t) => {
    tn[t.TenantID] = t;
  });
  const pick = D.invoices.filter((v2) => canSeeBlock(user, v2.BlockID) && (!blockId || v2.BlockID === blockId)).filter((v2) => perStr(v2.Period) === period || INV_OPEN.includes(v2.Status) && toNum(v2.Balance) > 0);
  const ids = pick.map((v2) => v2.InvoiceID);
  const [lines, payments] = ids.length ? await Promise.all([
    all(q3, "invoice_lines", '"invoice_id" = ANY($1)', [ids], '"invoice_id", "line_no"'),
    all(q3, "payments", '"invoice_id" = ANY($1)', [ids], '"payment_id"')
  ]) : [[], []];
  const deco = /* @__PURE__ */ __name((v2) => {
    const c = contracts[v2.ContractID] || {}, t = tn[c.MainTenantID] || {}, r = rooms[v2.RoomID] || {};
    return Object.assign({}, v2, { Period: perStr(v2.Period), RoomNo: r.RoomNo || v2.RoomID, TenantName: t.FullName || "", TenantPhone: t.Phone || "" });
  }, "deco");
  const inPeriod = contractsInPeriod(D, blockId, period).filter((c) => canSeeBlock(user, c.BlockID));
  return {
    period,
    blockId,
    invoices: pick.map(deco),
    lines,
    payments,
    // hợp đồng ở trong kỳ mà chưa có hoá đơn
    missing: inPeriod.filter((c) => !invoiceOfContract(D, c.ContractID, period)).map((c) => ({
      ContractID: c.ContractID,
      RoomID: c.RoomID,
      RoomNo: (rooms[c.RoomID] || {}).RoomNo || c.RoomID,
      TenantName: (tn[c.MainTenantID] || {}).FullName || ""
    }))
  };
}
__name(invoiceList, "invoiceList");
async function invoiceOf(q3, user, id, perm) {
  const v2 = id ? await findBy(q3, "invoices", "InvoiceID", id) : null;
  if (!v2)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y ho\xE1 \u0111\u01A1n " + id + ".");
  requirePerm(user, perm || "INVOICE_EDIT", v2.BlockID);
  return v2;
}
__name(invoiceOf, "invoiceOf");
async function updateInvoice(q3, user, p) {
  const v2 = await invoiceOf(q3, user, p.InvoiceID);
  if (v2.Status !== "NHAP")
    throw new AppError("Ch\u1EC9 s\u1EEDa \u0111\u01B0\u1EE3c ho\xE1 \u0111\u01A1n nh\xE1p. Ho\xE1 \u0111\u01A1n \u0111\xE3 ph\xE1t h\xE0nh mu\u1ED1n s\u1EEDa ph\u1EA3i hu\u1EF7 v\xE0 t\u1EA1o l\u1EA1i.");
  const lines = (p.lines || []).filter((l) => String(l.Description || "").trim()).map((l, i) => {
    const n = toNum(l.Qty), u = toNum(l.UnitPrice);
    if (n < 0)
      throw new AppError("S\u1ED1 l\u01B0\u1EE3ng kh\xF4ng \u0111\u01B0\u1EE3c \xE2m.");
    return {
      InvoiceID: v2.InvoiceID,
      LineNo: i + 1,
      FeeID: l.FeeID || "",
      CalcType: l.CalcType || "KHAC",
      Description: String(l.Description).trim(),
      Qty: n,
      UnitPrice: u,
      Amount: Math.round(n * u)
    };
  });
  if (!lines.length)
    throw new AppError("Ho\xE1 \u0111\u01A1n ph\u1EA3i c\xF3 \xEDt nh\u1EA5t 1 d\xF2ng.");
  const sub = lines.reduce((s, l) => s + l.Amount, 0), disc = toNum(p.Discount);
  if (disc < 0 || disc > sub)
    throw new AppError("Gi\u1EA3m gi\xE1 ph\u1EA3i t\u1EEB 0 \u0111\u1EBFn t\u1ED5ng ti\u1EC1n.");
  await q3('DELETE FROM "invoice_lines" WHERE "invoice_id" = $1', [v2.InvoiceID]);
  await insertMany(q3, "invoice_lines", lines, user);
  await update(q3, "invoices", "InvoiceID", v2.InvoiceID, { SubTotal: sub, Discount: disc, Total: sub - disc, Balance: sub - disc, Note: String(p.Note || "").trim() }, user);
  await audit(q3, user, "UPDATE", "Invoice", v2.InvoiceID, { total: sub - disc, discount: disc });
  return invoiceList(q3, user, { blockId: p.listBlock || "", period: perStr(v2.Period) });
}
__name(updateInvoice, "updateInvoice");
async function issueInvoices(q3, user, p) {
  const cfg = await getConfig(q3), today = todayVN();
  let n = 0, per = "";
  for (const id of p.ids || []) {
    const v2 = await invoiceOf(q3, user, id);
    per = perStr(v2.Period);
    if (v2.Status !== "NHAP")
      continue;
    const room = cfg.Rooms.find((r) => r.RoomID === v2.RoomID);
    const paid = toNum(v2.Total) <= 0;
    const ok = await q3(`UPDATE "invoices" SET "status" = $2, "issue_date" = $3, "due_date" = $4, "balance" = "total", "paid" = 0, "updated_at" = now(), "updated_by" = $5
      WHERE "invoice_id" = $1 AND "status" = 'NHAP' RETURNING 1`, [id, paid ? "DA_THU" : "DA_PHAT_HANH", today, dueDate(cfg, room, per, today), user.username]);
    if (ok.length)
      n++;
  }
  if (!n)
    throw new AppError("Kh\xF4ng c\xF3 ho\xE1 \u0111\u01A1n nh\xE1p n\xE0o \u0111\u1EC3 ph\xE1t h\xE0nh.");
  await audit(q3, user, "ISSUE", "Invoice", "", { ids: p.ids });
  return { issued: n, list: await invoiceList(q3, user, { blockId: p.listBlock || "", period: p.period || per }) };
}
__name(issueInvoices, "issueInvoices");
async function deleteDraft(q3, user, p) {
  const v2 = await invoiceOf(q3, user, p.InvoiceID);
  if (v2.Status !== "NHAP")
    throw new AppError("Ch\u1EC9 xo\xE1 \u0111\u01B0\u1EE3c ho\xE1 \u0111\u01A1n nh\xE1p; ho\xE1 \u0111\u01A1n \u0111\xE3 ph\xE1t h\xE0nh th\xEC b\u1EA5m Hu\u1EF7.");
  await deleteInvoiceRows(q3, [v2.InvoiceID]);
  await audit(q3, user, "DELETE", "Invoice", v2.InvoiceID, { total: v2.Total });
  return invoiceList(q3, user, { blockId: p.listBlock || "", period: perStr(v2.Period) });
}
__name(deleteDraft, "deleteDraft");
async function cancelInvoice(q3, user, p) {
  const v2 = await invoiceOf(q3, user, p.InvoiceID);
  if (v2.Status === "HUY")
    throw new AppError("Ho\xE1 \u0111\u01A1n \u0111\xE3 hu\u1EF7.");
  if (v2.Status === "NHAP")
    throw new AppError("Ho\xE1 \u0111\u01A1n nh\xE1p th\xEC b\u1EA5m Xo\xE1.");
  if (toNum(v2.Paid) > 0)
    throw new AppError("Ho\xE1 \u0111\u01A1n \u0111\xE3 thu " + vnd(v2.Paid) + ". Xo\xE1 c\xE1c l\u1EA7n thu ti\u1EC1n tr\u01B0\u1EDBc khi hu\u1EF7.");
  const reason = String(p.reason || "").trim();
  await update(q3, "invoices", "InvoiceID", v2.InvoiceID, {
    Status: "HUY",
    Balance: 0,
    Note: [v2.Note, "Hu\u1EF7 " + dmy(todayVN()) + (reason ? ": " + reason : "")].filter(Boolean).join(" | ")
  }, user);
  await audit(q3, user, "CANCEL", "Invoice", v2.InvoiceID, { reason });
  return invoiceList(q3, user, { blockId: p.listBlock || "", period: perStr(v2.Period) });
}
__name(cancelInvoice, "cancelInvoice");
async function recalcInvoice(q3, user, id) {
  const v2 = await findBy(q3, "invoices", "InvoiceID", id);
  const paid = toNum((await q3('SELECT coalesce(sum("amount"), 0) AS s FROM "payments" WHERE "invoice_id" = $1', [id]))[0].s);
  const total = toNum(v2.Total), bal = Math.max(0, total - paid);
  const st = paid <= 0 ? "DA_PHAT_HANH" : bal <= 0 ? "DA_THU" : "TRA_MOT_PHAN";
  return update(q3, "invoices", "InvoiceID", id, { Paid: paid, Balance: bal, Status: st }, user);
}
__name(recalcInvoice, "recalcInvoice");
async function addPayment(q3, user, p) {
  const v2 = await invoiceOf(q3, user, p.InvoiceID);
  if (!INV_OPEN.includes(v2.Status))
    throw new AppError(v2.Status === "NHAP" ? "Ph\xE1t h\xE0nh ho\xE1 \u0111\u01A1n tr\u01B0\u1EDBc khi thu ti\u1EC1n." : v2.Status === "DA_THU" ? "Ho\xE1 \u0111\u01A1n \u0111\xE3 thu \u0111\u1EE7." : "Ho\xE1 \u0111\u01A1n \u0111\xE3 hu\u1EF7.");
  const bal = toNum(v2.Balance);
  const amt = blank(p.Amount) ? bal : Math.round(toNum(p.Amount));
  if (!(amt > 0))
    throw new AppError("Nh\u1EADp s\u1ED1 ti\u1EC1n thu.");
  if (amt > bal)
    throw new AppError("S\u1ED1 ti\u1EC1n thu (" + vnd(amt) + ") l\u1EDBn h\u01A1n s\u1ED1 c\xF2n n\u1EE3 (" + vnd(bal) + ").");
  const method = p.Method === "TM" ? "TM" : "CK";
  const rec = {
    PaymentID: await nextId(q3, "PT"),
    InvoiceID: v2.InvoiceID,
    ContractID: v2.ContractID,
    PayDate: parseDate(p.PayDate) || todayVN(),
    Amount: amt,
    Method: method,
    RefNo: String(p.RefNo || "").trim(),
    Note: String(p.Note || "").trim()
  };
  await insert(q3, "payments", rec, user);
  const out = await recalcInvoice(q3, user, v2.InvoiceID);
  await audit(q3, user, "PAY", "Invoice", v2.InvoiceID, { amount: amt, method, payment: rec.PaymentID });
  return { invoice: out, list: await invoiceList(q3, user, { blockId: p.listBlock || "", period: p.period || perStr(v2.Period) }) };
}
__name(addPayment, "addPayment");
async function deletePayment(q3, user, p) {
  requirePerm(user, "RECORD_DELETE");
  const x2 = p.PaymentID ? await findBy(q3, "payments", "PaymentID", p.PaymentID) : null;
  if (!x2)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y l\u1EA7n thu ti\u1EC1n.");
  const v2 = await invoiceOf(q3, user, x2.InvoiceID);
  if (v2.Status === "HUY")
    throw new AppError("Ho\xE1 \u0111\u01A1n \u0111\xE3 hu\u1EF7.");
  await q3('DELETE FROM "payments" WHERE "payment_id" = $1', [x2.PaymentID]);
  await recalcInvoice(q3, user, v2.InvoiceID);
  await audit(q3, user, "DELETE", "Payment", x2.PaymentID, x2);
  return invoiceList(q3, user, { blockId: p.listBlock || "", period: p.period || perStr(v2.Period) });
}
__name(deletePayment, "deletePayment");

// worker/src/files.js
var MAX_IMAGE_BYTES = 5 * 1024 * 1024;
var MAX_THUMB_BYTES = 400 * 1024;
var MAX_PDF_BYTES = 10 * 1024 * 1024;
var ALLOWED_MIME = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png", "application/pdf": "pdf" };
var TENANT_DOC_TYPES = ["CCCD-TRUOC", "CCCD-SAU", "KETHON", "KHAISINH", "GIAYTO-KHAC"];
var CONTRACT_DOC_TYPES = ["HOPDONG-KY", "PHULUC-KY", "NHANPHONG", "TRAPHONG", "TAMTRU"];
var METER_DOC_TYPES = ["HOADON-DIEN", "HOADON-NUOC", "DONGHO"];
var ID_DOC_ENTITIES = { TENANT: true, INTAKE: true };
var isDeleted = /* @__PURE__ */ __name((f) => String(f.DocType || "").startsWith("DEL:"), "isDeleted");
var fileKey = /* @__PURE__ */ __name((f) => f.DriveFileId || f.drive_file_id || f.FileID || f.file_id, "fileKey");
async function tenantVisible(q3, user, tenantId) {
  const rows = await q3(`SELECT c."block_id" FROM "contract_members" m JOIN "contracts" c ON c."contract_id" = m."contract_id"
                        WHERE m."tenant_id" = $1`, [tenantId]);
  if (!rows.length)
    return true;
  return rows.some((r) => canSeeBlock(user, r.block_id));
}
__name(tenantVisible, "tenantVisible");
async function checkAccess(q3, user, entityType, entityId, write) {
  entityId = String(entityId || "");
  switch (entityType) {
    case "ROOM": {
      const room = await findBy(q3, "rooms", "RoomID", entityId);
      if (!room)
        throw new AppError("Kh\xF4ng t\xECm th\u1EA5y ph\xF2ng.");
      requirePerm(user, write ? "ROOM_EDIT" : "ROOM_VIEW", room.BlockID);
      return { blockId: room.BlockID, roomId: room.RoomID, room };
    }
    case "SYSTEM":
      requirePerm(user, "CONFIG_EDIT");
      return {};
    case "TENANT": {
      requirePerm(user, write ? "TENANT_EDIT" : "ID_DOC_VIEW");
      const t = await findBy(q3, "tenants", "TenantID", entityId);
      if (!t)
        throw new AppError("Kh\xF4ng t\xECm th\u1EA5y kh\xE1ch.");
      if (!await tenantVisible(q3, user, entityId))
        throw new AppError("Kh\xE1ch n\xE0y thu\u1ED9c d\xE3y b\u1EA1n kh\xF4ng qu\u1EA3n l\xFD.");
      return { tenantId: t.TenantID };
    }
    case "INTAKE": {
      const ik = await findBy(q3, "intake", "IntakeID", entityId.split("#")[0]);
      if (!ik)
        throw new AppError("Kh\xF4ng t\xECm th\u1EA5y h\u1ED3 s\u01A1 \u0111\u0103ng k\xFD.");
      if (write)
        throw new AppError("\u1EA2nh kh\xE1ch g\u1EEDi ch\u1EC9 xem, kh\xF4ng s\u1EEDa.");
      requirePerm(user, "TENANT_EDIT", ik.BlockID);
      requirePerm(user, "ID_DOC_VIEW");
      return { intakeId: ik.IntakeID };
    }
    case "METER": {
      if (!/^\d{4}-\d{2}_/.test(entityId))
        throw new AppError("Kh\xF4ng t\xECm th\u1EA5y ph\xF2ng.");
      const room = await findBy(q3, "rooms", "RoomID", entityId.slice(8));
      if (!room)
        throw new AppError("Kh\xF4ng t\xECm th\u1EA5y ph\xF2ng.");
      if (write || !user.perms.INVOICE_EDIT)
        requirePerm(user, "METER_EDIT", room.BlockID);
      else
        requirePerm(user, "INVOICE_EDIT", room.BlockID);
      return { blockId: room.BlockID, roomId: room.RoomID, period: entityId.slice(0, 7) };
    }
    case "EXPENSE": {
      const ex = await findBy(q3, "expenses", "ExpenseID", entityId);
      if (!ex)
        throw new AppError("Kh\xF4ng t\xECm th\u1EA5y chi ph\xED.");
      if (write || !user.perms.REPORT_VIEW)
        requirePerm(user, "EXPENSE_ADD", ex.BlockID);
      else
        requirePerm(user, "REPORT_VIEW", ex.BlockID);
      return { blockId: ex.BlockID, expenseId: ex.ExpenseID, period: ex.Period };
    }
    case "CONTRACT": {
      const c = await findBy(q3, "contracts", "ContractID", entityId);
      if (!c)
        throw new AppError("Kh\xF4ng t\xECm th\u1EA5y h\u1EE3p \u0111\u1ED3ng.");
      if (write)
        requirePerm(user, user.perms.TENANT_EDIT ? "TENANT_EDIT" : "RESIDENCE_EDIT", c.BlockID);
      else
        requirePerm(user, user.perms.TENANT_VIEW ? "TENANT_VIEW" : "RESIDENCE_EDIT", c.BlockID);
      return { blockId: c.BlockID, roomId: c.RoomID, contractId: c.ContractID };
    }
    default:
      throw new AppError("Lo\u1EA1i \u0111\u1ED1i t\u01B0\u1EE3ng ch\u01B0a h\u1ED7 tr\u1EE3: " + entityType);
  }
}
__name(checkAccess, "checkAccess");
function resolveDocType(user, entityType, docType) {
  switch (entityType) {
    case "ROOM":
      return "PHONG";
    case "EXPENSE":
      return "CHUNGTU";
    case "SYSTEM":
      if (!["LOGO", "WATERMARK"].includes(docType))
        throw new AppError("Lo\u1EA1i file h\u1EC7 th\u1ED1ng kh\xF4ng h\u1EE3p l\u1EC7.");
      return docType;
    case "TENANT":
      if (!TENANT_DOC_TYPES.includes(docType))
        throw new AppError("Lo\u1EA1i gi\u1EA5y t\u1EDD kh\xE1ch kh\xF4ng h\u1EE3p l\u1EC7.");
      return docType;
    case "CONTRACT":
      if (!CONTRACT_DOC_TYPES.includes(docType))
        throw new AppError("Lo\u1EA1i gi\u1EA5y t\u1EDD h\u1EE3p \u0111\u1ED3ng kh\xF4ng h\u1EE3p l\u1EC7.");
      if (docType === "TAMTRU" && !user.perms.RESIDENCE_EDIT)
        throw new AppError("B\u1EA1n kh\xF4ng c\xF3 quy\u1EC1n t\u1EA1m tr\xFA.");
      return docType;
    case "METER":
      if (!METER_DOC_TYPES.includes(docType))
        throw new AppError("Lo\u1EA1i \u1EA3nh kh\xF4ng h\u1EE3p l\u1EC7.");
      return docType;
    default:
      throw new AppError("Lo\u1EA1i \u0111\u1ED1i t\u01B0\u1EE3ng ch\u01B0a h\u1ED7 tr\u1EE3: " + entityType);
  }
}
__name(resolveDocType, "resolveDocType");
function keyPrefix(entityType, docType, ctx, entityId) {
  switch (entityType) {
    case "ROOM":
      return `rooms/${ctx.blockId}/${ctx.roomId}/photos`;
    case "TENANT":
      return `tenants/${ctx.tenantId}/id/${docType}`;
    case "INTAKE":
      return `intake/${entityId}/${docType}`;
    case "CONTRACT":
      if (docType === "NHANPHONG" || docType === "TRAPHONG")
        return `handover/${ctx.contractId}/${docType}`;
      if (docType === "TAMTRU")
        return `residence/${ctx.contractId}`;
      return `contracts/${ctx.contractId}/${docType}`;
    case "METER":
      return `meters/${ctx.period}/${ctx.roomId}/${docType}`;
    case "EXPENSE":
      return `expenses/${ctx.period}/${ctx.expenseId}`;
    case "SYSTEM":
      return `system/${docType}`;
    default:
      throw new AppError("Lo\u1EA1i \u0111\u1ED1i t\u01B0\u1EE3ng ch\u01B0a h\u1ED7 tr\u1EE3: " + entityType);
  }
}
__name(keyPrefix, "keyPrefix");
var stamp = /* @__PURE__ */ __name(() => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "-"), "stamp");
async function presign(q3, env, user, p) {
  const ctx = await checkAccess(q3, user, p.entityType, p.entityId, true);
  let docType = resolveDocType(user, p.entityType, p.docType);
  const mime = checkDeclared(p);
  const size = Number(p.size);
  if (p.replaceFileId) {
    const old = await findBy(q3, "files", "FileID", p.replaceFileId);
    if (!old || old.EntityType !== p.entityType || String(old.EntityID) !== String(p.entityId) || isDeleted(old)) {
      throw new AppError("Kh\xF4ng t\xECm th\u1EA5y \u1EA3nh c\u1EA7n thay.");
    }
    if (p.entityType !== "ROOM" && p.entityType !== "EXPENSE")
      docType = old.DocType;
  }
  const prefix = keyPrefix(p.entityType, docType, ctx, p.entityId);
  const nameParts = [docType, ctx.roomId, ctx.contractId || ctx.tenantId || ctx.expenseId];
  return createPending(q3, env, user, {
    entityType: p.entityType,
    entityId: p.entityId,
    docType,
    mime,
    size,
    prefix,
    nameParts,
    thumbMimeType: p.thumbMimeType,
    width: p.width,
    height: p.height
  });
}
__name(presign, "presign");
function checkDeclared(p) {
  const mime = String(p.mimeType || "");
  if (!ALLOWED_MIME[mime])
    throw new AppError("Ch\u1EC9 nh\u1EADn \u1EA3nh WEBP/JPG/PNG ho\u1EB7c PDF.");
  const size = Number(p.size) || 0;
  const limit = mime === "application/pdf" ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
  if (size <= 0 || size > limit)
    throw new AppError("File qu\xE1 l\u1EDBn (t\u1ED1i \u0111a " + Math.round(limit / 1048576) + "MB).");
  return mime;
}
__name(checkDeclared, "checkDeclared");
async function createPending(q3, env, user, o) {
  const ext = ALLOWED_MIME[o.mime];
  const isImage = o.mime.startsWith("image/");
  const fileId = await nextId(q3, "F");
  const r2Key = `${o.prefix}/${fileId}${isImage ? "_lg" : ""}.${ext}`;
  const thumbMime = o.thumbMimeType === "image/jpeg" ? "image/jpeg" : "image/webp";
  const thumbKey = isImage ? `${o.prefix}/${fileId}_sm.${ALLOWED_MIME[thumbMime]}` : null;
  await insert(q3, "files", {
    FileID: fileId,
    EntityType: o.entityType,
    EntityID: String(o.entityId),
    DocType: o.docType,
    DriveFileId: null,
    FileName: o.nameParts.concat([stamp()]).filter(Boolean).join("_") + "." + ext,
    MimeType: o.mime,
    SizeKB: Math.round(o.size / 1024),
    R2Key: r2Key,
    ThumbKey: thumbKey,
    Width: o.width || null,
    Height: o.height || null,
    Status: "PENDING"
  }, user);
  return {
    fileId,
    uploadUrl: await presignPut(env, r2Key, o.mime),
    thumbUploadUrl: thumbKey ? await presignPut(env, thumbKey, thumbMime) : null,
    thumbContentType: thumbKey ? thumbMime : null,
    contentType: o.mime
  };
}
__name(createPending, "createPending");
async function verifyUploaded(q3, env, user, f) {
  const head = await env.FILES.head(f.R2Key);
  if (!head)
    throw new AppError("File ch\u01B0a l\xEAn t\u1EDBi kho l\u01B0u tr\u1EEF, vui l\xF2ng th\u1EED l\u1EA1i.");
  const limit = f.MimeType === "application/pdf" ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
  if (head.size > limit || head.httpMetadata && head.httpMetadata.contentType !== f.MimeType) {
    await env.FILES.delete([f.R2Key, f.ThumbKey].filter(Boolean));
    throw new AppError("File t\u1EA3i l\xEAn kh\xF4ng h\u1EE3p l\u1EC7 (sai lo\u1EA1i ho\u1EB7c qu\xE1 l\u1EDBn).");
  }
  if (f.ThumbKey) {
    const th = await env.FILES.head(f.ThumbKey);
    if (!th || th.size > MAX_THUMB_BYTES) {
      if (th)
        await env.FILES.delete(f.ThumbKey);
      await update(q3, "files", "FileID", f.FileID, { ThumbKey: null }, user);
      f.ThumbKey = null;
    }
  }
  return update(q3, "files", "FileID", f.FileID, { Status: "READY", SizeKB: Math.round(head.size / 1024) }, user);
}
__name(verifyUploaded, "verifyUploaded");
async function complete(q3, env, user, p) {
  const f = await findBy(q3, "files", "FileID", p.fileId);
  if (!f || f.Status !== "PENDING")
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y file \u0111ang t\u1EA3i l\xEAn.");
  if (f.UpdatedBy !== user.username)
    throw new AppError("File n\xE0y do ng\u01B0\u1EDDi kh\xE1c t\u1EA3i l\xEAn.");
  const ctx = await checkAccess(q3, user, f.EntityType, f.EntityID, true);
  const res = await verifyUploaded(q3, env, user, f);
  const out = { file: res, fileId: f.FileID, driveFileId: fileKey(f), name: f.FileName };
  if (p.replaceFileId) {
    const old = await findBy(q3, "files", "FileID", p.replaceFileId);
    if (old && old.EntityType === f.EntityType && old.EntityID === f.EntityID && !isDeleted(old)) {
      await softDelete(q3, user, old);
      out.replaced = old.FileID;
      if (f.EntityType === "ROOM" && ctx.room && ctx.room.CoverFileId === fileKey(old)) {
        await update(q3, "rooms", "RoomID", ctx.roomId, { CoverFileId: fileKey(f) }, user);
        out.cover = true;
      }
    }
  }
  if (f.EntityType === "ROOM" && ctx.room && !ctx.room.CoverFileId) {
    await update(q3, "rooms", "RoomID", ctx.roomId, { CoverFileId: fileKey(f) }, user);
    out.cover = true;
  }
  if (f.EntityType === "METER" && (f.DocType === "HOADON-DIEN" || f.DocType === "HOADON-NUOC")) {
    const prev = await attachBill(q3, user, ctx.period, ctx.roomId, f.DocType, fileKey(f));
    if (prev) {
      const old = (await q3(`SELECT "file_id" FROM "files" WHERE ("file_id" = $1 OR "drive_file_id" = $1) AND "doc_type" NOT LIKE 'DEL:%' LIMIT 1`, [prev]))[0];
      const of = old && await findBy(q3, "files", "FileID", old.file_id);
      if (of)
        await softDelete(q3, user, of);
    }
  }
  out.thumbUrl = f.ThumbKey ? await presignGet(env, f.ThumbKey) : null;
  out.url = await presignGet(env, f.R2Key, f.FileName);
  return out;
}
__name(complete, "complete");
async function list(q3, env, user, p) {
  await checkAccess(q3, user, p.entityType, p.entityId, false);
  const rows = await q3(
    `SELECT * FROM "files" WHERE "entity_type" = $1 AND "entity_id" = $2
                        AND "doc_type" NOT LIKE 'DEL:%' AND coalesce("status", 'READY') = 'READY' ORDER BY "file_id"`,
    [p.entityType, String(p.entityId)]
  );
  if (ID_DOC_ENTITIES[p.entityType] && rows.length)
    await audit(q3, user, "VIEW_ID_DOCS", p.entityType, p.entityId, { count: rows.length });
  const out = [];
  for (const r of rows) {
    out.push({
      FileID: r.file_id,
      DriveFileId: fileKey(r),
      EntityType: r.entity_type,
      EntityID: r.entity_id,
      DocType: r.doc_type,
      FileName: r.file_name,
      MimeType: r.mime_type,
      SizeKB: r.size_kb,
      Width: r.width,
      Height: r.height,
      thumbUrl: r.thumb_key ? await presignGet(env, r.thumb_key) : null
    });
  }
  return out;
}
__name(list, "list");
async function thumbs(q3, env, user, p) {
  const ids = (p.driveFileIds || []).map(String).filter(Boolean).slice(0, 30);
  if (!ids.length)
    return {};
  const rows = await q3(`SELECT * FROM "files" WHERE ("file_id" = ANY($1) OR "drive_file_id" = ANY($1)) AND "r2_key" IS NOT NULL
                        AND "doc_type" NOT LIKE 'DEL:%' AND coalesce("status", 'READY') = 'READY'`, [ids]);
  const cfgIds = new Set((await q3(`SELECT "value" FROM "settings" WHERE "key" IN ('LOGO_FILE_ID', 'WATERMARK_PAID_ID', 'WATERMARK_UNPAID_ID')`)).map((r) => r.value));
  const checked = {};
  const out = {};
  for (const r of rows) {
    const key = fileKey(r);
    if (!cfgIds.has(key)) {
      const k = r.entity_type + ":" + r.entity_id;
      if (!(k in checked)) {
        try {
          await checkAccess(q3, user, r.entity_type, r.entity_id, false);
          checked[k] = true;
        } catch (e) {
          checked[k] = false;
        }
      }
      if (!checked[k])
        continue;
    }
    if (!String(r.mime_type).startsWith("image/")) {
      out[key] = "";
      continue;
    }
    out[key] = await presignGet(env, r.thumb_key || r.r2_key);
  }
  return out;
}
__name(thumbs, "thumbs");
async function url(q3, env, user, p) {
  const f = await findBy(q3, "files", "FileID", p.fileId);
  if (!f || isDeleted(f) || !f.R2Key)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y file.");
  await checkAccess(q3, user, f.EntityType, f.EntityID, false);
  if (ID_DOC_ENTITIES[f.EntityType])
    await audit(q3, user, "VIEW_ID_DOC", f.EntityType, f.EntityID, { fileId: f.FileID, docType: f.DocType });
  return { url: await presignGet(env, f.R2Key, f.FileName), expiresIn: 300 };
}
__name(url, "url");
async function softDelete(q3, user, f) {
  await update(q3, "files", "FileID", f.FileID, { DocType: "DEL:" + f.DocType }, user);
  await audit(q3, user, "DELETE", "File", f.FileID, { name: f.FileName });
}
__name(softDelete, "softDelete");
async function remove(q3, user, p) {
  const f = await findBy(q3, "files", "FileID", p.fileId);
  if (!f || isDeleted(f))
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y file.");
  await checkAccess(q3, user, f.EntityType, f.EntityID, true);
  await softDelete(q3, user, f);
  return true;
}
__name(remove, "remove");
async function cleanup(q3, env) {
  const stale = await q3(`SELECT "file_id", "r2_key", "thumb_key" FROM "files" WHERE "status" = 'PENDING' AND "updated_at" < now() - interval '24 hours'`);
  const trashed = await q3(`SELECT "file_id", "r2_key", "thumb_key" FROM "files" WHERE "doc_type" LIKE 'DEL:%' AND "r2_key" IS NOT NULL
                           AND ("updated_at" < now() - interval '30 days' OR "entity_type" = 'INTAKE')`);
  const keys = stale.concat(trashed).flatMap((r) => [r.r2_key, r.thumb_key]).filter(Boolean);
  for (let i = 0; i < keys.length; i += 1e3)
    await env.FILES.delete(keys.slice(i, i + 1e3));
  if (stale.length)
    await q3(`DELETE FROM "files" WHERE "file_id" = ANY($1)`, [stale.map((r) => r.file_id)]);
  if (trashed.length)
    await q3(`UPDATE "files" SET "r2_key" = NULL, "thumb_key" = NULL WHERE "file_id" = ANY($1)`, [trashed.map((r) => r.file_id)]);
  await q3(`DELETE FROM "revoked_sessions" WHERE "expires_at" < now()`);
  return { stale: stale.length, purged: trashed.length };
}
__name(cleanup, "cleanup");

// worker/src/intake.js
var INTAKE_DOC_TYPES = ["CCCD-TRUOC", "CCCD-SAU", "KETHON", "KHAISINH", "GIAYTO-KHAC"];
var INTAKE_REQUIRED_DOCS = ["CCCD-TRUOC", "CCCD-SAU"];
var INTAKE_MAX_FILES = 40;
var INTAKE_MAX_PEOPLE = 10;
var INTAKE_HOURS = [24, 48, 72, 168];
var INTAKE_FIELDS = [
  "FullName",
  "Gender",
  "DOB",
  "IdNo",
  "IdIssueDate",
  "IdIssuePlace",
  "PermanentAddress",
  "Phone",
  "Zalo",
  "Job",
  "VehiclePlate",
  "EmergencyContact",
  "Note"
];
var INTAKE_REQUIRED = {
  FullName: "h\u1ECD t\xEAn",
  DOB: "ng\xE0y sinh",
  IdNo: "s\u1ED1 CCCD",
  IdIssueDate: "ng\xE0y c\u1EA5p CCCD",
  IdIssuePlace: "n\u01A1i c\u1EA5p CCCD",
  PermanentAddress: "\u0111\u1ECBa ch\u1EC9 th\u01B0\u1EDDng tr\xFA",
  Phone: "s\u1ED1 \u0111i\u1EC7n tho\u1EA1i"
};
var GUEST = { username: "khach", perms: {} };
var docLabel = /* @__PURE__ */ __name((k) => (DOC_TYPES.find((d2) => d2.value === k) || { label: k }).label, "docLabel");
function hmVN(v2) {
  if (!v2)
    return "";
  const d2 = new Date(v2);
  return isNaN(d2.getTime()) ? "" : new Date(d2.getTime() + 7 * 36e5).toISOString().slice(0, 16).replace("T", " ");
}
__name(hmVN, "hmVN");
function intakeStatus(r, now) {
  const s = String(r.Status || "");
  if (s === "MO" && r.ExpiresAt && Date.parse(r.ExpiresAt) < (now || Date.now()))
    return "HET_HAN";
  return s;
}
__name(intakeStatus, "intakeStatus");
function intakeData(r) {
  let d2 = {};
  try {
    d2 = r.Data ? JSON.parse(r.Data) : {};
  } catch (e) {
    d2 = {};
  }
  if (!d2 || !Array.isArray(d2.people))
    d2 = { people: d2 && Object.keys(d2).length ? [Object.assign({ key: "p1", Relation: "" }, d2)] : [] };
  return d2;
}
__name(intakeData, "intakeData");
async function intakeFiles(q3, intakeId, firstKey, withPending) {
  const rows = await all(q3, "files", `"entity_type" = 'INTAKE' AND ("entity_id" = $1 OR "entity_id" LIKE $2) AND "doc_type" NOT LIKE 'DEL:%'` + (withPending ? "" : ` AND coalesce("status", 'READY') = 'READY'`), [intakeId, intakeId + "#%"], '"file_id"');
  const pre = intakeId + "#";
  return rows.map((f) => Object.assign(f, { person: String(f.EntityID).startsWith(pre) ? String(f.EntityID).slice(pre.length) : firstKey || "p1" }));
}
__name(intakeFiles, "intakeFiles");
function intakeOut(user, r, now) {
  const o = Object.assign({}, r);
  delete o.Data;
  o.Status = intakeStatus(r, now);
  if (o.Status !== "MO")
    o.Token = "";
  o.ExpiresAt = hmVN(r.ExpiresAt);
  o.SubmittedAt = hmVN(r.SubmittedAt);
  const d2 = intakeData(r);
  if (!user.perms.ID_DOC_VIEW)
    d2.people.forEach((x2) => ID_FIELDS.forEach((k) => delete x2[k]));
  o.data = d2;
  return o;
}
__name(intakeOut, "intakeOut");
async function intakeList(q3, user) {
  const now = Date.now();
  const list2 = (await all(q3, "intake", "", [], '"intake_id" DESC')).filter((r) => canSeeBlock(user, r.BlockID)).map((r) => intakeOut(user, r, now));
  return { list: list2, execUrl: "" };
}
__name(intakeList, "intakeList");
async function createIntake(q3, user, p) {
  const room = p.RoomID ? await findBy(q3, "rooms", "RoomID", p.RoomID) : null;
  if (!room)
    throw new AppError("Ch\u1ECDn ph\xF2ng.");
  requirePerm(user, "TENANT_EDIT", room.BlockID);
  const hours = Number(p.Hours) || 48;
  if (!INTAKE_HOURS.includes(hours))
    throw new AppError("Th\u1EDDi h\u1EA1n link kh\xF4ng h\u1EE3p l\u1EC7.");
  const rec = {
    IntakeID: await nextId(q3, "DK"),
    Token: (crypto.randomUUID() + crypto.randomUUID()).replace(/-/g, ""),
    RoomID: room.RoomID,
    BlockID: room.BlockID,
    Label: String(p.Label || "").trim().slice(0, 80),
    Status: "MO",
    ExpiresAt: new Date(Date.now() + hours * 36e5).toISOString(),
    CreatedBy: user.username,
    SubmittedAt: "",
    FullName: "",
    Phone: "",
    Data: "",
    TenantID: "",
    ReviewedBy: "",
    ReviewedAt: "",
    Note: ""
  };
  await insert(q3, "intake", rec, user);
  await audit(q3, user, "CREATE", "Intake", rec.IntakeID, { room: room.RoomID, hours });
  const out = await intakeList(q3, user);
  out.intake = out.list.find((x2) => x2.IntakeID === rec.IntakeID);
  return out;
}
__name(createIntake, "createIntake");
async function intakeOf(q3, user, id) {
  const r = await findBy(q3, "intake", "IntakeID", id);
  if (!r)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y h\u1ED3 s\u01A1 \u0111\u0103ng k\xFD " + id + ".");
  requirePerm(user, "TENANT_EDIT", r.BlockID);
  return r;
}
__name(intakeOf, "intakeOf");
async function trashIntakeFiles(q3, user, intakeId) {
  const rows = await q3(
    `UPDATE "files" SET "doc_type" = 'DEL:' || "doc_type", "updated_at" = now(), "updated_by" = $3
    WHERE "entity_type" = 'INTAKE' AND ("entity_id" = $1 OR "entity_id" LIKE $2) AND "doc_type" NOT LIKE 'DEL:%' RETURNING "file_id"`,
    [intakeId, intakeId + "#%", user.username]
  );
  return rows.length;
}
__name(trashIntakeFiles, "trashIntakeFiles");
async function lockIntake(q3, user, p) {
  const r = await intakeOf(q3, user, p.IntakeID);
  if (String(r.Status) !== "MO")
    throw new AppError("Link n\xE0y \u0111\xE3 \u0111\xF3ng.");
  const n = await trashIntakeFiles(q3, user, r.IntakeID);
  await update(q3, "intake", "IntakeID", r.IntakeID, { Status: "DA_KHOA" }, user);
  await audit(q3, user, "LOCK", "Intake", r.IntakeID, { trashed: n });
  return intakeList(q3, user);
}
__name(lockIntake, "lockIntake");
async function rejectIntake(q3, user, p) {
  const r = await intakeOf(q3, user, p.IntakeID);
  if (String(r.Status) === "DA_DUYET")
    throw new AppError("H\u1ED3 s\u01A1 \u0111\xE3 duy\u1EC7t, kh\xF4ng t\u1EEB ch\u1ED1i \u0111\u01B0\u1EE3c.");
  await trashIntakeFiles(q3, user, r.IntakeID);
  await update(q3, "intake", "IntakeID", r.IntakeID, { Status: "TU_CHOI", ReviewedBy: user.username, ReviewedAt: (/* @__PURE__ */ new Date()).toISOString(), Note: p.Note || "" }, user);
  await audit(q3, user, "REJECT", "Intake", r.IntakeID, { note: p.Note || "" });
  return intakeList(q3, user);
}
__name(rejectIntake, "rejectIntake");
async function sweepIntake(q3, user) {
  const due = await q3(`SELECT "intake_id" FROM "intake" WHERE "status" = 'MO' AND "expires_at" < now()`);
  for (const r of due) {
    const k = await trashIntakeFiles(q3, user, r.intake_id);
    await update(q3, "intake", "IntakeID", r.intake_id, { Status: "HET_HAN" }, user);
    await audit(q3, user, "EXPIRE", "Intake", r.intake_id, { trashed: k });
  }
  const stale = await q3(`SELECT "intake_id" FROM "intake" WHERE "status" = 'CHO_DUYET' AND "submitted_at" < now() - make_interval(days => $1)`, [PENDING_DAYS]);
  for (const r of stale) {
    const k = await trashIntakeFiles(q3, user, r.intake_id);
    await update(q3, "intake", "IntakeID", r.intake_id, {
      Status: "TU_CHOI",
      ReviewedBy: user.username,
      ReviewedAt: (/* @__PURE__ */ new Date()).toISOString(),
      Note: "T\u1EF1 t\u1EEB ch\u1ED1i: qu\xE1 " + PENDING_DAYS + " ng\xE0y ch\u01B0a duy\u1EC7t"
    }, user);
    await audit(q3, user, "REJECT", "Intake", r.intake_id, { auto: true, trashed: k });
  }
  return due.length + stale.length;
}
__name(sweepIntake, "sweepIntake");
var PENDING_DAYS = 30;
async function approveIntake(q3, user, p) {
  requirePerm(user, "ID_DOC_VIEW");
  const r = await intakeOf(q3, user, p.IntakeID);
  if (String(r.Status) !== "CHO_DUYET")
    throw new AppError("Ch\u1EC9 duy\u1EC7t \u0111\u01B0\u1EE3c h\u1ED3 s\u01A1 \u0111ang ch\u1EDD duy\u1EC7t.");
  const sent = intakeData(r).people;
  if (!sent.length)
    throw new AppError("H\u1ED3 s\u01A1 kh\xF4ng c\xF3 ng\u01B0\u1EDDi n\xE0o.");
  const edits = {};
  (p.people || []).forEach((x2) => {
    if (x2 && x2.key)
      edits[x2.key] = x2;
  });
  const claimed = await q3(`UPDATE "intake" SET "status" = 'DANG_DUYET' WHERE "intake_id" = $1 AND "status" = 'CHO_DUYET' RETURNING 1`, [r.IntakeID]);
  if (!claimed.length)
    throw new AppError("H\u1ED3 s\u01A1 v\u1EEBa \u0111\u01B0\u1EE3c ng\u01B0\u1EDDi kh\xE1c x\u1EED l\xFD.");
  const out = [], full = [];
  let merged = 0;
  try {
    for (let i = 0; i < sent.length; i++) {
      const x2 = sent[i];
      const d2 = Object.assign({}, x2, edits[x2.key] || {});
      const t = {};
      INTAKE_FIELDS.forEach((k) => {
        if (d2[k] != null)
          t[k] = d2[k];
      });
      if (!String(t.FullName || "").trim())
        throw new AppError("Ng\u01B0\u1EDDi th\u1EE9 " + (i + 1) + " ch\u01B0a c\xF3 h\u1ECD t\xEAn.");
      const idNo = digits(t.IdNo);
      const dup = idNo ? (await all(q3, "tenants", `regexp_replace(coalesce("id_no", ''), '\\D', '', 'g') = $1`, [idNo]))[0] : null;
      if (dup) {
        t.TenantID = dup.TenantID;
        merged++;
        INTAKE_FIELDS.forEach((k) => {
          if (!String(t[k] == null ? "" : t[k]).trim() && dup[k] !== "" && dup[k] != null)
            t[k] = dup[k];
        });
      }
      const tenant = (await saveTenant(q3, user, t, { skipData: true })).tenant;
      full.push(tenant);
      out.push({ key: x2.key, TenantID: tenant.TenantID, FullName: tenant.FullName, Relation: i === 0 ? "Ch\u1EE7 h\u1EE3p \u0111\u1ED3ng" : String(d2.Relation || ""), merged: !!dup });
    }
  } catch (e) {
    await q3(`UPDATE "intake" SET "status" = 'CHO_DUYET' WHERE "intake_id" = $1`, [r.IntakeID]);
    throw e;
  }
  const byKey = {};
  out.forEach((x2) => {
    byKey[x2.key] = x2;
  });
  for (const f of await intakeFiles(q3, r.IntakeID, sent[0].key, false)) {
    const who = byKey[f.person] || out[0];
    const doc = INTAKE_DOC_TYPES.includes(f.DocType) ? f.DocType : "GIAYTO-KHAC";
    await update(q3, "files", "FileID", f.FileID, { EntityType: "TENANT", EntityID: who.TenantID, DocType: doc }, user);
  }
  await update(q3, "intake", "IntakeID", r.IntakeID, {
    Status: "DA_DUYET",
    TenantID: out.map((x2) => x2.TenantID).join(","),
    ReviewedBy: user.username,
    ReviewedAt: (/* @__PURE__ */ new Date()).toISOString()
  }, user);
  await audit(q3, user, "APPROVE", "Intake", r.IntakeID, { tenants: out.map((x2) => x2.TenantID), merged });
  const res = await intakeList(q3, user);
  Object.assign(res, { people: out, tenant: full[0], merged, data: await phase2Data(q3, user), roomId: r.RoomID });
  return res;
}
__name(approveIntake, "approveIntake");
function closedErr(msg) {
  return new AppError(msg, "CLOSED");
}
__name(closedErr, "closedErr");
async function intakeByToken(q3, token, needOpen) {
  const tk = String(token || "");
  if (!/^[0-9a-f]{32,64}$/.test(tk))
    throw new AppError("Link \u0111\u0103ng k\xFD kh\xF4ng \u0111\xFAng. Vui l\xF2ng h\u1ECFi l\u1EA1i ch\u1EE7 nh\xE0.");
  const r = await findBy(q3, "intake", "Token", tk);
  if (!r)
    throw new AppError("Link \u0111\u0103ng k\xFD kh\xF4ng \u0111\xFAng. Vui l\xF2ng h\u1ECFi l\u1EA1i ch\u1EE7 nh\xE0.");
  if (needOpen !== false) {
    const st = intakeStatus(r);
    if (st === "CHO_DUYET" || st === "DANG_DUYET" || st === "DA_DUYET")
      throw closedErr("B\u1EA1n \u0111\xE3 g\u1EEDi th\xF4ng tin r\u1ED3i. Link \u0111\xE3 kho\xE1, c\u1EA3m \u01A1n b\u1EA1n!");
    if (st !== "MO")
      throw closedErr("Link \u0111\u0103ng k\xFD \u0111\xE3 h\u1EBFt h\u1EA1n ho\u1EB7c \u0111\xE3 kho\xE1. Vui l\xF2ng h\u1ECFi ch\u1EE7 nh\xE0 g\u1EEDi link m\u1EDBi.");
  }
  return r;
}
__name(intakeByToken, "intakeByToken");
async function publicIntakeGet(q3, env, p) {
  const r = await intakeByToken(q3, p.token);
  const cfg = await getConfig(q3);
  const room = cfg.Rooms.find((x2) => x2.RoomID === r.RoomID) || {};
  const block = cfg.Blocks.find((x2) => x2.BlockID === r.BlockID) || {};
  const exp = hmVN(r.ExpiresAt);
  return {
    appName: cfg.settings.APP_NAME || "Qu\u1EA3n l\xFD ph\xF2ng tr\u1ECD",
    logo: await fileUrl(q3, env, cfg.settings.LOGO_FILE_ID),
    blockName: block.BlockName || r.BlockID,
    address: block.Address || "",
    roomNo: room.RoomNo || r.RoomID,
    label: r.Label || "",
    expiresAt: exp ? exp.slice(11) + " " + exp.slice(8, 10) + "/" + exp.slice(5, 7) + "/" + exp.slice(0, 4) : "",
    files: (await intakeFiles(q3, r.IntakeID)).map((f) => ({ fileId: f.FileID, docType: f.DocType, person: f.person })),
    docTypes: INTAKE_DOC_TYPES.map((k) => ({ value: k, label: docLabel(k), required: INTAKE_REQUIRED_DOCS.includes(k) })),
    maxFiles: INTAKE_MAX_FILES,
    maxPeople: INTAKE_MAX_PEOPLE,
    maxPeopleRoom: Number(room.MaxPeople) || 0
  };
}
__name(publicIntakeGet, "publicIntakeGet");
function personKey(k) {
  const s = String(k || "");
  if (!/^[a-z0-9]{1,12}$/.test(s))
    throw new AppError("D\u1EEF li\u1EC7u ng\u01B0\u1EDDi \u1EDF kh\xF4ng h\u1EE3p l\u1EC7.");
  return s;
}
__name(personKey, "personKey");
async function intakeFileOf(q3, r, fileId) {
  const f = fileId ? await findBy(q3, "files", "FileID", fileId) : null;
  if (!f || f.EntityType !== "INTAKE" || isDeleted(f) || f.EntityID !== r.IntakeID && !String(f.EntityID).startsWith(r.IntakeID + "#"))
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y \u1EA3nh.");
  return f;
}
__name(intakeFileOf, "intakeFileOf");
async function trashFile(q3, f) {
  await update(q3, "files", "FileID", f.FileID, { DocType: "DEL:" + f.DocType }, GUEST);
}
__name(trashFile, "trashFile");
async function replaceTarget(q3, r, key, docType, replaceFileId) {
  if (!replaceFileId)
    return null;
  const old = await intakeFileOf(q3, r, replaceFileId);
  if (old.EntityID !== r.IntakeID + "#" + key && !(key === "p1" && old.EntityID === r.IntakeID) || old.DocType !== docType) {
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y \u1EA3nh c\u1EA7n thay.");
  }
  return old;
}
__name(replaceTarget, "replaceTarget");
async function publicIntakePresign(q3, env, p) {
  const r = await intakeByToken(q3, p.token);
  const key = personKey(p.person || "p1");
  if (!INTAKE_DOC_TYPES.includes(p.docType))
    throw new AppError("Lo\u1EA1i gi\u1EA5y t\u1EDD kh\xF4ng h\u1EE3p l\u1EC7.");
  const mime = checkDeclared(p);
  const old = await replaceTarget(q3, r, key, p.docType, p.replaceFileId);
  if (!old && (await intakeFiles(q3, r.IntakeID, null, true)).length >= INTAKE_MAX_FILES) {
    throw new AppError("T\u1ED1i \u0111a " + INTAKE_MAX_FILES + " \u1EA3nh. Xo\xE1 b\u1EDBt \u1EA3nh ch\u1EE5p l\u1ED7i r\u1ED3i th\u1EED l\u1EA1i.");
  }
  return createPending(q3, env, GUEST, {
    entityType: "INTAKE",
    entityId: r.IntakeID + "#" + key,
    docType: p.docType,
    mime,
    size: Number(p.size),
    prefix: `intake/${r.IntakeID}/${key}/${p.docType}`,
    nameParts: [p.docType, r.RoomID, r.IntakeID],
    thumbMimeType: p.thumbMimeType,
    width: p.width,
    height: p.height
  });
}
__name(publicIntakePresign, "publicIntakePresign");
async function publicIntakeComplete(q3, env, p) {
  const r = await intakeByToken(q3, p.token);
  const f = p.fileId ? await findBy(q3, "files", "FileID", p.fileId) : null;
  if (!f || f.Status !== "PENDING" || f.EntityType !== "INTAKE" || !String(f.EntityID).startsWith(r.IntakeID + "#")) {
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y \u1EA3nh \u0111ang t\u1EA3i l\xEAn.");
  }
  await verifyUploaded(q3, env, GUEST, f);
  const key = String(f.EntityID).slice(r.IntakeID.length + 1);
  const old = await replaceTarget(q3, r, key, f.DocType, p.replaceFileId);
  if (old)
    await trashFile(q3, old);
  return { fileId: f.FileID, docType: f.DocType, person: key, replaced: old ? old.FileID : "" };
}
__name(publicIntakeComplete, "publicIntakeComplete");
async function publicIntakeRemoveFile(q3, p) {
  const r = await intakeByToken(q3, p.token);
  await trashFile(q3, await intakeFileOf(q3, r, p.fileId));
  return true;
}
__name(publicIntakeRemoveFile, "publicIntakeRemoveFile");
function intakePerson(src, i, main) {
  const d2 = { key: personKey(src.key || "p" + (i + 1)), Relation: main ? "" : String(src.Relation || "").trim().slice(0, 40) };
  INTAKE_FIELDS.forEach((k) => {
    d2[k] = String(src[k] == null ? "" : src[k]).trim().slice(0, 300);
  });
  d2.FullName = d2.FullName.replace(/\s+/g, " ");
  const who = main ? "" : " (ng\u01B0\u1EDDi \u1EDF c\xF9ng th\u1EE9 " + i + (d2.FullName ? ": " + d2.FullName : "") + ")";
  const need = main ? Object.keys(INTAKE_REQUIRED) : ["FullName", "DOB"].concat(src.IdNo ? ["IdNo", "IdIssueDate", "IdIssuePlace", "PermanentAddress"] : []);
  need.forEach((k) => {
    if (!d2[k])
      throw new AppError("Vui l\xF2ng nh\u1EADp " + INTAKE_REQUIRED[k] + who + ".");
  });
  if (!main && !d2.Relation)
    throw new AppError("Vui l\xF2ng nh\u1EADp quan h\u1EC7 v\u1EDBi ng\u01B0\u1EDDi \u0111\u1EA1i di\u1EC7n" + who + ".");
  d2.IdNo = digits(d2.IdNo);
  d2.Phone = digits(d2.Phone);
  d2.Zalo = digits(d2.Zalo);
  if (d2.IdNo && !/^(\d{9}|\d{12})$/.test(d2.IdNo))
    throw new AppError("S\u1ED1 CCCD ph\u1EA3i c\xF3 12 ch\u1EEF s\u1ED1 (CMND c\u0169 9 s\u1ED1)" + who + ".");
  if ((main || d2.Phone) && !/^0\d{9,10}$/.test(d2.Phone))
    throw new AppError("S\u1ED1 \u0111i\u1EC7n tho\u1EA1i ch\u01B0a \u0111\xFAng (10\u201311 s\u1ED1, b\u1EAFt \u0111\u1EA7u b\u1EB1ng 0)" + who + ".");
  ["DOB", "IdIssueDate"].forEach((k) => {
    if (!d2[k])
      return;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d2[k]) || !parseDate(d2[k]) || parseDate(d2[k]) > todayVN())
      throw new AppError("Ng\xE0y ch\u01B0a \u0111\xFAng: " + INTAKE_REQUIRED[k] + who + ".");
  });
  if (!["NAM", "NU", ""].includes(d2.Gender))
    d2.Gender = "";
  if (!d2.IdNo) {
    d2.IdIssueDate = "";
    d2.IdIssuePlace = "";
  }
  d2._who = who;
  return d2;
}
__name(intakePerson, "intakePerson");
async function publicIntakeSubmit(q3, p) {
  const src = Array.isArray(p.people) ? p.people : [p.data || {}];
  if (!src.length)
    throw new AppError("Vui l\xF2ng nh\u1EADp th\xF4ng tin ng\u01B0\u1EDDi thu\xEA.");
  if (src.length > INTAKE_MAX_PEOPLE)
    throw new AppError("T\u1ED1i \u0111a " + INTAKE_MAX_PEOPLE + " ng\u01B0\u1EDDi m\u1ED7i l\u1EA7n \u0111\u0103ng k\xFD.");
  const people = src.map((x2, i) => intakePerson(x2 || {}, i, i === 0));
  const seen = /* @__PURE__ */ new Set();
  people.forEach((x2) => {
    if (seen.has("k" + x2.key))
      throw new AppError("D\u1EEF li\u1EC7u ng\u01B0\u1EDDi \u1EDF kh\xF4ng h\u1EE3p l\u1EC7.");
    seen.add("k" + x2.key);
    if (x2.IdNo) {
      if (seen.has("c" + x2.IdNo))
        throw new AppError("S\u1ED1 CCCD " + x2.IdNo + " b\u1ECB nh\u1EADp 2 l\u1EA7n.");
      seen.add("c" + x2.IdNo);
    }
  });
  const r = await intakeByToken(q3, p.token);
  const have = {};
  (await intakeFiles(q3, r.IntakeID, people[0].key)).forEach((f) => {
    (have[f.person] = have[f.person] || {})[f.DocType] = true;
  });
  people.forEach((x2) => {
    const h2 = have[x2.key] || {};
    if (x2.IdNo) {
      const miss = INTAKE_REQUIRED_DOCS.filter((k) => !h2[k]);
      if (miss.length)
        throw new AppError("Vui l\xF2ng ch\u1EE5p " + miss.map(docLabel).join(" v\xE0 ") + x2._who + ".");
    } else if (!Object.keys(h2).length) {
      throw new AppError("Vui l\xF2ng ch\u1EE5p gi\u1EA5y khai sinh ho\u1EB7c gi\u1EA5y t\u1EDD tu\u1EF3 th\xE2n" + x2._who + ".");
    }
  });
  people.forEach((x2) => {
    delete x2._who;
  });
  const rep = people[0];
  const done = await q3(
    `UPDATE "intake" SET "status" = 'CHO_DUYET', "submitted_at" = now(), "full_name" = $2, "phone" = $3, "data" = $4,
      "updated_at" = now(), "updated_by" = 'khach' WHERE "intake_id" = $1 AND "status" = 'MO' RETURNING 1`,
    [r.IntakeID, rep.FullName, rep.Phone, JSON.stringify({ people })]
  );
  if (!done.length)
    throw closedErr("B\u1EA1n \u0111\xE3 g\u1EEDi th\xF4ng tin r\u1ED3i. Link \u0111\xE3 kho\xE1, c\u1EA3m \u01A1n b\u1EA1n!");
  await audit(q3, GUEST, "SUBMIT", "Intake", r.IntakeID, { name: rep.FullName, people: people.length });
  return { ok: true, fullName: rep.FullName, people: people.length };
}
__name(publicIntakeSubmit, "publicIntakeSubmit");
var PUBLIC_ROUTES = {
  "public.intake.get": (q3, env, p) => publicIntakeGet(q3, env, p),
  "public.intake.presign": (q3, env, p) => publicIntakePresign(q3, env, p),
  "public.intake.complete": (q3, env, p) => publicIntakeComplete(q3, env, p),
  "public.intake.removeFile": (q3, env, p) => publicIntakeRemoveFile(q3, p),
  "public.intake.submit": (q3, env, p) => publicIntakeSubmit(q3, p)
};

// worker/src/templates.js
var CONTRACT_FIELDS = [
  ["SO_HOP_DONG", "S\u1ED1 h\u1EE3p \u0111\u1ED3ng (HD00001)", "H\u1EE3p \u0111\u1ED3ng"],
  ["NGAY_KY", "Ng\xE0y l\u1EADp h\u1EE3p \u0111\u1ED3ng (dd/mm/yyyy)", "H\u1EE3p \u0111\u1ED3ng"],
  ["NGAY", "Ng\xE0y l\u1EADp: ng\xE0y", "H\u1EE3p \u0111\u1ED3ng"],
  ["THANG", "Ng\xE0y l\u1EADp: th\xE1ng", "H\u1EE3p \u0111\u1ED3ng"],
  ["NAM", "Ng\xE0y l\u1EADp: n\u0103m", "H\u1EE3p \u0111\u1ED3ng"],
  ["NGAY_COC", "Ng\xE0y nh\u1EADn c\u1ECDc", "H\u1EE3p \u0111\u1ED3ng"],
  ["TIEN_COC", "Ti\u1EC1n c\u1ECDc (3.000.000 \u0111)", "H\u1EE3p \u0111\u1ED3ng"],
  ["TIEN_COC_CHU", "Ti\u1EC1n c\u1ECDc b\u1EB1ng ch\u1EEF", "H\u1EE3p \u0111\u1ED3ng"],
  ["GIA_THUE", "Gi\xE1 thu\xEA m\u1ED7i th\xE1ng", "H\u1EE3p \u0111\u1ED3ng"],
  ["GIA_THUE_CHU", "Gi\xE1 thu\xEA b\u1EB1ng ch\u1EEF", "H\u1EE3p \u0111\u1ED3ng"],
  ["NGAY_VAO_O", "Ng\xE0y b\u1EAFt \u0111\u1EA7u t\xEDnh ti\u1EC1n / v\xE0o \u1EDF", "H\u1EE3p \u0111\u1ED3ng"],
  ["NGAY_HET_HAN", "Ng\xE0y h\u1EBFt h\u1EA1n h\u1EE3p \u0111\u1ED3ng", "H\u1EE3p \u0111\u1ED3ng"],
  ["THOI_HAN", "Th\u1EDDi h\u1EA1n thu\xEA (12 th\xE1ng)", "H\u1EE3p \u0111\u1ED3ng"],
  ["KY_THU_TIEN", "K\u1EF3 thu ti\u1EC1n ph\xF2ng", "H\u1EE3p \u0111\u1ED3ng"],
  ["SO_NGUOI_O", "S\u1ED1 ng\u01B0\u1EDDi \u1EDF", "H\u1EE3p \u0111\u1ED3ng"],
  ["DANG_KY_THEM", "Kho\u1EA3n \u0111\u0103ng k\xFD th\xEAm (g\u1EEDi xe\u2026)", "H\u1EE3p \u0111\u1ED3ng"],
  ["BANG_GIA", "B\u1EA3ng gi\xE1 d\u1ECBch v\u1EE5 (b\u1EA3ng)", "H\u1EE3p \u0111\u1ED3ng"],
  ["DS_NGUOI_O", "Danh s\xE1ch ng\u01B0\u1EDDi \u1EDF (b\u1EA3ng)", "H\u1EE3p \u0111\u1ED3ng"],
  ["SO_NGAY_HOAN_COC", "S\u1ED1 ng\xE0y ho\xE0n c\u1ECDc sau khi tr\u1EA3 ph\xF2ng (theo d\xE3y ho\u1EB7c ri\xEAng h\u1EE3p \u0111\u1ED3ng)", "H\u1EE3p \u0111\u1ED3ng"],
  ["TIEN_THEM_NGUOI", "Chi ph\xED \u1EDF th\xEAm 1 ng\u01B0\u1EDDi (theo d\xE3y ho\u1EB7c ri\xEAng h\u1EE3p \u0111\u1ED3ng)", "H\u1EE3p \u0111\u1ED3ng"],
  ["DS_TRANG_THIET_BI", "Danh m\u1EE5c n\u1ED9i th\u1EA5t b\xE0n giao (b\u1EA3ng, theo Ti\u1EC7n \xEDch c\u1EE7a ph\xF2ng)", "B\xE0n giao"],
  ["NGAY_NHAN_PHONG", "Ng\xE0y nh\u1EADn ph\xF2ng (bi\xEAn b\u1EA3n b\xE0n giao)", "B\xE0n giao"],
  ["CHI_SO_DIEN_NHAN", "Ch\u1EC9 s\u1ED1 \u0111i\u1EC7n l\xFAc nh\u1EADn ph\xF2ng", "B\xE0n giao"],
  ["CHI_SO_NUOC_NHAN", "Ch\u1EC9 s\u1ED1 n\u01B0\u1EDBc l\xFAc nh\u1EADn ph\xF2ng", "B\xE0n giao"],
  ["ANH_NHAN_PHONG", "\u1EA2nh nh\u1EADn ph\xF2ng (m\u1EABu chu\u1EA9n kh\xF4ng in; xu\u1EA5t PDF ri\xEAng \u1EDF chi ti\u1EBFt h\u1EE3p \u0111\u1ED3ng)", "B\xE0n giao"],
  ["CHU_TRO_TEN", "B\xEAn cho thu\xEA: h\u1ECD t\xEAn", "B\xEAn cho thu\xEA"],
  ["CHU_TRO_NGAY_SINH", "B\xEAn cho thu\xEA: ng\xE0y sinh", "B\xEAn cho thu\xEA"],
  ["CHU_TRO_CCCD", "B\xEAn cho thu\xEA: s\u1ED1 CCCD", "B\xEAn cho thu\xEA"],
  ["CHU_TRO_NGAY_CAP", "B\xEAn cho thu\xEA: ng\xE0y c\u1EA5p", "B\xEAn cho thu\xEA"],
  ["CHU_TRO_NOI_CAP", "B\xEAn cho thu\xEA: n\u01A1i c\u1EA5p", "B\xEAn cho thu\xEA"],
  ["CHU_TRO_DIA_CHI", "B\xEAn cho thu\xEA: th\u01B0\u1EDDng tr\xFA", "B\xEAn cho thu\xEA"],
  ["CHU_TRO_SDT", "B\xEAn cho thu\xEA: \u0111i\u1EC7n tho\u1EA1i", "B\xEAn cho thu\xEA"],
  ["NGAN_HANG", "Ng\xE2n h\xE0ng nh\u1EADn ti\u1EC1n (theo d\xE3y)", "Chuy\u1EC3n kho\u1EA3n"],
  ["SO_TAI_KHOAN", "S\u1ED1 t\xE0i kho\u1EA3n", "Chuy\u1EC3n kho\u1EA3n"],
  ["CHU_TAI_KHOAN", "Ch\u1EE7 t\xE0i kho\u1EA3n", "Chuy\u1EC3n kho\u1EA3n"],
  ["KHACH_TEN", "B\xEAn thu\xEA: h\u1ECD t\xEAn", "B\xEAn thu\xEA"],
  ["KHACH_NGAY_SINH", "B\xEAn thu\xEA: ng\xE0y sinh", "B\xEAn thu\xEA"],
  ["KHACH_GIOI_TINH", "B\xEAn thu\xEA: gi\u1EDBi t\xEDnh", "B\xEAn thu\xEA"],
  ["KHACH_CCCD", "B\xEAn thu\xEA: s\u1ED1 CCCD", "B\xEAn thu\xEA"],
  ["KHACH_NGAY_CAP", "B\xEAn thu\xEA: ng\xE0y c\u1EA5p", "B\xEAn thu\xEA"],
  ["KHACH_NOI_CAP", "B\xEAn thu\xEA: n\u01A1i c\u1EA5p", "B\xEAn thu\xEA"],
  ["KHACH_THUONG_TRU", "B\xEAn thu\xEA: th\u01B0\u1EDDng tr\xFA", "B\xEAn thu\xEA"],
  ["KHACH_SDT", "B\xEAn thu\xEA: \u0111i\u1EC7n tho\u1EA1i", "B\xEAn thu\xEA"],
  ["KHACH_NGHE_NGHIEP", "B\xEAn thu\xEA: ngh\u1EC1 nghi\u1EC7p", "B\xEAn thu\xEA"],
  ["KHACH_BIEN_SO", "B\xEAn thu\xEA: bi\u1EC3n s\u1ED1 xe", "B\xEAn thu\xEA"],
  ["DAY_TRO", "T\xEAn d\xE3y tr\u1ECD", "Ph\xF2ng"],
  ["DIA_CHI_NHA", "\u0110\u1ECBa ch\u1EC9 d\xE3y tr\u1ECD", "Ph\xF2ng"],
  ["PHONG", "S\u1ED1 ph\xF2ng", "Ph\xF2ng"],
  ["TANG", "T\u1EA7ng", "Ph\xF2ng"],
  ["DIEN_TICH", "Di\u1EC7n t\xEDch (m\xB2)", "Ph\xF2ng"],
  ["SO_NGUOI_TOI_DA", "S\u1ED1 ng\u01B0\u1EDDi t\u1ED1i \u0111a", "Ph\xF2ng"],
  ["TIEN_ICH", "Ti\u1EC7n \xEDch trong ph\xF2ng", "Ph\xF2ng"],
  ["WIFI", "Wifi / m\u1EADt kh\u1EA9u", "Ph\xF2ng"],
  ["LAN_KY", "L\u1EA7n k\xFD (01 = h\u1EE3p \u0111\u1ED3ng g\u1ED1c, 02 = l\u1EA7n gia h\u1EA1n / \u0111\u1ED5i gi\xE1 \u0111\u1EA7u ti\xEAn\u2026)", "Gia h\u1EA1n / \u0111\u1ED5i gi\xE1"],
  ["LOAI_VAN_BAN", "Lo\u1EA1i: H\u1EE3p \u0111\u1ED3ng g\u1ED1c / Gia h\u1EA1n / \u0110i\u1EC1u ch\u1EC9nh gi\xE1", "Gia h\u1EA1n / \u0111\u1ED5i gi\xE1"],
  ["NGAY_HIEU_LUC", "Ng\xE0y \xE1p d\u1EE5ng l\u1EA7n k\xFD n\xE0y", "Gia h\u1EA1n / \u0111\u1ED5i gi\xE1"],
  ["NGAY_VAO_O_DAU", "Ng\xE0y b\u1EAFt \u0111\u1EA7u h\u1EE3p \u0111\u1ED3ng g\u1ED1c", "Gia h\u1EA1n / \u0111\u1ED5i gi\xE1"],
  ["NGAY_HET_HAN_CU", "Ng\xE0y h\u1EBFt h\u1EA1n tr\u01B0\u1EDBc khi gia h\u1EA1n", "Gia h\u1EA1n / \u0111\u1ED5i gi\xE1"],
  ["GIA_THUE_CU", "Gi\xE1 thu\xEA l\u1EA7n k\xFD tr\u01B0\u1EDBc", "Gia h\u1EA1n / \u0111\u1ED5i gi\xE1"],
  ["TIEN_COC_CU", "Ti\u1EC1n c\u1ECDc l\u1EA7n k\xFD tr\u01B0\u1EDBc", "Gia h\u1EA1n / \u0111\u1ED5i gi\xE1"],
  ["NOI_DUNG_THAY_DOI", "T\xF3m t\u1EAFt thay \u0111\u1ED5i so v\u1EDBi l\u1EA7n tr\u01B0\u1EDBc (gia h\u1EA1n \u0111\u1EBFn\u2026, gi\xE1 thu\xEA\u2026 \u2192 \u2026)", "Gia h\u1EA1n / \u0111\u1ED5i gi\xE1"]
];
function feeFieldKey(name) {
  return "PHI_" + String(name || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "");
}
__name(feeFieldKey, "feeFieldKey");
function feeFields(fees) {
  const seen = /* @__PURE__ */ new Set(), out = [];
  for (const f of fees) {
    const k = feeFieldKey(f.FeeName);
    if (seen.has(k))
      continue;
    seen.add(k);
    out.push({ key: k, label: "Gi\xE1 " + f.FeeName + " (theo b\u1EA3ng gi\xE1 c\u1EE7a ph\xF2ng)", group: "Gi\xE1 t\u1EEBng kho\u1EA3n" });
  }
  return out;
}
__name(feeFields, "feeFields");
var r2KeyOf = /* @__PURE__ */ __name((t) => String(t.DocId || "").startsWith("r2:") ? t.DocId.slice(3) : "", "r2KeyOf");
var safeName = /* @__PURE__ */ __name((s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^A-Za-z0-9-]+/g, "_").slice(0, 60) || "mau", "safeName");
async function templateUrl(env, t) {
  const key = r2KeyOf(t);
  if (!key || !env || !env.R2_ACCOUNT_ID)
    return "";
  try {
    return await presignGet(env, key, safeName(t.Name) + ".docx");
  } catch (e) {
    return "";
  }
}
__name(templateUrl, "templateUrl");
async function templatesData(q3, env) {
  const [templates, fees] = await Promise.all([
    all(q3, "templates", "", [], '"template_key"'),
    all(q3, "fees", "", [], '"scope", "scope_id", "order" NULLS LAST, "fee_id"')
  ]);
  return {
    templates: await Promise.all(templates.map(async (t) => Object.assign({}, t, { url: await templateUrl(env, t), legacy: !r2KeyOf(t) }))),
    fields: CONTRACT_FIELDS.map((f) => ({ key: f[0], label: f[1], group: f[2] })).concat(feeFields(fees))
  };
}
__name(templatesData, "templatesData");

// worker/src/reports.js
var INV_OPEN2 = ["DA_PHAT_HANH", "TRA_MOT_PHAN"];
async function expenseList(q3, user, p) {
  const period = needPeriod(p.period), blockId = String(p.blockId || "");
  if (!user.perms.EXPENSE_ADD && !user.perms.REPORT_VIEW)
    throw new AppError("B\u1EA1n kh\xF4ng c\xF3 quy\u1EC1n xem chi ph\xED.");
  if (blockId && !canSeeBlock(user, blockId))
    throw new AppError("B\u1EA1n kh\xF4ng \u0111\u01B0\u1EE3c giao qu\u1EA3n l\xFD d\xE3y " + blockId + ".");
  const inBlock = /* @__PURE__ */ __name((b3) => (!blockId || b3 === blockId) && canSeeBlock(user, b3), "inBlock");
  const [expenses, rooms, income, meters] = await Promise.all([
    all(q3, "expenses", '"period" = $1', [period], '"pay_date" DESC NULLS LAST, "expense_id" DESC'),
    q3('SELECT "room_id", "block_id" FROM "rooms"'),
    // tiền đã thu trong tháng (theo ngày thu) của các hoá đơn thuộc dãy
    q3(`SELECT v."block_id", sum(x."amount") AS s FROM "payments" x JOIN "invoices" v ON v."invoice_id" = x."invoice_id"
       WHERE to_char(x."pay_date", 'YYYY-MM') = $1 GROUP BY v."block_id"`, [period]),
    all(q3, "meters", '"period" = $1', [period])
  ]);
  const list2 = expenses.filter((e) => inBlock(e.BlockID)).map((e) => Object.assign({}, e, { Period: perStr(e.Period) }));
  const ids = list2.map((e) => e.ExpenseID);
  const nFiles = {};
  if (ids.length) {
    (await q3(`SELECT "entity_id", count(*) AS n FROM "files" WHERE "entity_type" = 'EXPENSE' AND "entity_id" = ANY($1)
              AND "doc_type" NOT LIKE 'DEL:%' AND coalesce("status", 'READY') = 'READY' GROUP BY "entity_id"`, [ids])).forEach((r) => {
      nFiles[r.entity_id] = Number(r.n);
    });
  }
  list2.forEach((e) => {
    e.files = nFiles[e.ExpenseID] || 0;
  });
  const roomBlock = {};
  rooms.forEach((r) => {
    roomBlock[r.room_id] = r.block_id;
  });
  const bills = { elec: 0, water: 0 };
  meters.forEach((m) => {
    if (!inBlock(roomBlock[m.RoomID]))
      return;
    bills.elec += toNum(m.ElecAmount);
    bills.water += toNum(m.WaterAmount);
  });
  return {
    period,
    blockId,
    expenses: list2,
    income: income.filter((r) => inBlock(r.block_id)).reduce((s, r) => s + toNum(r.s), 0),
    bills,
    canDelete: !!user.perms.EXPENSE_DELETE,
    canAdd: !!user.perms.EXPENSE_ADD
  };
}
__name(expenseList, "expenseList");
async function saveExpense(q3, user, p) {
  const blockId = String(p.BlockID || "");
  if (!blockId || !await findBy(q3, "blocks", "BlockID", blockId))
    throw new AppError("Ch\u1ECDn d\xE3y.");
  requirePerm(user, "EXPENSE_ADD", blockId);
  const cats = (await q3(`SELECT "value" FROM "lists" WHERE "list_name" = 'ExpenseCategory'`)).map((r) => String(r.value));
  if (!p.Category || cats.length && !cats.includes(String(p.Category)))
    throw new AppError("Ch\u1ECDn lo\u1EA1i chi ph\xED.");
  const amt = Math.round(toNum(p.Amount));
  if (!(amt > 0))
    throw new AppError("Nh\u1EADp s\u1ED1 ti\u1EC1n chi.");
  const payDate = needDate(p.PayDate, "ng\xE0y chi");
  const period = p.Period ? needPeriod(p.Period) : payDate.slice(0, 7);
  const rec = { BlockID: blockId, Category: String(p.Category), Amount: amt, PayDate: payDate, Period: period, Note: String(p.Note || "").trim() };
  let id = p.ExpenseID;
  if (id) {
    const cur = await findBy(q3, "expenses", "ExpenseID", id);
    if (!cur)
      throw new AppError("Kh\xF4ng t\xECm th\u1EA5y chi ph\xED.");
    requirePerm(user, "EXPENSE_ADD", cur.BlockID);
    await update(q3, "expenses", "ExpenseID", id, rec, user);
  } else {
    id = await nextId(q3, "CP");
    await insert(q3, "expenses", Object.assign({ ExpenseID: id }, rec), user);
  }
  await audit(q3, user, p.ExpenseID ? "UPDATE" : "CREATE", "Expense", id, rec);
  return { id, list: await expenseList(q3, user, { blockId: p.listBlock || "", period: p.listPeriod || period }) };
}
__name(saveExpense, "saveExpense");
async function deleteExpense(q3, user, p) {
  const e = p.ExpenseID ? await findBy(q3, "expenses", "ExpenseID", p.ExpenseID) : null;
  if (!e)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y chi ph\xED.");
  requirePerm(user, "EXPENSE_DELETE", e.BlockID);
  await q3(`UPDATE "files" SET "doc_type" = 'DEL:' || "doc_type", "updated_at" = now(), "updated_by" = $2
           WHERE "entity_type" = 'EXPENSE' AND "entity_id" = $1 AND "doc_type" NOT LIKE 'DEL:%'`, [e.ExpenseID, user.username]);
  await q3('DELETE FROM "expenses" WHERE "expense_id" = $1', [e.ExpenseID]);
  await audit(q3, user, "DELETE", "Expense", e.ExpenseID, e);
  return expenseList(q3, user, { blockId: p.listBlock || "", period: p.listPeriod || perStr(e.Period) });
}
__name(deleteExpense, "deleteExpense");
var REPORT_ITEM_GROUP = { RENT: "Ti\u1EC1n ph\xF2ng", METER_ELEC: "Ti\u1EC1n \u0111i\u1EC7n", ELEC_EVN: "Ti\u1EC1n \u0111i\u1EC7n", METER_WATER: "Ti\u1EC1n n\u01B0\u1EDBc", WATER_BILL: "Ti\u1EC1n n\u01B0\u1EDBc" };
async function reportYear(q3, user, p) {
  const year = Number(p.year) || Number(todayVN().slice(0, 4));
  if (!(year >= 2e3 && year <= 2100))
    throw new AppError("N\u0103m kh\xF4ng h\u1EE3p l\u1EC7.");
  const blockId = String(p.blockId || "");
  if (blockId && !canSeeBlock(user, blockId))
    throw new AppError("B\u1EA1n kh\xF4ng \u0111\u01B0\u1EE3c giao qu\u1EA3n l\xFD d\xE3y " + blockId + ".");
  const inBlock = /* @__PURE__ */ __name((b3) => (!blockId || b3 === blockId) && canSeeBlock(user, b3), "inBlock");
  const ys2 = String(year), mIdx = /* @__PURE__ */ __name((per) => {
    const s = String(per || "");
    return s.slice(0, 4) === ys2 ? Number(s.slice(5, 7)) - 1 : -1;
  }, "mIdx");
  const zeros = /* @__PURE__ */ __name(() => [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "zeros");
  const add = /* @__PURE__ */ __name((o, k, i, v2) => {
    (o[k] = o[k] || zeros())[i] += v2;
  }, "add");
  const months = [];
  for (let i = 0; i < 12; i++)
    months.push({ period: ys2 + "-" + String(i + 1).padStart(2, "0"), revenue: 0, collected: 0, expense: 0, invoices: 0 });
  const [invs, lines, pays, exps, debts] = await Promise.all([
    all(q3, "invoices"),
    all(q3, "invoice_lines", `"invoice_id" IN (SELECT "invoice_id" FROM "invoices" WHERE "period" LIKE $1)`, [ys2 + "-%"], '"invoice_id", "line_no"'),
    all(q3, "payments", `to_char("pay_date", 'YYYY') = $1`, [ys2]),
    all(q3, "expenses", `"period" LIKE $1`, [ys2 + "-%"]),
    reportDebts(q3, user, blockId)
  ]);
  const invInfo = {}, items = {};
  invs.forEach((v2) => {
    invInfo[v2.InvoiceID] = v2;
    if (v2.Status === "NHAP" || v2.Status === "HUY" || !inBlock(v2.BlockID))
      return;
    const m = mIdx(perStr(v2.Period));
    if (m < 0)
      return;
    months[m].revenue += toNum(v2.Total);
    months[m].invoices++;
    if (toNum(v2.Discount))
      add(items, "Gi\u1EA3m tr\u1EEB", m, -toNum(v2.Discount));
  });
  lines.forEach((l) => {
    const v2 = invInfo[l.InvoiceID];
    if (!v2 || v2.Status === "NHAP" || v2.Status === "HUY" || !inBlock(v2.BlockID))
      return;
    const m = mIdx(perStr(v2.Period));
    if (m < 0)
      return;
    const g = REPORT_ITEM_GROUP[l.CalcType] || (l.CalcType === "KHAC" ? "Kho\u1EA3n kh\xE1c" : String(l.Description || "Kho\u1EA3n kh\xE1c").trim());
    add(items, g, m, toNum(l.Amount));
  });
  pays.forEach((x2) => {
    const v2 = invInfo[x2.InvoiceID];
    if (!v2 || !inBlock(v2.BlockID) || !x2.PayDate)
      return;
    const m = mIdx(x2.PayDate.slice(0, 7));
    if (m >= 0)
      months[m].collected += toNum(x2.Amount);
  });
  const cats = {};
  exps.forEach((e) => {
    if (!inBlock(e.BlockID))
      return;
    const m = mIdx(perStr(e.Period));
    if (m < 0)
      return;
    months[m].expense += toNum(e.Amount);
    add(cats, String(e.Category || "KHAC"), m, toNum(e.Amount));
  });
  months.forEach((x2) => {
    x2.net = x2.revenue - x2.expense;
  });
  const order = ["Ti\u1EC1n ph\xF2ng", "Ti\u1EC1n \u0111i\u1EC7n", "Ti\u1EC1n n\u01B0\u1EDBc"];
  const rows = /* @__PURE__ */ __name((o) => Object.keys(o).filter((k) => o[k].some((v2) => v2)).map((k) => ({ key: k, months: o[k], total: o[k].reduce((s, v2) => s + v2, 0) })).sort((a2, b3) => {
    const ia = order.indexOf(a2.key), ib = order.indexOf(b3.key);
    if (a2.key === "Gi\u1EA3m tr\u1EEB")
      return 1;
    if (b3.key === "Gi\u1EA3m tr\u1EEB")
      return -1;
    if (ia >= 0 || ib >= 0)
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    return b3.total - a2.total;
  }), "rows");
  const sum = /* @__PURE__ */ __name((k) => months.reduce((s, x2) => s + x2[k], 0), "sum");
  const years = /* @__PURE__ */ new Set([Number(todayVN().slice(0, 4)), year]);
  invs.forEach((v2) => {
    const y2 = Number(perStr(v2.Period).slice(0, 4));
    if (y2 >= 2e3)
      years.add(y2);
  });
  return {
    year,
    blockId,
    months,
    items: rows(items),
    categories: rows(cats),
    totals: { revenue: sum("revenue"), collected: sum("collected"), expense: sum("expense"), net: sum("revenue") - sum("expense") },
    debts,
    years: [...years].sort((a2, b3) => b3 - a2)
  };
}
__name(reportYear, "reportYear");
async function reportDebts(q3, user, blockId) {
  const [cfg, invs, contracts, tenants] = await Promise.all([
    getConfig(q3),
    all(q3, "invoices", '"status" = ANY($1) AND "balance" > 0', [INV_OPEN2], '"period", "invoice_id"'),
    all(q3, "contracts"),
    all(q3, "tenants")
  ]);
  const rooms = {};
  cfg.Rooms.forEach((r) => {
    rooms[r.RoomID] = r;
  });
  const cs2 = {};
  contracts.forEach((c) => {
    cs2[c.ContractID] = c;
  });
  const tn = {};
  tenants.forEach((t) => {
    tn[t.TenantID] = t;
  });
  const today = todayVN(), dayNo3 = /* @__PURE__ */ __name((d2) => Date.parse(d2 + "T00:00:00Z") / 864e5, "dayNo"), by = {};
  invs.forEach((v2) => {
    if (blockId && v2.BlockID !== blockId || !canSeeBlock(user, v2.BlockID))
      return;
    let r = by[v2.RoomID];
    if (!r) {
      const c = cs2[v2.ContractID] || {}, t = tn[c.MainTenantID] || {};
      r = by[v2.RoomID] = {
        RoomID: v2.RoomID,
        RoomNo: (rooms[v2.RoomID] || {}).RoomNo || v2.RoomID,
        BlockID: v2.BlockID,
        TenantName: t.FullName || "",
        TenantPhone: t.Phone || "",
        balance: 0,
        count: 0,
        periods: [],
        overdueDays: 0
      };
    }
    r.balance += toNum(v2.Balance);
    r.count++;
    r.periods.push(perStr(v2.Period));
    if (v2.DueDate && v2.DueDate < today)
      r.overdueDays = Math.max(r.overdueDays, Math.round(dayNo3(today) - dayNo3(v2.DueDate)));
  });
  return Object.values(by).map((r) => {
    r.periods.sort();
    return r;
  }).sort((a2, b3) => b3.balance - a2.balance);
}
__name(reportDebts, "reportDebts");

// worker/src/alerts.js
var INV_OPEN3 = ["DA_PHAT_HANH", "TRA_MOT_PHAN"];
var bool4 = /* @__PURE__ */ __name((v2) => v2 === true || String(v2).toUpperCase() === "TRUE" || v2 === 1 || v2 === "1", "bool");
var dayNo2 = /* @__PURE__ */ __name((d2) => Date.parse(String(d2).slice(0, 10) + "T00:00:00Z") / 864e5, "dayNo");
var dmy2 = /* @__PURE__ */ __name((d2) => d2.slice(8, 10) + "/" + d2.slice(5, 7) + "/" + d2.slice(0, 4), "dmy");
var dm2 = /* @__PURE__ */ __name((d2) => d2.slice(8, 10) + "/" + d2.slice(5, 7), "dm");
var perLabel2 = /* @__PURE__ */ __name((p) => {
  const a2 = perStr(p).split("-");
  return a2[1] + "/" + a2[0];
}, "perLabel");
var vnd2 = /* @__PURE__ */ __name((n) => Math.round(toNum(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " \u0111", "vnd");
function shiftPer(p, n) {
  const [y2, m] = p.split("-").map(Number), d2 = new Date(Date.UTC(y2, m - 1 + n, 1));
  return d2.getUTCFullYear() + "-" + String(d2.getUTCMonth() + 1).padStart(2, "0");
}
__name(shiftPer, "shiftPer");
function addDays2(d2, n) {
  return new Date((dayNo2(d2) + n) * 864e5).toISOString().slice(0, 10);
}
__name(addDays2, "addDays");
var labelOfList = /* @__PURE__ */ __name((cfg, name, value) => {
  const l = cfg.Lists.find((x2) => x2.ListName === name && String(x2.Value) === String(value));
  return l ? l.Label : value;
}, "labelOfList");
function invoiceBase(cfg, c, p, rc) {
  const r = periodRange(p), room = cfg.Rooms.find((x2) => x2.RoomID === c.RoomID);
  const base = rc.REMIND_BASE === "BILLING_DAY" ? p + "-" + String(Math.min(Math.max(1, toNum(cfg.settings.BILLING_DAY) || 5), r.days)).padStart(2, "0") : payDayOf(cfg, room, p, rc);
  const out = c.Status === "DA_TRA" ? c.MoveOutDate : null;
  if (out && out <= r.end)
    return out;
  const s = c.StartDate;
  if (s && s > base && s >= r.start)
    return null;
  return base;
}
__name(invoiceBase, "invoiceBase");
async function alerts(q3, user, p) {
  const D = await load(q3);
  const cfg = D.cfg, rc = remindCfg(cfg.settings);
  const today = p && parseDate(p.today) || todayVN();
  const days = /* @__PURE__ */ __name((d2) => d2 ? dayNo2(d2) - dayNo2(today) : null, "days");
  const roomBlock = {}, roomNo = {};
  cfg.Rooms.forEach((r) => {
    roomBlock[r.RoomID] = r.BlockID;
    roomNo[r.RoomID] = r.RoomNo;
  });
  const mine = /* @__PURE__ */ __name((roomId, blockId) => canSeeBlock(user, blockId || roomBlock[roomId]), "mine");
  const label = /* @__PURE__ */ __name((roomId) => "P." + (roomNo[roomId] || roomId), "label");
  const out = [];
  const push = /* @__PURE__ */ __name((level, icon, title, items, link) => {
    if (items.length)
      out.push({ level, icon, title, items, link });
  }, "push");
  let contracts = [];
  if (user.perms.TENANT_VIEW || user.perms.RESIDENCE_EDIT || user.perms.INVOICE_EDIT) {
    contracts = D.contracts.filter((c) => !c.MoveOutDate && !["DA_TRA", "HUY", "KET_THUC"].includes(String(c.Status)) && mine(c.RoomID, c.BlockID));
  }
  if (user.perms.TENANT_VIEW) {
    const over = [], soon = [];
    contracts.forEach((c) => {
      const n = days(c.EndDate);
      if (n === null)
        return;
      if (n < 0)
        over.push(label(c.RoomID) + ": h\u1EBFt h\u1EA1n " + dmy2(c.EndDate) + " (" + -n + " ng\xE0y)");
      else if (n <= rc.REMIND_CONTRACT_END)
        soon.push(label(c.RoomID) + ": h\u1EBFt h\u1EA1n " + dmy2(c.EndDate) + " (c\xF2n " + n + " ng\xE0y)");
    });
    push("danger", "file-earmark-x", "H\u1EE3p \u0111\u1ED3ng \u0111\xE3 h\u1EBFt h\u1EA1n", over, "tenants");
    push("warning", "hourglass-split", "H\u1EE3p \u0111\u1ED3ng s\u1EAFp h\u1EBFt h\u1EA1n (" + rc.REMIND_CONTRACT_END + " ng\xE0y)", soon, "tenants");
  }
  if (user.perms.RESIDENCE_EDIT) {
    const allC = {};
    D.contracts.forEach((c) => {
      allC[c.ContractID] = c.RoomID;
    });
    const tName = {};
    D.tenants.forEach((t) => {
      tName[t.TenantID] = t.FullName;
    });
    const pend = [], exp = [];
    (await all(q3, "residence", "", [], '"res_id"')).forEach((r) => {
      if (bool4(r.Done))
        return;
      const room = allC[r.ContractID];
      if (room && !mine(room))
        return;
      const who = (room ? label(room) : r.ContractID) + (r.TenantID ? " \xB7 " + (tName[r.TenantID] || r.TenantID) : "");
      const n = days(r.ExpiryDate);
      if (n !== null && n <= rc.REMIND_RESIDENCE)
        exp.push(who + ": " + (n < 0 ? "\u0111\xE3 h\u1EBFt h\u1EA1n " : "h\u1EBFt h\u1EA1n ") + dmy2(r.ExpiryDate));
      else if (["CHUA_NOP", "THIEU", "CAN_XOA", "HET_HAN"].includes(String(r.Status))) {
        pend.push(who + ": " + labelOfList(cfg, "ResidenceStatus", r.Status) + (r.MissingDocs ? " (" + r.MissingDocs + ")" : ""));
      }
    });
    push("danger", "shield-exclamation", "T\u1EA1m tr\xFA h\u1EBFt h\u1EA1n / s\u1EAFp h\u1EBFt h\u1EA1n", exp, "residence");
    push("warning", "card-checklist", "T\u1EA1m tr\xFA ch\u01B0a x\u1EED l\xFD xong", pend, "residence");
  }
  if (user.perms.TENANT_EDIT) {
    try {
      await sweepIntake(q3, user);
      const items = (await all(q3, "intake", `"status" = 'CHO_DUYET'`, [], '"intake_id"')).filter((r) => canSeeBlock(user, r.BlockID)).map((r) => {
        let n = 1;
        try {
          const d2 = JSON.parse(r.Data || "{}");
          n = Array.isArray(d2.people) ? d2.people.length : 1;
        } catch (e) {
          n = 1;
        }
        return label(r.RoomID) + ": " + r.FullName + (n > 1 ? " (+" + (n - 1) + " ng\u01B0\u1EDDi)" : "") + (r.Phone ? " \xB7 " + r.Phone : "");
      });
      push("warning", "person-vcard", "Kh\xE1ch \u0111\u0103ng k\xFD online ch\u1EDD duy\u1EC7t", items, "tenants/intake");
    } catch (e) {
      console.warn("intakeAlerts", e && e.message);
    }
  }
  billingAlerts(user, D, today, rc, push, mine, label);
  return out;
}
__name(alerts, "alerts");
function billingAlerts(user, D, today, rc, push, mine, label) {
  const cfg = D.cfg;
  const cur = today.slice(0, 7), periods = [shiftPer(cur, -1), cur];
  const days = /* @__PURE__ */ __name((a2, b3) => dayNo2(a2) - dayNo2(b3), "days");
  if (user.perms.METER_EDIT || user.perms.INVOICE_EDIT) {
    const sent = {}, draft = {};
    D.invoices.forEach((v2) => {
      const k = v2.ContractID + "|" + perStr(v2.Period);
      if (v2.Status === "NHAP")
        draft[k] = true;
      else if (v2.Status !== "HUY")
        sent[k] = true;
    });
    const meterLate = [], meterSoon = [], invLate = [], invSoon = [];
    const horizon = addDays2(today, 90);
    periods.forEach((p) => {
      const range = periodRange(p);
      contractsInPeriod(D, "", p).forEach((c) => {
        if (!mine(c.RoomID, c.BlockID))
          return;
        const k = c.ContractID + "|" + p;
        if (sent[k])
          return;
        const base = invoiceBase(cfg, c, p, rc);
        if (!base || base > horizon)
          return;
        const room = cfg.Rooms.find((x2) => x2.RoomID === c.RoomID);
        const modes = room ? meterModes(effectiveFees(cfg.Fees, room, range.end)) : {};
        const needMeter = (modes.elec || modes.water) && !meterOf(D, c.RoomID, p) && !(c.Status === "DA_TRA" && handoverOf(D, c.ContractID, "TRA"));
        const tag = label(c.RoomID) + " th\xE1ng " + perLabel2(p);
        const n = days(base, today);
        if (needMeter && user.perms.METER_EDIT) {
          if (n < 0)
            meterLate.push(tag + ": tr\u1EC5 " + -n + " ng\xE0y (m\u1ED1c " + dm2(base) + ")");
          else if (n <= rc.REMIND_METER_BEFORE)
            meterSoon.push(tag + ": " + (n ? "c\xF2n " + n + " ng\xE0y" : "h\xF4m nay") + " (m\u1ED1c " + dm2(base) + ")");
        }
        if (user.perms.INVOICE_EDIT) {
          const st = draft[k] ? " \u2013 c\xF3 nh\xE1p, ch\u01B0a ph\xE1t h\xE0nh" : "";
          if (n < 0)
            invLate.push(tag + ": tr\u1EC5 " + -n + " ng\xE0y" + st);
          else if (n <= rc.REMIND_INVOICE_BEFORE)
            invSoon.push(tag + ": " + (n ? "h\u1EA1n g\u1EEDi " + dm2(base) + " (c\xF2n " + n + " ng\xE0y)" : "h\u1EA1n g\u1EEDi h\xF4m nay") + st);
        }
      });
    });
    push("danger", "lightning-charge", "Qu\xE1 h\u1EA1n ch\u1ED1t \u0111i\u1EC7n n\u01B0\u1EDBc", meterLate, "meters");
    push("warning", "lightning-charge", "S\u1EAFp \u0111\u1EBFn h\u1EA1n ch\u1ED1t \u0111i\u1EC7n n\u01B0\u1EDBc", meterSoon, "meters");
    push("danger", "send-exclamation", "Qu\xE1 h\u1EA1n g\u1EEDi ho\xE1 \u0111\u01A1n", invLate, "invoices");
    push("warning", "send", "S\u1EAFp \u0111\u1EBFn h\u1EA1n g\u1EEDi ho\xE1 \u0111\u01A1n", invSoon, "invoices");
  }
  if (user.perms.INVOICE_EDIT) {
    const payLate = [], paySoon = [];
    let sum = 0;
    D.invoices.forEach((v2) => {
      if (!INV_OPEN3.includes(String(v2.Status)) || !(toNum(v2.Balance) > 0) || !mine(v2.RoomID, v2.BlockID) || !v2.DueDate)
        return;
      const n = days(v2.DueDate, today), tag = label(v2.RoomID) + " th\xE1ng " + perLabel2(v2.Period) + ": " + vnd2(v2.Balance);
      if (-n > rc.REMIND_PAY_AFTER) {
        sum += toNum(v2.Balance);
        payLate.push(tag + " (tr\u1EC5 " + -n + " ng\xE0y)");
      } else if (n >= 0 && n <= rc.REMIND_PAY_BEFORE)
        paySoon.push(tag + " (" + (n ? "h\u1EA1n " + dm2(v2.DueDate) : "h\u1EA1n h\xF4m nay") + ")");
    });
    if (payLate.length)
      payLate.unshift("T\u1ED5ng: " + vnd2(sum));
    push("danger", "cash-coin", "Qu\xE1 h\u1EA1n thu ti\u1EC1n", payLate, "invoices");
    push("warning", "alarm", "S\u1EAFp \u0111\u1EBFn h\u1EA1n thu ti\u1EC1n", paySoon, "invoices");
    const drafts = D.invoices.filter((v2) => v2.Status === "NHAP" && mine(v2.RoomID, v2.BlockID)).map((v2) => label(v2.RoomID) + " th\xE1ng " + perLabel2(v2.Period) + ": " + vnd2(v2.Total));
    push("info", "receipt", "Ho\xE1 \u0111\u01A1n nh\xE1p ch\u01B0a ph\xE1t h\xE0nh", drafts, "invoices");
  }
}
__name(billingAlerts, "billingAlerts");

// worker/src/print.js
var INV_OPEN4 = ["DA_PHAT_HANH", "TRA_MOT_PHAN"];
var bool5 = /* @__PURE__ */ __name((v2) => v2 === true || String(v2).toUpperCase() === "TRUE" || v2 === 1 || v2 === "1", "bool");
var pad23 = /* @__PURE__ */ __name((v2) => {
  const t = String(v2 == null ? "" : v2).trim();
  return /^\d$/.test(t) ? "0" + t : t;
}, "pad2");
var vnd3 = /* @__PURE__ */ __name((n) => Math.round(toNum(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " \u0111", "vnd");
var dmy3 = /* @__PURE__ */ __name((d2) => d2 ? String(d2).slice(8, 10) + "/" + String(d2).slice(5, 7) + "/" + String(d2).slice(0, 4) : "", "dmy");
var perLabel3 = /* @__PURE__ */ __name((p) => {
  const a2 = perStr(p).split("-");
  return a2[1] + "/" + a2[0];
}, "perLabel");
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
__name(esc, "esc");
function fmtPhone(p) {
  const s = String(p == null ? "" : p).trim();
  let d2 = s.replace(/\D/g, "");
  if (/^\d{9}$/.test(d2) && s === d2)
    d2 = "0" + d2;
  return d2.length === 10 ? d2.slice(0, 4) + "." + d2.slice(4, 7) + "." + d2.slice(7) : s;
}
__name(fmtPhone, "fmtPhone");
function b64(buf) {
  const bytes = new Uint8Array(buf);
  let s = "";
  for (let i = 0; i < bytes.length; i += 32768)
    s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
  return btoa(s);
}
__name(b64, "b64");
async function imageDataUrl(q3, env, id, thumb) {
  if (!id || !env.FILES || !env.FILES.get)
    return "";
  const r = (await q3(`SELECT "r2_key", "thumb_key", "mime_type" FROM "files" WHERE ("file_id" = $1 OR "drive_file_id" = $1) AND "r2_key" IS NOT NULL
                       AND "doc_type" NOT LIKE 'DEL:%' LIMIT 1`, [id]))[0];
  if (!r)
    return "";
  const key = thumb && r.thumb_key ? r.thumb_key : r.r2_key;
  const o = await env.FILES.get(key);
  if (!o)
    return "";
  const buf = await o.arrayBuffer();
  if (buf.byteLength > 3 * 1024 * 1024)
    return "";
  const type = o.httpMetadata && o.httpMetadata.contentType || r.mime_type || "image/webp";
  return "data:" + type + ";base64," + b64(buf);
}
__name(imageDataUrl, "imageDataUrl");
async function vietQr(block, amount, info) {
  if (!block.BankBin || !block.BankAccountNo)
    return "";
  const url2 = "https://img.vietqr.io/image/" + encodeURIComponent(block.BankBin) + "-" + encodeURIComponent(block.BankAccountNo) + "-compact.png?amount=" + Math.round(amount) + "&addInfo=" + encodeURIComponent(info) + "&accountName=" + encodeURIComponent(block.BankAccountName || "");
  try {
    const res = await fetch(url2);
    if (!res.ok)
      return "";
    return "data:" + (res.headers.get("Content-Type") || "image/png") + ";base64," + b64(await res.arrayBuffer());
  } catch (e) {
    return "";
  }
}
__name(vietQr, "vietQr");
function renderInvoiceHtml(inv, lines, block, room, tenantName2, img) {
  const period = String(inv.Period).split("-");
  const rows = lines.map((l, i) => {
    const meter = l.CalcType === "METER_ELEC" || l.CalcType === "METER_WATER";
    const qty = meter ? String(l.Qty).replace(".", ",") : pad23(String(l.Qty).replace(".", ","));
    return '<tr><td class="c">' + pad23(i + 1) + "</td><td>" + esc(l.Description) + '</td><td class="r">' + esc(qty) + '</td><td class="r">' + vnd3(l.UnitPrice) + '</td><td class="r">' + vnd3(l.Amount) + "</td></tr>";
  }).join("");
  const debts = inv.prevDebt || [];
  const debtHtml = debts.length ? '<div class="debt"><b>Nh\u1EAFc n\u1EE3 k\u1EF3 tr\u01B0\u1EDBc</b> (ch\u01B0a c\u1ED9ng v\xE0o ho\xE1 \u0111\u01A1n n\xE0y): ' + debts.map((d2) => "th\xE1ng " + esc(d2.period) + " c\xF2n " + vnd3(d2.balance) + " (" + esc(d2.id) + ")").join("; ") + "</div>" : "";
  const contacts = [
    block.Contact1Name && block.Contact1Name + " " + fmtPhone(block.Contact1Phone),
    block.Contact2Name && block.Contact2Name + " " + fmtPhone(block.Contact2Phone)
  ].filter(Boolean).join(" \xB7 ");
  return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Ho\xE1 \u0111\u01A1n ' + esc(inv.InvoiceID) + '</title><style>@page{size:A4;margin:14mm}body{font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#1f2933;margin:0;background:#fff}.page{position:relative;max-width:182mm;margin:0 auto;padding:4mm 0;background:#fff}.wm{position:absolute;top:8mm;left:6mm;width:170mm;height:240mm;overflow:hidden;z-index:0}.wm img{width:170mm;height:240mm}.wrap{position:relative;z-index:1}.hd{border-bottom:3px solid #0f4c5c;padding-bottom:8px;margin-bottom:12px}.hd table{width:100%}.logo{width:64px;height:64px;object-fit:contain}.brand{font-size:18px;font-weight:bold;color:#0f4c5c}.muted{color:#5f6b7a}h1{text-align:center;color:#0f4c5c;font-size:20px;margin:10px 0 2px}.sub{text-align:center;margin-bottom:12px}table.info{width:100%;margin-bottom:10px}table.info td{padding:2px 0}table.ln{width:100%;border-collapse:collapse}table.ln th{background:#0f4c5c;color:#fff;padding:6px;font-size:11px}table.ln td{border-bottom:1px solid #dde3e8;padding:6px}.r{text-align:right}.c{text-align:center}.tot td{font-weight:bold;font-size:14px;border-top:2px solid #0f4c5c}.pay{margin-top:14px;width:100%}.pay td{vertical-align:top}.qr{width:150px}.note{margin-top:12px;font-size:11px;color:#5f6b7a}.debt{margin-top:12px;padding:8px 10px;border:1px solid #f0b429;background:#fffbea;font-size:11.5px}.bill{page-break-before:always;position:relative;z-index:1}.bill img{max-width:100%;max-height:250mm}</style></head><body><div class="page" data-page="1">' + (img.wm ? '<div class="wm"><img src="' + img.wm + '"></div>' : "") + '<div class="wrap"><div class="hd"><table><tr>' + (img.logo ? '<td style="width:72px"><img class="logo" src="' + img.logo + '"></td>' : "") + '<td><div class="brand">' + esc(block.BlockName) + '</div><div class="muted">' + esc(block.Address) + '</div><div class="muted">' + esc(contacts) + '</div></td><td class="r"><b>S\u1ED1: ' + esc(inv.InvoiceID) + '</b><br><span class="muted">Ng\xE0y l\u1EADp: ' + esc(inv.IssueDate) + '</span><br><span class="muted">H\u1EA1n thanh to\xE1n: ' + esc(inv.DueDate) + '</span></td></tr></table></div><h1>HO\xC1 \u0110\u01A0N TI\u1EC0N PH\xD2NG</h1><div class="sub">Th\xE1ng ' + esc(period[1]) + "/" + esc(period[0]) + '</div><table class="info"><tr><td>Ph\xF2ng: <b>' + esc(room.RoomNo) + "</b> (" + esc(room.RoomID) + ')</td><td class="r">Kh\xE1ch thu\xEA: <b>' + esc(tenantName2) + '</b></td></tr></table><table class="ln"><tr><th>#</th><th style="text-align:left">Kho\u1EA3n</th><th class="r">SL</th><th class="r">\u0110\u01A1n gi\xE1</th><th class="r">Th\xE0nh ti\u1EC1n</th></tr>' + rows + (toNum(inv.Discount) ? '<tr><td></td><td colspan="3">C\u1ED9ng</td><td class="r">' + vnd3(inv.SubTotal) + '</td></tr><tr><td></td><td colspan="3">Gi\u1EA3m gi\xE1</td><td class="r">-' + vnd3(inv.Discount) + "</td></tr>" : "") + '<tr class="tot"><td></td><td colspan="3">T\u1ED4NG C\u1ED8NG</td><td class="r">' + vnd3(inv.Total) + "</td></tr>" + (toNum(inv.Paid) ? '<tr><td></td><td colspan="3">\u0110\xE3 thanh to\xE1n</td><td class="r">' + vnd3(inv.Paid) + '</td></tr><tr><td></td><td colspan="3"><b>C\xF2n l\u1EA1i</b></td><td class="r"><b>' + vnd3(inv.Balance) + "</b></td></tr>" : "") + '</table><table class="pay"><tr><td>' + (block.BankAccountNo ? "<b>Chuy\u1EC3n kho\u1EA3n:</b><br>" + esc(block.BankName) + "<br>STK: <b>" + esc(block.BankAccountNo) + "</b><br>Ch\u1EE7 TK: " + esc(block.BankAccountName) + "<br>N\u1ED9i dung: <b>" + esc(inv.InvoiceID) + "</b>" : "") + "</td>" + (img.qr ? '<td class="r"><img class="qr" src="' + img.qr + '"></td>' : "") + "</tr></table>" + debtHtml + (inv.Note ? '<div class="note">Ghi ch\xFA: ' + esc(inv.Note) + "</div>" : "") + '<div class="note">Xin c\u1EA3m \u01A1n qu\xFD kh\xE1ch!</div></div></div>' + (inv.billImages || []).map((b3) => '<div class="page bill" data-page="1"><div class="brand" style="margin-bottom:8px">\u1EA2nh ho\xE1 \u0111\u01A1n ' + esc(b3.label) + " th\xE1ng " + esc(period[1]) + "/" + esc(period[0]) + '</div><img src="' + b3.src + '"></div>').join("") + "</body></html>";
}
__name(renderInvoiceHtml, "renderInvoiceHtml");
async function invoiceImages(q3, env, settings, block, inv) {
  const paid = inv.Status === "DA_THU";
  const [wm, logo, qr] = await Promise.all([
    imageDataUrl(q3, env, settings[paid ? "WATERMARK_PAID_ID" : "WATERMARK_UNPAID_ID"]),
    imageDataUrl(q3, env, settings.LOGO_FILE_ID, true),
    paid ? "" : vietQr(block, inv.Balance, inv.InvoiceID)
  ]);
  return { wm, logo, qr };
}
__name(invoiceImages, "invoiceImages");
async function hmac2(secret, text) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text)));
  return btoa(String.fromCharCode(...sig)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "").slice(0, 22);
}
__name(hmac2, "hmac");
var invoiceSig = /* @__PURE__ */ __name((env, id) => hmac2(env.JWT_SECRET, "invoice-link:" + id), "invoiceSig");
async function invoiceHtml(q3, env, v2) {
  const cfg = await getConfig(q3), period = perStr(v2.Period);
  const room = cfg.Rooms.find((r) => r.RoomID === v2.RoomID) || { RoomID: v2.RoomID, RoomNo: v2.RoomID };
  const block = cfg.Blocks.find((b3) => b3.BlockID === v2.BlockID) || {};
  const c = await findBy(q3, "contracts", "ContractID", v2.ContractID) || {};
  const t = c.MainTenantID ? await findBy(q3, "tenants", "TenantID", c.MainTenantID) : null;
  const [lines, debt, meters] = await Promise.all([
    all(q3, "invoice_lines", '"invoice_id" = $1', [v2.InvoiceID], '"line_no"'),
    all(q3, "invoices", '"contract_id" = $1 AND "invoice_id" <> $2 AND "status" = ANY($3) AND "balance" > 0 AND "period" < $4', [v2.ContractID, v2.InvoiceID, INV_OPEN4, period], '"period"'),
    all(q3, "meters", '"room_id" = $1 AND "period" = $2', [v2.RoomID, period])
  ]);
  const m = meters[0];
  const bills = [];
  if (m && m.ElecBillFileId && lines.some((l) => l.CalcType === "ELEC_EVN"))
    bills.push({ id: m.ElecBillFileId, label: "ti\u1EC1n \u0111i\u1EC7n" });
  if (m && m.WaterBillFileId && lines.some((l) => l.CalcType === "WATER_BILL"))
    bills.push({ id: m.WaterBillFileId, label: "ti\u1EC1n n\u01B0\u1EDBc" });
  const billImages = [];
  for (const b3 of bills) {
    const src = await imageDataUrl(q3, env, b3.id);
    if (src)
      billImages.push({ label: b3.label, src });
  }
  const inv = Object.assign({}, v2, {
    Period: period,
    IssueDate: dmy3(v2.IssueDate),
    DueDate: dmy3(v2.DueDate),
    prevDebt: debt.map((x2) => ({ period: perLabel3(x2.Period), id: x2.InvoiceID, balance: toNum(x2.Balance) })),
    billImages
  });
  const html = renderInvoiceHtml(inv, lines, block, room, t ? t.FullName : "", await invoiceImages(q3, env, cfg.settings, block, inv));
  return { html, block, room, inv };
}
__name(invoiceHtml, "invoiceHtml");
async function invoicePdf(q3, env, user, p, origin) {
  const v2 = p.InvoiceID ? await findBy(q3, "invoices", "InvoiceID", p.InvoiceID) : null;
  if (!v2)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y ho\xE1 \u0111\u01A1n " + p.InvoiceID + ".");
  requirePerm(user, "INVOICE_EDIT", v2.BlockID);
  if (v2.Status === "NHAP" || v2.Status === "HUY")
    throw new AppError(v2.Status === "NHAP" ? "Ph\xE1t h\xE0nh ho\xE1 \u0111\u01A1n tr\u01B0\u1EDBc khi xu\u1EA5t PDF." : "Ho\xE1 \u0111\u01A1n \u0111\xE3 hu\u1EF7.");
  const { html, block, room, inv } = await invoiceHtml(q3, env, v2);
  const url2 = (origin || "") + "/hd/" + encodeURIComponent(v2.InvoiceID) + "/" + await invoiceSig(env, v2.InvoiceID);
  const shareText = [
    (block.BlockName || "") + " \u2013 Ph\xF2ng " + room.RoomNo + ": ho\xE1 \u0111\u01A1n th\xE1ng " + perLabel3(inv.Period),
    "T\u1ED5ng: " + vnd3(v2.Total) + (toNum(v2.Paid) ? " \xB7 \u0110\xE3 tr\u1EA3: " + vnd3(v2.Paid) + " \xB7 C\xF2n l\u1EA1i: " + vnd3(v2.Balance) : ""),
    v2.Status === "DA_THU" ? "\u0110\xE3 thanh to\xE1n \u0111\u1EE7. C\u1EA3m \u01A1n anh/ch\u1ECB!" : "H\u1EA1n thanh to\xE1n: " + inv.DueDate + (block.BankAccountNo ? "\nChuy\u1EC3n kho\u1EA3n " + (block.BankName || "") + " " + block.BankAccountNo + " (" + (block.BankAccountName || "") + "), n\u1ED9i dung: " + v2.InvoiceID : ""),
    "Xem ho\xE1 \u0111\u01A1n: " + url2
  ].join("\n");
  return { html, name: "HOADON_" + v2.RoomID + "_" + v2.InvoiceID + ".pdf", url: url2, shareText, mimeType: "application/pdf" };
}
__name(invoicePdf, "invoicePdf");
async function publicInvoicePage(q3, env, id, sig) {
  const page = /* @__PURE__ */ __name((body, status) => new Response('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Ho\xE1 \u0111\u01A1n</title></head><body style="font-family:Arial,sans-serif;padding:24px;color:#1f2933">' + body + "</body></html>", { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } }), "page");
  if (!id || !sig || sig !== await invoiceSig(env, id))
    return page("Link ho\xE1 \u0111\u01A1n kh\xF4ng \u0111\xFAng.", 404);
  const v2 = await findBy(q3, "invoices", "InvoiceID", id);
  if (!v2 || v2.Status === "NHAP")
    return page("Kh\xF4ng t\xECm th\u1EA5y ho\xE1 \u0111\u01A1n.", 404);
  if (v2.Status === "HUY")
    return page("Ho\xE1 \u0111\u01A1n " + esc(id) + " \u0111\xE3 hu\u1EF7. Vui l\xF2ng li\xEAn h\u1EC7 ch\u1EE7 nh\xE0.", 410);
  return new Response((await invoiceHtml(q3, env, v2)).html, { headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex",
    "Referrer-Policy": "no-referrer"
  } });
}
__name(publicInvoicePage, "publicInvoicePage");
async function demoInvoicePdf(q3, env, user, p) {
  const cfg = await getConfig(q3);
  const room = cfg.Rooms.find((r) => r.RoomID === p.roomId);
  if (!room)
    throw new AppError("Ch\u1ECDn 1 ph\xF2ng \u0111\u1EC3 l\xE0m th\u1EED.");
  requirePerm(user, "INVOICE_EDIT", room.BlockID);
  const block = cfg.Blocks.find((b3) => b3.BlockID === room.BlockID) || {};
  const today = todayVN(), period = today.slice(0, 7);
  const lines = [{ Description: "Ti\u1EC1n ph\xF2ng", Qty: 1, UnitPrice: toNum(room.BaseRent), Amount: toNum(room.BaseRent) }];
  const sample = { METER_ELEC: 85, ELEC_EVN: 85, METER_WATER: 4, PER_PERSON: 2, PER_ROOM: 1 };
  effectiveFees(cfg.Fees, room, today).forEach((f) => {
    if (f.CalcType === "OPTIONAL" || bool5(f.Free))
      return;
    if (f.CalcType === "ELEC_EVN" || f.CalcType === "WATER_BILL") {
      const amt = f.CalcType === "ELEC_EVN" ? 25e4 : 8e4;
      lines.push({ Description: f.FeeName + (f.CalcType === "ELEC_EVN" ? " (theo ho\xE1 \u0111\u01A1n \u0111i\u1EC7n)" : " (theo ho\xE1 \u0111\u01A1n n\u01B0\u1EDBc)"), Qty: 1, UnitPrice: amt, Amount: amt });
      return;
    }
    const n = sample[f.CalcType] || 1;
    lines.push({ Description: f.FeeName + (f.Unit ? " (" + f.Unit + ")" : ""), Qty: n, UnitPrice: toNum(f.UnitPrice), Amount: n * toNum(f.UnitPrice) });
  });
  const total = lines.reduce((s, l) => s + l.Amount, 0);
  const paid = p.status === "DA_THU";
  const id = "INV" + period.replace("-", "").slice(2) + "-" + room.RoomID + "-DEMO";
  const due = new Date(Date.parse(today) + 5 * 864e5).toISOString().slice(0, 10);
  const inv = {
    InvoiceID: id,
    Period: period,
    IssueDate: dmy3(today),
    DueDate: dmy3(due),
    Total: total,
    Paid: paid ? total : 0,
    Balance: paid ? 0 : total,
    Status: p.status,
    Note: "B\u1EA3n l\xE0m th\u1EED: ch\u1EC9 s\u1ED1 \u0111i\u1EC7n n\u01B0\u1EDBc l\xE0 s\u1ED1 gi\u1EA3 \u0111\u1ECBnh."
  };
  const html = renderInvoiceHtml(inv, lines, block, room, "Nguy\u1EC5n V\u0103n A", await invoiceImages(q3, env, cfg.settings, block, inv));
  return { html, name: "HOADON_" + room.RoomID + "_" + id + ".pdf", url: "", mimeType: "application/pdf" };
}
__name(demoInvoicePdf, "demoInvoicePdf");
async function reportPdf(q3, user, p) {
  const d2 = await reportYear(q3, user, p);
  const cfg = await getConfig(q3);
  const bname = d2.blockId ? (cfg.Blocks.find((b3) => b3.BlockID === d2.blockId) || {}).BlockName || d2.blockId : "T\u1EA5t c\u1EA3 d\xE3y";
  const n = /* @__PURE__ */ __name((v2) => Math.round(toNum(v2)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."), "n");
  const sgn = /* @__PURE__ */ __name((v2) => (v2 < 0 ? "\u2212" : "") + n(Math.abs(v2)), "sgn");
  const th = /* @__PURE__ */ __name((s, r) => "<th" + (r ? ' class="r"' : "") + ">" + s + "</th>", "th");
  const head12 = "<tr>" + th("Kho\u1EA3n") + d2.months.map((m) => th("T" + m.period.slice(5), 1)).join("") + th("C\u1EA3 n\u0103m", 1) + "</tr>";
  const grid = /* @__PURE__ */ __name((title, rows, label) => !rows.length ? "" : "<h3>" + title + '</h3><table class="sm">' + head12 + rows.map((r) => "<tr><td>" + esc(label ? label(r.key) : r.key) + "</td>" + r.months.map((v2) => '<td class="r">' + (v2 ? sgn(v2) : "") + "</td>").join("") + '<td class="r b">' + sgn(r.total) + "</td></tr>").join("") + "</table>", "grid");
  const cats = {};
  cfg.Lists.forEach((l) => {
    if (l.ListName === "ExpenseCategory")
      cats[l.Value] = l.Label;
  });
  const today = dmy3(todayVN());
  const html = '<!doctype html><html><head><meta charset="utf-8"><style>@page{size:A4 landscape;margin:12mm}body{font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#1f2933;margin:0;background:#fff}.page{padding:2mm}h1{font-size:18px;margin:0 0 2px}h3{font-size:13px;margin:16px 0 6px}.muted{color:#6b7280}table{border-collapse:collapse;width:100%}th,td{border:1px solid #d1d5db;padding:4px 6px}th{background:#f3f4f6;text-align:left}.r{text-align:right}.b{font-weight:bold}table.sm td,table.sm th{font-size:9.5px;padding:3px 4px}.kpi td{border:none;padding:4px 12px 4px 0}.kpi b{font-size:15px}.neg{color:#b91c1c}</style></head><body><div class="page" data-page="1"><h1>B\xE1o c\xE1o n\u0103m ' + d2.year + " \xB7 " + esc(bname) + '</h1><div class="muted">L\u1EADp ng\xE0y ' + today + '. Doanh thu theo ho\xE1 \u0111\u01A1n \u0111\xE3 ph\xE1t h\xE0nh c\u1EE7a k\u1EF3; \u0111\xE3 thu theo ng\xE0y kh\xE1ch tr\u1EA3; l\xE3i r\xF2ng = doanh thu \u2212 chi ph\xED.</div><table class="kpi" style="width:auto;margin-top:10px"><tr><td>Doanh thu<br><b>' + n(d2.totals.revenue) + " \u0111</b></td><td>\u0110\xE3 thu<br><b>" + n(d2.totals.collected) + " \u0111</b></td><td>Chi ph\xED<br><b>" + n(d2.totals.expense) + ' \u0111</b></td><td>L\xE3i r\xF2ng<br><b class="' + (d2.totals.net < 0 ? "neg" : "") + '">' + sgn(d2.totals.net) + " \u0111</b></td></tr></table><h3>Theo th\xE1ng</h3><table><tr>" + th("Th\xE1ng") + th("Doanh thu", 1) + th("\u0110\xE3 thu", 1) + th("Chi ph\xED", 1) + th("L\xE3i r\xF2ng", 1) + "</tr>" + d2.months.map((m) => "<tr><td>" + m.period.slice(5) + "/" + m.period.slice(0, 4) + '</td><td class="r">' + n(m.revenue) + '</td><td class="r">' + n(m.collected) + '</td><td class="r">' + n(m.expense) + '</td><td class="r' + (m.net < 0 ? " neg" : "") + '">' + sgn(m.net) + "</td></tr>").join("") + '<tr class="b"><td>C\u1EA3 n\u0103m</td><td class="r">' + n(d2.totals.revenue) + '</td><td class="r">' + n(d2.totals.collected) + '</td><td class="r">' + n(d2.totals.expense) + '</td><td class="r">' + sgn(d2.totals.net) + "</td></tr></table>" + grid("Doanh thu theo kho\u1EA3n", d2.items) + grid("Chi ph\xED theo lo\u1EA1i", d2.categories, (k) => cats[k] || k) + "<h3>C\xF4ng n\u1EE3 theo ph\xF2ng (\u0111\u1EBFn " + today + ")</h3>" + (d2.debts.length ? "<table><tr>" + th("Ph\xF2ng") + th("Kh\xE1ch") + th("K\u1EF3 c\xF2n n\u1EE3") + th("Tr\u1EC5 h\u1EA1n", 1) + th("C\xF2n n\u1EE3", 1) + "</tr>" + d2.debts.map((r) => "<tr><td>" + esc(r.BlockID + " \xB7 " + r.RoomNo) + "</td><td>" + esc(r.TenantName) + "</td><td>" + r.periods.map((x2) => x2.slice(5) + "/" + x2.slice(0, 4)).join(", ") + '</td><td class="r">' + (r.overdueDays ? r.overdueDays + " ng\xE0y" : "") + '</td><td class="r b">' + n(r.balance) + "</td></tr>").join("") + "</table>" : '<div class="muted">Kh\xF4ng c\xF3 ph\xF2ng n\xE0o c\xF2n n\u1EE3.</div>') + "</div></body></html>";
  return { html, landscape: true, name: "BaoCao_" + d2.year + (d2.blockId ? "_" + d2.blockId : "") + ".pdf", mimeType: "application/pdf" };
}
__name(reportPdf, "reportPdf");

// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = /* @__PURE__ */ __name(function(eb, start) {
  var b3 = new u16(31);
  for (var i = 0; i < 31; ++i) {
    b3[i] = start += 1 << eb[i - 1];
  }
  var r = new i32(b3[30]);
  for (var i = 1; i < 30; ++i) {
    for (var j = b3[i]; j < b3[i + 1]; ++j) {
      r[j] = j - b3[i] << 5 | i;
    }
  }
  return { b: b3, r };
}, "freb");
var _a2 = freb(fleb, 2);
var fl = _a2.b;
var revfl = _a2.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x2 = (i & 43690) >> 1 | (i & 21845) << 1;
  x2 = (x2 & 52428) >> 2 | (x2 & 13107) << 2;
  x2 = (x2 & 61680) >> 4 | (x2 & 3855) << 4;
  rev[i] = ((x2 & 65280) >> 8 | (x2 & 255) << 8) >> 1;
}
var x2;
var i;
var hMap = /* @__PURE__ */ __name(function(cd, mb, r) {
  var s = cd.length;
  var i = 0;
  var l = new u16(mb);
  for (; i < s; ++i) {
    if (cd[i])
      ++l[cd[i] - 1];
  }
  var le = new u16(mb);
  for (i = 1; i < mb; ++i) {
    le[i] = le[i - 1] + l[i - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i = 0; i < s; ++i) {
      if (cd[i]) {
        var sv = i << 4 | cd[i];
        var r_1 = mb - cd[i];
        var v2 = le[cd[i] - 1]++ << r_1;
        for (var m = v2 | (1 << r_1) - 1; v2 <= m; ++v2) {
          co[rev[v2] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i = 0; i < s; ++i) {
      if (cd[i]) {
        co[i] = rev[le[cd[i] - 1]++] >> 15 - cd[i];
      }
    }
  }
  return co;
}, "hMap");
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = /* @__PURE__ */ __name(function(a2) {
  var m = a2[0];
  for (var i = 1; i < a2.length; ++i) {
    if (a2[i] > m)
      m = a2[i];
  }
  return m;
}, "max");
var bits = /* @__PURE__ */ __name(function(d2, p, m) {
  var o = p / 8 | 0;
  return (d2[o] | d2[o + 1] << 8) >> (p & 7) & m;
}, "bits");
var bits16 = /* @__PURE__ */ __name(function(d2, p) {
  var o = p / 8 | 0;
  return (d2[o] | d2[o + 1] << 8 | d2[o + 2] << 16) >> (p & 7);
}, "bits16");
var shft = /* @__PURE__ */ __name(function(p) {
  return (p + 7) / 8 | 0;
}, "shft");
var slc = /* @__PURE__ */ __name(function(v2, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v2.length)
    e = v2.length;
  return new u8(v2.subarray(s, e));
}, "slc");
var ec2 = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
];
var err = /* @__PURE__ */ __name(function(ind, msg, nt2) {
  var e = new Error(msg || ec2[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt2)
    throw e;
  return e;
}, "err");
var inflt = /* @__PURE__ */ __name(function(dat, st, buf, dict) {
  var sl = dat.length, dl2 = dict ? dict.length : 0;
  if (!sl || st.f && !st.l)
    return buf || new u8(0);
  var noBuf = !buf;
  var resize = noBuf || st.i != 2;
  var noSt = st.i;
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = /* @__PURE__ */ __name(function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  }, "cbuf");
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm3 = st.d, lbt = st.m, dbt = st.n;
  var tbts = sl * 8;
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, t), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm3 = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i = 0; i < hcLen; ++i) {
          clt[clim[i]] = bits(dat, pos + i * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i = 0; i < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt2 = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt2);
        lm = hMap(lt, lbt, 1);
        dm3 = hMap(dt2, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i = sym - 257, b3 = fleb[i];
          add = bits(dat, pos, (1 << b3) - 1) + fl[i];
          pos += b3;
        }
        var d2 = dm3[bits16(dat, pos) & dms], dsym = d2 >> 4;
        if (!d2)
          err(3);
        pos += d2 & 15;
        var dt2 = fd[dsym];
        if (dsym > 3) {
          var b3 = fdeb[dsym];
          dt2 += bits16(dat, pos) & (1 << b3) - 1, pos += b3;
        }
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt2) {
          var shift = dl2 - dt2, dend = Math.min(dt2, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt2];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm3, st.n = dbt;
  } while (!final);
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
}, "inflt");
var wbits = /* @__PURE__ */ __name(function(d2, p, v2) {
  v2 <<= p & 7;
  var o = p / 8 | 0;
  d2[o] |= v2;
  d2[o + 1] |= v2 >> 8;
}, "wbits");
var wbits16 = /* @__PURE__ */ __name(function(d2, p, v2) {
  v2 <<= p & 7;
  var o = p / 8 | 0;
  d2[o] |= v2;
  d2[o + 1] |= v2 >> 8;
  d2[o + 2] |= v2 >> 16;
}, "wbits16");
var hTree = /* @__PURE__ */ __name(function(d2, mb) {
  var t = [];
  for (var i = 0; i < d2.length; ++i) {
    if (d2[i])
      t.push({ s: i, f: d2[i] });
  }
  var s = t.length;
  var t2 = t.slice();
  if (!s)
    return { t: et2, l: 0 };
  if (s == 1) {
    var v2 = new u8(t[0].s + 1);
    v2[t[0].s] = 1;
    return { t: v2, l: 1 };
  }
  t.sort(function(a2, b3) {
    return a2.f - b3.f;
  });
  t.push({ s: -1, f: 25001 });
  var l = t[0], r = t[1], i0 = 0, i1 = 1, i2 = 2;
  t[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t[t[i0].f < t[i2].f ? i0++ : i2++];
    r = t[i0 != i1 && t[i0].f < t[i2].f ? i0++ : i2++];
    t[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t2[0].s;
  for (var i = 1; i < s; ++i) {
    if (t2[i].s > maxSym)
      maxSym = t2[i].s;
  }
  var tr2 = new u16(maxSym + 1);
  var mbt = ln2(t[i1 - 1], tr2, 0);
  if (mbt > mb) {
    var i = 0, dt2 = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t2.sort(function(a2, b3) {
      return tr2[b3.s] - tr2[a2.s] || a2.f - b3.f;
    });
    for (; i < s; ++i) {
      var i2_1 = t2[i].s;
      if (tr2[i2_1] > mb) {
        dt2 += cst - (1 << mbt - tr2[i2_1]);
        tr2[i2_1] = mb;
      } else
        break;
    }
    dt2 >>= lft;
    while (dt2 > 0) {
      var i2_2 = t2[i].s;
      if (tr2[i2_2] < mb)
        dt2 -= 1 << mb - tr2[i2_2]++ - 1;
      else
        ++i;
    }
    for (; i >= 0 && dt2; --i) {
      var i2_3 = t2[i].s;
      if (tr2[i2_3] == mb) {
        --tr2[i2_3];
        ++dt2;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr2), l: mbt };
}, "hTree");
var ln2 = /* @__PURE__ */ __name(function(n, l, d2) {
  return n.s == -1 ? Math.max(ln2(n.l, l, d2 + 1), ln2(n.r, l, d2 + 1)) : l[n.s] = d2;
}, "ln");
var lc = /* @__PURE__ */ __name(function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = /* @__PURE__ */ __name(function(v2) {
    cl[cli++] = v2;
  }, "w");
  for (var i = 1; i <= s; ++i) {
    if (c[i] == cln && i != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
}, "lc");
var clen = /* @__PURE__ */ __name(function(cf, cl) {
  var l = 0;
  for (var i = 0; i < cl.length; ++i)
    l += cf[i] * cl[i];
  return l;
}, "clen");
var wfblk = /* @__PURE__ */ __name(function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s & 255;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i = 0; i < s; ++i)
    out[o + i + 4] = dat[i];
  return (o + 4 + s) * 8;
}, "wfblk");
var wblk = /* @__PURE__ */ __name(function(dat, out, final, syms, lf, df, eb, li2, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a3 = hTree(lf, 15), dlt = _a3.t, mlb = _a3.l;
  var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i = 0; i < lclt.length; ++i)
    ++lcfreq[lclt[i] & 31];
  for (var i = 0; i < lcdt.length; ++i)
    ++lcfreq[lcdt[i] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm3, dl2;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm3 = hMap(ddt, mdb, 0), dl2 = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i = 0; i < nlcc; ++i)
      wbits(out, p + 3 * i, lct[clim[i]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it2 = 0; it2 < 2; ++it2) {
      var clct = lcts[it2];
      for (var i = 0; i < clct.length; ++i) {
        var len = clct[i] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i] >> 5 & 127), p += clct[i] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm3 = fdm, dl2 = fdt;
  }
  for (var i = 0; i < li2; ++i) {
    var sym = syms[i];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm3[dst]), p += dl2[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
}, "wblk");
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et2 = /* @__PURE__ */ new u8(0);
var dflt = /* @__PURE__ */ __name(function(dat, lvl, plvl, pre, post, st) {
  var s = st.z || dat.length;
  var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = /* @__PURE__ */ __name(function(i2) {
      return (dat[i2] ^ dat[i2 + 1] << bs1_1 ^ dat[i2 + 2] << bs2_1) & msk_1;
    }, "hsh");
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i = st.i || 0, li2 = 0, wi = st.w || 0, bs = 0;
    for (; i + 2 < s; ++i) {
      var hv = hsh(i);
      var imod = i & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i) {
        var rem = s - i;
        if ((lc_1 > 7e3 || li2 > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li2, bs, i - bs, pos);
          li2 = lc_1 = eb = 0, bs = i;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d2 = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i + l] == dat[i + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i + nl] == dat[i + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d2 = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d2) {
          syms[li2++] = 268435456 | revfl[l] << 18 | revfd[d2];
          var lin = revfl[l] & 31, din = revfd[d2] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i + l;
          ++lc_1;
        } else {
          syms[li2++] = dat[i];
          ++lf[dat[i]];
        }
      }
    }
    for (i = Math.max(i, wi); i < s; ++i) {
      syms[li2++] = dat[i];
      ++lf[dat[i]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li2, bs, i - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i, st.w = wi;
    }
  } else {
    for (var i = st.w || 0; i < s + lst; i += 65535) {
      var e = i + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre + shft(pos) + post);
}, "dflt");
var crct = /* @__PURE__ */ function() {
  var t = new Int32Array(256);
  for (var i = 0; i < 256; ++i) {
    var c = i, k = 9;
    while (--k)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t[i] = c;
  }
  return t;
}();
var crc = /* @__PURE__ */ __name(function() {
  var c = -1;
  return {
    p: function(d2) {
      var cr = c;
      for (var i = 0; i < d2.length; ++i)
        cr = crct[cr & 255 ^ d2[i]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
}, "crc");
var dopt = /* @__PURE__ */ __name(function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
}, "dopt");
var mrg = /* @__PURE__ */ __name(function(a2, b3) {
  var o = {};
  for (var k in a2)
    o[k] = a2[k];
  for (var k in b3)
    o[k] = b3[k];
  return o;
}, "mrg");
var b2 = /* @__PURE__ */ __name(function(d2, b3) {
  return d2[b3] | d2[b3 + 1] << 8;
}, "b2");
var b4 = /* @__PURE__ */ __name(function(d2, b3) {
  return (d2[b3] | d2[b3 + 1] << 8 | d2[b3 + 2] << 16 | d2[b3 + 3] << 24) >>> 0;
}, "b4");
var b8 = /* @__PURE__ */ __name(function(d2, b3) {
  return b4(d2, b3) + b4(d2, b3 + 4) * 4294967296;
}, "b8");
var wbytes = /* @__PURE__ */ __name(function(d2, b3, v2) {
  for (; v2; ++b3)
    d2[b3] = v2, v2 >>>= 8;
}, "wbytes");
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
__name(deflateSync, "deflateSync");
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
__name(inflateSync, "inflateSync");
var fltn = /* @__PURE__ */ __name(function(d2, p, t, o) {
  for (var k in d2) {
    var val = d2[k], n = p + k, op = o;
    if (Array.isArray(val))
      op = mrg(o, val[1]), val = val[0];
    if (val instanceof u8)
      t[n] = [val, op];
    else {
      t[n += "/"] = [new u8(0), op];
      fltn(val, n, t, o);
    }
  }
}, "fltn");
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et2, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = /* @__PURE__ */ __name(function(d2) {
  for (var r = "", i = 0; ; ) {
    var c = d2[i++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i + eb > d2.length)
      return { s: r, r: slc(d2, i - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d2[i++] & 63) << 12 | (d2[i++] & 63) << 6 | d2[i++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d2[i++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d2[i++] & 63) << 6 | d2[i++] & 63);
  }
}, "dutf8");
function strToU8(str2, latin1) {
  if (latin1) {
    var ar_1 = new u8(str2.length);
    for (var i = 0; i < str2.length; ++i)
      ar_1[i] = str2.charCodeAt(i);
    return ar_1;
  }
  if (te)
    return te.encode(str2);
  var l = str2.length;
  var ar = new u8(str2.length + (str2.length >> 1));
  var ai2 = 0;
  var w = /* @__PURE__ */ __name(function(v2) {
    ar[ai2++] = v2;
  }, "w");
  for (var i = 0; i < l; ++i) {
    if (ai2 + 5 > ar.length) {
      var n = new u8(ai2 + 8 + (l - i << 1));
      n.set(ar);
      ar = n;
    }
    var c = str2.charCodeAt(i);
    if (c < 128 || latin1)
      w(c);
    else if (c < 2048)
      w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + (c & 1023 << 10) | str2.charCodeAt(++i) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else
      w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai2);
}
__name(strToU8, "strToU8");
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i = 0; i < dat.length; i += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i, i + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a3 = dutf8(dat), s = _a3.s, r = _a3.r;
    if (r.length)
      err(8);
    return s;
  }
}
__name(strFromU8, "strFromU8");
var slzh = /* @__PURE__ */ __name(function(d2, b3) {
  return b3 + 30 + b2(d2, b3 + 26) + b2(d2, b3 + 28);
}, "slzh");
var zh = /* @__PURE__ */ __name(function(d2, b3, z) {
  var fnl = b2(d2, b3 + 28), fn = strFromU8(d2.subarray(b3 + 46, b3 + 46 + fnl), !(b2(d2, b3 + 8) & 2048)), es2 = b3 + 46 + fnl, bs = b4(d2, b3 + 20);
  var _a3 = z && bs == 4294967295 ? z64e(d2, es2) : [bs, b4(d2, b3 + 24), b4(d2, b3 + 42)], sc = _a3[0], su = _a3[1], off = _a3[2];
  return [b2(d2, b3 + 10), sc, su, fn, es2 + b2(d2, b3 + 30) + b2(d2, b3 + 32), off];
}, "zh");
var z64e = /* @__PURE__ */ __name(function(d2, b3) {
  for (; b2(d2, b3) != 1; b3 += 4 + b2(d2, b3 + 2))
    ;
  return [b8(d2, b3 + 12), b8(d2, b3 + 4), b8(d2, b3 + 20)];
}, "z64e");
var exfl = /* @__PURE__ */ __name(function(ex) {
  var le = 0;
  if (ex) {
    for (var k in ex) {
      var l = ex[k].length;
      if (l > 65535)
        err(9);
      le += l + 4;
    }
  }
  return le;
}, "exfl");
var wzh = /* @__PURE__ */ __name(function(d2, b3, f, fn, u, c, ce, co) {
  var fl2 = fn.length, ex = f.extra, col2 = co && co.length;
  var exl = exfl(ex);
  wbytes(d2, b3, ce != null ? 33639248 : 67324752), b3 += 4;
  if (ce != null)
    d2[b3++] = 20, d2[b3++] = f.os;
  d2[b3] = 20, b3 += 2;
  d2[b3++] = f.flag << 1 | (c < 0 && 8), d2[b3++] = u && 8;
  d2[b3++] = f.compression & 255, d2[b3++] = f.compression >> 8;
  var dt2 = new Date(f.mtime == null ? Date.now() : f.mtime), y2 = dt2.getFullYear() - 1980;
  if (y2 < 0 || y2 > 119)
    err(10);
  wbytes(d2, b3, y2 << 25 | dt2.getMonth() + 1 << 21 | dt2.getDate() << 16 | dt2.getHours() << 11 | dt2.getMinutes() << 5 | dt2.getSeconds() >> 1), b3 += 4;
  if (c != -1) {
    wbytes(d2, b3, f.crc);
    wbytes(d2, b3 + 4, c < 0 ? -c - 2 : c);
    wbytes(d2, b3 + 8, f.size);
  }
  wbytes(d2, b3 + 12, fl2);
  wbytes(d2, b3 + 14, exl), b3 += 16;
  if (ce != null) {
    wbytes(d2, b3, col2);
    wbytes(d2, b3 + 6, f.attrs);
    wbytes(d2, b3 + 10, ce), b3 += 14;
  }
  d2.set(fn, b3);
  b3 += fl2;
  if (exl) {
    for (var k in ex) {
      var exf = ex[k], l = exf.length;
      wbytes(d2, b3, +k);
      wbytes(d2, b3 + 2, l);
      d2.set(exf, b3 + 4), b3 += 4 + l;
    }
  }
  if (col2)
    d2.set(co, b3), b3 += col2;
  return b3;
}, "wzh");
var wzf = /* @__PURE__ */ __name(function(o, b3, c, d2, e) {
  wbytes(o, b3, 101010256);
  wbytes(o, b3 + 8, c);
  wbytes(o, b3 + 10, c);
  wbytes(o, b3 + 12, d2);
  wbytes(o, b3 + 16, e);
}, "wzf");
function zipSync(data, opts) {
  if (!opts)
    opts = {};
  var r = {};
  var files = [];
  fltn(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a3 = r[fn], file = _a3[0], p = _a3[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m && m.length;
    var exl = exfl(p.extra);
    if (s > 65535)
      err(11);
    var d2 = compression ? deflateSync(file, p) : file, l = d2.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d2,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    o += 30 + s + exl + l;
    tot += 76 + 2 * (s + exl) + (ms || 0) + l;
  }
  var out = new u8(tot + 22), oe = o, cdl = tot - o;
  for (var i = 0; i < files.length; ++i) {
    var f = files[i];
    wzh(out, f.o, f, f.f, f.u, f.c.length);
    var badd = 30 + f.f.length + exfl(f.extra);
    out.set(f.c, f.o + badd);
    wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
  }
  wzf(out, o, files.length, cdl, oe);
  return out;
}
__name(zipSync, "zipSync");
function unzipSync(data, opts) {
  var files = {};
  var e = data.length - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (!e || data.length - e > 65558)
      err(13);
  }
  ;
  var c = b2(data, e + 8);
  if (!c)
    return {};
  var o = b4(data, e + 16);
  var z = o == 4294967295 || c == 65535;
  if (z) {
    var ze = b4(data, e - 12);
    z = b4(data, ze) == 101075792;
    if (z) {
      c = b4(data, ze + 32);
      o = b4(data, ze + 48);
    }
  }
  var fltr = opts && opts.filter;
  for (var i = 0; i < c; ++i) {
    var _a3 = zh(data, o, z), c_2 = _a3[0], sc = _a3[1], su = _a3[2], fn = _a3[3], no = _a3[4], off = _a3[5], b3 = slzh(data, off);
    o = no;
    if (!fltr || fltr({
      name: fn,
      size: sc,
      originalSize: su,
      compression: c_2
    })) {
      if (!c_2)
        files[fn] = slc(data, b3, b3 + sc);
      else if (c_2 == 8)
        files[fn] = inflateSync(data.subarray(b3, b3 + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_2);
    }
  }
  return files;
}
__name(unzipSync, "unzipSync");

// worker/src/docx.js
var DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
var BLANK = "\u2026\u2026\u2026\u2026\u2026\u2026\u2026\u2026";
var ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
var unesc = /* @__PURE__ */ __name((s) => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
  if (e[0] === "#")
    return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
  return ENT[e] != null ? ENT[e] : m;
}), "unesc");
var xesc = /* @__PURE__ */ __name((s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), "xesc");
var clean = /* @__PURE__ */ __name((s) => String(s == null ? "" : s).replace(/\r?\n+/g, "; ").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ""), "clean");
var PH = /\{\{\s*(\w+)\s*\}\}/g;
var TABLE_WIDTHS = {
  DS_NGUOI_O: [32, 128, 78, 70, 118, 70],
  BANG_GIA: [150, 140, 206],
  DS_TRANG_THIET_BI: [32, 180, 170, 114]
};
function topParagraphs(xml) {
  const re = /<(\/?)w:(p|tbl|txbxContent)(?=[\s>/])[^>]*?(\/?)>/g, stack = [], out = [];
  let m;
  while (m = re.exec(xml)) {
    const [tag, close, name, self] = m;
    if (self)
      continue;
    if (!close) {
      stack.push({ name, start: m.index });
      continue;
    }
    const top = stack.pop();
    if (name === "p" && top && !stack.length)
      out.push({ start: top.start, end: m.index + tag.length });
  }
  return out;
}
__name(topParagraphs, "topParagraphs");
var textOf = /* @__PURE__ */ __name((px) => {
  let s = "";
  px.replace(/<w:t(?=[\s>])[^>]*>([^<]*)<\/w:t>/g, (_, t) => {
    s += unesc(t);
    return _;
  });
  return s;
}, "textOf");
function baseRunProps(px) {
  const r = /<w:r[\s>][\s\S]*?<w:rPr>([\s\S]*?)<\/w:rPr>/.exec(px);
  const inner = r ? r[1] : "";
  const pick = /* @__PURE__ */ __name((name) => {
    const m = new RegExp("<w:" + name + "(?=[\\s/>])[^>]*/>").exec(inner);
    return m ? m[0] : "";
  }, "pick");
  return { fonts: pick("rFonts"), sz: pick("sz"), szCs: pick("szCs") };
}
__name(baseRunProps, "baseRunProps");
function tableXml(rows, widthsPt, rp) {
  const n = rows[0] ? rows[0].length : 1;
  const tw = (widthsPt && widthsPt.length >= n ? widthsPt.slice(0, n) : Array(n).fill(496 / n)).map((w) => Math.round(w * 20));
  const total = tw.reduce((a2, b5) => a2 + b5, 0);
  const b3 = /* @__PURE__ */ __name((s) => `<w:${s} w:val="single" w:sz="4" w:space="0" w:color="000000"/>`, "b");
  const cell = /* @__PURE__ */ __name((txt, i, head) => `<w:tc><w:tcPr><w:tcW w:w="${tw[i]}" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:spacing w:before="20" w:after="20" w:line="240" w:lineRule="auto"/>${head ? '<w:jc w:val="center"/>' : ""}</w:pPr><w:r><w:rPr>${rp.fonts}${head ? "<w:b/><w:bCs/>" : ""}${rp.sz}${rp.szCs}</w:rPr><w:t xml:space="preserve">${xesc(clean(txt))}</w:t></w:r></w:p></w:tc>`, "cell");
  return '<w:tbl><w:tblPr><w:tblW w:w="' + total + '" w:type="dxa"/><w:tblBorders>' + ["top", "left", "bottom", "right", "insideH", "insideV"].map(b3).join("") + '</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar><w:tblLook w:val="0000"/></w:tblPr><w:tblGrid>' + tw.map((w) => `<w:gridCol w:w="${w}"/>`).join("") + "</w:tblGrid>" + rows.map((r, ri) => "<w:tr>" + (ri === 0 ? "<w:trPr><w:tblHeader/></w:trPr>" : "") + Array.from({ length: n }, (_, i) => cell(r[i] == null ? "" : r[i], i, ri === 0)).join("") + "</w:tr>").join("") + "</w:tbl>";
}
__name(tableXml, "tableXml");
function insertTables(xml, tables) {
  const pars = topParagraphs(xml).reverse();
  for (const p of pars) {
    const px = xml.slice(p.start, p.end);
    if (px.indexOf("{{") < 0 && px.indexOf("{") < 0)
      continue;
    const m = /^\s*\{\{\s*(\w+)\s*\}\}\s*$/.exec(textOf(px));
    if (!m || !tables[m[1]])
      continue;
    let t = tableXml(tables[m[1]], TABLE_WIDTHS[m[1]], baseRunProps(px));
    if (/^\s*<w:(tbl|sectPr)[\s>]|^\s*<\/w:body>/.test(xml.slice(p.end, p.end + 200)))
      t += "<w:p/>";
    xml = xml.slice(0, p.start) + t + xml.slice(p.end);
  }
  return xml;
}
__name(insertTables, "insertTables");
function replaceText(xml, values, unknown) {
  const re = /<w:t(?=[\s>])([^>]*)>([^<]*)<\/w:t>|<\/?w:p(?=[\s>/])[^>]*>/g;
  const groups = [];
  let cur = [], m;
  while (m = re.exec(xml)) {
    if (m[0].startsWith("<w:t"))
      cur.push({ start: m.index, end: m.index + m[0].length, text: unesc(m[2]), orig: m[2] });
    else {
      if (cur.length)
        groups.push(cur);
      cur = [];
    }
  }
  if (cur.length)
    groups.push(cur);
  const edits = [];
  for (const g of groups) {
    const full = g.map((n) => n.text).join("");
    if (full.indexOf("{{") < 0)
      continue;
    const found = [...full.matchAll(PH)];
    if (!found.length)
      continue;
    for (let i = found.length - 1; i >= 0; i--) {
      const f = found[i], key = f[1];
      let val;
      if (Object.prototype.hasOwnProperty.call(values, key))
        val = values[key];
      else {
        val = BLANK;
        if (!key.startsWith("PHI_"))
          unknown.add(key);
      }
      let pos = 0, si2 = -1, so = 0, ei = -1, eo2 = 0;
      const a2 = f.index, z = f.index + f[0].length;
      for (let k = 0; k < g.length; k++) {
        const len = g[k].text.length;
        if (si2 < 0 && a2 < pos + len) {
          si2 = k;
          so = a2 - pos;
        }
        if (ei < 0 && z <= pos + len) {
          ei = k;
          eo2 = z - pos;
        }
        pos += len;
      }
      if (si2 < 0 || ei < 0)
        continue;
      if (si2 === ei)
        g[si2].text = g[si2].text.slice(0, so) + clean(val) + g[si2].text.slice(eo2);
      else {
        g[si2].text = g[si2].text.slice(0, so) + clean(val);
        for (let k = si2 + 1; k < ei; k++)
          g[k].text = "";
        g[ei].text = g[ei].text.slice(eo2);
      }
      g.forEach((n) => {
        n.dirty = true;
      });
    }
    g.forEach((n) => {
      if (n.dirty)
        edits.push([n.start, n.end, '<w:t xml:space="preserve">' + xesc(n.text) + "</w:t>"]);
    });
  }
  edits.sort((x2, y2) => y2[0] - x2[0]);
  for (const [s, e, r] of edits)
    xml = xml.slice(0, s) + r + xml.slice(e);
  return xml;
}
__name(replaceText, "replaceText");
function openDocx(bytes) {
  let files;
  try {
    files = unzipSync(bytes);
  } catch (e) {
    throw new Error("File kh\xF4ng ph\u1EA3i Word (.docx) ho\u1EB7c b\u1ECB h\u1ECFng.");
  }
  if (!files["word/document.xml"])
    throw new Error("File kh\xF4ng ph\u1EA3i Word (.docx). File .doc c\u0169: m\u1EDF b\u1EB1ng Word r\u1ED3i L\u01B0u th\xE0nh .docx.");
  return files;
}
__name(openDocx, "openDocx");
function fieldsInDocx(bytes) {
  const files = openDocx(bytes), keys = /* @__PURE__ */ new Set();
  for (const name of Object.keys(files)) {
    if (!/^word\/(document|header\d*|footer\d*)\.xml$/.test(name))
      continue;
    const xml = strFromU8(files[name]);
    const re = /<w:t(?=[\s>])[^>]*>([^<]*)<\/w:t>|<\/?w:p(?=[\s>/])[^>]*>/g;
    let s = "", m;
    const flush = /* @__PURE__ */ __name(() => {
      for (const f of s.matchAll(PH))
        keys.add(f[1]);
      s = "";
    }, "flush");
    while (m = re.exec(xml)) {
      if (m[0].startsWith("<w:t"))
        s += unesc(m[1]);
      else
        flush();
    }
    flush();
  }
  return [...keys];
}
__name(fieldsInDocx, "fieldsInDocx");
function mergeDocx(bytes, merged) {
  const files = openDocx(bytes), unknown = /* @__PURE__ */ new Set();
  const values = Object.assign({}, merged.inline || {}, merged.data);
  for (const name of Object.keys(files)) {
    const isBody = name === "word/document.xml";
    if (!isBody && !/^word\/(header\d*|footer\d*|footnotes|endnotes)\.xml$/.test(name))
      continue;
    let xml = strFromU8(files[name]);
    if (xml.indexOf("{") < 0)
      continue;
    if (isBody)
      xml = insertTables(xml, merged.tables || {});
    xml = replaceText(xml, values, unknown);
    files[name] = strToU8(xml);
  }
  return { bytes: zipSync(files, { level: 6 }), unknown: [...unknown] };
}
__name(mergeDocx, "mergeDocx");

// worker/src/std-template.gen.js
var STD_TEMPLATE_B64 = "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";

// worker/src/contracts.js
var VERSION_TYPES = { GOC: "H\u1EE3p \u0111\u1ED3ng g\u1ED1c", GIA_HAN: "Gia h\u1EA1n", DOI_GIA: "\u0110i\u1EC1u ch\u1EC9nh gi\xE1", GIA_HAN_DOI_GIA: "Gia h\u1EA1n + \u0111i\u1EC1u ch\u1EC9nh gi\xE1" };
var MAX_TEMPLATE_BYTES = 8 * 1024 * 1024;
var bool6 = /* @__PURE__ */ __name((v2) => v2 === true || String(v2).toUpperCase() === "TRUE" || v2 === 1 || v2 === "1", "bool");
var blank2 = /* @__PURE__ */ __name((v2) => v2 === "" || v2 == null, "blank");
var pad24 = /* @__PURE__ */ __name((v2) => {
  const t = String(v2 == null ? "" : v2).trim();
  return /^\d$/.test(t) ? "0" + t : t;
}, "pad2");
var vnd4 = /* @__PURE__ */ __name((n) => Math.round(toNum(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " \u0111", "vnd");
var labelOfList2 = /* @__PURE__ */ __name((cfg, name, value) => {
  const l = cfg.Lists.find((x2) => x2.ListName === name && String(x2.Value) === String(value));
  return l ? l.Label : value;
}, "labelOfList");
function fmtPhone2(p) {
  const s = String(p == null ? "" : p).trim();
  let d2 = s.replace(/\D/g, "");
  if (/^\d{9}$/.test(d2) && s === d2)
    d2 = "0" + d2;
  return d2.length === 10 ? d2.slice(0, 4) + "." + d2.slice(4, 7) + "." + d2.slice(7) : s;
}
__name(fmtPhone2, "fmtPhone");
var safeName2 = /* @__PURE__ */ __name((s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^A-Za-z0-9-]+/g, "").slice(0, 40), "safeName");
function b642(bytes) {
  let s = "";
  for (let i = 0; i < bytes.length; i += 32768)
    s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
  return btoa(s);
}
__name(b642, "b64");
function fromB64(s) {
  const bin = atob(String(s || "").replace(/^data:[^,]*,/, "").replace(/\s+/g, ""));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++)
    out[i] = bin.charCodeAt(i);
  return out;
}
__name(fromB64, "fromB64");
function numToWordsVi(n) {
  n = Math.round(Math.abs(toNum(n)));
  if (!n)
    return "Kh\xF4ng \u0111\u1ED3ng";
  const digits2 = ["kh\xF4ng", "m\u1ED9t", "hai", "ba", "b\u1ED1n", "n\u0103m", "s\xE1u", "b\u1EA3y", "t\xE1m", "ch\xEDn"];
  const units = ["", " ngh\xECn", " tri\u1EC7u", " t\u1EF7", " ngh\xECn t\u1EF7", " tri\u1EC7u t\u1EF7"];
  const three = /* @__PURE__ */ __name((x2, full) => {
    const h2 = Math.floor(x2 / 100), t = Math.floor(x2 / 10) % 10, u = x2 % 10, out = [];
    if (full || h2)
      out.push(digits2[h2] + " tr\u0103m");
    if (t > 1)
      out.push(digits2[t] + " m\u01B0\u01A1i");
    else if (t === 1)
      out.push("m\u01B0\u1EDDi");
    else if (u && (full || h2))
      out.push("l\u1EBB");
    if (u)
      out.push(u === 1 && t > 1 ? "m\u1ED1t" : u === 5 && t ? "l\u0103m" : u === 4 && t > 1 ? "t\u01B0" : digits2[u]);
    return out.join(" ");
  }, "three");
  const groups = [];
  while (n > 0) {
    groups.push(n % 1e3);
    n = Math.floor(n / 1e3);
  }
  const parts = [];
  for (let i = groups.length - 1; i >= 0; i--)
    if (groups[i])
      parts.push(three(groups[i], i < groups.length - 1) + units[i]);
  const s = parts.join(" ").replace(/\s+/g, " ").trim();
  return s.charAt(0).toUpperCase() + s.slice(1) + " \u0111\u1ED3ng";
}
__name(numToWordsVi, "numToWordsVi");
function monthsBetween(a2, b3) {
  if (!a2 || !b3)
    return "";
  const [y1, m1, d1] = a2.split("-").map(Number), [y2, m2, d2] = b3.split("-").map(Number);
  let m = (y2 - y1) * 12 + (m2 - m1);
  if (d2 < d1)
    m -= 1;
  return m > 0 ? pad24(m) + " th\xE1ng" : "";
}
__name(monthsBetween, "monthsBetween");
function templateFor(cfg, templates, room) {
  const block = cfg.Blocks.find((b3) => b3.BlockID === room.BlockID) || {};
  for (const k of [room.ContractTemplate, block.ContractTemplate, cfg.settings.CONTRACT_TEMPLATE]) {
    const t = k && templates.find((x2) => x2.TemplateKey === k);
    if (t)
      return t;
  }
  return templates[0] || null;
}
__name(templateFor, "templateFor");
async function versionFor(q3, c, n) {
  const vs2 = await versionsOf(q3, c.ContractID);
  if (!vs2.length) {
    if (n && toNum(n) !== 1)
      throw new AppError("Kh\xF4ng t\xECm th\u1EA5y l\u1EA7n k\xFD " + n + ".");
    return { v: null, prev: null, latest: true, count: 1 };
  }
  const i = n ? vs2.findIndex((x2) => toNum(x2.VersionNo) === toNum(n)) : vs2.length - 1;
  if (i < 0)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y l\u1EA7n k\xFD " + n + ".");
  return { v: vs2[i], prev: i > 0 ? vs2[i - 1] : null, latest: i === vs2.length - 1, count: vs2.length };
}
__name(versionFor, "versionFor");
function versionChanges(a2, b3) {
  const out = [], ds2 = /* @__PURE__ */ __name((d2) => d2 ? dmyVi(d2) : "kh\xF4ng th\u1EDDi h\u1EA1n", "ds");
  if (String(a2.EndDate || "") !== String(b3.EndDate || ""))
    out.push("Gia h\u1EA1n \u0111\u1EBFn " + ds2(b3.EndDate) + " (tr\u01B0\u1EDBc: " + ds2(a2.EndDate) + ")");
  if (toNum(a2.RentPrice) !== toNum(b3.RentPrice))
    out.push("Gi\xE1 thu\xEA " + vnd4(a2.RentPrice) + " \u2192 " + vnd4(b3.RentPrice) + "/th\xE1ng");
  if (toNum(a2.DepositAmount) !== toNum(b3.DepositAmount))
    out.push("Ti\u1EC1n c\u1ECDc " + vnd4(a2.DepositAmount) + " \u2192 " + vnd4(b3.DepositAmount));
  const fa = jsonObj(a2.FeePrices), fb = jsonObj(b3.FeePrices), snapA = {};
  try {
    (JSON.parse(a2.FeesSnapshot || "[]") || []).forEach((f) => {
      snapA[String(f.FeeName).trim().toLowerCase()] = f;
    });
  } catch (e) {
  }
  Object.keys(fb).forEach((k) => {
    const s = snapA[k.trim().toLowerCase()];
    const old = Object.prototype.hasOwnProperty.call(fa, k) ? fa[k] : s ? s.UnitPrice : "";
    if (old === "" || toNum(old) !== toNum(fb[k]))
      out.push(k + " " + (old === "" ? "" : vnd4(old) + " \u2192 ") + vnd4(fb[k]));
  });
  Object.keys(fa).forEach((k) => {
    if (!Object.prototype.hasOwnProperty.call(fb, k))
      out.push(k + ": v\u1EC1 theo b\u1EA3ng gi\xE1 chung");
  });
  const oa = jsonObj(a2.OptionalFees), ob = jsonObj(b3.OptionalFees);
  if (JSON.stringify(oa) !== JSON.stringify(ob))
    out.push("\u0110\u0103ng k\xFD th\xEAm: " + (Object.keys(ob).map((k) => k + " \xD7 " + pad24(ob[k])).join(", ") || "kh\xF4ng"));
  if (String(a2.ExtraPersonFee ?? "") !== String(b3.ExtraPersonFee ?? "") && !blank2(b3.ExtraPersonFee))
    out.push("Ph\xED \u1EDF th\xEAm 1 ng\u01B0\u1EDDi " + vnd4(b3.ExtraPersonFee));
  if (String(a2.DepositRefundDays ?? "") !== String(b3.DepositRefundDays ?? "") && !blank2(b3.DepositRefundDays))
    out.push("Ho\xE0n c\u1ECDc sau " + b3.DepositRefundDays + " ng\xE0y");
  return out;
}
__name(versionChanges, "versionChanges");
function ownerProfile(st, n) {
  n = String(n || "1");
  let pre = n === "2" || n === "3" ? "OWNER" + n + "_" : "OWNER_";
  if (!st[pre + "NAME"])
    pre = "OWNER_";
  const o = {};
  ["NAME", "DOB", "IDNO", "ID_DATE", "ID_PLACE", "ADDRESS", "PHONE"].forEach((k) => {
    o[k] = st[pre + k];
  });
  return o;
}
__name(ownerProfile, "ownerProfile");
var isPhoto = /* @__PURE__ */ __name((f) => f.EntityType === "CONTRACT" && f.DocType === "NHANPHONG" && /^image\//.test(f.MimeType || "") && f.R2Key, "isPhoto");
async function contractMergeData(q3, c0, o) {
  o = o || {};
  const v2 = o.v, prev = o.prev;
  const c = v2 ? Object.assign({}, c0, {
    StartDate: v2.StartDate || c0.StartDate,
    EndDate: v2.EndDate,
    RentPrice: v2.RentPrice,
    DepositAmount: v2.DepositAmount,
    OptionalFees: v2.OptionalFees,
    FeePrices: v2.FeePrices,
    ExtraPersonFee: v2.ExtraPersonFee,
    DepositRefundDays: v2.DepositRefundDays
  }) : c0;
  const [cfg, tenantRows, members, hands, photos] = await Promise.all([
    getConfig(q3),
    all(q3, "tenants"),
    all(q3, "contract_members", '"contract_id" = $1 AND "leave_date" IS NULL', [c.ContractID]),
    all(q3, "handover", `"contract_id" = $1 AND "type" = 'NHAN'`, [c.ContractID], '"handover_id"'),
    all(q3, "files", `"entity_type" = 'CONTRACT' AND "entity_id" = $1 AND "doc_type" = 'NHANPHONG'`, [c.ContractID])
  ]);
  const st = cfg.settings;
  const room = cfg.Rooms.find((r) => r.RoomID === c.RoomID) || {};
  const block = cfg.Blocks.find((b3) => b3.BlockID === c.BlockID) || {};
  const tenants = {};
  tenantRows.forEach((t2) => {
    tenants[t2.TenantID] = t2;
  });
  const t = tenants[c.MainTenantID] || {};
  const now = v2 && toNum(v2.VersionNo) > 1 ? v2.SignDate || todayVN() : todayVN();
  const cycle = room.PayCycle ? room : block;
  const cycleText = labelOfList2(cfg, "PayCycle", cycle.PayCycle || "DAU_THANG") + (cycle.PayCycle === "TUY_CHINH" && cycle.PayDay ? " (ng\xE0y " + pad24(cycle.PayDay) + " h\u1EB1ng th\xE1ng)" : "");
  const opt = jsonObj(c.OptionalFees);
  let snap = null;
  if (v2 && !o.latest && v2.FeesSnapshot) {
    try {
      snap = JSON.parse(v2.FeesSnapshot);
    } catch (e) {
      snap = null;
    }
  }
  const allFees = snap || applyFeePrices(effectiveFees(cfg.Fees, room, todayVN()), c.FeePrices);
  const fees = allFees.filter((f) => !bool6(f.Free));
  const price = /* @__PURE__ */ __name((f) => {
    if (f.CalcType === "ELEC_EVN")
      return "Theo ho\xE1 \u0111\u01A1n \u0111i\u1EC7n th\u1EF1c t\u1EBF";
    if (f.CalcType === "WATER_BILL")
      return "Theo ho\xE1 \u0111\u01A1n n\u01B0\u1EDBc th\u1EF1c t\u1EBF";
    return vnd4(f.UnitPrice) + (f.Unit ? "/" + f.Unit : "");
  }, "price");
  const bang = [["Kho\u1EA3n", "\u0110\u01A1n gi\xE1", "C\xE1ch t\xEDnh"], ["Ti\u1EC1n ph\xF2ng", vnd4(c.RentPrice) + "/th\xE1ng", cycleText]].concat(fees.map((f) => [f.FeeName, price(f), labelOfList2(cfg, "CalcType", f.CalcType)]));
  const dots = /* @__PURE__ */ __name((x2) => x2 === "" || x2 == null ? "\u2026\u2026\u2026\u2026" : String(x2), "dots");
  const ds2 = [["STT", "H\u1ECD t\xEAn", "Quan h\u1EC7", "Ng\xE0y sinh", "S\u1ED1 CCCD, ng\xE0y c\u1EA5p, n\u01A1i c\u1EA5p", "\u0110i\u1EC7n tho\u1EA1i"]].concat(members.map((m, i) => {
    const p = tenants[m.TenantID] || {};
    const id = p.IdNo ? p.IdNo + (p.IdIssueDate ? ", c\u1EA5p " + dmyVi(p.IdIssueDate) : "") + (p.IdIssuePlace ? ", " + p.IdIssuePlace : "") : "";
    return [pad24(i + 1), p.FullName || "", m.TenantID === c.MainTenantID ? "Ng\u01B0\u1EDDi \u0111\u1EE9ng t\xEAn" : m.Relation || "", dots(dmyVi(p.DOB)), dots(id), dots(fmtPhone2(p.Phone))];
  }), [[pad24(members.length + 1), "\u2026\u2026\u2026\u2026", "\u2026\u2026\u2026\u2026", "\u2026\u2026\u2026\u2026", "\u2026\u2026\u2026\u2026", "\u2026\u2026\u2026\u2026"]]);
  const items = String(room.Amenities || "").split(/[,;\n]+/).map((x2) => x2.trim()).filter(Boolean);
  const tb = [["STT", "Danh m\u1EE5c", "Khi nh\u1EADn ph\xF2ng (t\u1ED1t, ho\u1EA1t \u0111\u1ED9ng b\xECnh th\u01B0\u1EDDng)", "Ghi ch\xFA"]].concat(items.map((x2, i) => [pad24(i + 1), x2, "", ""]));
  for (let k = items.length; k < Math.max(items.length + 4, 10); k++)
    tb.push([pad24(k + 1), "", "", ""]);
  const hand = hands[0] || {};
  const own = ownerProfile(st, block.OwnerProfile);
  const pick = /* @__PURE__ */ __name((k) => !blank2(c[k]) ? c[k] : !blank2(block[k]) ? block[k] : "", "pick");
  const refundDays = pick("DepositRefundDays"), extraFee = pick("ExtraPersonFee");
  const data = {
    SO_HOP_DONG: c.ContractID,
    NGAY_KY: dmyVi(now),
    NGAY: now.slice(8, 10),
    THANG: now.slice(5, 7),
    NAM: now.slice(0, 4),
    NGAY_COC: dmyVi(c.DepositDate),
    TIEN_COC: vnd4(c.DepositAmount),
    TIEN_COC_CHU: numToWordsVi(c.DepositAmount),
    GIA_THUE: vnd4(c.RentPrice),
    GIA_THUE_CHU: numToWordsVi(c.RentPrice),
    NGAY_VAO_O: dmyVi(c.StartDate),
    NGAY_HET_HAN: c.EndDate ? dmyVi(c.EndDate) : "Kh\xF4ng th\u1EDDi h\u1EA1n",
    THOI_HAN: c.EndDate ? monthsBetween(c.StartDate, c.EndDate) : "Kh\xF4ng th\u1EDDi h\u1EA1n",
    KY_THU_TIEN: cycleText,
    SO_NGUOI_O: pad24(members.length || c.People || 1),
    DANG_KY_THEM: Object.keys(opt).map((k) => k + " \xD7 " + pad24(opt[k])).join(", ") || "Kh\xF4ng",
    CHU_TRO_TEN: own.NAME,
    CHU_TRO_NGAY_SINH: dmyVi(own.DOB),
    CHU_TRO_CCCD: own.IDNO,
    CHU_TRO_NGAY_CAP: dmyVi(own.ID_DATE),
    CHU_TRO_NOI_CAP: own.ID_PLACE,
    CHU_TRO_DIA_CHI: own.ADDRESS,
    CHU_TRO_SDT: fmtPhone2(own.PHONE || block.Contact1Phone),
    SO_NGAY_HOAN_COC: refundDays === "" ? "" : ("0" + refundDays).slice(-Math.max(2, String(refundDays).length)),
    TIEN_THEM_NGUOI: extraFee === "" ? "" : vnd4(extraFee),
    NGAN_HANG: block.BankName,
    SO_TAI_KHOAN: block.BankAccountNo,
    CHU_TAI_KHOAN: block.BankAccountName,
    KHACH_TEN: t.FullName,
    KHACH_NGAY_SINH: dmyVi(t.DOB),
    KHACH_GIOI_TINH: t.Gender ? labelOfList2(cfg, "Gender", t.Gender) : "",
    KHACH_CCCD: t.IdNo,
    KHACH_NGAY_CAP: dmyVi(t.IdIssueDate),
    KHACH_NOI_CAP: t.IdIssuePlace,
    KHACH_THUONG_TRU: t.PermanentAddress,
    KHACH_SDT: fmtPhone2(t.Phone),
    KHACH_NGHE_NGHIEP: t.Job,
    KHACH_BIEN_SO: t.VehiclePlate,
    DAY_TRO: block.BlockName,
    DIA_CHI_NHA: block.Address,
    PHONG: room.RoomNo,
    TANG: pad24(room.Floor),
    DIEN_TICH: room.AreaM2 ? room.AreaM2 + " m\xB2" : "",
    SO_NGUOI_TOI_DA: pad24(room.MaxPeople),
    TIEN_ICH: room.Amenities,
    WIFI: room.WifiSSID ? room.WifiSSID + (room.WifiPassword ? " / " + room.WifiPassword : "") : "",
    NGAY_NHAN_PHONG: dmyVi(hand.Date),
    CHI_SO_DIEN_NHAN: hand.ElecIndex,
    CHI_SO_NUOC_NHAN: hand.WaterIndex
  };
  allFees.forEach((f) => {
    data[feeFieldKey(f.FeeName)] = bool6(f.Free) ? "Mi\u1EC5n ph\xED" : price(f);
  });
  data.LAN_KY = pad24(v2 ? toNum(v2.VersionNo) : 1);
  data.LOAI_VAN_BAN = VERSION_TYPES[v2 ? v2.Type : "GOC"] || "";
  data.NGAY_HIEU_LUC = dmyVi(v2 ? v2.EffectiveFrom : c.StartDate);
  data.NGAY_VAO_O_DAU = dmyVi(c0.StartDate);
  data.NGAY_HET_HAN_CU = prev ? prev.EndDate ? dmyVi(prev.EndDate) : "Kh\xF4ng th\u1EDDi h\u1EA1n" : "";
  data.GIA_THUE_CU = prev ? vnd4(prev.RentPrice) : "";
  data.TIEN_COC_CU = prev ? vnd4(prev.DepositAmount) : "";
  data.NOI_DUNG_THAY_DOI = prev ? versionChanges(prev, v2).join("; ") : "";
  Object.keys(data).forEach((k) => {
    data[k] = blank2(data[k]) ? BLANK : String(data[k]);
  });
  const tables = { BANG_GIA: bang, DS_NGUOI_O: ds2, DS_TRANG_THIET_BI: tb };
  const inline = {};
  Object.keys(tables).forEach((k) => {
    inline[k] = tables[k].slice(1).map((x2) => x2.filter((s) => s !== "" && s != null).join(" \u2013 ")).join("; ");
  });
  const nPhotos = photos.filter((f) => !String(f.DocType).startsWith("DEL:") && isPhoto(f)).length;
  inline.ANH_NHAN_PHONG = nPhotos ? "(" + nPhotos + " \u1EA3nh nh\u1EADn ph\xF2ng: xem file PDF \u1EA3nh g\u1EEDi k\xE8m)" : "(Ch\u01B0a c\xF3 \u1EA3nh nh\u1EADn ph\xF2ng)";
  return { data, tables, inline };
}
__name(contractMergeData, "contractMergeData");
async function templateBytes(env, t) {
  const key = r2KeyOf(t);
  if (!key) {
    throw new AppError('M\u1EABu "' + t.Name + '" c\xF2n l\xE0 Google Docs c\u1EE7a app c\u0169. V\xE0o C\u1EA5u h\xECnh \u2192 H\u1EE3p \u0111\u1ED3ng, b\u1EA5m "Thay file Word" \u1EDF m\u1EABu n\xE0y v\xE0 ch\u1ECDn file Word c\u1EE7a m\u1EABu (tr\xEAn Google Docs: T\u1EC7p \u2192 T\u1EA3i xu\u1ED1ng \u2192 Microsoft Word .docx).');
  }
  const o = await env.FILES.get(key);
  if (!o)
    throw new AppError('Kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c file m\u1EABu "' + t.Name + '". T\u1EA3i l\u1EA1i file Word c\u1EE7a m\u1EABu \u1EDF C\u1EA5u h\xECnh \u2192 H\u1EE3p \u0111\u1ED3ng.');
  return new Uint8Array(await o.arrayBuffer());
}
__name(templateBytes, "templateBytes");
async function exportContract(q3, env, user, p) {
  const c = await findBy(q3, "contracts", "ContractID", p.ContractID);
  if (!c)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y h\u1EE3p \u0111\u1ED3ng " + p.ContractID + ".");
  requirePerm(user, "TENANT_VIEW", c.BlockID);
  requirePerm(user, "ID_DOC_VIEW");
  const format = p.format === "docx" ? "docx" : "pdf";
  const [cfg, templates] = await Promise.all([getConfig(q3), all(q3, "templates", "", [], '"template_key"')]);
  const room = cfg.Rooms.find((r) => r.RoomID === c.RoomID) || {};
  const tpl = p.TemplateKey ? templates.find((x2) => x2.TemplateKey === p.TemplateKey) : templateFor(cfg, templates, room);
  if (!tpl)
    throw new AppError(p.TemplateKey ? "Kh\xF4ng t\xECm th\u1EA5y m\u1EABu " + p.TemplateKey + "." : "Ch\u01B0a c\xF3 h\u1EE3p \u0111\u1ED3ng m\u1EABu. V\xE0o C\u1EA5u h\xECnh \u2192 H\u1EE3p \u0111\u1ED3ng \u0111\u1EC3 th\xEAm m\u1EABu.");
  const ver = await versionFor(q3, c, p.VersionNo);
  const merged = await contractMergeData(q3, c, ver.v ? ver : null);
  const out = mergeDocx(await templateBytes(env, tpl), merged);
  const tenant = await findBy(q3, "tenants", "TenantID", c.MainTenantID) || {};
  const name = "HOPDONG_" + c.RoomID + "_" + c.ContractID + (ver.v ? "_L" + toNum(ver.v.VersionNo) : "") + "_" + safeName2(tenant.FullName);
  await audit(q3, user, "EXPORT", "Contract", c.ContractID, { format, template: tpl.TemplateKey, version: ver.v ? ver.v.VersionNo : 1 });
  return {
    name: name + ".docx",
    pdfName: name + ".pdf",
    mimeType: DOCX_MIME,
    base64: b642(out.bytes),
    template: tpl.Name,
    unknown: out.unknown,
    toPdf: format === "pdf"
  };
}
__name(exportContract, "exportContract");
async function handoverPhotosPdf(q3, env, user, p) {
  const c = await findBy(q3, "contracts", "ContractID", p.ContractID);
  if (!c)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y h\u1EE3p \u0111\u1ED3ng " + p.ContractID + ".");
  requirePerm(user, "TENANT_VIEW", c.BlockID);
  const files = (await all(q3, "files", `"entity_type" = 'CONTRACT' AND "entity_id" = $1 AND "doc_type" = 'NHANPHONG'`, [c.ContractID], '"file_id"')).filter(isPhoto);
  if (!files.length)
    throw new AppError("H\u1EE3p \u0111\u1ED3ng ch\u01B0a c\xF3 \u1EA3nh nh\u1EADn ph\xF2ng. Th\xEAm \u1EA3nh \u1EDF m\u1EE5c Gi\u1EA5y t\u1EDD (lo\u1EA1i \u1EA2nh nh\u1EADn ph\xF2ng).");
  const [cfg, tenant, hands] = await Promise.all([
    getConfig(q3),
    findBy(q3, "tenants", "TenantID", c.MainTenantID),
    all(q3, "handover", `"contract_id" = $1 AND "type" = 'NHAN'`, [c.ContractID], '"handover_id"')
  ]);
  const block = cfg.Blocks.find((b3) => b3.BlockID === c.BlockID) || {};
  const room = cfg.Rooms.find((r) => r.RoomID === c.RoomID) || {};
  const hand = hands[0] || {};
  const imgs = [];
  for (const f of files) {
    const o = await env.FILES.get(f.R2Key);
    if (!o)
      continue;
    const buf = new Uint8Array(await o.arrayBuffer());
    imgs.push("data:" + (f.MimeType || "image/webp") + ";base64," + b642(buf));
  }
  if (!imgs.length)
    throw new AppError("Kh\xF4ng \u0111\u1ECDc \u0111\u01B0\u1EE3c \u1EA3nh nh\u1EADn ph\xF2ng trong kho l\u01B0u tr\u1EEF.");
  const info = [
    ["D\xE3y", block.BlockName],
    ["Ph\xF2ng", room.RoomNo],
    ["Ng\u01B0\u1EDDi thu\xEA", (tenant || {}).FullName],
    ["H\u1EE3p \u0111\u1ED3ng", c.ContractID],
    ["Ng\xE0y nh\u1EADn ph\xF2ng", dmyVi(hand.Date || c.StartDate)],
    ["Ch\u1EC9 s\u1ED1 \u0111i\u1EC7n", blank2(hand.ElecIndex) ? "" : hand.ElecIndex + " kWh"],
    ["Ch\u1EC9 s\u1ED1 n\u01B0\u1EDBc", blank2(hand.WaterIndex) ? "" : hand.WaterIndex + " m\xB3"]
  ].filter((x2) => !blank2(x2[1])).map((x2) => "<b>" + x2[0] + ":</b> " + esc(x2[1])).join(" &nbsp;\xB7&nbsp; ");
  const pages = [];
  for (let i = 0; i < imgs.length; i += 4) {
    pages.push("<section data-page>" + (i === 0 ? '<h1>\u1EA2NH HI\u1EC6N TR\u1EA0NG PH\xD2NG KHI NH\u1EACN</h1><div class="info">' + info + "</div>" : "") + imgs.slice(i, i + 4).map((src, k) => '<div class="ph"><img src="' + src + '"><div>\u1EA2nh ' + (i + k + 1) + "</div></div>").join("") + "</section>");
  }
  const html = '<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;font-family:"Times New Roman",serif;font-size:15px;color:#000;background:#fff}section{padding:4px 0}h1{font-size:21px;text-align:center;margin:0 0 6px}.info{text-align:center;margin-bottom:12px}.ph{display:inline-block;width:48%;margin:0 1% 12px;text-align:center;vertical-align:top}.ph img{width:100%;height:430px;object-fit:contain;border:1px solid #ccc;background:#fafafa}</style></head><body>' + pages.join("") + "</body></html>";
  await audit(q3, user, "EXPORT", "Contract", c.ContractID, { photos: imgs.length });
  return { html, name: "ANH_NHAN_PHONG_" + c.RoomID + "_" + c.ContractID + "_" + safeName2((tenant || {}).FullName) + ".pdf", count: imgs.length };
}
__name(handoverPhotosPdf, "handoverPhotosPdf");
async function saveTemplate(q3, env, user, p) {
  const name = String(p.Name || "").trim();
  if (!name)
    throw new AppError('\u0110\u1EB7t t\xEAn cho m\u1EABu, v\xED d\u1EE5 "H\u1EE3p \u0111\u1ED3ng Phan \u0110\xECnh Ph\xF9ng".');
  if (p.link)
    throw new AppError("App m\u1EDBi kh\xF4ng d\xF9ng Google Docs. Tr\xEAn Google Docs b\u1EA5m T\u1EC7p \u2192 T\u1EA3i xu\u1ED1ng \u2192 Microsoft Word (.docx), r\u1ED3i t\u1EA3i file \u0111\xF3 l\xEAn.");
  const existing = p.TemplateKey ? await findBy(q3, "templates", "TemplateKey", p.TemplateKey) : null;
  if (p.TemplateKey && !existing)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y m\u1EABu " + p.TemplateKey + ".");
  let bytes = null;
  if (p.std)
    bytes = fromB64(STD_TEMPLATE_B64);
  else if (p.base64) {
    try {
      bytes = fromB64(p.base64);
    } catch (e) {
      throw new AppError("File t\u1EA3i l\xEAn b\u1ECB l\u1ED7i, th\u1EED l\u1EA1i.");
    }
  }
  if (!bytes && !existing)
    throw new AppError("Ch\u1ECDn file m\u1EABu (.docx) ho\u1EB7c t\u1EA1o m\u1EABu chu\u1EA9n.");
  let fields = null;
  if (bytes) {
    if (bytes.length > MAX_TEMPLATE_BYTES)
      throw new AppError("File Word t\u1ED1i \u0111a 8MB.");
    try {
      openDocx(bytes);
      fields = fieldsInDocx(bytes);
    } catch (e) {
      throw new AppError(e.message);
    }
  }
  const key = existing ? existing.TemplateKey : await nextId(q3, "HDM");
  let docId = existing ? existing.DocId : "";
  if (bytes) {
    const stamp2 = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 19).replace(/[-:]/g, "").replace("T", "-");
    const r2Key = "system/templates/" + key + "-" + stamp2 + ".docx";
    await env.FILES.put(r2Key, bytes, { httpMetadata: { contentType: DOCX_MIME } });
    const old = existing && r2KeyOf(existing);
    if (old) {
      try {
        await env.FILES.delete(old);
      } catch (e) {
      }
    }
    docId = "r2:" + r2Key;
  }
  const rec = { TemplateKey: key, DocId: docId, Name: name, Note: p.Note != null ? p.Note : existing ? existing.Note : "" };
  await upsert(q3, "templates", rec, user);
  await audit(q3, user, existing ? "UPDATE" : "CREATE", "Template", key, { Name: name, fields: fields ? fields.length : void 0 });
  const res = await templatesData(q3, env);
  if (fields)
    res.saved = { TemplateKey: key, fields };
  return res;
}
__name(saveTemplate, "saveTemplate");
async function deleteTemplate(q3, env, user, p) {
  const t = await findBy(q3, "templates", "TemplateKey", p.TemplateKey);
  if (!t)
    throw new AppError("Kh\xF4ng t\xECm th\u1EA5y m\u1EABu " + p.TemplateKey + ".");
  const cfg = await getConfig(q3);
  const used = cfg.Blocks.filter((b3) => b3.ContractTemplate === p.TemplateKey).map((b3) => b3.BlockName).concat(cfg.Rooms.filter((r) => r.ContractTemplate === p.TemplateKey).map((r) => "ph\xF2ng " + r.RoomNo));
  if (used.length)
    throw new AppError("M\u1EABu \u0111ang \u0111\u01B0\u1EE3c g\xE1n cho: " + used.join(", ") + ". \u0110\u1ED5i m\u1EABu \u1EDF \u0111\xF3 tr\u01B0\u1EDBc.");
  await q3('DELETE FROM "templates" WHERE "template_key" = $1', [p.TemplateKey]);
  const key = r2KeyOf(t);
  if (key) {
    try {
      await env.FILES.delete(key);
    } catch (e) {
    }
  }
  await audit(q3, user, "DELETE", "Template", p.TemplateKey, {});
  return templatesData(q3, env);
}
__name(deleteTemplate, "deleteTemplate");

// shared/sql.js
var PG = { text: "text", int: "integer", num: "numeric", date: "date", ts: "timestamptz", bool: "boolean", json: "text" };
var q = /* @__PURE__ */ __name((s) => '"' + s + '"', "q");
var INDEXES = {
  rooms: ["BlockID"],
  fees: ["Scope", "ScopeID"],
  contracts: ["RoomID", "BlockID", "MainTenantID", "Status"],
  contract_versions: ["ContractID"],
  contract_members: ["TenantID"],
  residence: ["ContractID", "TenantID"],
  handover: ["ContractID"],
  meters: ["RoomID"],
  invoices: ["Period", "ContractID", "RoomID", "BlockID", "Status"],
  payments: ["InvoiceID", "ContractID"],
  expenses: ["Period", "BlockID"],
  files: ["EntityType", "EntityID"],
  intake: ["Token", "Status"],
  audit_log: ["Time", "Entity", "EntityID"],
  tenants: ["IdNo", "Phone"]
};
function schemaSql() {
  const out = ["-- SINH T\u1EF0 \u0110\u1ED8NG t\u1EEB cf/shared/schema.js (npm run schema). Kh\xF4ng s\u1EEDa tay.", ""];
  for (const t of TABLES) {
    const lines = [];
    if (!t.pk)
      lines.push('  "id" bigserial PRIMARY KEY');
    for (const c of t.cols) {
      let def = "  " + q(c.col) + " " + PG[c.type];
      if (c.type === "bool")
        def += " NOT NULL DEFAULT false";
      if (t.pk && t.pk.includes(c.name))
        def += " NOT NULL";
      if (c.name === "UpdatedAt" || c.name === "Time")
        def += " DEFAULT now()";
      lines.push(def);
    }
    if (t.pk)
      lines.push("  PRIMARY KEY (" + t.pk.map((n) => q(t.cols.find((c) => c.name === n).col)).join(", ") + ")");
    out.push("CREATE TABLE IF NOT EXISTS " + q(t.table) + " (\n" + lines.join(",\n") + "\n);");
    for (const n of INDEXES[t.table] || []) {
      const c = t.cols.find((x2) => x2.name === n).col;
      out.push("CREATE INDEX IF NOT EXISTS " + q(t.table + "_" + c + "_idx") + " ON " + q(t.table) + " (" + q(c) + ");");
    }
    out.push("");
  }
  out.push("-- B\u1ED9 \u0111\u1EBFm m\xE3 (T00012, HD00003\u2026), thay cho SEQ_* trong Script Properties.");
  out.push('CREATE TABLE IF NOT EXISTS "id_seq" (\n  "prefix" text PRIMARY KEY,\n  "pad" integer NOT NULL,\n  "last" integer NOT NULL DEFAULT 0\n);');
  out.push('INSERT INTO "id_seq" ("prefix", "pad") VALUES ' + Object.entries(ID_SEQUENCES).map(([p, [, , pad4]]) => "('" + p + "', " + pad4 + ")").join(", ") + " ON CONFLICT DO NOTHING;");
  out.push("");
  out.push("-- Phi\xEAn \u0111\u0103ng nh\u1EADp b\u1ECB thu h\u1ED3i tr\u01B0\u1EDBc h\u1EA1n (\u0111\u0103ng xu\u1EA5t, kho\xE1 t\xE0i kho\u1EA3n).");
  out.push('CREATE TABLE IF NOT EXISTS "revoked_sessions" (\n  "jti" text PRIMARY KEY,\n  "expires_at" timestamptz NOT NULL\n);');
  out.push("");
  out.push("-- \u0110\u1EBFm s\u1ED1 l\u1EA7n \u0111\u0103ng nh\u1EADp sai (kho\xE1 15 ph\xFAt sau 5 l\u1EA7n, gi\u1ED1ng app c\u0169).");
  out.push('CREATE TABLE IF NOT EXISTS "login_fails" (\n  "username" text PRIMARY KEY,\n  "count" integer NOT NULL DEFAULT 0,\n  "locked_until" timestamptz\n);');
  out.push("");
  return out.join("\n");
}
__name(schemaSql, "schemaSql");
function splitDdl(sqlText) {
  return sqlText.split(/;\s*\n/).map((s) => s.replace(/^\s*--.*$/gm, "").trim()).filter(Boolean);
}
__name(splitDdl, "splitDdl");

// worker/src/import-page.gen.js
var IMPORT_PAGE = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>N\u1EA1p d\u1EEF li\u1EC7u t\u1EEB Google Sheets</title>
<style>
:root{--brand:#0f4c5c;--bg:#f4f6f8;--card:#fff;--text:#1f2933;--muted:#6b7280;--line:#e5e7eb}
@media (prefers-color-scheme:dark){:root{--bg:#111827;--card:#1f2937;--text:#f3f4f6;--muted:#9ca3af;--line:#374151}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:760px;margin:0 auto;padding:16px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;margin-bottom:16px}
h1{font-size:20px;color:var(--brand);margin:8px 0 4px}h2{font-size:16px;margin:0 0 8px}h3{font-size:15px;margin:16px 0 6px}
label{display:block;font-weight:600;margin:10px 0 4px}input[type=file],input[type=password]{width:100%;padding:8px;border:1px solid var(--line);border-radius:8px;background:transparent;color:inherit}
button{background:var(--brand);color:#fff;border:0;border-radius:8px;padding:10px 16px;font-weight:600;margin-top:12px;cursor:pointer}
button:disabled{opacity:.5}.hint{color:var(--muted);font-size:13px;margin:4px 0}
table{width:100%;border-collapse:collapse;font-size:14px}td,th{border-bottom:1px solid var(--line);padding:4px 6px;text-align:left}td:nth-child(n+2),th:nth-child(n+2){text-align:right}
.msg{padding:10px;border-radius:8px;margin-top:12px}.msg:empty{display:none}.ok{background:#e5f4e4;color:#14532d}.err{background:#fbebeb;color:#7f1d1d}
.good{color:#15803d}.bad{color:#b91c1c;font-weight:700}.warn{font-size:13px;max-height:260px;overflow:auto;padding-left:18px}
.progress{height:8px;background:var(--line);border-radius:4px;overflow:hidden;margin-top:12px}#bar{height:100%;width:0;background:var(--brand);transition:width .2s}
.agree{display:flex;gap:8px;align-items:flex-start;font-weight:400}
</style></head><body><main>
<h1>N\u1EA1p d\u1EEF li\u1EC7u t\u1EEB Google Sheets sang Neon</h1>
<p class="hint">Trang d\xE0nh cho ch\u1EE7 nh\xE0. D\u1EEF li\u1EC7u trong Neon s\u1EBD b\u1ECB <b>xo\xE1 s\u1EA1ch v\xE0 n\u1EA1p l\u1EA1i</b> t\u1EEB 2 file b\u1EA1n ch\u1ECDn. App c\u0169 tr\xEAn Google kh\xF4ng b\u1ECB \u1EA3nh h\u01B0\u1EDFng.</p>
<div class="card"><h2>B\u01B0\u1EDBc 1. Ch\u1ECDn file</h2>
<p class="hint">Tr\xEAn Google Sheets: m\u1EDF t\u1EEBng file \u2192 T\u1EC7p \u2192 T\u1EA3i xu\u1ED1ng \u2192 Microsoft Excel (.xlsx).</p>
<label for="f-config">File CONFIG (.xlsx)</label><input id="f-config" type="file" accept=".xlsx">
<label for="f-data">File DATA (.xlsx)</label><input id="f-data" type="file" accept=".xlsx">
<button id="btn-check" type="button">Ki\u1EC3m tra</button>
<div id="result"></div></div>
<div class="card" id="step2" hidden><h2>B\u01B0\u1EDBc 2. N\u1EA1p v\xE0o Neon</h2>
<label for="secret">M\xE3 nh\u1EADp d\u1EEF li\u1EC7u (IMPORT_SECRET)</label><input id="secret" type="password" autocomplete="off">
<label class="agree"><input id="agree" type="checkbox"> T\xF4i hi\u1EC3u d\u1EEF li\u1EC7u hi\u1EC7n c\xF3 trong Neon s\u1EBD b\u1ECB xo\xE1 v\xE0 thay b\u1EB1ng d\u1EEF li\u1EC7u t\u1EEB 2 file tr\xEAn.</label>
<button id="btn-apply" type="button">N\u1EA1p v\xE0o Neon</button>
<div class="progress"><div id="bar"></div></div></div>
<div id="msg" class="msg"></div>
</main><script>(()=>{var oo=Object.defineProperty;var lo=(e,t)=>{for(var r in t)oo(e,r,{get:t[r],enumerable:!0})};var Tt={};lo(Tt,{CFB:()=>ve,SSF:()=>Ms,parse_xlscfb:()=>ni,parse_zip:()=>Nc,read:()=>Rn,readFile:()=>zg,readFileSync:()=>zg,set_cptable:()=>vo,set_fs:()=>Go,stream:()=>h_,utils:()=>f_,version:()=>x_,write:()=>zn,writeFile:()=>Jg,writeFileAsync:()=>Zg,writeFileSync:()=>Jg,writeFileXLSX:()=>qg,writeXLSX:()=>oi});var Ma={};Ma.version="0.18.5";var Lr=1200,Gt=1252,uo=[874,932,936,949,950,1250,1251,1252,1253,1254,1255,1256,1257,1258,1e4],T0={0:1252,1:65001,2:65001,77:1e4,128:932,129:949,130:1361,134:936,136:950,161:1253,162:1254,163:1258,177:1255,178:1256,186:1257,204:1251,222:874,238:1250,255:1252,69:6969},Pn=function(e){uo.indexOf(e)!=-1&&(Gt=T0[0]=e)};function ho(){Pn(1252)}var jr=function(e){Lr=e,Pn(e)};function Ln(){jr(1200),ho()}function kn(e){for(var t=[],r=0,a=e.length;r<a;++r)t[r]=e.charCodeAt(r);return t}function xo(e){for(var t=[],r=0;r<e.length>>1;++r)t[r]=String.fromCharCode(e.charCodeAt(2*r)+(e.charCodeAt(2*r+1)<<8));return t.join("")}function As(e){for(var t=[],r=0;r<e.length>>1;++r)t[r]=String.fromCharCode(e.charCodeAt(2*r+1)+(e.charCodeAt(2*r)<<8));return t.join("")}var ca=function(e){var t=e.charCodeAt(0),r=e.charCodeAt(1);return t==255&&r==254?xo(e.slice(2)):t==254&&r==255?As(e.slice(2)):t==65279?e.slice(1):e},Aa=function(t){return String.fromCharCode(t)},l0=function(t){return String.fromCharCode(t)},Ie;function vo(e){Ie=e,jr=function(t){Lr=t,Pn(t)},ca=function(t){return t.charCodeAt(0)===255&&t.charCodeAt(1)===254?Ie.utils.decode(1200,kn(t.slice(2))):t},Aa=function(r){return Lr===1200?String.fromCharCode(r):Ie.utils.decode(Lr,[r&255,r>>8])[0]},l0=function(r){return Ie.utils.decode(Gt,[r])[0]},af()}var Ke=null,Fa=!0,yt="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";function Ua(e){for(var t="",r=0,a=0,n=0,i=0,s=0,f=0,c=0,o=0;o<e.length;)r=e.charCodeAt(o++),i=r>>2,a=e.charCodeAt(o++),s=(r&3)<<4|a>>4,n=e.charCodeAt(o++),f=(a&15)<<2|n>>6,c=n&63,isNaN(a)?f=c=64:isNaN(n)&&(c=64),t+=yt.charAt(i)+yt.charAt(s)+yt.charAt(f)+yt.charAt(c);return t}function Br(e){var t="",r=0,a=0,n=0,i=0,s=0,f=0,c=0;e=e.replace(/[^\\w\\+\\/\\=]/g,"");for(var o=0;o<e.length;)i=yt.indexOf(e.charAt(o++)),s=yt.indexOf(e.charAt(o++)),r=i<<2|s>>4,t+=String.fromCharCode(r),f=yt.indexOf(e.charAt(o++)),a=(s&15)<<4|f>>2,f!==64&&(t+=String.fromCharCode(a)),c=yt.indexOf(e.charAt(o++)),n=(f&3)<<6|c,c!==64&&(t+=String.fromCharCode(n));return t}var Se=function(){return typeof Buffer!="undefined"&&typeof process!="undefined"&&typeof process.versions!="undefined"&&!!process.versions.node}(),_t=function(){if(typeof Buffer!="undefined"){var e=!Buffer.from;if(!e)try{Buffer.from("foo","utf8")}catch{e=!0}return e?function(t,r){return r?new Buffer(t,r):new Buffer(t)}:Buffer.from.bind(Buffer)}return function(){}}();function It(e){return Se?Buffer.alloc?Buffer.alloc(e):new Buffer(e):typeof Uint8Array!="undefined"?new Uint8Array(e):new Array(e)}function wi(e){return Se?Buffer.allocUnsafe?Buffer.allocUnsafe(e):new Buffer(e):typeof Uint8Array!="undefined"?new Uint8Array(e):new Array(e)}var br=function(t){return Se?_t(t,"binary"):t.split("").map(function(r){return r.charCodeAt(0)&255})};function Za(e){if(typeof ArrayBuffer=="undefined")return br(e);for(var t=new ArrayBuffer(e.length),r=new Uint8Array(t),a=0;a!=e.length;++a)r[a]=e.charCodeAt(a)&255;return t}function bt(e){if(Array.isArray(e))return e.map(function(a){return String.fromCharCode(a)}).join("");for(var t=[],r=0;r<e.length;++r)t[r]=String.fromCharCode(e[r]);return t.join("")}function mo(e){if(typeof Uint8Array=="undefined")throw new Error("Unsupported");return new Uint8Array(e)}function E0(e){if(typeof ArrayBuffer=="undefined")throw new Error("Unsupported");if(e instanceof ArrayBuffer)return E0(new Uint8Array(e));for(var t=new Array(e.length),r=0;r<e.length;++r)t[r]=e[r];return t}var or=Se?function(e){return Buffer.concat(e.map(function(t){return Buffer.isBuffer(t)?t:_t(t)}))}:function(e){if(typeof Uint8Array!="undefined"){var t=0,r=0;for(t=0;t<e.length;++t)r+=e[t].length;var a=new Uint8Array(r),n=0;for(t=0,r=0;t<e.length;r+=n,++t)if(n=e[t].length,e[t]instanceof Uint8Array)a.set(e[t],r);else{if(typeof e[t]=="string")throw"wtf";a.set(new Uint8Array(e[t]),r)}return a}return[].concat.apply([],e.map(function(i){return Array.isArray(i)?i:[].slice.call(i)}))};function po(e){for(var t=[],r=0,a=e.length+250,n=It(e.length+255),i=0;i<e.length;++i){var s=e.charCodeAt(i);if(s<128)n[r++]=s;else if(s<2048)n[r++]=192|s>>6&31,n[r++]=128|s&63;else if(s>=55296&&s<57344){s=(s&1023)+64;var f=e.charCodeAt(++i)&1023;n[r++]=240|s>>8&7,n[r++]=128|s>>2&63,n[r++]=128|f>>6&15|(s&3)<<4,n[r++]=128|f&63}else n[r++]=224|s>>12&15,n[r++]=128|s>>6&63,n[r++]=128|s&63;r>a&&(t.push(n.slice(0,r)),r=0,n=It(65535),a=65530)}return t.push(n.slice(0,r)),or(t)}var _r=/\\u0000/g,Ca=/[\\u0001-\\u0006]/g;function la(e){for(var t="",r=e.length-1;r>=0;)t+=e.charAt(r--);return t}function Qr(e,t){var r=""+e;return r.length>=t?r:ze("0",t-r.length)+r}function S0(e,t){var r=""+e;return r.length>=t?r:ze(" ",t-r.length)+r}function Tn(e,t){var r=""+e;return r.length>=t?r:r+ze(" ",t-r.length)}function go(e,t){var r=""+Math.round(e);return r.length>=t?r:ze("0",t-r.length)+r}function _o(e,t){var r=""+e;return r.length>=t?r:ze("0",t-r.length)+r}var ki=Math.pow(2,32);function na(e,t){if(e>ki||e<-ki)return go(e,t);var r=Math.round(e);return _o(r,t)}function En(e,t){return t=t||0,e.length>=7+t&&(e.charCodeAt(t)|32)===103&&(e.charCodeAt(t+1)|32)===101&&(e.charCodeAt(t+2)|32)===110&&(e.charCodeAt(t+3)|32)===101&&(e.charCodeAt(t+4)|32)===114&&(e.charCodeAt(t+5)|32)===97&&(e.charCodeAt(t+6)|32)===108}var Ti=[["Sun","Sunday"],["Mon","Monday"],["Tue","Tuesday"],["Wed","Wednesday"],["Thu","Thursday"],["Fri","Friday"],["Sat","Saturday"]],Jn=[["J","Jan","January"],["F","Feb","February"],["M","Mar","March"],["A","Apr","April"],["M","May","May"],["J","Jun","June"],["J","Jul","July"],["A","Aug","August"],["S","Sep","September"],["O","Oct","October"],["N","Nov","November"],["D","Dec","December"]];function wo(e){return e||(e={}),e[0]="General",e[1]="0",e[2]="0.00",e[3]="#,##0",e[4]="#,##0.00",e[9]="0%",e[10]="0.00%",e[11]="0.00E+00",e[12]="# ?/?",e[13]="# ??/??",e[14]="m/d/yy",e[15]="d-mmm-yy",e[16]="d-mmm",e[17]="mmm-yy",e[18]="h:mm AM/PM",e[19]="h:mm:ss AM/PM",e[20]="h:mm",e[21]="h:mm:ss",e[22]="m/d/yy h:mm",e[37]="#,##0 ;(#,##0)",e[38]="#,##0 ;[Red](#,##0)",e[39]="#,##0.00;(#,##0.00)",e[40]="#,##0.00;[Red](#,##0.00)",e[45]="mm:ss",e[46]="[h]:mm:ss",e[47]="mmss.0",e[48]="##0.0E+0",e[49]="@",e[56]='"\\u4E0A\\u5348/\\u4E0B\\u5348 "hh"\\u6642"mm"\\u5206"ss"\\u79D2 "',e}var me={0:"General",1:"0",2:"0.00",3:"#,##0",4:"#,##0.00",9:"0%",10:"0.00%",11:"0.00E+00",12:"# ?/?",13:"# ??/??",14:"m/d/yy",15:"d-mmm-yy",16:"d-mmm",17:"mmm-yy",18:"h:mm AM/PM",19:"h:mm:ss AM/PM",20:"h:mm",21:"h:mm:ss",22:"m/d/yy h:mm",37:"#,##0 ;(#,##0)",38:"#,##0 ;[Red](#,##0)",39:"#,##0.00;(#,##0.00)",40:"#,##0.00;[Red](#,##0.00)",45:"mm:ss",46:"[h]:mm:ss",47:"mmss.0",48:"##0.0E+0",49:"@",56:'"\\u4E0A\\u5348/\\u4E0B\\u5348 "hh"\\u6642"mm"\\u5206"ss"\\u79D2 "'},Ei={5:37,6:38,7:39,8:40,23:0,24:0,25:0,26:0,27:14,28:14,29:14,30:14,31:14,50:14,51:14,52:14,53:14,54:14,55:14,56:14,57:14,58:14,59:1,60:2,61:3,62:4,67:9,68:10,69:12,70:13,71:14,72:14,73:15,74:16,75:17,76:20,77:21,78:22,79:45,80:46,81:47,82:0},ko={5:'"$"#,##0_);\\\\("$"#,##0\\\\)',63:'"$"#,##0_);\\\\("$"#,##0\\\\)',6:'"$"#,##0_);[Red]\\\\("$"#,##0\\\\)',64:'"$"#,##0_);[Red]\\\\("$"#,##0\\\\)',7:'"$"#,##0.00_);\\\\("$"#,##0.00\\\\)',65:'"$"#,##0.00_);\\\\("$"#,##0.00\\\\)',8:'"$"#,##0.00_);[Red]\\\\("$"#,##0.00\\\\)',66:'"$"#,##0.00_);[Red]\\\\("$"#,##0.00\\\\)',41:'_(* #,##0_);_(* \\\\(#,##0\\\\);_(* "-"_);_(@_)',42:'_("$"* #,##0_);_("$"* \\\\(#,##0\\\\);_("$"* "-"_);_(@_)',43:'_(* #,##0.00_);_(* \\\\(#,##0.00\\\\);_(* "-"??_);_(@_)',44:'_("$"* #,##0.00_);_("$"* \\\\(#,##0.00\\\\);_("$"* "-"??_);_(@_)'};function Sn(e,t,r){for(var a=e<0?-1:1,n=e*a,i=0,s=1,f=0,c=1,o=0,l=0,h=Math.floor(n);o<t&&(h=Math.floor(n),f=h*s+i,l=h*o+c,!(n-h<5e-8));)n=1/(n-h),i=s,s=f,c=o,o=l;if(l>t&&(o>t?(l=c,f=i):(l=o,f=s)),!r)return[0,a*f,l];var x=Math.floor(a*f/l);return[x,a*f-x*l,l]}function At(e,t,r){if(e>2958465||e<0)return null;var a=e|0,n=Math.floor(86400*(e-a)),i=0,s=[],f={D:a,T:n,u:86400*(e-a)-n,y:0,m:0,d:0,H:0,M:0,S:0,q:0};if(Math.abs(f.u)<1e-6&&(f.u=0),t&&t.date1904&&(a+=1462),f.u>.9999&&(f.u=0,++n==86400&&(f.T=n=0,++a,++f.D)),a===60)s=r?[1317,10,29]:[1900,2,29],i=3;else if(a===0)s=r?[1317,8,29]:[1900,1,0],i=6;else{a>60&&--a;var c=new Date(1900,0,1);c.setDate(c.getDate()+a-1),s=[c.getFullYear(),c.getMonth()+1,c.getDate()],i=c.getDay(),a<60&&(i=(i+6)%7),r&&(i=Ao(c,s))}return f.y=s[0],f.m=s[1],f.d=s[2],f.S=n%60,n=Math.floor(n/60),f.M=n%60,n=Math.floor(n/60),f.H=n,f.q=i,f}var Cs=new Date(1899,11,31,0,0,0),To=Cs.getTime(),Eo=new Date(1900,2,1,0,0,0);function Ds(e,t){var r=e.getTime();return t?r-=1461*24*60*60*1e3:e>=Eo&&(r+=24*60*60*1e3),(r-(To+(e.getTimezoneOffset()-Cs.getTimezoneOffset())*6e4))/(24*60*60*1e3)}function F0(e){return e.indexOf(".")==-1?e:e.replace(/(?:\\.0*|(\\.\\d*[1-9])0+)$/,"$1")}function So(e){return e.indexOf("E")==-1?e:e.replace(/(?:\\.0*|(\\.\\d*[1-9])0+)[Ee]/,"$1E").replace(/(E[+-])(\\d)$/,"$10$2")}function Fo(e){var t=e<0?12:11,r=F0(e.toFixed(12));return r.length<=t||(r=e.toPrecision(10),r.length<=t)?r:e.toExponential(5)}function yo(e){var t=F0(e.toFixed(11));return t.length>(e<0?12:11)||t==="0"||t==="-0"?e.toPrecision(6):t}function Wa(e){var t=Math.floor(Math.log(Math.abs(e))*Math.LOG10E),r;return t>=-4&&t<=-1?r=e.toPrecision(10+t):Math.abs(t)<=9?r=Fo(e):t===10?r=e.toFixed(10).substr(0,12):r=yo(e),F0(So(r.toUpperCase()))}function zt(e,t){switch(typeof e){case"string":return e;case"boolean":return e?"TRUE":"FALSE";case"number":return(e|0)===e?e.toString(10):Wa(e);case"undefined":return"";case"object":if(e==null)return"";if(e instanceof Date)return Mr(14,Ds(e,t&&t.date1904),t)}throw new Error("unsupported value in General format: "+e)}function Ao(e,t){t[0]-=581;var r=e.getDay();return e<60&&(r=(r+6)%7),r}function Co(e,t,r,a){var n="",i=0,s=0,f=r.y,c,o=0;switch(e){case 98:f=r.y+543;case 121:switch(t.length){case 1:case 2:c=f%100,o=2;break;default:c=f%1e4,o=4;break}break;case 109:switch(t.length){case 1:case 2:c=r.m,o=t.length;break;case 3:return Jn[r.m-1][1];case 5:return Jn[r.m-1][0];default:return Jn[r.m-1][2]}break;case 100:switch(t.length){case 1:case 2:c=r.d,o=t.length;break;case 3:return Ti[r.q][0];default:return Ti[r.q][1]}break;case 104:switch(t.length){case 1:case 2:c=1+(r.H+11)%12,o=t.length;break;default:throw"bad hour format: "+t}break;case 72:switch(t.length){case 1:case 2:c=r.H,o=t.length;break;default:throw"bad hour format: "+t}break;case 77:switch(t.length){case 1:case 2:c=r.M,o=t.length;break;default:throw"bad minute format: "+t}break;case 115:if(t!="s"&&t!="ss"&&t!=".0"&&t!=".00"&&t!=".000")throw"bad second format: "+t;return r.u===0&&(t=="s"||t=="ss")?Qr(r.S,t.length):(a>=2?s=a===3?1e3:100:s=a===1?10:1,i=Math.round(s*(r.S+r.u)),i>=60*s&&(i=0),t==="s"?i===0?"0":""+i/s:(n=Qr(i,2+a),t==="ss"?n.substr(0,2):"."+n.substr(2,t.length-1)));case 90:switch(t){case"[h]":case"[hh]":c=r.D*24+r.H;break;case"[m]":case"[mm]":c=(r.D*24+r.H)*60+r.M;break;case"[s]":case"[ss]":c=((r.D*24+r.H)*60+r.M)*60+Math.round(r.S+r.u);break;default:throw"bad abstime format: "+t}o=t.length===3?1:2;break;case 101:c=f,o=1;break}var l=o>0?Qr(c,o):"";return l}function Ct(e){var t=3;if(e.length<=t)return e;for(var r=e.length%t,a=e.substr(0,r);r!=e.length;r+=t)a+=(a.length>0?",":"")+e.substr(r,t);return a}var Is=/%/g;function Do(e,t,r){var a=t.replace(Is,""),n=t.length-a.length;return pt(e,a,r*Math.pow(10,2*n))+ze("%",n)}function Io(e,t,r){for(var a=t.length-1;t.charCodeAt(a-1)===44;)--a;return pt(e,t.substr(0,a),r/Math.pow(10,3*(t.length-a)))}function Os(e,t){var r,a=e.indexOf("E")-e.indexOf(".")-1;if(e.match(/^#+0.0E\\+0$/)){if(t==0)return"0.0E+0";if(t<0)return"-"+Os(e,-t);var n=e.indexOf(".");n===-1&&(n=e.indexOf("E"));var i=Math.floor(Math.log(t)*Math.LOG10E)%n;if(i<0&&(i+=n),r=(t/Math.pow(10,i)).toPrecision(a+1+(n+i)%n),r.indexOf("e")===-1){var s=Math.floor(Math.log(t)*Math.LOG10E);for(r.indexOf(".")===-1?r=r.charAt(0)+"."+r.substr(1)+"E+"+(s-r.length+i):r+="E+"+(s-i);r.substr(0,2)==="0.";)r=r.charAt(0)+r.substr(2,n)+"."+r.substr(2+n),r=r.replace(/^0+([1-9])/,"$1").replace(/^0+\\./,"0.");r=r.replace(/\\+-/,"-")}r=r.replace(/^([+-]?)(\\d*)\\.(\\d*)[Ee]/,function(f,c,o,l){return c+o+l.substr(0,(n+i)%n)+"."+l.substr(i)+"E"})}else r=t.toExponential(a);return e.match(/E\\+00$/)&&r.match(/e[+-]\\d$/)&&(r=r.substr(0,r.length-1)+"0"+r.charAt(r.length-1)),e.match(/E\\-/)&&r.match(/e\\+/)&&(r=r.replace(/e\\+/,"e")),r.replace("e","E")}var Ns=/# (\\?+)( ?)\\/( ?)(\\d+)/;function Oo(e,t,r){var a=parseInt(e[4],10),n=Math.round(t*a),i=Math.floor(n/a),s=n-i*a,f=a;return r+(i===0?"":""+i)+" "+(s===0?ze(" ",e[1].length+1+e[4].length):S0(s,e[1].length)+e[2]+"/"+e[3]+Qr(f,e[4].length))}function No(e,t,r){return r+(t===0?"":""+t)+ze(" ",e[1].length+2+e[4].length)}var Rs=/^#*0*\\.([0#]+)/,bs=/\\).*[0#]/,Ps=/\\(###\\) ###\\\\?-####/;function Sr(e){for(var t="",r,a=0;a!=e.length;++a)switch(r=e.charCodeAt(a)){case 35:break;case 63:t+=" ";break;case 48:t+="0";break;default:t+=String.fromCharCode(r)}return t}function Si(e,t){var r=Math.pow(10,t);return""+Math.round(e*r)/r}function Fi(e,t){var r=e-Math.floor(e),a=Math.pow(10,t);return t<(""+Math.round(r*a)).length?0:Math.round(r*a)}function Ro(e,t){return t<(""+Math.round((e-Math.floor(e))*Math.pow(10,t))).length?1:0}function bo(e){return e<2147483647&&e>-2147483648?""+(e>=0?e|0:e-1|0):""+Math.floor(e)}function Vr(e,t,r){if(e.charCodeAt(0)===40&&!t.match(bs)){var a=t.replace(/\\( */,"").replace(/ \\)/,"").replace(/\\)/,"");return r>=0?Vr("n",a,r):"("+Vr("n",a,-r)+")"}if(t.charCodeAt(t.length-1)===44)return Io(e,t,r);if(t.indexOf("%")!==-1)return Do(e,t,r);if(t.indexOf("E")!==-1)return Os(t,r);if(t.charCodeAt(0)===36)return"$"+Vr(e,t.substr(t.charAt(1)==" "?2:1),r);var n,i,s,f,c=Math.abs(r),o=r<0?"-":"";if(t.match(/^00+$/))return o+na(c,t.length);if(t.match(/^[#?]+$/))return n=na(r,0),n==="0"&&(n=""),n.length>t.length?n:Sr(t.substr(0,t.length-n.length))+n;if(i=t.match(Ns))return Oo(i,c,o);if(t.match(/^#+0+$/))return o+na(c,t.length-t.indexOf("0"));if(i=t.match(Rs))return n=Si(r,i[1].length).replace(/^([^\\.]+)$/,"$1."+Sr(i[1])).replace(/\\.$/,"."+Sr(i[1])).replace(/\\.(\\d*)$/,function(v,u){return"."+u+ze("0",Sr(i[1]).length-u.length)}),t.indexOf("0.")!==-1?n:n.replace(/^0\\./,".");if(t=t.replace(/^#+([0.])/,"$1"),i=t.match(/^(0*)\\.(#*)$/))return o+Si(c,i[2].length).replace(/\\.(\\d*[1-9])0*$/,".$1").replace(/^(-?\\d*)$/,"$1.").replace(/^0\\./,i[1].length?"0.":".");if(i=t.match(/^#{1,3},##0(\\.?)$/))return o+Ct(na(c,0));if(i=t.match(/^#,##0\\.([#0]*0)$/))return r<0?"-"+Vr(e,t,-r):Ct(""+(Math.floor(r)+Ro(r,i[1].length)))+"."+Qr(Fi(r,i[1].length),i[1].length);if(i=t.match(/^#,#*,#0/))return Vr(e,t.replace(/^#,#*,/,""),r);if(i=t.match(/^([0#]+)(\\\\?-([0#]+))+$/))return n=la(Vr(e,t.replace(/[\\\\-]/g,""),r)),s=0,la(la(t.replace(/\\\\/g,"")).replace(/[0#]/g,function(v){return s<n.length?n.charAt(s++):v==="0"?"0":""}));if(t.match(Ps))return n=Vr(e,"##########",r),"("+n.substr(0,3)+") "+n.substr(3,3)+"-"+n.substr(6);var l="";if(i=t.match(/^([#0?]+)( ?)\\/( ?)([#0?]+)/))return s=Math.min(i[4].length,7),f=Sn(c,Math.pow(10,s)-1,!1),n=""+o,l=pt("n",i[1],f[1]),l.charAt(l.length-1)==" "&&(l=l.substr(0,l.length-1)+"0"),n+=l+i[2]+"/"+i[3],l=Tn(f[2],s),l.length<i[4].length&&(l=Sr(i[4].substr(i[4].length-l.length))+l),n+=l,n;if(i=t.match(/^# ([#0?]+)( ?)\\/( ?)([#0?]+)/))return s=Math.min(Math.max(i[1].length,i[4].length),7),f=Sn(c,Math.pow(10,s)-1,!0),o+(f[0]||(f[1]?"":"0"))+" "+(f[1]?S0(f[1],s)+i[2]+"/"+i[3]+Tn(f[2],s):ze(" ",2*s+1+i[2].length+i[3].length));if(i=t.match(/^[#0?]+$/))return n=na(r,0),t.length<=n.length?n:Sr(t.substr(0,t.length-n.length))+n;if(i=t.match(/^([#0?]+)\\.([#0]+)$/)){n=""+r.toFixed(Math.min(i[2].length,10)).replace(/([^0])0+$/,"$1"),s=n.indexOf(".");var h=t.indexOf(".")-s,x=t.length-n.length-h;return Sr(t.substr(0,h)+n+t.substr(t.length-x))}if(i=t.match(/^00,000\\.([#0]*0)$/))return s=Fi(r,i[1].length),r<0?"-"+Vr(e,t,-r):Ct(bo(r)).replace(/^\\d,\\d{3}$/,"0$&").replace(/^\\d*$/,function(v){return"00,"+(v.length<3?Qr(0,3-v.length):"")+v})+"."+Qr(s,i[1].length);switch(t){case"###,##0.00":return Vr(e,"#,##0.00",r);case"###,###":case"##,###":case"#,###":var d=Ct(na(c,0));return d!=="0"?o+d:"";case"###,###.00":return Vr(e,"###,##0.00",r).replace(/^0\\./,".");case"#,###.00":return Vr(e,"#,##0.00",r).replace(/^0\\./,".");default:}throw new Error("unsupported format |"+t+"|")}function Po(e,t,r){for(var a=t.length-1;t.charCodeAt(a-1)===44;)--a;return pt(e,t.substr(0,a),r/Math.pow(10,3*(t.length-a)))}function Lo(e,t,r){var a=t.replace(Is,""),n=t.length-a.length;return pt(e,a,r*Math.pow(10,2*n))+ze("%",n)}function Ls(e,t){var r,a=e.indexOf("E")-e.indexOf(".")-1;if(e.match(/^#+0.0E\\+0$/)){if(t==0)return"0.0E+0";if(t<0)return"-"+Ls(e,-t);var n=e.indexOf(".");n===-1&&(n=e.indexOf("E"));var i=Math.floor(Math.log(t)*Math.LOG10E)%n;if(i<0&&(i+=n),r=(t/Math.pow(10,i)).toPrecision(a+1+(n+i)%n),!r.match(/[Ee]/)){var s=Math.floor(Math.log(t)*Math.LOG10E);r.indexOf(".")===-1?r=r.charAt(0)+"."+r.substr(1)+"E+"+(s-r.length+i):r+="E+"+(s-i),r=r.replace(/\\+-/,"-")}r=r.replace(/^([+-]?)(\\d*)\\.(\\d*)[Ee]/,function(f,c,o,l){return c+o+l.substr(0,(n+i)%n)+"."+l.substr(i)+"E"})}else r=t.toExponential(a);return e.match(/E\\+00$/)&&r.match(/e[+-]\\d$/)&&(r=r.substr(0,r.length-1)+"0"+r.charAt(r.length-1)),e.match(/E\\-/)&&r.match(/e\\+/)&&(r=r.replace(/e\\+/,"e")),r.replace("e","E")}function st(e,t,r){if(e.charCodeAt(0)===40&&!t.match(bs)){var a=t.replace(/\\( */,"").replace(/ \\)/,"").replace(/\\)/,"");return r>=0?st("n",a,r):"("+st("n",a,-r)+")"}if(t.charCodeAt(t.length-1)===44)return Po(e,t,r);if(t.indexOf("%")!==-1)return Lo(e,t,r);if(t.indexOf("E")!==-1)return Ls(t,r);if(t.charCodeAt(0)===36)return"$"+st(e,t.substr(t.charAt(1)==" "?2:1),r);var n,i,s,f,c=Math.abs(r),o=r<0?"-":"";if(t.match(/^00+$/))return o+Qr(c,t.length);if(t.match(/^[#?]+$/))return n=""+r,r===0&&(n=""),n.length>t.length?n:Sr(t.substr(0,t.length-n.length))+n;if(i=t.match(Ns))return No(i,c,o);if(t.match(/^#+0+$/))return o+Qr(c,t.length-t.indexOf("0"));if(i=t.match(Rs))return n=(""+r).replace(/^([^\\.]+)$/,"$1."+Sr(i[1])).replace(/\\.$/,"."+Sr(i[1])),n=n.replace(/\\.(\\d*)$/,function(v,u){return"."+u+ze("0",Sr(i[1]).length-u.length)}),t.indexOf("0.")!==-1?n:n.replace(/^0\\./,".");if(t=t.replace(/^#+([0.])/,"$1"),i=t.match(/^(0*)\\.(#*)$/))return o+(""+c).replace(/\\.(\\d*[1-9])0*$/,".$1").replace(/^(-?\\d*)$/,"$1.").replace(/^0\\./,i[1].length?"0.":".");if(i=t.match(/^#{1,3},##0(\\.?)$/))return o+Ct(""+c);if(i=t.match(/^#,##0\\.([#0]*0)$/))return r<0?"-"+st(e,t,-r):Ct(""+r)+"."+ze("0",i[1].length);if(i=t.match(/^#,#*,#0/))return st(e,t.replace(/^#,#*,/,""),r);if(i=t.match(/^([0#]+)(\\\\?-([0#]+))+$/))return n=la(st(e,t.replace(/[\\\\-]/g,""),r)),s=0,la(la(t.replace(/\\\\/g,"")).replace(/[0#]/g,function(v){return s<n.length?n.charAt(s++):v==="0"?"0":""}));if(t.match(Ps))return n=st(e,"##########",r),"("+n.substr(0,3)+") "+n.substr(3,3)+"-"+n.substr(6);var l="";if(i=t.match(/^([#0?]+)( ?)\\/( ?)([#0?]+)/))return s=Math.min(i[4].length,7),f=Sn(c,Math.pow(10,s)-1,!1),n=""+o,l=pt("n",i[1],f[1]),l.charAt(l.length-1)==" "&&(l=l.substr(0,l.length-1)+"0"),n+=l+i[2]+"/"+i[3],l=Tn(f[2],s),l.length<i[4].length&&(l=Sr(i[4].substr(i[4].length-l.length))+l),n+=l,n;if(i=t.match(/^# ([#0?]+)( ?)\\/( ?)([#0?]+)/))return s=Math.min(Math.max(i[1].length,i[4].length),7),f=Sn(c,Math.pow(10,s)-1,!0),o+(f[0]||(f[1]?"":"0"))+" "+(f[1]?S0(f[1],s)+i[2]+"/"+i[3]+Tn(f[2],s):ze(" ",2*s+1+i[2].length+i[3].length));if(i=t.match(/^[#0?]+$/))return n=""+r,t.length<=n.length?n:Sr(t.substr(0,t.length-n.length))+n;if(i=t.match(/^([#0]+)\\.([#0]+)$/)){n=""+r.toFixed(Math.min(i[2].length,10)).replace(/([^0])0+$/,"$1"),s=n.indexOf(".");var h=t.indexOf(".")-s,x=t.length-n.length-h;return Sr(t.substr(0,h)+n+t.substr(t.length-x))}if(i=t.match(/^00,000\\.([#0]*0)$/))return r<0?"-"+st(e,t,-r):Ct(""+r).replace(/^\\d,\\d{3}$/,"0$&").replace(/^\\d*$/,function(v){return"00,"+(v.length<3?Qr(0,3-v.length):"")+v})+"."+Qr(0,i[1].length);switch(t){case"###,###":case"##,###":case"#,###":var d=Ct(""+c);return d!=="0"?o+d:"";default:if(t.match(/\\.[0#?]*$/))return st(e,t.slice(0,t.lastIndexOf(".")),r)+Sr(t.slice(t.lastIndexOf(".")))}throw new Error("unsupported format |"+t+"|")}function pt(e,t,r){return(r|0)===r?st(e,t,r):Vr(e,t,r)}function Bo(e){for(var t=[],r=!1,a=0,n=0;a<e.length;++a)switch(e.charCodeAt(a)){case 34:r=!r;break;case 95:case 42:case 92:++a;break;case 59:t[t.length]=e.substr(n,a-n),n=a+1}if(t[t.length]=e.substr(n),r===!0)throw new Error("Format |"+e+"| unterminated string ");return t}var Bs=/\\[[HhMmSs\\u0E0A\\u0E19\\u0E17]*\\]/;function qt(e){for(var t=0,r="",a="";t<e.length;)switch(r=e.charAt(t)){case"G":En(e,t)&&(t+=6),t++;break;case'"':for(;e.charCodeAt(++t)!==34&&t<e.length;);++t;break;case"\\\\":t+=2;break;case"_":t+=2;break;case"@":++t;break;case"B":case"b":if(e.charAt(t+1)==="1"||e.charAt(t+1)==="2")return!0;case"M":case"D":case"Y":case"H":case"S":case"E":case"m":case"d":case"y":case"h":case"s":case"e":case"g":return!0;case"A":case"a":case"\\u4E0A":if(e.substr(t,3).toUpperCase()==="A/P"||e.substr(t,5).toUpperCase()==="AM/PM"||e.substr(t,5).toUpperCase()==="\\u4E0A\\u5348/\\u4E0B\\u5348")return!0;++t;break;case"[":for(a=r;e.charAt(t++)!=="]"&&t<e.length;)a+=e.charAt(t);if(a.match(Bs))return!0;break;case".":case"0":case"#":for(;t<e.length&&("0#?.,E+-%".indexOf(r=e.charAt(++t))>-1||r=="\\\\"&&e.charAt(t+1)=="-"&&"0#".indexOf(e.charAt(t+2))>-1););break;case"?":for(;e.charAt(++t)===r;);break;case"*":++t,(e.charAt(t)==" "||e.charAt(t)=="*")&&++t;break;case"(":case")":++t;break;case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(;t<e.length&&"0123456789".indexOf(e.charAt(++t))>-1;);break;case" ":++t;break;default:++t;break}return!1}function Mo(e,t,r,a){for(var n=[],i="",s=0,f="",c="t",o,l,h,x="H";s<e.length;)switch(f=e.charAt(s)){case"G":if(!En(e,s))throw new Error("unrecognized character "+f+" in "+e);n[n.length]={t:"G",v:"General"},s+=7;break;case'"':for(i="";(h=e.charCodeAt(++s))!==34&&s<e.length;)i+=String.fromCharCode(h);n[n.length]={t:"t",v:i},++s;break;case"\\\\":var d=e.charAt(++s),v=d==="("||d===")"?d:"t";n[n.length]={t:v,v:d},++s;break;case"_":n[n.length]={t:"t",v:" "},s+=2;break;case"@":n[n.length]={t:"T",v:t},++s;break;case"B":case"b":if(e.charAt(s+1)==="1"||e.charAt(s+1)==="2"){if(o==null&&(o=At(t,r,e.charAt(s+1)==="2"),o==null))return"";n[n.length]={t:"X",v:e.substr(s,2)},c=f,s+=2;break}case"M":case"D":case"Y":case"H":case"S":case"E":f=f.toLowerCase();case"m":case"d":case"y":case"h":case"s":case"e":case"g":if(t<0||o==null&&(o=At(t,r),o==null))return"";for(i=f;++s<e.length&&e.charAt(s).toLowerCase()===f;)i+=f;f==="m"&&c.toLowerCase()==="h"&&(f="M"),f==="h"&&(f=x),n[n.length]={t:f,v:i},c=f;break;case"A":case"a":case"\\u4E0A":var u={t:f,v:f};if(o==null&&(o=At(t,r)),e.substr(s,3).toUpperCase()==="A/P"?(o!=null&&(u.v=o.H>=12?"P":"A"),u.t="T",x="h",s+=3):e.substr(s,5).toUpperCase()==="AM/PM"?(o!=null&&(u.v=o.H>=12?"PM":"AM"),u.t="T",s+=5,x="h"):e.substr(s,5).toUpperCase()==="\\u4E0A\\u5348/\\u4E0B\\u5348"?(o!=null&&(u.v=o.H>=12?"\\u4E0B\\u5348":"\\u4E0A\\u5348"),u.t="T",s+=5,x="h"):(u.t="t",++s),o==null&&u.t==="T")return"";n[n.length]=u,c=f;break;case"[":for(i=f;e.charAt(s++)!=="]"&&s<e.length;)i+=e.charAt(s);if(i.slice(-1)!=="]")throw'unterminated "[" block: |'+i+"|";if(i.match(Bs)){if(o==null&&(o=At(t,r),o==null))return"";n[n.length]={t:"Z",v:i.toLowerCase()},c=i.charAt(1)}else i.indexOf("$")>-1&&(i=(i.match(/\\$([^-\\[\\]]*)/)||[])[1]||"$",qt(e)||(n[n.length]={t:"t",v:i}));break;case".":if(o!=null){for(i=f;++s<e.length&&(f=e.charAt(s))==="0";)i+=f;n[n.length]={t:"s",v:i};break}case"0":case"#":for(i=f;++s<e.length&&"0#?.,E+-%".indexOf(f=e.charAt(s))>-1;)i+=f;n[n.length]={t:"n",v:i};break;case"?":for(i=f;e.charAt(++s)===f;)i+=f;n[n.length]={t:f,v:i},c=f;break;case"*":++s,(e.charAt(s)==" "||e.charAt(s)=="*")&&++s;break;case"(":case")":n[n.length]={t:a===1?"t":f,v:f},++s;break;case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(i=f;s<e.length&&"0123456789".indexOf(e.charAt(++s))>-1;)i+=e.charAt(s);n[n.length]={t:"D",v:i};break;case" ":n[n.length]={t:f,v:f},++s;break;case"$":n[n.length]={t:"t",v:"$"},++s;break;default:if(",$-+/():!^&'~{}<>=\\u20ACacfijklopqrtuvwxzP".indexOf(f)===-1)throw new Error("unrecognized character "+f+" in "+e);n[n.length]={t:"t",v:f},++s;break}var m=0,w=0,T;for(s=n.length-1,c="t";s>=0;--s)switch(n[s].t){case"h":case"H":n[s].t=x,c="h",m<1&&(m=1);break;case"s":(T=n[s].v.match(/\\.0+$/))&&(w=Math.max(w,T[0].length-1)),m<3&&(m=3);case"d":case"y":case"M":case"e":c=n[s].t;break;case"m":c==="s"&&(n[s].t="M",m<2&&(m=2));break;case"X":break;case"Z":m<1&&n[s].v.match(/[Hh]/)&&(m=1),m<2&&n[s].v.match(/[Mm]/)&&(m=2),m<3&&n[s].v.match(/[Ss]/)&&(m=3)}switch(m){case 0:break;case 1:o.u>=.5&&(o.u=0,++o.S),o.S>=60&&(o.S=0,++o.M),o.M>=60&&(o.M=0,++o.H);break;case 2:o.u>=.5&&(o.u=0,++o.S),o.S>=60&&(o.S=0,++o.M);break}var g="",N;for(s=0;s<n.length;++s)switch(n[s].t){case"t":case"T":case" ":case"D":break;case"X":n[s].v="",n[s].t=";";break;case"d":case"m":case"y":case"h":case"H":case"M":case"s":case"e":case"b":case"Z":n[s].v=Co(n[s].t.charCodeAt(0),n[s].v,o,w),n[s].t="t";break;case"n":case"?":for(N=s+1;n[N]!=null&&((f=n[N].t)==="?"||f==="D"||(f===" "||f==="t")&&n[N+1]!=null&&(n[N+1].t==="?"||n[N+1].t==="t"&&n[N+1].v==="/")||n[s].t==="("&&(f===" "||f==="n"||f===")")||f==="t"&&(n[N].v==="/"||n[N].v===" "&&n[N+1]!=null&&n[N+1].t=="?"));)n[s].v+=n[N].v,n[N]={v:"",t:";"},++N;g+=n[s].v,s=N-1;break;case"G":n[s].t="t",n[s].v=zt(t,r);break}var L="",O,F;if(g.length>0){g.charCodeAt(0)==40?(O=t<0&&g.charCodeAt(0)===45?-t:t,F=pt("n",g,O)):(O=t<0&&a>1?-t:t,F=pt("n",g,O),O<0&&n[0]&&n[0].t=="t"&&(F=F.substr(1),n[0].v="-"+n[0].v)),N=F.length-1;var b=n.length;for(s=0;s<n.length;++s)if(n[s]!=null&&n[s].t!="t"&&n[s].v.indexOf(".")>-1){b=s;break}var R=n.length;if(b===n.length&&F.indexOf("E")===-1){for(s=n.length-1;s>=0;--s)n[s]==null||"n?".indexOf(n[s].t)===-1||(N>=n[s].v.length-1?(N-=n[s].v.length,n[s].v=F.substr(N+1,n[s].v.length)):N<0?n[s].v="":(n[s].v=F.substr(0,N+1),N=-1),n[s].t="t",R=s);N>=0&&R<n.length&&(n[R].v=F.substr(0,N+1)+n[R].v)}else if(b!==n.length&&F.indexOf("E")===-1){for(N=F.indexOf(".")-1,s=b;s>=0;--s)if(!(n[s]==null||"n?".indexOf(n[s].t)===-1)){for(l=n[s].v.indexOf(".")>-1&&s===b?n[s].v.indexOf(".")-1:n[s].v.length-1,L=n[s].v.substr(l+1);l>=0;--l)N>=0&&(n[s].v.charAt(l)==="0"||n[s].v.charAt(l)==="#")&&(L=F.charAt(N--)+L);n[s].v=L,n[s].t="t",R=s}for(N>=0&&R<n.length&&(n[R].v=F.substr(0,N+1)+n[R].v),N=F.indexOf(".")+1,s=b;s<n.length;++s)if(!(n[s]==null||"n?(".indexOf(n[s].t)===-1&&s!==b)){for(l=n[s].v.indexOf(".")>-1&&s===b?n[s].v.indexOf(".")+1:0,L=n[s].v.substr(0,l);l<n[s].v.length;++l)N<F.length&&(L+=F.charAt(N++));n[s].v=L,n[s].t="t",R=s}}}for(s=0;s<n.length;++s)n[s]!=null&&"n?".indexOf(n[s].t)>-1&&(O=a>1&&t<0&&s>0&&n[s-1].v==="-"?-t:t,n[s].v=pt(n[s].t,n[s].v,O),n[s].t="t");var V="";for(s=0;s!==n.length;++s)n[s]!=null&&(V+=n[s].v);return V}var yi=/\\[(=|>[=]?|<[>=]?)(-?\\d+(?:\\.\\d*)?)\\]/;function Ai(e,t){if(t==null)return!1;var r=parseFloat(t[2]);switch(t[1]){case"=":if(e==r)return!0;break;case">":if(e>r)return!0;break;case"<":if(e<r)return!0;break;case"<>":if(e!=r)return!0;break;case">=":if(e>=r)return!0;break;case"<=":if(e<=r)return!0;break}return!1}function Uo(e,t){var r=Bo(e),a=r.length,n=r[a-1].indexOf("@");if(a<4&&n>-1&&--a,r.length>4)throw new Error("cannot find right format for |"+r.join("|")+"|");if(typeof t!="number")return[4,r.length===4||n>-1?r[r.length-1]:"@"];switch(r.length){case 1:r=n>-1?["General","General","General",r[0]]:[r[0],r[0],r[0],"@"];break;case 2:r=n>-1?[r[0],r[0],r[0],r[1]]:[r[0],r[1],r[0],"@"];break;case 3:r=n>-1?[r[0],r[1],r[0],r[2]]:[r[0],r[1],r[2],"@"];break;case 4:break}var i=t>0?r[0]:t<0?r[1]:r[2];if(r[0].indexOf("[")===-1&&r[1].indexOf("[")===-1)return[a,i];if(r[0].match(/\\[[=<>]/)!=null||r[1].match(/\\[[=<>]/)!=null){var s=r[0].match(yi),f=r[1].match(yi);return Ai(t,s)?[a,r[0]]:Ai(t,f)?[a,r[1]]:[a,r[s!=null&&f!=null?2:1]]}return[a,i]}function Mr(e,t,r){r==null&&(r={});var a="";switch(typeof e){case"string":e=="m/d/yy"&&r.dateNF?a=r.dateNF:a=e;break;case"number":e==14&&r.dateNF?a=r.dateNF:a=(r.table!=null?r.table:me)[e],a==null&&(a=r.table&&r.table[Ei[e]]||me[Ei[e]]),a==null&&(a=ko[e]||"General");break}if(En(a,0))return zt(t,r);t instanceof Date&&(t=Ds(t,r.date1904));var n=Uo(a,t);if(En(n[1]))return zt(t,r);if(t===!0)t="TRUE";else if(t===!1)t="FALSE";else if(t===""||t==null)return"";return Mo(n[1],t,r,n[0])}function ot(e,t){if(typeof t!="number"){t=+t||-1;for(var r=0;r<392;++r){if(me[r]==null){t<0&&(t=r);continue}if(me[r]==e){t=r;break}}t<0&&(t=391)}return me[t]=e,t}function Qa(e){for(var t=0;t!=392;++t)e[t]!==void 0&&ot(e[t],t)}function pa(){me=wo()}var Ms={format:Mr,load:ot,_table:me,load_table:Qa,parse_date_code:At,is_date:qt,get_table:function(){return Ms._table=me}},Wo={5:'"$"#,##0_);\\\\("$"#,##0\\\\)',6:'"$"#,##0_);[Red]\\\\("$"#,##0\\\\)',7:'"$"#,##0.00_);\\\\("$"#,##0.00\\\\)',8:'"$"#,##0.00_);[Red]\\\\("$"#,##0.00\\\\)',23:"General",24:"General",25:"General",26:"General",27:"m/d/yy",28:"m/d/yy",29:"m/d/yy",30:"m/d/yy",31:"m/d/yy",32:"h:mm:ss",33:"h:mm:ss",34:"h:mm:ss",35:"h:mm:ss",36:"m/d/yy",41:'_(* #,##0_);_(* (#,##0);_(* "-"_);_(@_)',42:'_("$"* #,##0_);_("$"* (#,##0);_("$"* "-"_);_(@_)',43:'_(* #,##0.00_);_(* (#,##0.00);_(* "-"??_);_(@_)',44:'_("$"* #,##0.00_);_("$"* (#,##0.00);_("$"* "-"??_);_(@_)',50:"m/d/yy",51:"m/d/yy",52:"m/d/yy",53:"m/d/yy",54:"m/d/yy",55:"m/d/yy",56:"m/d/yy",57:"m/d/yy",58:"m/d/yy",59:"0",60:"0.00",61:"#,##0",62:"#,##0.00",63:'"$"#,##0_);\\\\("$"#,##0\\\\)',64:'"$"#,##0_);[Red]\\\\("$"#,##0\\\\)',65:'"$"#,##0.00_);\\\\("$"#,##0.00\\\\)',66:'"$"#,##0.00_);[Red]\\\\("$"#,##0.00\\\\)',67:"0%",68:"0.00%",69:"# ?/?",70:"# ??/??",71:"m/d/yy",72:"m/d/yy",73:"d-mmm-yy",74:"d-mmm",75:"mmm-yy",76:"h:mm",77:"h:mm:ss",78:"m/d/yy h:mm",79:"mm:ss",80:"[h]:mm:ss",81:"mmss.0"},Us=/[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;function Ho(e){var t=typeof e=="number"?me[e]:e;return t=t.replace(Us,"(\\\\d+)"),new RegExp("^"+t+"$")}function Vo(e,t,r){var a=-1,n=-1,i=-1,s=-1,f=-1,c=-1;(t.match(Us)||[]).forEach(function(h,x){var d=parseInt(r[x+1],10);switch(h.toLowerCase().charAt(0)){case"y":a=d;break;case"d":i=d;break;case"h":s=d;break;case"s":c=d;break;case"m":s>=0?f=d:n=d;break}}),c>=0&&f==-1&&n>=0&&(f=n,n=-1);var o=(""+(a>=0?a:new Date().getFullYear())).slice(-4)+"-"+("00"+(n>=1?n:1)).slice(-2)+"-"+("00"+(i>=1?i:1)).slice(-2);o.length==7&&(o="0"+o),o.length==8&&(o="20"+o);var l=("00"+(s>=0?s:0)).slice(-2)+":"+("00"+(f>=0?f:0)).slice(-2)+":"+("00"+(c>=0?c:0)).slice(-2);return s==-1&&f==-1&&c==-1?o:a==-1&&n==-1&&i==-1?l:o+"T"+l}var Xo=function(){var e={};e.version="1.2.0";function t(){for(var F=0,b=new Array(256),R=0;R!=256;++R)F=R,F=F&1?-306674912^F>>>1:F>>>1,F=F&1?-306674912^F>>>1:F>>>1,F=F&1?-306674912^F>>>1:F>>>1,F=F&1?-306674912^F>>>1:F>>>1,F=F&1?-306674912^F>>>1:F>>>1,F=F&1?-306674912^F>>>1:F>>>1,F=F&1?-306674912^F>>>1:F>>>1,F=F&1?-306674912^F>>>1:F>>>1,b[R]=F;return typeof Int32Array!="undefined"?new Int32Array(b):b}var r=t();function a(F){var b=0,R=0,V=0,X=typeof Int32Array!="undefined"?new Int32Array(4096):new Array(4096);for(V=0;V!=256;++V)X[V]=F[V];for(V=0;V!=256;++V)for(R=F[V],b=256+V;b<4096;b+=256)R=X[b]=R>>>8^F[R&255];var P=[];for(V=1;V!=16;++V)P[V-1]=typeof Int32Array!="undefined"?X.subarray(V*256,V*256+256):X.slice(V*256,V*256+256);return P}var n=a(r),i=n[0],s=n[1],f=n[2],c=n[3],o=n[4],l=n[5],h=n[6],x=n[7],d=n[8],v=n[9],u=n[10],m=n[11],w=n[12],T=n[13],g=n[14];function N(F,b){for(var R=b^-1,V=0,X=F.length;V<X;)R=R>>>8^r[(R^F.charCodeAt(V++))&255];return~R}function L(F,b){for(var R=b^-1,V=F.length-15,X=0;X<V;)R=g[F[X++]^R&255]^T[F[X++]^R>>8&255]^w[F[X++]^R>>16&255]^m[F[X++]^R>>>24]^u[F[X++]]^v[F[X++]]^d[F[X++]]^x[F[X++]]^h[F[X++]]^l[F[X++]]^o[F[X++]]^c[F[X++]]^f[F[X++]]^s[F[X++]]^i[F[X++]]^r[F[X++]];for(V+=15;X<V;)R=R>>>8^r[(R^F[X++])&255];return~R}function O(F,b){for(var R=b^-1,V=0,X=F.length,P=0,ee=0;V<X;)P=F.charCodeAt(V++),P<128?R=R>>>8^r[(R^P)&255]:P<2048?(R=R>>>8^r[(R^(192|P>>6&31))&255],R=R>>>8^r[(R^(128|P&63))&255]):P>=55296&&P<57344?(P=(P&1023)+64,ee=F.charCodeAt(V++)&1023,R=R>>>8^r[(R^(240|P>>8&7))&255],R=R>>>8^r[(R^(128|P>>2&63))&255],R=R>>>8^r[(R^(128|ee>>6&15|(P&3)<<4))&255],R=R>>>8^r[(R^(128|ee&63))&255]):(R=R>>>8^r[(R^(224|P>>12&15))&255],R=R>>>8^r[(R^(128|P>>6&63))&255],R=R>>>8^r[(R^(128|P&63))&255]);return~R}return e.table=r,e.bstr=N,e.buf=L,e.str=O,e}(),ve=function(){var t={};t.version="1.2.1";function r(p,E){for(var _=p.split("/"),k=E.split("/"),S=0,y=0,B=Math.min(_.length,k.length);S<B;++S){if(y=_[S].length-k[S].length)return y;if(_[S]!=k[S])return _[S]<k[S]?-1:1}return _.length-k.length}function a(p){if(p.charAt(p.length-1)=="/")return p.slice(0,-1).indexOf("/")===-1?p:a(p.slice(0,-1));var E=p.lastIndexOf("/");return E===-1?p:p.slice(0,E+1)}function n(p){if(p.charAt(p.length-1)=="/")return n(p.slice(0,-1));var E=p.lastIndexOf("/");return E===-1?p:p.slice(E+1)}function i(p,E){typeof E=="string"&&(E=new Date(E));var _=E.getHours();_=_<<6|E.getMinutes(),_=_<<5|E.getSeconds()>>>1,p.write_shift(2,_);var k=E.getFullYear()-1980;k=k<<4|E.getMonth()+1,k=k<<5|E.getDate(),p.write_shift(2,k)}function s(p){var E=p.read_shift(2)&65535,_=p.read_shift(2)&65535,k=new Date,S=_&31;_>>>=5;var y=_&15;_>>>=4,k.setMilliseconds(0),k.setFullYear(_+1980),k.setMonth(y-1),k.setDate(S);var B=E&31;E>>>=5;var z=E&63;return E>>>=6,k.setHours(E),k.setMinutes(z),k.setSeconds(B<<1),k}function f(p){hr(p,0);for(var E={},_=0;p.l<=p.length-4;){var k=p.read_shift(2),S=p.read_shift(2),y=p.l+S,B={};switch(k){case 21589:_=p.read_shift(1),_&1&&(B.mtime=p.read_shift(4)),S>5&&(_&2&&(B.atime=p.read_shift(4)),_&4&&(B.ctime=p.read_shift(4))),B.mtime&&(B.mt=new Date(B.mtime*1e3));break}p.l=y,E[k]=B}return E}var c;function o(){return c||(c={})}function l(p,E){if(p[0]==80&&p[1]==75)return _i(p,E);if((p[0]|32)==109&&(p[1]|32)==105)return ao(p,E);if(p.length<512)throw new Error("CFB file size "+p.length+" < 512");var _=3,k=512,S=0,y=0,B=0,z=0,W=0,M=[],H=p.slice(0,512);hr(H,0);var q=h(H);switch(_=q[0],_){case 3:k=512;break;case 4:k=4096;break;case 0:if(q[1]==0)return _i(p,E);default:throw new Error("Major Version: Expected 3 or 4 saw "+_)}k!==512&&(H=p.slice(0,k),hr(H,28));var ne=p.slice(0,k);x(H,_);var he=H.read_shift(4,"i");if(_===3&&he!==0)throw new Error("# Directory Sectors: Expected 0 saw "+he);H.l+=4,B=H.read_shift(4,"i"),H.l+=4,H.chk("00100000","Mini Stream Cutoff Size: "),z=H.read_shift(4,"i"),S=H.read_shift(4,"i"),W=H.read_shift(4,"i"),y=H.read_shift(4,"i");for(var ie=-1,fe=0;fe<109&&(ie=H.read_shift(4,"i"),!(ie<0));++fe)M[fe]=ie;var _e=d(p,k);m(W,y,_e,k,M);var We=T(_e,B,M,k);We[B].name="!Directory",S>0&&z!==ee&&(We[z].name="!MiniFAT"),We[M[0]].name="!FAT",We.fat_addrs=M,We.ssz=k;var Cr={},er=[],Nr=[],Ea=[];g(B,We,_e,er,S,Cr,Nr,z),v(Nr,Ea,er),er.shift();var Sa={FileIndex:Nr,FullPaths:Ea};return E&&E.raw&&(Sa.raw={header:ne,sectors:_e}),Sa}function h(p){if(p[p.l]==80&&p[p.l+1]==75)return[0,0];p.chk(le,"Header Signature: "),p.l+=16;var E=p.read_shift(2,"u");return[p.read_shift(2,"u"),E]}function x(p,E){var _=9;switch(p.l+=2,_=p.read_shift(2)){case 9:if(E!=3)throw new Error("Sector Shift: Expected 9 saw "+_);break;case 12:if(E!=4)throw new Error("Sector Shift: Expected 12 saw "+_);break;default:throw new Error("Sector Shift: Expected 9 or 12 saw "+_)}p.chk("0600","Mini Sector Shift: "),p.chk("000000000000","Reserved: ")}function d(p,E){for(var _=Math.ceil(p.length/E)-1,k=[],S=1;S<_;++S)k[S-1]=p.slice(S*E,(S+1)*E);return k[_-1]=p.slice(_*E),k}function v(p,E,_){for(var k=0,S=0,y=0,B=0,z=0,W=_.length,M=[],H=[];k<W;++k)M[k]=H[k]=k,E[k]=_[k];for(;z<H.length;++z)k=H[z],S=p[k].L,y=p[k].R,B=p[k].C,M[k]===k&&(S!==-1&&M[S]!==S&&(M[k]=M[S]),y!==-1&&M[y]!==y&&(M[k]=M[y])),B!==-1&&(M[B]=k),S!==-1&&k!=M[k]&&(M[S]=M[k],H.lastIndexOf(S)<z&&H.push(S)),y!==-1&&k!=M[k]&&(M[y]=M[k],H.lastIndexOf(y)<z&&H.push(y));for(k=1;k<W;++k)M[k]===k&&(y!==-1&&M[y]!==y?M[k]=M[y]:S!==-1&&M[S]!==S&&(M[k]=M[S]));for(k=1;k<W;++k)if(p[k].type!==0){if(z=k,z!=M[z])do z=M[z],E[k]=E[z]+"/"+E[k];while(z!==0&&M[z]!==-1&&z!=M[z]);M[k]=-1}for(E[0]+="/",k=1;k<W;++k)p[k].type!==2&&(E[k]+="/")}function u(p,E,_){for(var k=p.start,S=p.size,y=[],B=k;_&&S>0&&B>=0;)y.push(E.slice(B*P,B*P+P)),S-=P,B=Ut(_,B*4);return y.length===0?G(0):or(y).slice(0,p.size)}function m(p,E,_,k,S){var y=ee;if(p===ee){if(E!==0)throw new Error("DIFAT chain shorter than expected")}else if(p!==-1){var B=_[p],z=(k>>>2)-1;if(!B)return;for(var W=0;W<z&&(y=Ut(B,W*4))!==ee;++W)S.push(y);m(Ut(B,k-4),E-1,_,k,S)}}function w(p,E,_,k,S){var y=[],B=[];S||(S=[]);var z=k-1,W=0,M=0;for(W=E;W>=0;){S[W]=!0,y[y.length]=W,B.push(p[W]);var H=_[Math.floor(W*4/k)];if(M=W*4&z,k<4+M)throw new Error("FAT boundary crossed: "+W+" 4 "+k);if(!p[H])break;W=Ut(p[H],M)}return{nodes:y,data:Ui([B])}}function T(p,E,_,k){var S=p.length,y=[],B=[],z=[],W=[],M=k-1,H=0,q=0,ne=0,he=0;for(H=0;H<S;++H)if(z=[],ne=H+E,ne>=S&&(ne-=S),!B[ne]){W=[];var ie=[];for(q=ne;q>=0;){ie[q]=!0,B[q]=!0,z[z.length]=q,W.push(p[q]);var fe=_[Math.floor(q*4/k)];if(he=q*4&M,k<4+he)throw new Error("FAT boundary crossed: "+q+" 4 "+k);if(!p[fe]||(q=Ut(p[fe],he),ie[q]))break}y[ne]={nodes:z,data:Ui([W])}}return y}function g(p,E,_,k,S,y,B,z){for(var W=0,M=k.length?2:0,H=E[p].data,q=0,ne=0,he;q<H.length;q+=128){var ie=H.slice(q,q+128);hr(ie,64),ne=ie.read_shift(2),he=Wn(ie,0,ne-M),k.push(he);var fe={name:he,type:ie.read_shift(1),color:ie.read_shift(1),L:ie.read_shift(4,"i"),R:ie.read_shift(4,"i"),C:ie.read_shift(4,"i"),clsid:ie.read_shift(16),state:ie.read_shift(4,"i"),start:0,size:0},_e=ie.read_shift(2)+ie.read_shift(2)+ie.read_shift(2)+ie.read_shift(2);_e!==0&&(fe.ct=N(ie,ie.l-8));var We=ie.read_shift(2)+ie.read_shift(2)+ie.read_shift(2)+ie.read_shift(2);We!==0&&(fe.mt=N(ie,ie.l-8)),fe.start=ie.read_shift(4,"i"),fe.size=ie.read_shift(4,"i"),fe.size<0&&fe.start<0&&(fe.size=fe.type=0,fe.start=ee,fe.name=""),fe.type===5?(W=fe.start,S>0&&W!==ee&&(E[W].name="!StreamData")):fe.size>=4096?(fe.storage="fat",E[fe.start]===void 0&&(E[fe.start]=w(_,fe.start,E.fat_addrs,E.ssz)),E[fe.start].name=fe.name,fe.content=E[fe.start].data.slice(0,fe.size)):(fe.storage="minifat",fe.size<0?fe.size=0:W!==ee&&fe.start!==ee&&E[W]&&(fe.content=u(fe,E[W].data,(E[z]||{}).data))),fe.content&&hr(fe.content,0),y[he]=fe,B.push(fe)}}function N(p,E){return new Date((cr(p,E+4)/1e7*Math.pow(2,32)+cr(p,E)/1e7-11644473600)*1e3)}function L(p,E){return o(),l(c.readFileSync(p),E)}function O(p,E){var _=E&&E.type;switch(_||Se&&Buffer.isBuffer(p)&&(_="buffer"),_||"base64"){case"file":return L(p,E);case"base64":return l(br(Br(p)),E);case"binary":return l(br(p),E)}return l(p,E)}function F(p,E){var _=E||{},k=_.root||"Root Entry";if(p.FullPaths||(p.FullPaths=[]),p.FileIndex||(p.FileIndex=[]),p.FullPaths.length!==p.FileIndex.length)throw new Error("inconsistent CFB structure");p.FullPaths.length===0&&(p.FullPaths[0]=k+"/",p.FileIndex[0]={name:k,type:5}),_.CLSID&&(p.FileIndex[0].clsid=_.CLSID),b(p)}function b(p){var E="Sh33tJ5";if(!ve.find(p,"/"+E)){var _=G(4);_[0]=55,_[1]=_[3]=50,_[2]=54,p.FileIndex.push({name:E,type:2,content:_,size:4,L:69,R:69,C:69}),p.FullPaths.push(p.FullPaths[0]+E),R(p)}}function R(p,E){F(p);for(var _=!1,k=!1,S=p.FullPaths.length-1;S>=0;--S){var y=p.FileIndex[S];switch(y.type){case 0:k?_=!0:(p.FileIndex.pop(),p.FullPaths.pop());break;case 1:case 2:case 5:k=!0,isNaN(y.R*y.L*y.C)&&(_=!0),y.R>-1&&y.L>-1&&y.R==y.L&&(_=!0);break;default:_=!0;break}}if(!(!_&&!E)){var B=new Date(1987,1,19),z=0,W=Object.create?Object.create(null):{},M=[];for(S=0;S<p.FullPaths.length;++S)W[p.FullPaths[S]]=!0,p.FileIndex[S].type!==0&&M.push([p.FullPaths[S],p.FileIndex[S]]);for(S=0;S<M.length;++S){var H=a(M[S][0]);k=W[H],k||(M.push([H,{name:n(H).replace("/",""),type:1,clsid:de,ct:B,mt:B,content:null}]),W[H]=!0)}for(M.sort(function(he,ie){return r(he[0],ie[0])}),p.FullPaths=[],p.FileIndex=[],S=0;S<M.length;++S)p.FullPaths[S]=M[S][0],p.FileIndex[S]=M[S][1];for(S=0;S<M.length;++S){var q=p.FileIndex[S],ne=p.FullPaths[S];if(q.name=n(ne).replace("/",""),q.L=q.R=q.C=-(q.color=1),q.size=q.content?q.content.length:0,q.start=0,q.clsid=q.clsid||de,S===0)q.C=M.length>1?1:-1,q.size=0,q.type=5;else if(ne.slice(-1)=="/"){for(z=S+1;z<M.length&&a(p.FullPaths[z])!=ne;++z);for(q.C=z>=M.length?-1:z,z=S+1;z<M.length&&a(p.FullPaths[z])!=a(ne);++z);q.R=z>=M.length?-1:z,q.type=1}else a(p.FullPaths[S+1]||"")==a(ne)&&(q.R=S+1),q.type=2}}}function V(p,E){var _=E||{};if(_.fileType=="mad")return no(p,_);switch(R(p),_.fileType){case"zip":return qc(p,_)}var k=function(he){for(var ie=0,fe=0,_e=0;_e<he.FileIndex.length;++_e){var We=he.FileIndex[_e];if(We.content){var Cr=We.content.length;Cr>0&&(Cr<4096?ie+=Cr+63>>6:fe+=Cr+511>>9)}}for(var er=he.FullPaths.length+3>>2,Nr=ie+7>>3,Ea=ie+127>>7,Sa=Nr+fe+er+Ea,Mt=Sa+127>>7,Yn=Mt<=109?0:Math.ceil((Mt-109)/127);Sa+Mt+Yn+127>>7>Mt;)Yn=++Mt<=109?0:Math.ceil((Mt-109)/127);var vt=[1,Yn,Mt,Ea,er,fe,ie,0];return he.FileIndex[0].size=ie<<6,vt[7]=(he.FileIndex[0].start=vt[0]+vt[1]+vt[2]+vt[3]+vt[4]+vt[5])+(vt[6]+7>>3),vt}(p),S=G(k[7]<<9),y=0,B=0;{for(y=0;y<8;++y)S.write_shift(1,re[y]);for(y=0;y<8;++y)S.write_shift(2,0);for(S.write_shift(2,62),S.write_shift(2,3),S.write_shift(2,65534),S.write_shift(2,9),S.write_shift(2,6),y=0;y<3;++y)S.write_shift(2,0);for(S.write_shift(4,0),S.write_shift(4,k[2]),S.write_shift(4,k[0]+k[1]+k[2]+k[3]-1),S.write_shift(4,0),S.write_shift(4,4096),S.write_shift(4,k[3]?k[0]+k[1]+k[2]-1:ee),S.write_shift(4,k[3]),S.write_shift(-4,k[1]?k[0]-1:ee),S.write_shift(4,k[1]),y=0;y<109;++y)S.write_shift(-4,y<k[2]?k[1]+y:-1)}if(k[1])for(B=0;B<k[1];++B){for(;y<236+B*127;++y)S.write_shift(-4,y<k[2]?k[1]+y:-1);S.write_shift(-4,B===k[1]-1?ee:B+1)}var z=function(he){for(B+=he;y<B-1;++y)S.write_shift(-4,y+1);he&&(++y,S.write_shift(-4,ee))};for(B=y=0,B+=k[1];y<B;++y)S.write_shift(-4,ue.DIFSECT);for(B+=k[2];y<B;++y)S.write_shift(-4,ue.FATSECT);z(k[3]),z(k[4]);for(var W=0,M=0,H=p.FileIndex[0];W<p.FileIndex.length;++W)H=p.FileIndex[W],H.content&&(M=H.content.length,!(M<4096)&&(H.start=B,z(M+511>>9)));for(z(k[6]+7>>3);S.l&511;)S.write_shift(-4,ue.ENDOFCHAIN);for(B=y=0,W=0;W<p.FileIndex.length;++W)H=p.FileIndex[W],H.content&&(M=H.content.length,!(!M||M>=4096)&&(H.start=B,z(M+63>>6)));for(;S.l&511;)S.write_shift(-4,ue.ENDOFCHAIN);for(y=0;y<k[4]<<2;++y){var q=p.FullPaths[y];if(!q||q.length===0){for(W=0;W<17;++W)S.write_shift(4,0);for(W=0;W<3;++W)S.write_shift(4,-1);for(W=0;W<12;++W)S.write_shift(4,0);continue}H=p.FileIndex[y],y===0&&(H.start=H.size?H.start-1:ee);var ne=y===0&&_.root||H.name;if(M=2*(ne.length+1),S.write_shift(64,ne,"utf16le"),S.write_shift(2,M),S.write_shift(1,H.type),S.write_shift(1,H.color),S.write_shift(-4,H.L),S.write_shift(-4,H.R),S.write_shift(-4,H.C),H.clsid)S.write_shift(16,H.clsid,"hex");else for(W=0;W<4;++W)S.write_shift(4,0);S.write_shift(4,H.state||0),S.write_shift(4,0),S.write_shift(4,0),S.write_shift(4,0),S.write_shift(4,0),S.write_shift(4,H.start),S.write_shift(4,H.size),S.write_shift(4,0)}for(y=1;y<p.FileIndex.length;++y)if(H=p.FileIndex[y],H.size>=4096)if(S.l=H.start+1<<9,Se&&Buffer.isBuffer(H.content))H.content.copy(S,S.l,0,H.size),S.l+=H.size+511&-512;else{for(W=0;W<H.size;++W)S.write_shift(1,H.content[W]);for(;W&511;++W)S.write_shift(1,0)}for(y=1;y<p.FileIndex.length;++y)if(H=p.FileIndex[y],H.size>0&&H.size<4096)if(Se&&Buffer.isBuffer(H.content))H.content.copy(S,S.l,0,H.size),S.l+=H.size+63&-64;else{for(W=0;W<H.size;++W)S.write_shift(1,H.content[W]);for(;W&63;++W)S.write_shift(1,0)}if(Se)S.l=S.length;else for(;S.l<S.length;)S.write_shift(1,0);return S}function X(p,E){var _=p.FullPaths.map(function(W){return W.toUpperCase()}),k=_.map(function(W){var M=W.split("/");return M[M.length-(W.slice(-1)=="/"?2:1)]}),S=!1;E.charCodeAt(0)===47?(S=!0,E=_[0].slice(0,-1)+E):S=E.indexOf("/")!==-1;var y=E.toUpperCase(),B=S===!0?_.indexOf(y):k.indexOf(y);if(B!==-1)return p.FileIndex[B];var z=!y.match(Ca);for(y=y.replace(_r,""),z&&(y=y.replace(Ca,"!")),B=0;B<_.length;++B)if((z?_[B].replace(Ca,"!"):_[B]).replace(_r,"")==y||(z?k[B].replace(Ca,"!"):k[B]).replace(_r,"")==y)return p.FileIndex[B];return null}var P=64,ee=-2,le="d0cf11e0a1b11ae1",re=[208,207,17,224,161,177,26,225],de="00000000000000000000000000000000",ue={MAXREGSECT:-6,DIFSECT:-4,FATSECT:-3,ENDOFCHAIN:ee,FREESECT:-1,HEADER_SIGNATURE:le,HEADER_MINOR_VERSION:"3e00",MAXREGSID:-6,NOSTREAM:-1,HEADER_CLSID:de,EntryTypes:["unknown","storage","stream","lockbytes","property","root"]};function Fe(p,E,_){o();var k=V(p,_);c.writeFileSync(E,k)}function ce(p){for(var E=new Array(p.length),_=0;_<p.length;++_)E[_]=String.fromCharCode(p[_]);return E.join("")}function xe(p,E){var _=V(p,E);switch(E&&E.type||"buffer"){case"file":return o(),c.writeFileSync(E.filename,_),_;case"binary":return typeof _=="string"?_:ce(_);case"base64":return Ua(typeof _=="string"?_:ce(_));case"buffer":if(Se)return Buffer.isBuffer(_)?_:_t(_);case"array":return typeof _=="string"?br(_):_}return _}var K;function C(p){try{var E=p.InflateRaw,_=new E;if(_._processChunk(new Uint8Array([3,0]),_._finishFlushFlag),_.bytesRead)K=p;else throw new Error("zlib does not expose bytesRead")}catch(k){console.error("cannot use native zlib: "+(k.message||k))}}function U(p,E){if(!K)return pi(p,E);var _=K.InflateRaw,k=new _,S=k._processChunk(p.slice(p.l),k._finishFlushFlag);return p.l+=k.bytesRead,S}function I(p){return K?K.deflateRawSync(p):ye(p)}var D=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],j=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],se=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];function Z(p){var E=(p<<1|p<<11)&139536|(p<<5|p<<15)&558144;return(E>>16|E>>8|E)&255}for(var Q=typeof Uint8Array!="undefined",Y=Q?new Uint8Array(256):[],we=0;we<256;++we)Y[we]=Z(we);function A(p,E){var _=Y[p&255];return E<=8?_>>>8-E:(_=_<<8|Y[p>>8&255],E<=16?_>>>16-E:(_=_<<8|Y[p>>16&255],_>>>24-E))}function Re(p,E){var _=E&7,k=E>>>3;return(p[k]|(_<=6?0:p[k+1]<<8))>>>_&3}function Ae(p,E){var _=E&7,k=E>>>3;return(p[k]|(_<=5?0:p[k+1]<<8))>>>_&7}function be(p,E){var _=E&7,k=E>>>3;return(p[k]|(_<=4?0:p[k+1]<<8))>>>_&15}function Ce(p,E){var _=E&7,k=E>>>3;return(p[k]|(_<=3?0:p[k+1]<<8))>>>_&31}function oe(p,E){var _=E&7,k=E>>>3;return(p[k]|(_<=1?0:p[k+1]<<8))>>>_&127}function Je(p,E,_){var k=E&7,S=E>>>3,y=(1<<_)-1,B=p[S]>>>k;return _<8-k||(B|=p[S+1]<<8-k,_<16-k)||(B|=p[S+2]<<16-k,_<24-k)||(B|=p[S+3]<<24-k),B&y}function Ur(p,E,_){var k=E&7,S=E>>>3;return k<=5?p[S]|=(_&7)<<k:(p[S]|=_<<k&255,p[S+1]=(_&7)>>8-k),E+3}function at(p,E,_){var k=E&7,S=E>>>3;return _=(_&1)<<k,p[S]|=_,E+1}function xt(p,E,_){var k=E&7,S=E>>>3;return _<<=k,p[S]|=_&255,_>>>=8,p[S+1]=_,E+8}function ka(p,E,_){var k=E&7,S=E>>>3;return _<<=k,p[S]|=_&255,_>>>=8,p[S+1]=_&255,p[S+2]=_>>>8,E+16}function Et(p,E){var _=p.length,k=2*_>E?2*_:E+5,S=0;if(_>=E)return p;if(Se){var y=wi(k);if(p.copy)p.copy(y);else for(;S<p.length;++S)y[S]=p[S];return y}else if(Q){var B=new Uint8Array(k);if(B.set)B.set(p);else for(;S<_;++S)B[S]=p[S];return B}return p.length=k,p}function Or(p){for(var E=new Array(p),_=0;_<p;++_)E[_]=0;return E}function dt(p,E,_){var k=1,S=0,y=0,B=0,z=0,W=p.length,M=Q?new Uint16Array(32):Or(32);for(y=0;y<32;++y)M[y]=0;for(y=W;y<_;++y)p[y]=0;W=p.length;var H=Q?new Uint16Array(W):Or(W);for(y=0;y<W;++y)M[S=p[y]]++,k<S&&(k=S),H[y]=0;for(M[0]=0,y=1;y<=k;++y)M[y+16]=z=z+M[y-1]<<1;for(y=0;y<W;++y)z=p[y],z!=0&&(H[y]=M[z+16]++);var q=0;for(y=0;y<W;++y)if(q=p[y],q!=0)for(z=A(H[y],k)>>k-q,B=(1<<k+4-q)-1;B>=0;--B)E[z|B<<q]=q&15|y<<4;return k}var St=Q?new Uint16Array(512):Or(512),Ta=Q?new Uint16Array(32):Or(32);if(!Q){for(var Er=0;Er<512;++Er)St[Er]=0;for(Er=0;Er<32;++Er)Ta[Er]=0}(function(){for(var p=[],E=0;E<32;E++)p.push(5);dt(p,Ta,32);var _=[];for(E=0;E<=143;E++)_.push(8);for(;E<=255;E++)_.push(9);for(;E<=279;E++)_.push(7);for(;E<=287;E++)_.push(8);dt(_,St,288)})();var nt=function(){for(var E=Q?new Uint8Array(32768):[],_=0,k=0;_<se.length-1;++_)for(;k<se[_+1];++k)E[k]=_;for(;k<32768;++k)E[k]=29;var S=Q?new Uint8Array(259):[];for(_=0,k=0;_<j.length-1;++_)for(;k<j[_+1];++k)S[k]=_;function y(z,W){for(var M=0;M<z.length;){var H=Math.min(65535,z.length-M),q=M+H==z.length;for(W.write_shift(1,+q),W.write_shift(2,H),W.write_shift(2,~H&65535);H-- >0;)W[W.l++]=z[M++]}return W.l}function B(z,W){for(var M=0,H=0,q=Q?new Uint16Array(32768):[];H<z.length;){var ne=Math.min(65535,z.length-H);if(ne<10){for(M=Ur(W,M,+(H+ne==z.length)),M&7&&(M+=8-(M&7)),W.l=M/8|0,W.write_shift(2,ne),W.write_shift(2,~ne&65535);ne-- >0;)W[W.l++]=z[H++];M=W.l*8;continue}M=Ur(W,M,+(H+ne==z.length)+2);for(var he=0;ne-- >0;){var ie=z[H];he=(he<<5^ie)&32767;var fe=-1,_e=0;if((fe=q[he])&&(fe|=H&-32768,fe>H&&(fe-=32768),fe<H))for(;z[fe+_e]==z[H+_e]&&_e<250;)++_e;if(_e>2){ie=S[_e],ie<=22?M=xt(W,M,Y[ie+1]>>1)-1:(xt(W,M,3),M+=5,xt(W,M,Y[ie-23]>>5),M+=3);var We=ie<8?0:ie-4>>2;We>0&&(ka(W,M,_e-j[ie]),M+=We),ie=E[H-fe],M=xt(W,M,Y[ie]>>3),M-=3;var Cr=ie<4?0:ie-2>>1;Cr>0&&(ka(W,M,H-fe-se[ie]),M+=Cr);for(var er=0;er<_e;++er)q[he]=H&32767,he=(he<<5^z[H])&32767,++H;ne-=_e-1}else ie<=143?ie=ie+48:M=at(W,M,1),M=xt(W,M,Y[ie]),q[he]=H&32767,++H}M=xt(W,M,0)-1}return W.l=(M+7)/8|0,W.l}return function(W,M){return W.length<8?y(W,M):B(W,M)}}();function ye(p){var E=G(50+Math.floor(p.length*1.1)),_=nt(p,E);return E.slice(0,_)}var qe=Q?new Uint16Array(32768):Or(32768),Wr=Q?new Uint16Array(32768):Or(32768),nr=Q?new Uint16Array(128):Or(128),Bt=1,mi=1;function Kc(p,E){var _=Ce(p,E)+257;E+=5;var k=Ce(p,E)+1;E+=5;var S=be(p,E)+4;E+=4;for(var y=0,B=Q?new Uint8Array(19):Or(19),z=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],W=1,M=Q?new Uint8Array(8):Or(8),H=Q?new Uint8Array(8):Or(8),q=B.length,ne=0;ne<S;++ne)B[D[ne]]=y=Ae(p,E),W<y&&(W=y),M[y]++,E+=3;var he=0;for(M[0]=0,ne=1;ne<=W;++ne)H[ne]=he=he+M[ne-1]<<1;for(ne=0;ne<q;++ne)(he=B[ne])!=0&&(z[ne]=H[he]++);var ie=0;for(ne=0;ne<q;++ne)if(ie=B[ne],ie!=0){he=Y[z[ne]]>>8-ie;for(var fe=(1<<7-ie)-1;fe>=0;--fe)nr[he|fe<<ie]=ie&7|ne<<3}var _e=[];for(W=1;_e.length<_+k;)switch(he=nr[oe(p,E)],E+=he&7,he>>>=3){case 16:for(y=3+Re(p,E),E+=2,he=_e[_e.length-1];y-- >0;)_e.push(he);break;case 17:for(y=3+Ae(p,E),E+=3;y-- >0;)_e.push(0);break;case 18:for(y=11+oe(p,E),E+=7;y-- >0;)_e.push(0);break;default:_e.push(he),W<he&&(W=he);break}var We=_e.slice(0,_),Cr=_e.slice(_);for(ne=_;ne<286;++ne)We[ne]=0;for(ne=k;ne<30;++ne)Cr[ne]=0;return Bt=dt(We,qe,286),mi=dt(Cr,Wr,30),E}function Yc(p,E){if(p[0]==3&&!(p[1]&3))return[It(E),2];for(var _=0,k=0,S=wi(E||1<<18),y=0,B=S.length>>>0,z=0,W=0;!(k&1);){if(k=Ae(p,_),_+=3,k>>>1)k>>1==1?(z=9,W=5):(_=Kc(p,_),z=Bt,W=mi);else{_&7&&(_+=8-(_&7));var M=p[_>>>3]|p[(_>>>3)+1]<<8;if(_+=32,M>0)for(!E&&B<y+M&&(S=Et(S,y+M),B=S.length);M-- >0;)S[y++]=p[_>>>3],_+=8;continue}for(;;){!E&&B<y+32767&&(S=Et(S,y+32767),B=S.length);var H=Je(p,_,z),q=k>>>1==1?St[H]:qe[H];if(_+=q&15,q>>>=4,!(q>>>8&255))S[y++]=q;else{if(q==256)break;q-=257;var ne=q<8?0:q-4>>2;ne>5&&(ne=0);var he=y+j[q];ne>0&&(he+=Je(p,_,ne),_+=ne),H=Je(p,_,W),q=k>>>1==1?Ta[H]:Wr[H],_+=q&15,q>>>=4;var ie=q<4?0:q-2>>1,fe=se[q];for(ie>0&&(fe+=Je(p,_,ie),_+=ie),!E&&B<he&&(S=Et(S,he+100),B=S.length);y<he;)S[y]=S[y-fe],++y}}}return E?[S,_+7>>>3]:[S.slice(0,y),_+7>>>3]}function pi(p,E){var _=p.slice(p.l||0),k=Yc(_,E);return p.l+=k[1],k[0]}function gi(p,E){if(p)typeof console!="undefined"&&console.error(E);else throw new Error(E)}function _i(p,E){var _=p;hr(_,0);var k=[],S=[],y={FileIndex:k,FullPaths:S};F(y,{root:E.root});for(var B=_.length-4;(_[B]!=80||_[B+1]!=75||_[B+2]!=5||_[B+3]!=6)&&B>=0;)--B;_.l=B+4,_.l+=4;var z=_.read_shift(2);_.l+=6;var W=_.read_shift(4);for(_.l=W,B=0;B<z;++B){_.l+=20;var M=_.read_shift(4),H=_.read_shift(4),q=_.read_shift(2),ne=_.read_shift(2),he=_.read_shift(2);_.l+=8;var ie=_.read_shift(4),fe=f(_.slice(_.l+q,_.l+q+ne));_.l+=q+ne+he;var _e=_.l;_.l=ie+4,Jc(_,M,H,y,fe),_.l=_e}return y}function Jc(p,E,_,k,S){p.l+=2;var y=p.read_shift(2),B=p.read_shift(2),z=s(p);if(y&8257)throw new Error("Unsupported ZIP encryption");for(var W=p.read_shift(4),M=p.read_shift(4),H=p.read_shift(4),q=p.read_shift(2),ne=p.read_shift(2),he="",ie=0;ie<q;++ie)he+=String.fromCharCode(p[p.l++]);if(ne){var fe=f(p.slice(p.l,p.l+ne));(fe[21589]||{}).mt&&(z=fe[21589].mt),((S||{})[21589]||{}).mt&&(z=S[21589].mt)}p.l+=ne;var _e=p.slice(p.l,p.l+M);switch(B){case 8:_e=U(p,H);break;case 0:break;default:throw new Error("Unsupported ZIP Compression method "+B)}var We=!1;y&8&&(W=p.read_shift(4),W==134695760&&(W=p.read_shift(4),We=!0),M=p.read_shift(4),H=p.read_shift(4)),M!=E&&gi(We,"Bad compressed size: "+E+" != "+M),H!=_&&gi(We,"Bad uncompressed size: "+_+" != "+H),Kn(k,he,_e,{unsafe:!0,mt:z})}function qc(p,E){var _=E||{},k=[],S=[],y=G(1),B=_.compression?8:0,z=0,W=!1;W&&(z|=8);var M=0,H=0,q=0,ne=0,he=p.FullPaths[0],ie=he,fe=p.FileIndex[0],_e=[],We=0;for(M=1;M<p.FullPaths.length;++M)if(ie=p.FullPaths[M].slice(he.length),fe=p.FileIndex[M],!(!fe.size||!fe.content||ie=="Sh33tJ5")){var Cr=q,er=G(ie.length);for(H=0;H<ie.length;++H)er.write_shift(1,ie.charCodeAt(H)&127);er=er.slice(0,er.l),_e[ne]=Xo.buf(fe.content,0);var Nr=fe.content;B==8&&(Nr=I(Nr)),y=G(30),y.write_shift(4,67324752),y.write_shift(2,20),y.write_shift(2,z),y.write_shift(2,B),fe.mt?i(y,fe.mt):y.write_shift(4,0),y.write_shift(-4,z&8?0:_e[ne]),y.write_shift(4,z&8?0:Nr.length),y.write_shift(4,z&8?0:fe.content.length),y.write_shift(2,er.length),y.write_shift(2,0),q+=y.length,k.push(y),q+=er.length,k.push(er),q+=Nr.length,k.push(Nr),z&8&&(y=G(12),y.write_shift(-4,_e[ne]),y.write_shift(4,Nr.length),y.write_shift(4,fe.content.length),q+=y.l,k.push(y)),y=G(46),y.write_shift(4,33639248),y.write_shift(2,0),y.write_shift(2,20),y.write_shift(2,z),y.write_shift(2,B),y.write_shift(4,0),y.write_shift(-4,_e[ne]),y.write_shift(4,Nr.length),y.write_shift(4,fe.content.length),y.write_shift(2,er.length),y.write_shift(2,0),y.write_shift(2,0),y.write_shift(2,0),y.write_shift(2,0),y.write_shift(4,0),y.write_shift(4,Cr),We+=y.l,S.push(y),We+=er.length,S.push(er),++ne}return y=G(22),y.write_shift(4,101010256),y.write_shift(2,0),y.write_shift(2,0),y.write_shift(2,ne),y.write_shift(2,ne),y.write_shift(4,We),y.write_shift(4,q),y.write_shift(2,0),or([or(k),or(S),y])}var ln={htm:"text/html",xml:"text/xml",gif:"image/gif",jpg:"image/jpeg",png:"image/png",mso:"application/x-mso",thmx:"application/vnd.ms-officetheme",sh33tj5:"application/octet-stream"};function Zc(p,E){if(p.ctype)return p.ctype;var _=p.name||"",k=_.match(/\\.([^\\.]+)$/);return k&&ln[k[1]]||E&&(k=(_=E).match(/[\\.\\\\]([^\\.\\\\])+$/),k&&ln[k[1]])?ln[k[1]]:"application/octet-stream"}function Qc(p){for(var E=Ua(p),_=[],k=0;k<E.length;k+=76)_.push(E.slice(k,k+76));return _.join(\`\\r
\`)+\`\\r
\`}function eo(p){var E=p.replace(/[\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F\\x7E-\\xFF=]/g,function(M){var H=M.charCodeAt(0).toString(16).toUpperCase();return"="+(H.length==1?"0"+H:H)});E=E.replace(/ $/mg,"=20").replace(/\\t$/mg,"=09"),E.charAt(0)==\`
\`&&(E="=0D"+E.slice(1)),E=E.replace(/\\r(?!\\n)/mg,"=0D").replace(/\\n\\n/mg,\`
=0A\`).replace(/([^\\r\\n])\\n/mg,"$1=0A");for(var _=[],k=E.split(\`\\r
\`),S=0;S<k.length;++S){var y=k[S];if(y.length==0){_.push("");continue}for(var B=0;B<y.length;){var z=76,W=y.slice(B,B+z);W.charAt(z-1)=="="?z--:W.charAt(z-2)=="="?z-=2:W.charAt(z-3)=="="&&(z-=3),W=y.slice(B,B+z),B+=z,B<y.length&&(W+="="),_.push(W)}}return _.join(\`\\r
\`)}function ro(p){for(var E=[],_=0;_<p.length;++_){for(var k=p[_];_<=p.length&&k.charAt(k.length-1)=="=";)k=k.slice(0,k.length-1)+p[++_];E.push(k)}for(var S=0;S<E.length;++S)E[S]=E[S].replace(/[=][0-9A-Fa-f]{2}/g,function(y){return String.fromCharCode(parseInt(y.slice(1),16))});return br(E.join(\`\\r
\`))}function to(p,E,_){for(var k="",S="",y="",B,z=0;z<10;++z){var W=E[z];if(!W||W.match(/^\\s*$/))break;var M=W.match(/^(.*?):\\s*([^\\s].*)$/);if(M)switch(M[1].toLowerCase()){case"content-location":k=M[2].trim();break;case"content-type":y=M[2].trim();break;case"content-transfer-encoding":S=M[2].trim();break}}switch(++z,S.toLowerCase()){case"base64":B=br(Br(E.slice(z).join("")));break;case"quoted-printable":B=ro(E.slice(z));break;default:throw new Error("Unsupported Content-Transfer-Encoding "+S)}var H=Kn(p,k.slice(_.length),B,{unsafe:!0});y&&(H.ctype=y)}function ao(p,E){if(ce(p.slice(0,13)).toLowerCase()!="mime-version:")throw new Error("Unsupported MAD header");var _=E&&E.root||"",k=(Se&&Buffer.isBuffer(p)?p.toString("binary"):ce(p)).split(\`\\r
\`),S=0,y="";for(S=0;S<k.length;++S)if(y=k[S],!!/^Content-Location:/i.test(y)&&(y=y.slice(y.indexOf("file")),_||(_=y.slice(0,y.lastIndexOf("/")+1)),y.slice(0,_.length)!=_))for(;_.length>0&&(_=_.slice(0,_.length-1),_=_.slice(0,_.lastIndexOf("/")+1),y.slice(0,_.length)!=_););var B=(k[1]||"").match(/boundary="(.*?)"/);if(!B)throw new Error("MAD cannot find boundary");var z="--"+(B[1]||""),W=[],M=[],H={FileIndex:W,FullPaths:M};F(H);var q,ne=0;for(S=0;S<k.length;++S){var he=k[S];he!==z&&he!==z+"--"||(ne++&&to(H,k.slice(q,S),_),q=S)}return H}function no(p,E){var _=E||{},k=_.boundary||"SheetJS";k="------="+k;for(var S=["MIME-Version: 1.0",'Content-Type: multipart/related; boundary="'+k.slice(2)+'"',"","",""],y=p.FullPaths[0],B=y,z=p.FileIndex[0],W=1;W<p.FullPaths.length;++W)if(B=p.FullPaths[W].slice(y.length),z=p.FileIndex[W],!(!z.size||!z.content||B=="Sh33tJ5")){B=B.replace(/[\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F\\x7E-\\xFF]/g,function(_e){return"_x"+_e.charCodeAt(0).toString(16)+"_"}).replace(/[\\u0080-\\uFFFF]/g,function(_e){return"_u"+_e.charCodeAt(0).toString(16)+"_"});for(var M=z.content,H=Se&&Buffer.isBuffer(M)?M.toString("binary"):ce(M),q=0,ne=Math.min(1024,H.length),he=0,ie=0;ie<=ne;++ie)(he=H.charCodeAt(ie))>=32&&he<128&&++q;var fe=q>=ne*4/5;S.push(k),S.push("Content-Location: "+(_.root||"file:///C:/SheetJS/")+B),S.push("Content-Transfer-Encoding: "+(fe?"quoted-printable":"base64")),S.push("Content-Type: "+Zc(z,B)),S.push(""),S.push(fe?eo(H):Qc(H))}return S.push(k+\`--\\r
\`),S.join(\`\\r
\`)}function io(p){var E={};return F(E,p),E}function Kn(p,E,_,k){var S=k&&k.unsafe;S||F(p);var y=!S&&ve.find(p,E);if(!y){var B=p.FullPaths[0];E.slice(0,B.length)==B?B=E:(B.slice(-1)!="/"&&(B+="/"),B=(B+E).replace("//","/")),y={name:n(E),type:2},p.FileIndex.push(y),p.FullPaths.push(B),S||ve.utils.cfb_gc(p)}return y.content=_,y.size=_?_.length:0,k&&(k.CLSID&&(y.clsid=k.CLSID),k.mt&&(y.mt=k.mt),k.ct&&(y.ct=k.ct)),y}function so(p,E){F(p);var _=ve.find(p,E);if(_){for(var k=0;k<p.FileIndex.length;++k)if(p.FileIndex[k]==_)return p.FileIndex.splice(k,1),p.FullPaths.splice(k,1),!0}return!1}function fo(p,E,_){F(p);var k=ve.find(p,E);if(k){for(var S=0;S<p.FileIndex.length;++S)if(p.FileIndex[S]==k)return p.FileIndex[S].name=n(_),p.FullPaths[S]=_,!0}return!1}function co(p){R(p,!0)}return t.find=X,t.read=O,t.parse=l,t.write=xe,t.writeFile=Fe,t.utils={cfb_new:io,cfb_add:Kn,cfb_del:so,cfb_mov:fo,cfb_gc:co,ReadShift:Ia,CheckField:nf,prep_blob:hr,bconcat:or,use_zlib:C,_deflateRaw:ye,_inflateRaw:pi,consts:ue},t}(),Dt;function Go(e){Dt=e}function zo(e){return typeof e=="string"?Za(e):Array.isArray(e)?mo(e):e}function en(e,t,r){if(typeof Dt!="undefined"&&Dt.writeFileSync)return r?Dt.writeFileSync(e,t,r):Dt.writeFileSync(e,t);if(typeof Deno!="undefined"){if(r&&typeof t=="string")switch(r){case"utf8":t=new TextEncoder(r).encode(t);break;case"binary":t=Za(t);break;default:throw new Error("Unsupported encoding "+r)}return Deno.writeFileSync(e,t)}var a=r=="utf8"?ct(t):t;if(typeof IE_SaveFile!="undefined")return IE_SaveFile(a,e);if(typeof Blob!="undefined"){var n=new Blob([zo(a)],{type:"application/octet-stream"});if(typeof navigator!="undefined"&&navigator.msSaveBlob)return navigator.msSaveBlob(n,e);if(typeof saveAs!="undefined")return saveAs(n,e);if(typeof URL!="undefined"&&typeof document!="undefined"&&document.createElement&&URL.createObjectURL){var i=URL.createObjectURL(n);if(typeof chrome=="object"&&typeof(chrome.downloads||{}).download=="function")return URL.revokeObjectURL&&typeof setTimeout!="undefined"&&setTimeout(function(){URL.revokeObjectURL(i)},6e4),chrome.downloads.download({url:i,filename:e,saveAs:!0});var s=document.createElement("a");if(s.download!=null)return s.download=e,s.href=i,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL&&typeof setTimeout!="undefined"&&setTimeout(function(){URL.revokeObjectURL(i)},6e4),i}}if(typeof $!="undefined"&&typeof File!="undefined"&&typeof Folder!="undefined")try{var f=File(e);return f.open("w"),f.encoding="binary",Array.isArray(t)&&(t=bt(t)),f.write(t),f.close(),t}catch(c){if(!c.message||!c.message.match(/onstruct/))throw c}throw new Error("cannot save file "+e)}function $o(e){if(typeof Dt!="undefined")return Dt.readFileSync(e);if(typeof Deno!="undefined")return Deno.readFileSync(e);if(typeof $!="undefined"&&typeof File!="undefined"&&typeof Folder!="undefined")try{var t=File(e);t.open("r"),t.encoding="binary";var r=t.read();return t.close(),r}catch(a){if(!a.message||!a.message.match(/onstruct/))throw a}throw new Error("Cannot access file "+e)}function Ye(e){for(var t=Object.keys(e),r=[],a=0;a<t.length;++a)Object.prototype.hasOwnProperty.call(e,t[a])&&r.push(t[a]);return r}function Ci(e,t){for(var r=[],a=Ye(e),n=0;n!==a.length;++n)r[e[a[n]][t]]==null&&(r[e[a[n]][t]]=a[n]);return r}function Bn(e){for(var t=[],r=Ye(e),a=0;a!==r.length;++a)t[e[r[a]]]=r[a];return t}function Mn(e){for(var t=[],r=Ye(e),a=0;a!==r.length;++a)t[e[r[a]]]=parseInt(r[a],10);return t}function jo(e){for(var t=[],r=Ye(e),a=0;a!==r.length;++a)t[e[r[a]]]==null&&(t[e[r[a]]]=[]),t[e[r[a]]].push(r[a]);return t}var Fn=new Date(1899,11,30,0,0,0);function sr(e,t){var r=e.getTime();t&&(r-=1462*24*60*60*1e3);var a=Fn.getTime()+(e.getTimezoneOffset()-Fn.getTimezoneOffset())*6e4;return(r-a)/(24*60*60*1e3)}var Ws=new Date,Ko=Fn.getTime()+(Ws.getTimezoneOffset()-Fn.getTimezoneOffset())*6e4,Di=Ws.getTimezoneOffset();function Un(e){var t=new Date;return t.setTime(e*24*60*60*1e3+Ko),t.getTimezoneOffset()!==Di&&t.setTime(t.getTime()+(t.getTimezoneOffset()-Di)*6e4),t}function Yo(e){var t=0,r=0,a=!1,n=e.match(/P([0-9\\.]+Y)?([0-9\\.]+M)?([0-9\\.]+D)?T([0-9\\.]+H)?([0-9\\.]+M)?([0-9\\.]+S)?/);if(!n)throw new Error("|"+e+"| is not an ISO8601 Duration");for(var i=1;i!=n.length;++i)if(n[i]){switch(r=1,i>3&&(a=!0),n[i].slice(n[i].length-1)){case"Y":throw new Error("Unsupported ISO Duration Field: "+n[i].slice(n[i].length-1));case"D":r*=24;case"H":r*=60;case"M":if(a)r*=60;else throw new Error("Unsupported ISO Duration Field: M");case"S":break}t+=r*parseInt(n[i],10)}return t}var Ii=new Date("2017-02-19T19:06:09.000Z"),Hs=isNaN(Ii.getFullYear())?new Date("2/19/17"):Ii,Jo=Hs.getFullYear()==2017;function Xe(e,t){var r=new Date(e);if(Jo)return t>0?r.setTime(r.getTime()+r.getTimezoneOffset()*60*1e3):t<0&&r.setTime(r.getTime()-r.getTimezoneOffset()*60*1e3),r;if(e instanceof Date)return e;if(Hs.getFullYear()==1917&&!isNaN(r.getFullYear())){var a=r.getFullYear();return e.indexOf(""+a)>-1||r.setFullYear(r.getFullYear()+100),r}var n=e.match(/\\d+/g)||["2017","2","19","0","0","0"],i=new Date(+n[0],+n[1]-1,+n[2],+n[3]||0,+n[4]||0,+n[5]||0);return e.indexOf("Z")>-1&&(i=new Date(i.getTime()-i.getTimezoneOffset()*60*1e3)),i}function $t(e,t){if(Se&&Buffer.isBuffer(e)){if(t){if(e[0]==255&&e[1]==254)return ct(e.slice(2).toString("utf16le"));if(e[1]==254&&e[2]==255)return ct(As(e.slice(2).toString("binary")))}return e.toString("binary")}if(typeof TextDecoder!="undefined")try{if(t){if(e[0]==255&&e[1]==254)return ct(new TextDecoder("utf-16le").decode(e.slice(2)));if(e[0]==254&&e[1]==255)return ct(new TextDecoder("utf-16be").decode(e.slice(2)))}var r={"\\u20AC":"\\x80","\\u201A":"\\x82",\\u0192:"\\x83","\\u201E":"\\x84","\\u2026":"\\x85","\\u2020":"\\x86","\\u2021":"\\x87","\\u02C6":"\\x88","\\u2030":"\\x89",\\u0160:"\\x8A","\\u2039":"\\x8B",\\u0152:"\\x8C",\\u017D:"\\x8E","\\u2018":"\\x91","\\u2019":"\\x92","\\u201C":"\\x93","\\u201D":"\\x94","\\u2022":"\\x95","\\u2013":"\\x96","\\u2014":"\\x97","\\u02DC":"\\x98","\\u2122":"\\x99",\\u0161:"\\x9A","\\u203A":"\\x9B",\\u0153:"\\x9C",\\u017E:"\\x9E",\\u0178:"\\x9F"};return Array.isArray(e)&&(e=new Uint8Array(e)),new TextDecoder("latin1").decode(e).replace(/[\u20AC\u201A\u0192\u201E\u2026\u2020\u2021\u02C6\u2030\u0160\u2039\u0152\u017D\u2018\u2019\u201C\u201D\u2022\u2013\u2014\u02DC\u2122\u0161\u203A\u0153\u017E\u0178]/g,function(i){return r[i]||i})}catch{}for(var a=[],n=0;n!=e.length;++n)a.push(String.fromCharCode(e[n]));return a.join("")}function Ue(e){if(typeof JSON!="undefined"&&!Array.isArray(e))return JSON.parse(JSON.stringify(e));if(typeof e!="object"||e==null)return e;if(e instanceof Date)return new Date(e.getTime());var t={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=Ue(e[r]));return t}function ze(e,t){for(var r="";r.length<t;)r+=e;return r}function et(e){var t=Number(e);if(!isNaN(t))return isFinite(t)?t:NaN;if(!/\\d/.test(e))return t;var r=1,a=e.replace(/([\\d]),([\\d])/g,"$1$2").replace(/[$]/g,"").replace(/[%]/g,function(){return r*=100,""});return!isNaN(t=Number(a))||(a=a.replace(/[(](.*)[)]/,function(n,i){return r=-r,i}),!isNaN(t=Number(a)))?t/r:t}var qo=["january","february","march","april","may","june","july","august","september","october","november","december"];function da(e){var t=new Date(e),r=new Date(NaN),a=t.getYear(),n=t.getMonth(),i=t.getDate();if(isNaN(i))return r;var s=e.toLowerCase();if(s.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)){if(s=s.replace(/[^a-z]/g,"").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/,""),s.length>3&&qo.indexOf(s)==-1)return r}else if(s.match(/[a-z]/))return r;return a<0||a>8099?r:(n>0||i>1)&&a!=101?t:e.match(/[^-0-9:,\\/\\\\]/)?r:t}var Zo=function(){var e="abacaba".split(/(:?b)/i).length==5;return function(r,a,n){if(e||typeof a=="string")return r.split(a);for(var i=r.split(a),s=[i[0]],f=1;f<i.length;++f)s.push(n),s.push(i[f]);return s}}();function Vs(e){return e?e.content&&e.type?$t(e.content,!0):e.data?ca(e.data):e.asNodeBuffer&&Se?ca(e.asNodeBuffer().toString("binary")):e.asBinary?ca(e.asBinary()):e._data&&e._data.getContent?ca($t(Array.prototype.slice.call(e._data.getContent(),0))):null:null}function Xs(e){if(!e)return null;if(e.data)return kn(e.data);if(e.asNodeBuffer&&Se)return e.asNodeBuffer();if(e._data&&e._data.getContent){var t=e._data.getContent();return typeof t=="string"?kn(t):Array.prototype.slice.call(t)}return e.content&&e.type?e.content:null}function Qo(e){return e&&e.name.slice(-4)===".bin"?Xs(e):Vs(e)}function zr(e,t){for(var r=e.FullPaths||Ye(e.files),a=t.toLowerCase().replace(/[\\/]/g,"\\\\"),n=a.replace(/\\\\/g,"/"),i=0;i<r.length;++i){var s=r[i].replace(/^Root Entry[\\/]/,"").toLowerCase();if(a==s||n==s)return e.files?e.files[r[i]]:e.FileIndex[i]}return null}function y0(e,t){var r=zr(e,t);if(r==null)throw new Error("Cannot find file "+t+" in zip");return r}function tr(e,t,r){if(!r)return Qo(y0(e,t));if(!t)return null;try{return tr(e,t)}catch{return null}}function Pr(e,t,r){if(!r)return Vs(y0(e,t));if(!t)return null;try{return Pr(e,t)}catch{return null}}function Gs(e,t,r){if(!r)return Xs(y0(e,t));if(!t)return null;try{return Gs(e,t)}catch{return null}}function Oi(e){for(var t=e.FullPaths||Ye(e.files),r=[],a=0;a<t.length;++a)t[a].slice(-1)!="/"&&r.push(t[a].replace(/^Root Entry[\\/]/,""));return r.sort()}function Te(e,t,r){if(e.FullPaths){if(typeof r=="string"){var a;return Se?a=_t(r):a=po(r),ve.utils.cfb_add(e,t,a)}ve.utils.cfb_add(e,t,r)}else e.file(t,r)}function A0(){return ve.utils.cfb_new()}function zs(e,t){switch(t.type){case"base64":return ve.read(e,{type:"base64"});case"binary":return ve.read(e,{type:"binary"});case"buffer":case"array":return ve.read(e,{type:"buffer"})}throw new Error("Unrecognized type "+t.type)}function Da(e,t){if(e.charAt(0)=="/")return e.slice(1);var r=t.split("/");t.slice(-1)!="/"&&r.pop();for(var a=e.split("/");a.length!==0;){var n=a.shift();n===".."?r.pop():n!=="."&&r.push(n)}return r.join("/")}var Qe=\`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\\r
\`,el=/([^"\\s?>\\/]+)\\s*=\\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\\s]+))/g,Ni=/<[\\/\\?]?[a-zA-Z0-9:_-]+(?:\\s+[^"\\s?>\\/]+\\s*=\\s*(?:"[^"]*"|'[^']*'|[^'">\\s=]+))*\\s*[\\/\\?]?>/mg,rl=/<[^>]*>/g,Tr=Qe.match(Ni)?Ni:rl,tl=/<\\w*:/,al=/<(\\/?)\\w+:/;function ge(e,t,r){for(var a={},n=0,i=0;n!==e.length&&!((i=e.charCodeAt(n))===32||i===10||i===13);++n);if(t||(a[0]=e.slice(0,n)),n===e.length)return a;var s=e.match(el),f=0,c="",o=0,l="",h="",x=1;if(s)for(o=0;o!=s.length;++o){for(h=s[o],i=0;i!=h.length&&h.charCodeAt(i)!==61;++i);for(l=h.slice(0,i).trim();h.charCodeAt(i+1)==32;)++i;for(x=(n=h.charCodeAt(i+1))==34||n==39?1:0,c=h.slice(i+1+x,h.length-x),f=0;f!=l.length&&l.charCodeAt(f)!==58;++f);if(f===l.length)l.indexOf("_")>0&&(l=l.slice(0,l.indexOf("_"))),a[l]=c,r||(a[l.toLowerCase()]=c);else{var d=(f===5&&l.slice(0,5)==="xmlns"?"xmlns":"")+l.slice(f+1);if(a[d]&&l.slice(f-3,f)=="ext")continue;a[d]=c,r||(a[d.toLowerCase()]=c)}}return a}function ut(e){return e.replace(al,"<$1")}var $s={"&quot;":'"',"&apos;":"'","&gt;":">","&lt;":"<","&amp;":"&"},C0=Bn($s),Oe=function(){var e=/&(?:quot|apos|gt|lt|amp|#x?([\\da-fA-F]+));/ig,t=/_x([\\da-fA-F]{4})_/ig;return function r(a){var n=a+"",i=n.indexOf("<![CDATA[");if(i==-1)return n.replace(e,function(f,c){return $s[f]||String.fromCharCode(parseInt(c,f.indexOf("x")>-1?16:10))||f}).replace(t,function(f,c){return String.fromCharCode(parseInt(c,16))});var s=n.indexOf("]]>");return r(n.slice(0,i))+n.slice(i+9,s)+r(n.slice(s+3))}}(),D0=/[&<>'"]/g,nl=/[\\u0000-\\u0008\\u000b-\\u001f]/g;function Be(e){var t=e+"";return t.replace(D0,function(r){return C0[r]}).replace(nl,function(r){return"_x"+("000"+r.charCodeAt(0).toString(16)).slice(-4)+"_"})}function Ri(e){return Be(e).replace(/ /g,"_x0020_")}var js=/[\\u0000-\\u001f]/g;function I0(e){var t=e+"";return t.replace(D0,function(r){return C0[r]}).replace(/\\n/g,"<br/>").replace(js,function(r){return"&#x"+("000"+r.charCodeAt(0).toString(16)).slice(-4)+";"})}function il(e){var t=e+"";return t.replace(D0,function(r){return C0[r]}).replace(js,function(r){return"&#x"+r.charCodeAt(0).toString(16).toUpperCase()+";"})}var bi=function(){var e=/&#(\\d+);/g;function t(r,a){return String.fromCharCode(parseInt(a,10))}return function(a){return a.replace(e,t)}}();function sl(e){return e.replace(/(\\r\\n|[\\r\\n])/g,"&#10;")}function He(e){switch(e){case 1:case!0:case"1":case"true":case"TRUE":return!0;default:return!1}}function qn(e){for(var t="",r=0,a=0,n=0,i=0,s=0,f=0;r<e.length;){if(a=e.charCodeAt(r++),a<128){t+=String.fromCharCode(a);continue}if(n=e.charCodeAt(r++),a>191&&a<224){s=(a&31)<<6,s|=n&63,t+=String.fromCharCode(s);continue}if(i=e.charCodeAt(r++),a<240){t+=String.fromCharCode((a&15)<<12|(n&63)<<6|i&63);continue}s=e.charCodeAt(r++),f=((a&7)<<18|(n&63)<<12|(i&63)<<6|s&63)-65536,t+=String.fromCharCode(55296+(f>>>10&1023)),t+=String.fromCharCode(56320+(f&1023))}return t}function Pi(e){var t=It(2*e.length),r,a,n=1,i=0,s=0,f;for(a=0;a<e.length;a+=n)n=1,(f=e.charCodeAt(a))<128?r=f:f<224?(r=(f&31)*64+(e.charCodeAt(a+1)&63),n=2):f<240?(r=(f&15)*4096+(e.charCodeAt(a+1)&63)*64+(e.charCodeAt(a+2)&63),n=3):(n=4,r=(f&7)*262144+(e.charCodeAt(a+1)&63)*4096+(e.charCodeAt(a+2)&63)*64+(e.charCodeAt(a+3)&63),r-=65536,s=55296+(r>>>10&1023),r=56320+(r&1023)),s!==0&&(t[i++]=s&255,t[i++]=s>>>8,s=0),t[i++]=r%256,t[i++]=r>>>8;return t.slice(0,i).toString("ucs2")}function Li(e){return _t(e,"binary").toString("utf8")}var un="foo bar baz\\xE2\\x98\\x83\\xF0\\x9F\\x8D\\xA3",Me=Se&&(Li(un)==qn(un)&&Li||Pi(un)==qn(un)&&Pi)||qn,ct=Se?function(e){return _t(e,"utf8").toString("binary")}:function(e){for(var t=[],r=0,a=0,n=0;r<e.length;)switch(a=e.charCodeAt(r++),!0){case a<128:t.push(String.fromCharCode(a));break;case a<2048:t.push(String.fromCharCode(192+(a>>6))),t.push(String.fromCharCode(128+(a&63)));break;case(a>=55296&&a<57344):a-=55296,n=e.charCodeAt(r++)-56320+(a<<10),t.push(String.fromCharCode(240+(n>>18&7))),t.push(String.fromCharCode(144+(n>>12&63))),t.push(String.fromCharCode(128+(n>>6&63))),t.push(String.fromCharCode(128+(n&63)));break;default:t.push(String.fromCharCode(224+(a>>12))),t.push(String.fromCharCode(128+(a>>6&63))),t.push(String.fromCharCode(128+(a&63)))}return t.join("")},Ha=function(){var e={};return function(r,a){var n=r+"|"+(a||"");return e[n]?e[n]:e[n]=new RegExp("<(?:\\\\w+:)?"+r+'(?: xml:space="preserve")?(?:[^>]*)>([\\\\s\\\\S]*?)</(?:\\\\w+:)?'+r+">",a||"")}}(),Ks=function(){var e=[["nbsp"," "],["middot","\\xB7"],["quot",'"'],["apos","'"],["gt",">"],["lt","<"],["amp","&"]].map(function(t){return[new RegExp("&"+t[0]+";","ig"),t[1]]});return function(r){for(var a=r.replace(/^[\\t\\n\\r ]+/,"").replace(/[\\t\\n\\r ]+$/,"").replace(/>\\s+/g,">").replace(/\\s+</g,"<").replace(/[\\t\\n\\r ]+/g," ").replace(/<\\s*[bB][rR]\\s*\\/?>/g,\`
\`).replace(/<[^>]*>/g,""),n=0;n<e.length;++n)a=a.replace(e[n][0],e[n][1]);return a}}(),fl=function(){var e={};return function(r){return e[r]!==void 0?e[r]:e[r]=new RegExp("<(?:vt:)?"+r+">([\\\\s\\\\S]*?)</(?:vt:)?"+r+">","g")}}(),cl=/<\\/?(?:vt:)?variant>/g,ol=/<(?:vt:)([^>]*)>([\\s\\S]*)</;function Bi(e,t){var r=ge(e),a=e.match(fl(r.baseType))||[],n=[];if(a.length!=r.size){if(t.WTF)throw new Error("unexpected vector length "+a.length+" != "+r.size);return n}return a.forEach(function(i){var s=i.replace(cl,"").match(ol);s&&n.push({v:Me(s[2]),t:s[1]})}),n}var Ys=/(^\\s|\\s$|\\n)/;function xr(e,t){return"<"+e+(t.match(Ys)?' xml:space="preserve"':"")+">"+t+"</"+e+">"}function Va(e){return Ye(e).map(function(t){return" "+t+'="'+e[t]+'"'}).join("")}function te(e,t,r){return"<"+e+(r!=null?Va(r):"")+(t!=null?(t.match(Ys)?' xml:space="preserve"':"")+">"+t+"</"+e:"/")+">"}function u0(e,t){try{return e.toISOString().replace(/\\.\\d*/,"")}catch(r){if(t)throw r}return""}function ll(e,t){switch(typeof e){case"string":var r=te("vt:lpwstr",Be(e));return t&&(r=r.replace(/&quot;/g,"_x0022_")),r;case"number":return te((e|0)==e?"vt:i4":"vt:r8",Be(String(e)));case"boolean":return te("vt:bool",e?"true":"false")}if(e instanceof Date)return te("vt:filetime",u0(e));throw new Error("Unable to serialize "+e)}function O0(e){if(Se&&Buffer.isBuffer(e))return e.toString("utf8");if(typeof e=="string")return e;if(typeof Uint8Array!="undefined"&&e instanceof Uint8Array)return Me(bt(E0(e)));throw new Error("Bad input format: expected Buffer or string")}var Xa=/<(\\/?)([^\\s?><!\\/:]*:|)([^\\s?<>:\\/]+)(?:[\\s?:\\/][^>]*)?>/mg,ir={CORE_PROPS:"http://schemas.openxmlformats.org/package/2006/metadata/core-properties",CUST_PROPS:"http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",EXT_PROPS:"http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",CT:"http://schemas.openxmlformats.org/package/2006/content-types",RELS:"http://schemas.openxmlformats.org/package/2006/relationships",TCMNT:"http://schemas.microsoft.com/office/spreadsheetml/2018/threadedcomments",dc:"http://purl.org/dc/elements/1.1/",dcterms:"http://purl.org/dc/terms/",dcmitype:"http://purl.org/dc/dcmitype/",mx:"http://schemas.microsoft.com/office/mac/excel/2008/main",r:"http://schemas.openxmlformats.org/officeDocument/2006/relationships",sjs:"http://schemas.openxmlformats.org/package/2006/sheetjs/core-properties",vt:"http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes",xsi:"http://www.w3.org/2001/XMLSchema-instance",xsd:"http://www.w3.org/2001/XMLSchema"},Zt=["http://schemas.openxmlformats.org/spreadsheetml/2006/main","http://purl.oclc.org/ooxml/spreadsheetml/main","http://schemas.microsoft.com/office/excel/2006/main","http://schemas.microsoft.com/office/excel/2006/2"],Rr={o:"urn:schemas-microsoft-com:office:office",x:"urn:schemas-microsoft-com:office:excel",ss:"urn:schemas-microsoft-com:office:spreadsheet",dt:"uuid:C2F41010-65B3-11d1-A29F-00AA00C14882",mv:"http://macVmlSchemaUri",v:"urn:schemas-microsoft-com:vml",html:"http://www.w3.org/TR/REC-html40"};function ul(e,t){for(var r=1-2*(e[t+7]>>>7),a=((e[t+7]&127)<<4)+(e[t+6]>>>4&15),n=e[t+6]&15,i=5;i>=0;--i)n=n*256+e[t+i];return a==2047?n==0?r*(1/0):NaN:(a==0?a=-1022:(a-=1023,n+=Math.pow(2,52)),r*Math.pow(2,a-52)*n)}function hl(e,t,r){var a=(t<0||1/t==-1/0?1:0)<<7,n=0,i=0,s=a?-t:t;isFinite(s)?s==0?n=i=0:(n=Math.floor(Math.log(s)/Math.LN2),i=s*Math.pow(2,52-n),n<=-1023&&(!isFinite(i)||i<Math.pow(2,52))?n=-1022:(i-=Math.pow(2,52),n+=1023)):(n=2047,i=isNaN(t)?26985:0);for(var f=0;f<=5;++f,i/=256)e[r+f]=i&255;e[r+6]=(n&15)<<4|i&15,e[r+7]=n>>4|a}var Mi=function(e){for(var t=[],r=10240,a=0;a<e[0].length;++a)if(e[0][a])for(var n=0,i=e[0][a].length;n<i;n+=r)t.push.apply(t,e[0][a].slice(n,n+r));return t},Ui=Se?function(e){return e[0].length>0&&Buffer.isBuffer(e[0][0])?Buffer.concat(e[0].map(function(t){return Buffer.isBuffer(t)?t:_t(t)})):Mi(e)}:Mi,Wi=function(e,t,r){for(var a=[],n=t;n<r;n+=2)a.push(String.fromCharCode(mt(e,n)));return a.join("").replace(_r,"")},Wn=Se?function(e,t,r){return Buffer.isBuffer(e)?e.toString("utf16le",t,r).replace(_r,""):Wi(e,t,r)}:Wi,Hi=function(e,t,r){for(var a=[],n=t;n<t+r;++n)a.push(("0"+e[n].toString(16)).slice(-2));return a.join("")},Js=Se?function(e,t,r){return Buffer.isBuffer(e)?e.toString("hex",t,t+r):Hi(e,t,r)}:Hi,Vi=function(e,t,r){for(var a=[],n=t;n<r;n++)a.push(String.fromCharCode(fa(e,n)));return a.join("")},ga=Se?function(t,r,a){return Buffer.isBuffer(t)?t.toString("utf8",r,a):Vi(t,r,a)}:Vi,qs=function(e,t){var r=cr(e,t);return r>0?ga(e,t+4,t+4+r-1):""},N0=qs,Zs=function(e,t){var r=cr(e,t);return r>0?ga(e,t+4,t+4+r-1):""},R0=Zs,Qs=function(e,t){var r=2*cr(e,t);return r>0?ga(e,t+4,t+4+r-1):""},b0=Qs,ef=function(t,r){var a=cr(t,r);return a>0?Wn(t,r+4,r+4+a):""},P0=ef,rf=function(e,t){var r=cr(e,t);return r>0?ga(e,t+4,t+4+r):""},L0=rf,tf=function(e,t){return ul(e,t)},yn=tf,B0=function(t){return Array.isArray(t)||typeof Uint8Array!="undefined"&&t instanceof Uint8Array};Se&&(N0=function(t,r){if(!Buffer.isBuffer(t))return qs(t,r);var a=t.readUInt32LE(r);return a>0?t.toString("utf8",r+4,r+4+a-1):""},R0=function(t,r){if(!Buffer.isBuffer(t))return Zs(t,r);var a=t.readUInt32LE(r);return a>0?t.toString("utf8",r+4,r+4+a-1):""},b0=function(t,r){if(!Buffer.isBuffer(t))return Qs(t,r);var a=2*t.readUInt32LE(r);return t.toString("utf16le",r+4,r+4+a-1)},P0=function(t,r){if(!Buffer.isBuffer(t))return ef(t,r);var a=t.readUInt32LE(r);return t.toString("utf16le",r+4,r+4+a)},L0=function(t,r){if(!Buffer.isBuffer(t))return rf(t,r);var a=t.readUInt32LE(r);return t.toString("utf8",r+4,r+4+a)},yn=function(t,r){return Buffer.isBuffer(t)?t.readDoubleLE(r):tf(t,r)},B0=function(t){return Buffer.isBuffer(t)||Array.isArray(t)||typeof Uint8Array!="undefined"&&t instanceof Uint8Array});function af(){Wn=function(e,t,r){return Ie.utils.decode(1200,e.slice(t,r)).replace(_r,"")},ga=function(e,t,r){return Ie.utils.decode(65001,e.slice(t,r))},N0=function(e,t){var r=cr(e,t);return r>0?Ie.utils.decode(Gt,e.slice(t+4,t+4+r-1)):""},R0=function(e,t){var r=cr(e,t);return r>0?Ie.utils.decode(Lr,e.slice(t+4,t+4+r-1)):""},b0=function(e,t){var r=2*cr(e,t);return r>0?Ie.utils.decode(1200,e.slice(t+4,t+4+r-1)):""},P0=function(e,t){var r=cr(e,t);return r>0?Ie.utils.decode(1200,e.slice(t+4,t+4+r)):""},L0=function(e,t){var r=cr(e,t);return r>0?Ie.utils.decode(65001,e.slice(t+4,t+4+r)):""}}typeof Ie!="undefined"&&af();var fa=function(e,t){return e[t]},mt=function(e,t){return e[t+1]*256+e[t]},xl=function(e,t){var r=e[t+1]*256+e[t];return r<32768?r:(65535-r+1)*-1},cr=function(e,t){return e[t+3]*(1<<24)+(e[t+2]<<16)+(e[t+1]<<8)+e[t]},Ut=function(e,t){return e[t+3]<<24|e[t+2]<<16|e[t+1]<<8|e[t]},dl=function(e,t){return e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3]};function Ia(e,t){var r="",a,n,i=[],s,f,c,o;switch(t){case"dbcs":if(o=this.l,Se&&Buffer.isBuffer(this))r=this.slice(this.l,this.l+2*e).toString("utf16le");else for(c=0;c<e;++c)r+=String.fromCharCode(mt(this,o)),o+=2;e*=2;break;case"utf8":r=ga(this,this.l,this.l+e);break;case"utf16le":e*=2,r=Wn(this,this.l,this.l+e);break;case"wstr":if(typeof Ie!="undefined")r=Ie.utils.decode(Lr,this.slice(this.l,this.l+2*e));else return Ia.call(this,e,"dbcs");e=2*e;break;case"lpstr-ansi":r=N0(this,this.l),e=4+cr(this,this.l);break;case"lpstr-cp":r=R0(this,this.l),e=4+cr(this,this.l);break;case"lpwstr":r=b0(this,this.l),e=4+2*cr(this,this.l);break;case"lpp4":e=4+cr(this,this.l),r=P0(this,this.l),e&2&&(e+=2);break;case"8lpp4":e=4+cr(this,this.l),r=L0(this,this.l),e&3&&(e+=4-(e&3));break;case"cstr":for(e=0,r="";(s=fa(this,this.l+e++))!==0;)i.push(Aa(s));r=i.join("");break;case"_wstr":for(e=0,r="";(s=mt(this,this.l+e))!==0;)i.push(Aa(s)),e+=2;e+=2,r=i.join("");break;case"dbcs-cont":for(r="",o=this.l,c=0;c<e;++c){if(this.lens&&this.lens.indexOf(o)!==-1)return s=fa(this,o),this.l=o+1,f=Ia.call(this,e-c,s?"dbcs-cont":"sbcs-cont"),i.join("")+f;i.push(Aa(mt(this,o))),o+=2}r=i.join(""),e*=2;break;case"cpstr":if(typeof Ie!="undefined"){r=Ie.utils.decode(Lr,this.slice(this.l,this.l+e));break}case"sbcs-cont":for(r="",o=this.l,c=0;c!=e;++c){if(this.lens&&this.lens.indexOf(o)!==-1)return s=fa(this,o),this.l=o+1,f=Ia.call(this,e-c,s?"dbcs-cont":"sbcs-cont"),i.join("")+f;i.push(Aa(fa(this,o))),o+=1}r=i.join("");break;default:switch(e){case 1:return a=fa(this,this.l),this.l++,a;case 2:return a=(t==="i"?xl:mt)(this,this.l),this.l+=2,a;case 4:case-4:return t==="i"||!(this[this.l+3]&128)?(a=(e>0?Ut:dl)(this,this.l),this.l+=4,a):(n=cr(this,this.l),this.l+=4,n);case 8:case-8:if(t==="f")return e==8?n=yn(this,this.l):n=yn([this[this.l+7],this[this.l+6],this[this.l+5],this[this.l+4],this[this.l+3],this[this.l+2],this[this.l+1],this[this.l+0]],0),this.l+=8,n;e=8;case 16:r=Js(this,this.l,e);break}}return this.l+=e,r}var vl=function(e,t,r){e[r]=t&255,e[r+1]=t>>>8&255,e[r+2]=t>>>16&255,e[r+3]=t>>>24&255},ml=function(e,t,r){e[r]=t&255,e[r+1]=t>>8&255,e[r+2]=t>>16&255,e[r+3]=t>>24&255},pl=function(e,t,r){e[r]=t&255,e[r+1]=t>>>8&255};function gl(e,t,r){var a=0,n=0;if(r==="dbcs"){for(n=0;n!=t.length;++n)pl(this,t.charCodeAt(n),this.l+2*n);a=2*t.length}else if(r==="sbcs"){if(typeof Ie!="undefined"&&Gt==874)for(n=0;n!=t.length;++n){var i=Ie.utils.encode(Gt,t.charAt(n));this[this.l+n]=i[0]}else for(t=t.replace(/[^\\x00-\\x7F]/g,"_"),n=0;n!=t.length;++n)this[this.l+n]=t.charCodeAt(n)&255;a=t.length}else if(r==="hex"){for(;n<e;++n)this[this.l++]=parseInt(t.slice(2*n,2*n+2),16)||0;return this}else if(r==="utf16le"){var s=Math.min(this.l+e,this.length);for(n=0;n<Math.min(t.length,e);++n){var f=t.charCodeAt(n);this[this.l++]=f&255,this[this.l++]=f>>8}for(;this.l<s;)this[this.l++]=0;return this}else switch(e){case 1:a=1,this[this.l]=t&255;break;case 2:a=2,this[this.l]=t&255,t>>>=8,this[this.l+1]=t&255;break;case 3:a=3,this[this.l]=t&255,t>>>=8,this[this.l+1]=t&255,t>>>=8,this[this.l+2]=t&255;break;case 4:a=4,vl(this,t,this.l);break;case 8:if(a=8,r==="f"){hl(this,t,this.l);break}case 16:break;case-4:a=4,ml(this,t,this.l);break}return this.l+=a,this}function nf(e,t){var r=Js(this,this.l,e.length>>1);if(r!==e)throw new Error(t+"Expected "+e+" saw "+r);this.l+=e.length>>1}function hr(e,t){e.l=t,e.read_shift=Ia,e.chk=nf,e.write_shift=gl}function kr(e,t){e.l+=t}function G(e){var t=It(e);return hr(t,0),t}function wt(e,t,r){if(e){var a,n,i;hr(e,e.l||0);for(var s=e.length,f=0,c=0;e.l<s;){f=e.read_shift(1),f&128&&(f=(f&127)+((e.read_shift(1)&127)<<7));var o=Ya[f]||Ya[65535];for(a=e.read_shift(1),i=a&127,n=1;n<4&&a&128;++n)i+=((a=e.read_shift(1))&127)<<7*n;c=e.l+i;var l=o.f&&o.f(e,i,r);if(e.l=c,t(l,o,f))return}}}function Ir(){var e=[],t=Se?256:2048,r=function(o){var l=G(o);return hr(l,0),l},a=r(t),n=function(){a&&(a.length>a.l&&(a=a.slice(0,a.l),a.l=a.length),a.length>0&&e.push(a),a=null)},i=function(o){return a&&o<a.length-a.l?a:(n(),a=r(Math.max(o+1,t)))},s=function(){return n(),or(e)},f=function(o){n(),a=o,a.l==null&&(a.l=a.length),i(t)};return{next:i,push:f,end:s,_bufs:e}}function J(e,t,r,a){var n=+t,i;if(!isNaN(n)){a||(a=Ya[n].p||(r||[]).length||0),i=1+(n>=128?1:0)+1,a>=128&&++i,a>=16384&&++i,a>=2097152&&++i;var s=e.next(i);n<=127?s.write_shift(1,n):(s.write_shift(1,(n&127)+128),s.write_shift(1,n>>7));for(var f=0;f!=4;++f)if(a>=128)s.write_shift(1,(a&127)+128),a>>=7;else{s.write_shift(1,a);break}a>0&&B0(r)&&e.push(r)}}function Oa(e,t,r){var a=Ue(e);if(t.s?(a.cRel&&(a.c+=t.s.c),a.rRel&&(a.r+=t.s.r)):(a.cRel&&(a.c+=t.c),a.rRel&&(a.r+=t.r)),!r||r.biff<12){for(;a.c>=256;)a.c-=256;for(;a.r>=65536;)a.r-=65536}return a}function Xi(e,t,r){var a=Ue(e);return a.s=Oa(a.s,t.s,r),a.e=Oa(a.e,t.s,r),a}function Na(e,t){if(e.cRel&&e.c<0)for(e=Ue(e);e.c<0;)e.c+=t>8?16384:256;if(e.rRel&&e.r<0)for(e=Ue(e);e.r<0;)e.r+=t>8?1048576:t>5?65536:16384;var r=pe(e);return!e.cRel&&e.cRel!=null&&(r=kl(r)),!e.rRel&&e.rRel!=null&&(r=_l(r)),r}function Zn(e,t){return e.s.r==0&&!e.s.rRel&&e.e.r==(t.biff>=12?1048575:t.biff>=8?65536:16384)&&!e.e.rRel?(e.s.cRel?"":"$")+Ve(e.s.c)+":"+(e.e.cRel?"":"$")+Ve(e.e.c):e.s.c==0&&!e.s.cRel&&e.e.c==(t.biff>=12?16383:255)&&!e.e.cRel?(e.s.rRel?"":"$")+$e(e.s.r)+":"+(e.e.rRel?"":"$")+$e(e.e.r):Na(e.s,t.biff)+":"+Na(e.e,t.biff)}function M0(e){return parseInt(wl(e),10)-1}function $e(e){return""+(e+1)}function _l(e){return e.replace(/([A-Z]|^)(\\d+)$/,"$1$$$2")}function wl(e){return e.replace(/\\$(\\d+)$/,"$1")}function U0(e){for(var t=Tl(e),r=0,a=0;a!==t.length;++a)r=26*r+t.charCodeAt(a)-64;return r-1}function Ve(e){if(e<0)throw new Error("invalid column "+e);var t="";for(++e;e;e=Math.floor((e-1)/26))t=String.fromCharCode((e-1)%26+65)+t;return t}function kl(e){return e.replace(/^([A-Z])/,"$$$1")}function Tl(e){return e.replace(/^\\$([A-Z])/,"$1")}function El(e){return e.replace(/(\\$?[A-Z]*)(\\$?\\d*)/,"$1,$2").split(",")}function Ge(e){for(var t=0,r=0,a=0;a<e.length;++a){var n=e.charCodeAt(a);n>=48&&n<=57?t=10*t+(n-48):n>=65&&n<=90&&(r=26*r+(n-64))}return{c:r-1,r:t-1}}function pe(e){for(var t=e.c+1,r="";t;t=(t-1)/26|0)r=String.fromCharCode((t-1)%26+65)+r;return r+(e.r+1)}function yr(e){var t=e.indexOf(":");return t==-1?{s:Ge(e),e:Ge(e)}:{s:Ge(e.slice(0,t)),e:Ge(e.slice(t+1))}}function ke(e,t){return typeof t=="undefined"||typeof t=="number"?ke(e.s,e.e):(typeof e!="string"&&(e=pe(e)),typeof t!="string"&&(t=pe(t)),e==t?e:e+":"+t)}function De(e){var t={s:{c:0,r:0},e:{c:0,r:0}},r=0,a=0,n=0,i=e.length;for(r=0;a<i&&!((n=e.charCodeAt(a)-64)<1||n>26);++a)r=26*r+n;for(t.s.c=--r,r=0;a<i&&!((n=e.charCodeAt(a)-48)<0||n>9);++a)r=10*r+n;if(t.s.r=--r,a===i||n!=10)return t.e.c=t.s.c,t.e.r=t.s.r,t;for(++a,r=0;a!=i&&!((n=e.charCodeAt(a)-64)<1||n>26);++a)r=26*r+n;for(t.e.c=--r,r=0;a!=i&&!((n=e.charCodeAt(a)-48)<0||n>9);++a)r=10*r+n;return t.e.r=--r,t}function Gi(e,t){var r=e.t=="d"&&t instanceof Date;if(e.z!=null)try{return e.w=Mr(e.z,r?sr(t):t)}catch{}try{return e.w=Mr((e.XF||{}).numFmtId||(r?14:0),r?sr(t):t)}catch{return""+t}}function lt(e,t,r){return e==null||e.t==null||e.t=="z"?"":e.w!==void 0?e.w:(e.t=="d"&&!e.z&&r&&r.dateNF&&(e.z=r.dateNF),e.t=="e"?kt[e.v]||e.v:t==null?Gi(e,e.v):Gi(e,t))}function Pt(e,t){var r=t&&t.sheet?t.sheet:"Sheet1",a={};return a[r]=e,{SheetNames:[r],Sheets:a}}function sf(e,t,r){var a=r||{},n=e?Array.isArray(e):a.dense;Ke!=null&&n==null&&(n=Ke);var i=e||(n?[]:{}),s=0,f=0;if(i&&a.origin!=null){if(typeof a.origin=="number")s=a.origin;else{var c=typeof a.origin=="string"?Ge(a.origin):a.origin;s=c.r,f=c.c}i["!ref"]||(i["!ref"]="A1:A1")}var o={s:{c:1e7,r:1e7},e:{c:0,r:0}};if(i["!ref"]){var l=De(i["!ref"]);o.s.c=l.s.c,o.s.r=l.s.r,o.e.c=Math.max(o.e.c,l.e.c),o.e.r=Math.max(o.e.r,l.e.r),s==-1&&(o.e.r=s=l.e.r+1)}for(var h=0;h!=t.length;++h)if(t[h]){if(!Array.isArray(t[h]))throw new Error("aoa_to_sheet expects an array of arrays");for(var x=0;x!=t[h].length;++x)if(typeof t[h][x]!="undefined"){var d={v:t[h][x]},v=s+h,u=f+x;if(o.s.r>v&&(o.s.r=v),o.s.c>u&&(o.s.c=u),o.e.r<v&&(o.e.r=v),o.e.c<u&&(o.e.c=u),t[h][x]&&typeof t[h][x]=="object"&&!Array.isArray(t[h][x])&&!(t[h][x]instanceof Date))d=t[h][x];else if(Array.isArray(d.v)&&(d.f=t[h][x][1],d.v=d.v[0]),d.v===null)if(d.f)d.t="n";else if(a.nullError)d.t="e",d.v=0;else if(a.sheetStubs)d.t="z";else continue;else typeof d.v=="number"?d.t="n":typeof d.v=="boolean"?d.t="b":d.v instanceof Date?(d.z=a.dateNF||me[14],a.cellDates?(d.t="d",d.w=Mr(d.z,sr(d.v))):(d.t="n",d.v=sr(d.v),d.w=Mr(d.z,d.v))):d.t="s";if(n)i[v]||(i[v]=[]),i[v][u]&&i[v][u].z&&(d.z=i[v][u].z),i[v][u]=d;else{var m=pe({c:u,r:v});i[m]&&i[m].z&&(d.z=i[m].z),i[m]=d}}}return o.s.c<1e7&&(i["!ref"]=ke(o)),i}function _a(e,t){return sf(null,e,t)}function Sl(e){return e.read_shift(4,"i")}function rt(e,t){return t||(t=G(4)),t.write_shift(4,e),t}function wr(e){var t=e.read_shift(4);return t===0?"":e.read_shift(t,"dbcs")}function lr(e,t){var r=!1;return t==null&&(r=!0,t=G(4+2*e.length)),t.write_shift(4,e.length),e.length>0&&t.write_shift(0,e,"dbcs"),r?t.slice(0,t.l):t}function Fl(e){return{ich:e.read_shift(2),ifnt:e.read_shift(2)}}function yl(e,t){return t||(t=G(4)),t.write_shift(2,e.ich||0),t.write_shift(2,e.ifnt||0),t}function W0(e,t){var r=e.l,a=e.read_shift(1),n=wr(e),i=[],s={t:n,h:n};if(a&1){for(var f=e.read_shift(4),c=0;c!=f;++c)i.push(Fl(e));s.r=i}else s.r=[{ich:0,ifnt:0}];return e.l=r+t,s}function Al(e,t){var r=!1;return t==null&&(r=!0,t=G(15+4*e.t.length)),t.write_shift(1,0),lr(e.t,t),r?t.slice(0,t.l):t}var Cl=W0;function Dl(e,t){var r=!1;return t==null&&(r=!0,t=G(23+4*e.t.length)),t.write_shift(1,1),lr(e.t,t),t.write_shift(4,1),yl({ich:0,ifnt:0},t),r?t.slice(0,t.l):t}function Yr(e){var t=e.read_shift(4),r=e.read_shift(2);return r+=e.read_shift(1)<<16,e.l++,{c:t,iStyleRef:r}}function Qt(e,t){return t==null&&(t=G(8)),t.write_shift(-4,e.c),t.write_shift(3,e.iStyleRef||e.s),t.write_shift(1,0),t}function ea(e){var t=e.read_shift(2);return t+=e.read_shift(1)<<16,e.l++,{c:-1,iStyleRef:t}}function ra(e,t){return t==null&&(t=G(4)),t.write_shift(3,e.iStyleRef||e.s),t.write_shift(1,0),t}var Il=wr,ff=lr;function H0(e){var t=e.read_shift(4);return t===0||t===4294967295?"":e.read_shift(t,"dbcs")}function An(e,t){var r=!1;return t==null&&(r=!0,t=G(127)),t.write_shift(4,e.length>0?e.length:4294967295),e.length>0&&t.write_shift(0,e,"dbcs"),r?t.slice(0,t.l):t}var Ol=wr,h0=H0,V0=An;function X0(e){var t=e.slice(e.l,e.l+4),r=t[0]&1,a=t[0]&2;e.l+=4;var n=a===0?yn([0,0,0,0,t[0]&252,t[1],t[2],t[3]],0):Ut(t,0)>>2;return r?n/100:n}function cf(e,t){t==null&&(t=G(4));var r=0,a=0,n=e*100;if(e==(e|0)&&e>=-(1<<29)&&e<1<<29?a=1:n==(n|0)&&n>=-(1<<29)&&n<1<<29&&(a=1,r=1),a)t.write_shift(-4,((r?n:e)<<2)+(r+2));else throw new Error("unsupported RkNumber "+e)}function of(e){var t={s:{},e:{}};return t.s.r=e.read_shift(4),t.e.r=e.read_shift(4),t.s.c=e.read_shift(4),t.e.c=e.read_shift(4),t}function Nl(e,t){return t||(t=G(16)),t.write_shift(4,e.s.r),t.write_shift(4,e.e.r),t.write_shift(4,e.s.c),t.write_shift(4,e.e.c),t}var ta=of,wa=Nl;function gr(e){if(e.length-e.l<8)throw"XLS Xnum Buffer underflow";return e.read_shift(8,"f")}function jt(e,t){return(t||G(8)).write_shift(8,e,"f")}function Rl(e){var t={},r=e.read_shift(1),a=r>>>1,n=e.read_shift(1),i=e.read_shift(2,"i"),s=e.read_shift(1),f=e.read_shift(1),c=e.read_shift(1);switch(e.l++,a){case 0:t.auto=1;break;case 1:t.index=n;var o=Wt[n];o&&(t.rgb=za(o));break;case 2:t.rgb=za([s,f,c]);break;case 3:t.theme=n;break}return i!=0&&(t.tint=i>0?i/32767:i/32768),t}function Cn(e,t){if(t||(t=G(8)),!e||e.auto)return t.write_shift(4,0),t.write_shift(4,0),t;e.index!=null?(t.write_shift(1,2),t.write_shift(1,e.index)):e.theme!=null?(t.write_shift(1,6),t.write_shift(1,e.theme)):(t.write_shift(1,5),t.write_shift(1,0));var r=e.tint||0;if(r>0?r*=32767:r<0&&(r*=32768),t.write_shift(2,r),!e.rgb||e.theme!=null)t.write_shift(2,0),t.write_shift(1,0),t.write_shift(1,0);else{var a=e.rgb||"FFFFFF";typeof a=="number"&&(a=("000000"+a.toString(16)).slice(-6)),t.write_shift(1,parseInt(a.slice(0,2),16)),t.write_shift(1,parseInt(a.slice(2,4),16)),t.write_shift(1,parseInt(a.slice(4,6),16)),t.write_shift(1,255)}return t}function bl(e){var t=e.read_shift(1);e.l++;var r={fBold:t&1,fItalic:t&2,fUnderline:t&4,fStrikeout:t&8,fOutline:t&16,fShadow:t&32,fCondense:t&64,fExtend:t&128};return r}function Pl(e,t){t||(t=G(2));var r=(e.italic?2:0)|(e.strike?8:0)|(e.outline?16:0)|(e.shadow?32:0)|(e.condense?64:0)|(e.extend?128:0);return t.write_shift(1,r),t.write_shift(1,0),t}function lf(e,t){var r={2:"BITMAP",3:"METAFILEPICT",8:"DIB",14:"ENHMETAFILE"},a=e.read_shift(4);switch(a){case 0:return"";case 4294967295:case 4294967294:return r[e.read_shift(4)]||""}if(a>400)throw new Error("Unsupported Clipboard: "+a.toString(16));return e.l-=4,e.read_shift(0,t==1?"lpstr":"lpwstr")}function Ll(e){return lf(e,1)}function Bl(e){return lf(e,2)}var G0=2,Dr=3,hn=11,zi=12,Dn=19;var xn=64,Ml=65,Ul=71;var Wl=4108,Hl=4126,fr=80,uf=81,Vl=[fr,uf],x0={1:{n:"CodePage",t:G0},2:{n:"Category",t:fr},3:{n:"PresentationFormat",t:fr},4:{n:"ByteCount",t:Dr},5:{n:"LineCount",t:Dr},6:{n:"ParagraphCount",t:Dr},7:{n:"SlideCount",t:Dr},8:{n:"NoteCount",t:Dr},9:{n:"HiddenCount",t:Dr},10:{n:"MultimediaClipCount",t:Dr},11:{n:"ScaleCrop",t:hn},12:{n:"HeadingPairs",t:Wl},13:{n:"TitlesOfParts",t:Hl},14:{n:"Manager",t:fr},15:{n:"Company",t:fr},16:{n:"LinksUpToDate",t:hn},17:{n:"CharacterCount",t:Dr},19:{n:"SharedDoc",t:hn},22:{n:"HyperlinksChanged",t:hn},23:{n:"AppVersion",t:Dr,p:"version"},24:{n:"DigSig",t:Ml},26:{n:"ContentType",t:fr},27:{n:"ContentStatus",t:fr},28:{n:"Language",t:fr},29:{n:"Version",t:fr},255:{},2147483648:{n:"Locale",t:Dn},2147483651:{n:"Behavior",t:Dn},1919054434:{}},d0={1:{n:"CodePage",t:G0},2:{n:"Title",t:fr},3:{n:"Subject",t:fr},4:{n:"Author",t:fr},5:{n:"Keywords",t:fr},6:{n:"Comments",t:fr},7:{n:"Template",t:fr},8:{n:"LastAuthor",t:fr},9:{n:"RevNumber",t:fr},10:{n:"EditTime",t:xn},11:{n:"LastPrinted",t:xn},12:{n:"CreatedDate",t:xn},13:{n:"ModifiedDate",t:xn},14:{n:"PageCount",t:Dr},15:{n:"WordCount",t:Dr},16:{n:"CharCount",t:Dr},17:{n:"Thumbnail",t:Ul},18:{n:"Application",t:fr},19:{n:"DocSecurity",t:Dr},255:{},2147483648:{n:"Locale",t:Dn},2147483651:{n:"Behavior",t:Dn},1919054434:{}},$i={1:"US",2:"CA",3:"",7:"RU",20:"EG",30:"GR",31:"NL",32:"BE",33:"FR",34:"ES",36:"HU",39:"IT",41:"CH",43:"AT",44:"GB",45:"DK",46:"SE",47:"NO",48:"PL",49:"DE",52:"MX",55:"BR",61:"AU",64:"NZ",66:"TH",81:"JP",82:"KR",84:"VN",86:"CN",90:"TR",105:"JS",213:"DZ",216:"MA",218:"LY",351:"PT",354:"IS",358:"FI",420:"CZ",886:"TW",961:"LB",962:"JO",963:"SY",964:"IQ",965:"KW",966:"SA",971:"AE",972:"IL",974:"QA",981:"IR",65535:"US"},Xl=[null,"solid","mediumGray","darkGray","lightGray","darkHorizontal","darkVertical","darkDown","darkUp","darkGrid","darkTrellis","lightHorizontal","lightVertical","lightDown","lightUp","lightGrid","lightTrellis","gray125","gray0625"];function Gl(e){return e.map(function(t){return[t>>16&255,t>>8&255,t&255]})}var zl=Gl([0,16777215,16711680,65280,255,16776960,16711935,65535,0,16777215,16711680,65280,255,16776960,16711935,65535,8388608,32768,128,8421376,8388736,32896,12632256,8421504,10066431,10040166,16777164,13434879,6684774,16744576,26316,13421823,128,16711935,16776960,65535,8388736,8388608,32896,255,52479,13434879,13434828,16777113,10079487,16751052,13408767,16764057,3368703,3394764,10079232,16763904,16750848,16737792,6710937,9868950,13158,3381606,13056,3355392,10040064,10040166,3355545,3355443,16777215,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Wt=Ue(zl),kt={0:"#NULL!",7:"#DIV/0!",15:"#VALUE!",23:"#REF!",29:"#NAME?",36:"#NUM!",42:"#N/A",43:"#GETTING_DATA",255:"#WTF?"},hf={"#NULL!":0,"#DIV/0!":7,"#VALUE!":15,"#REF!":23,"#NAME?":29,"#NUM!":36,"#N/A":42,"#GETTING_DATA":43,"#WTF?":255},v0={"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml":"workbooks","application/vnd.ms-excel.sheet.macroEnabled.main+xml":"workbooks","application/vnd.ms-excel.sheet.binary.macroEnabled.main":"workbooks","application/vnd.ms-excel.addin.macroEnabled.main+xml":"workbooks","application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml":"workbooks","application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml":"sheets","application/vnd.ms-excel.worksheet":"sheets","application/vnd.ms-excel.binIndexWs":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml":"charts","application/vnd.ms-excel.chartsheet":"charts","application/vnd.ms-excel.macrosheet+xml":"macros","application/vnd.ms-excel.macrosheet":"macros","application/vnd.ms-excel.intlmacrosheet":"TODO","application/vnd.ms-excel.binIndexMs":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml":"dialogs","application/vnd.ms-excel.dialogsheet":"dialogs","application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml":"strs","application/vnd.ms-excel.sharedStrings":"strs","application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml":"styles","application/vnd.ms-excel.styles":"styles","application/vnd.openxmlformats-package.core-properties+xml":"coreprops","application/vnd.openxmlformats-officedocument.custom-properties+xml":"custprops","application/vnd.openxmlformats-officedocument.extended-properties+xml":"extprops","application/vnd.openxmlformats-officedocument.customXmlProperties+xml":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.customProperty":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml":"comments","application/vnd.ms-excel.comments":"comments","application/vnd.ms-excel.threadedcomments+xml":"threadedcomments","application/vnd.ms-excel.person+xml":"people","application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml":"metadata","application/vnd.ms-excel.sheetMetadata":"metadata","application/vnd.ms-excel.pivotTable":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.pivotTable+xml":"TODO","application/vnd.openxmlformats-officedocument.drawingml.chart+xml":"TODO","application/vnd.ms-office.chartcolorstyle+xml":"TODO","application/vnd.ms-office.chartstyle+xml":"TODO","application/vnd.ms-office.chartex+xml":"TODO","application/vnd.ms-excel.calcChain":"calcchains","application/vnd.openxmlformats-officedocument.spreadsheetml.calcChain+xml":"calcchains","application/vnd.openxmlformats-officedocument.spreadsheetml.printerSettings":"TODO","application/vnd.ms-office.activeX":"TODO","application/vnd.ms-office.activeX+xml":"TODO","application/vnd.ms-excel.attachedToolbars":"TODO","application/vnd.ms-excel.connections":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml":"TODO","application/vnd.ms-excel.externalLink":"links","application/vnd.openxmlformats-officedocument.spreadsheetml.externalLink+xml":"links","application/vnd.ms-excel.pivotCacheDefinition":"TODO","application/vnd.ms-excel.pivotCacheRecords":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheDefinition+xml":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheRecords+xml":"TODO","application/vnd.ms-excel.queryTable":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.queryTable+xml":"TODO","application/vnd.ms-excel.userNames":"TODO","application/vnd.ms-excel.revisionHeaders":"TODO","application/vnd.ms-excel.revisionLog":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.revisionHeaders+xml":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.revisionLog+xml":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.userNames+xml":"TODO","application/vnd.ms-excel.tableSingleCells":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.tableSingleCells+xml":"TODO","application/vnd.ms-excel.slicer":"TODO","application/vnd.ms-excel.slicerCache":"TODO","application/vnd.ms-excel.slicer+xml":"TODO","application/vnd.ms-excel.slicerCache+xml":"TODO","application/vnd.ms-excel.wsSortMap":"TODO","application/vnd.ms-excel.table":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml":"TODO","application/vnd.openxmlformats-officedocument.theme+xml":"themes","application/vnd.openxmlformats-officedocument.themeOverride+xml":"TODO","application/vnd.ms-excel.Timeline+xml":"TODO","application/vnd.ms-excel.TimelineCache+xml":"TODO","application/vnd.ms-office.vbaProject":"vba","application/vnd.ms-office.vbaProjectSignature":"TODO","application/vnd.ms-office.volatileDependencies":"TODO","application/vnd.openxmlformats-officedocument.spreadsheetml.volatileDependencies+xml":"TODO","application/vnd.ms-excel.controlproperties+xml":"TODO","application/vnd.openxmlformats-officedocument.model+data":"TODO","application/vnd.ms-excel.Survey+xml":"TODO","application/vnd.openxmlformats-officedocument.drawing+xml":"drawings","application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml":"TODO","application/vnd.openxmlformats-officedocument.drawingml.diagramColors+xml":"TODO","application/vnd.openxmlformats-officedocument.drawingml.diagramData+xml":"TODO","application/vnd.openxmlformats-officedocument.drawingml.diagramLayout+xml":"TODO","application/vnd.openxmlformats-officedocument.drawingml.diagramStyle+xml":"TODO","application/vnd.openxmlformats-officedocument.vmlDrawing":"TODO","application/vnd.openxmlformats-package.relationships+xml":"rels","application/vnd.openxmlformats-officedocument.oleObject":"TODO","image/png":"TODO",sheet:"js"},dn={workbooks:{xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml",xlsm:"application/vnd.ms-excel.sheet.macroEnabled.main+xml",xlsb:"application/vnd.ms-excel.sheet.binary.macroEnabled.main",xlam:"application/vnd.ms-excel.addin.macroEnabled.main+xml",xltx:"application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml"},strs:{xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml",xlsb:"application/vnd.ms-excel.sharedStrings"},comments:{xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml",xlsb:"application/vnd.ms-excel.comments"},sheets:{xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml",xlsb:"application/vnd.ms-excel.worksheet"},charts:{xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml",xlsb:"application/vnd.ms-excel.chartsheet"},dialogs:{xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml",xlsb:"application/vnd.ms-excel.dialogsheet"},macros:{xlsx:"application/vnd.ms-excel.macrosheet+xml",xlsb:"application/vnd.ms-excel.macrosheet"},metadata:{xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml",xlsb:"application/vnd.ms-excel.sheetMetadata"},styles:{xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml",xlsb:"application/vnd.ms-excel.styles"}};function z0(){return{workbooks:[],sheets:[],charts:[],dialogs:[],macros:[],rels:[],strs:[],comments:[],threadedcomments:[],links:[],coreprops:[],extprops:[],custprops:[],themes:[],styles:[],calcchains:[],vba:[],drawings:[],metadata:[],people:[],TODO:[],xmlns:""}}function $l(e){var t=z0();if(!e||!e.match)return t;var r={};if((e.match(Tr)||[]).forEach(function(a){var n=ge(a);switch(n[0].replace(tl,"<")){case"<?xml":break;case"<Types":t.xmlns=n["xmlns"+(n[0].match(/<(\\w+):/)||["",""])[1]];break;case"<Default":r[n.Extension]=n.ContentType;break;case"<Override":t[v0[n.ContentType]]!==void 0&&t[v0[n.ContentType]].push(n.PartName);break}}),t.xmlns!==ir.CT)throw new Error("Unknown Namespace: "+t.xmlns);return t.calcchain=t.calcchains.length>0?t.calcchains[0]:"",t.sst=t.strs.length>0?t.strs[0]:"",t.style=t.styles.length>0?t.styles[0]:"",t.defaults=r,delete t.calcchains,t}function xf(e,t){var r=jo(v0),a=[],n;a[a.length]=Qe,a[a.length]=te("Types",null,{xmlns:ir.CT,"xmlns:xsd":ir.xsd,"xmlns:xsi":ir.xsi}),a=a.concat([["xml","application/xml"],["bin","application/vnd.ms-excel.sheet.binary.macroEnabled.main"],["vml","application/vnd.openxmlformats-officedocument.vmlDrawing"],["data","application/vnd.openxmlformats-officedocument.model+data"],["bmp","image/bmp"],["png","image/png"],["gif","image/gif"],["emf","image/x-emf"],["wmf","image/x-wmf"],["jpg","image/jpeg"],["jpeg","image/jpeg"],["tif","image/tiff"],["tiff","image/tiff"],["pdf","application/pdf"],["rels","application/vnd.openxmlformats-package.relationships+xml"]].map(function(c){return te("Default",null,{Extension:c[0],ContentType:c[1]})}));var i=function(c){e[c]&&e[c].length>0&&(n=e[c][0],a[a.length]=te("Override",null,{PartName:(n[0]=="/"?"":"/")+n,ContentType:dn[c][t.bookType]||dn[c].xlsx}))},s=function(c){(e[c]||[]).forEach(function(o){a[a.length]=te("Override",null,{PartName:(o[0]=="/"?"":"/")+o,ContentType:dn[c][t.bookType]||dn[c].xlsx})})},f=function(c){(e[c]||[]).forEach(function(o){a[a.length]=te("Override",null,{PartName:(o[0]=="/"?"":"/")+o,ContentType:r[c][0]})})};return i("workbooks"),s("sheets"),s("charts"),f("themes"),["strs","styles"].forEach(i),["coreprops","extprops","custprops"].forEach(f),f("vba"),f("comments"),f("threadedcomments"),f("drawings"),s("metadata"),f("people"),a.length>2&&(a[a.length]="</Types>",a[1]=a[1].replace("/>",">")),a.join("")}var Ee={WB:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",SHEET:"http://sheetjs.openxmlformats.org/officeDocument/2006/relationships/officeDocument",HLINK:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",VML:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",XPATH:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLinkPath",XMISS:"http://schemas.microsoft.com/office/2006/relationships/xlExternalLinkPath/xlPathMissing",XLINK:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLink",CXML:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml",CXMLP:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps",CMNT:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",CORE_PROPS:"http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties",EXT_PROPS:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties",CUST_PROPS:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties",SST:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings",STY:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles",THEME:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme",CHART:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart",CHARTEX:"http://schemas.microsoft.com/office/2014/relationships/chartEx",CS:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/chartsheet",WS:["http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet","http://purl.oclc.org/ooxml/officeDocument/relationships/worksheet"],DS:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/dialogsheet",MS:"http://schemas.microsoft.com/office/2006/relationships/xlMacrosheet",IMG:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/image",DRAW:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing",XLMETA:"http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata",TCMNT:"http://schemas.microsoft.com/office/2017/10/relationships/threadedComment",PEOPLE:"http://schemas.microsoft.com/office/2017/10/relationships/person",VBA:"http://schemas.microsoft.com/office/2006/relationships/vbaProject"};function Ga(e){var t=e.lastIndexOf("/");return e.slice(0,t+1)+"_rels/"+e.slice(t+1)+".rels"}function Ra(e,t){var r={"!id":{}};if(!e)return r;t.charAt(0)!=="/"&&(t="/"+t);var a={};return(e.match(Tr)||[]).forEach(function(n){var i=ge(n);if(i[0]==="<Relationship"){var s={};s.Type=i.Type,s.Target=i.Target,s.Id=i.Id,i.TargetMode&&(s.TargetMode=i.TargetMode);var f=i.TargetMode==="External"?i.Target:Da(i.Target,t);r[f]=s,a[i.Id]=s}}),r["!id"]=a,r}function ua(e){var t=[Qe,te("Relationships",null,{xmlns:ir.RELS})];return Ye(e["!id"]).forEach(function(r){t[t.length]=te("Relationship",null,e["!id"][r])}),t.length>2&&(t[t.length]="</Relationships>",t[1]=t[1].replace("/>",">")),t.join("")}function Le(e,t,r,a,n,i){if(n||(n={}),e["!id"]||(e["!id"]={}),e["!idx"]||(e["!idx"]=1),t<0)for(t=e["!idx"];e["!id"]["rId"+t];++t);if(e["!idx"]=t+1,n.Id="rId"+t,n.Type=a,n.Target=r,i?n.TargetMode=i:[Ee.HLINK,Ee.XPATH,Ee.XMISS].indexOf(n.Type)>-1&&(n.TargetMode="External"),e["!id"][n.Id])throw new Error("Cannot rewrite rId "+t);return e["!id"][n.Id]=n,e[("/"+n.Target).replace("//","/")]=n,t}var jl="application/vnd.oasis.opendocument.spreadsheet";function Kl(e,t){for(var r=O0(e),a,n;a=Xa.exec(r);)switch(a[3]){case"manifest":break;case"file-entry":if(n=ge(a[0],!1),n.path=="/"&&n.type!==jl)throw new Error("This OpenDocument is not a spreadsheet");break;case"encryption-data":case"algorithm":case"start-key-generation":case"key-derivation":throw new Error("Unsupported ODS Encryption");default:if(t&&t.WTF)throw a}}function Yl(e){var t=[Qe];t.push(\`<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">
\`),t.push(\`  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/>
\`);for(var r=0;r<e.length;++r)t.push('  <manifest:file-entry manifest:full-path="'+e[r][0]+'" manifest:media-type="'+e[r][1]+\`"/>
\`);return t.push("</manifest:manifest>"),t.join("")}function ji(e,t,r){return['  <rdf:Description rdf:about="'+e+\`">
\`,'    <rdf:type rdf:resource="http://docs.oasis-open.org/ns/office/1.2/meta/'+(r||"odf")+"#"+t+\`"/>
\`,\`  </rdf:Description>
\`].join("")}function Jl(e,t){return['  <rdf:Description rdf:about="'+e+\`">
\`,'    <ns0:hasPart xmlns:ns0="http://docs.oasis-open.org/ns/office/1.2/meta/pkg#" rdf:resource="'+t+\`"/>
\`,\`  </rdf:Description>
\`].join("")}function ql(e){var t=[Qe];t.push(\`<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
\`);for(var r=0;r!=e.length;++r)t.push(ji(e[r][0],e[r][1])),t.push(Jl("",e[r][0]));return t.push(ji("","Document","pkg")),t.push("</rdf:RDF>"),t.join("")}function df(){return'<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.2"><office:meta><meta:generator>SheetJS '+Ma.version+"</meta:generator></office:meta></office:document-meta>"}var Kr=[["cp:category","Category"],["cp:contentStatus","ContentStatus"],["cp:keywords","Keywords"],["cp:lastModifiedBy","LastAuthor"],["cp:lastPrinted","LastPrinted"],["cp:revision","RevNumber"],["cp:version","Version"],["dc:creator","Author"],["dc:description","Comments"],["dc:identifier","Identifier"],["dc:language","Language"],["dc:subject","Subject"],["dc:title","Title"],["dcterms:created","CreatedDate","date"],["dcterms:modified","ModifiedDate","date"]],Zl=function(){for(var e=new Array(Kr.length),t=0;t<Kr.length;++t){var r=Kr[t],a="(?:"+r[0].slice(0,r[0].indexOf(":"))+":)"+r[0].slice(r[0].indexOf(":")+1);e[t]=new RegExp("<"+a+"[^>]*>([\\\\s\\\\S]*?)</"+a+">")}return e}();function vf(e){var t={};e=Me(e);for(var r=0;r<Kr.length;++r){var a=Kr[r],n=e.match(Zl[r]);n!=null&&n.length>0&&(t[a[1]]=Oe(n[1])),a[2]==="date"&&t[a[1]]&&(t[a[1]]=Xe(t[a[1]]))}return t}function Qn(e,t,r,a,n){n[e]!=null||t==null||t===""||(n[e]=t,t=Be(t),a[a.length]=r?te(e,t,r):xr(e,t))}function mf(e,t){var r=t||{},a=[Qe,te("cp:coreProperties",null,{"xmlns:cp":ir.CORE_PROPS,"xmlns:dc":ir.dc,"xmlns:dcterms":ir.dcterms,"xmlns:dcmitype":ir.dcmitype,"xmlns:xsi":ir.xsi})],n={};if(!e&&!r.Props)return a.join("");e&&(e.CreatedDate!=null&&Qn("dcterms:created",typeof e.CreatedDate=="string"?e.CreatedDate:u0(e.CreatedDate,r.WTF),{"xsi:type":"dcterms:W3CDTF"},a,n),e.ModifiedDate!=null&&Qn("dcterms:modified",typeof e.ModifiedDate=="string"?e.ModifiedDate:u0(e.ModifiedDate,r.WTF),{"xsi:type":"dcterms:W3CDTF"},a,n));for(var i=0;i!=Kr.length;++i){var s=Kr[i],f=r.Props&&r.Props[s[1]]!=null?r.Props[s[1]]:e?e[s[1]]:null;f===!0?f="1":f===!1?f="0":typeof f=="number"&&(f=String(f)),f!=null&&Qn(s[0],f,null,a,n)}return a.length>2&&(a[a.length]="</cp:coreProperties>",a[1]=a[1].replace("/>",">")),a.join("")}var Ht=[["Application","Application","string"],["AppVersion","AppVersion","string"],["Company","Company","string"],["DocSecurity","DocSecurity","string"],["Manager","Manager","string"],["HyperlinksChanged","HyperlinksChanged","bool"],["SharedDoc","SharedDoc","bool"],["LinksUpToDate","LinksUpToDate","bool"],["ScaleCrop","ScaleCrop","bool"],["HeadingPairs","HeadingPairs","raw"],["TitlesOfParts","TitlesOfParts","raw"]],pf=["Worksheets","SheetNames","NamedRanges","DefinedNames","Chartsheets","ChartNames"];function gf(e,t,r,a){var n=[];if(typeof e=="string")n=Bi(e,a);else for(var i=0;i<e.length;++i)n=n.concat(e[i].map(function(l){return{v:l}}));var s=typeof t=="string"?Bi(t,a).map(function(l){return l.v}):t,f=0,c=0;if(s.length>0)for(var o=0;o!==n.length;o+=2){switch(c=+n[o+1].v,n[o].v){case"Worksheets":case"\\u5DE5\\u4F5C\\u8868":case"\\u041B\\u0438\\u0441\\u0442\\u044B":case"\\u0623\\u0648\\u0631\\u0627\\u0642 \\u0627\\u0644\\u0639\\u0645\\u0644":case"\\u30EF\\u30FC\\u30AF\\u30B7\\u30FC\\u30C8":case"\\u05D2\\u05DC\\u05D9\\u05D5\\u05E0\\u05D5\\u05EA \\u05E2\\u05D1\\u05D5\\u05D3\\u05D4":case"Arbeitsbl\\xE4tter":case"\\xC7al\\u0131\\u015Fma Sayfalar\\u0131":case"Feuilles de calcul":case"Fogli di lavoro":case"Folhas de c\\xE1lculo":case"Planilhas":case"Regneark":case"Hojas de c\\xE1lculo":case"Werkbladen":r.Worksheets=c,r.SheetNames=s.slice(f,f+c);break;case"Named Ranges":case"Rangos con nombre":case"\\u540D\\u524D\\u4ED8\\u304D\\u4E00\\u89A7":case"Benannte Bereiche":case"Navngivne omr\\xE5der":r.NamedRanges=c,r.DefinedNames=s.slice(f,f+c);break;case"Charts":case"Diagramme":r.Chartsheets=c,r.ChartNames=s.slice(f,f+c);break}f+=c}}function Ql(e,t,r){var a={};return t||(t={}),e=Me(e),Ht.forEach(function(n){var i=(e.match(Ha(n[0]))||[])[1];switch(n[2]){case"string":i&&(t[n[1]]=Oe(i));break;case"bool":t[n[1]]=i==="true";break;case"raw":var s=e.match(new RegExp("<"+n[0]+"[^>]*>([\\\\s\\\\S]*?)</"+n[0]+">"));s&&s.length>0&&(a[n[1]]=s[1]);break}}),a.HeadingPairs&&a.TitlesOfParts&&gf(a.HeadingPairs,a.TitlesOfParts,t,r),t}function _f(e){var t=[],r=te;return e||(e={}),e.Application="SheetJS",t[t.length]=Qe,t[t.length]=te("Properties",null,{xmlns:ir.EXT_PROPS,"xmlns:vt":ir.vt}),Ht.forEach(function(a){if(e[a[1]]!==void 0){var n;switch(a[2]){case"string":n=Be(String(e[a[1]]));break;case"bool":n=e[a[1]]?"true":"false";break}n!==void 0&&(t[t.length]=r(a[0],n))}}),t[t.length]=r("HeadingPairs",r("vt:vector",r("vt:variant","<vt:lpstr>Worksheets</vt:lpstr>")+r("vt:variant",r("vt:i4",String(e.Worksheets))),{size:2,baseType:"variant"})),t[t.length]=r("TitlesOfParts",r("vt:vector",e.SheetNames.map(function(a){return"<vt:lpstr>"+Be(a)+"</vt:lpstr>"}).join(""),{size:e.Worksheets,baseType:"lpstr"})),t.length>2&&(t[t.length]="</Properties>",t[1]=t[1].replace("/>",">")),t.join("")}var eu=/<[^>]+>[^<]*/g;function ru(e,t){var r={},a="",n=e.match(eu);if(n)for(var i=0;i!=n.length;++i){var s=n[i],f=ge(s);switch(f[0]){case"<?xml":break;case"<Properties":break;case"<property":a=Oe(f.name);break;case"</property>":a=null;break;default:if(s.indexOf("<vt:")===0){var c=s.split(">"),o=c[0].slice(4),l=c[1];switch(o){case"lpstr":case"bstr":case"lpwstr":r[a]=Oe(l);break;case"bool":r[a]=He(l);break;case"i1":case"i2":case"i4":case"i8":case"int":case"uint":r[a]=parseInt(l,10);break;case"r4":case"r8":case"decimal":r[a]=parseFloat(l);break;case"filetime":case"date":r[a]=Xe(l);break;case"cy":case"error":r[a]=Oe(l);break;default:if(o.slice(-1)=="/")break;t.WTF&&typeof console!="undefined"&&console.warn("Unexpected",s,o,c)}}else if(s.slice(0,2)!=="</"){if(t.WTF)throw new Error(s)}}}return r}function wf(e){var t=[Qe,te("Properties",null,{xmlns:ir.CUST_PROPS,"xmlns:vt":ir.vt})];if(!e)return t.join("");var r=1;return Ye(e).forEach(function(n){++r,t[t.length]=te("property",ll(e[n],!0),{fmtid:"{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",pid:r,name:Be(n)})}),t.length>2&&(t[t.length]="</Properties>",t[1]=t[1].replace("/>",">")),t.join("")}var m0={Title:"Title",Subject:"Subject",Author:"Author",Keywords:"Keywords",Comments:"Description",LastAuthor:"LastAuthor",RevNumber:"Revision",Application:"AppName",LastPrinted:"LastPrinted",CreatedDate:"Created",ModifiedDate:"LastSaved",Category:"Category",Manager:"Manager",Company:"Company",AppVersion:"Version",ContentStatus:"ContentStatus",Identifier:"Identifier",Language:"Language"},e0;function tu(e,t,r){e0||(e0=Bn(m0)),t=e0[t]||t,e[t]=r}function au(e,t){var r=[];return Ye(m0).map(function(a){for(var n=0;n<Kr.length;++n)if(Kr[n][1]==a)return Kr[n];for(n=0;n<Ht.length;++n)if(Ht[n][1]==a)return Ht[n];throw a}).forEach(function(a){if(e[a[1]]!=null){var n=t&&t.Props&&t.Props[a[1]]!=null?t.Props[a[1]]:e[a[1]];switch(a[2]){case"date":n=new Date(n).toISOString().replace(/\\.\\d*Z/,"Z");break}typeof n=="number"?n=String(n):n===!0||n===!1?n=n?"1":"0":n instanceof Date&&(n=new Date(n).toISOString().replace(/\\.\\d*Z/,"")),r.push(xr(m0[a[1]]||a[1],n))}}),te("DocumentProperties",r.join(""),{xmlns:Rr.o})}function nu(e,t){var r=["Worksheets","SheetNames"],a="CustomDocumentProperties",n=[];return e&&Ye(e).forEach(function(i){if(Object.prototype.hasOwnProperty.call(e,i)){for(var s=0;s<Kr.length;++s)if(i==Kr[s][1])return;for(s=0;s<Ht.length;++s)if(i==Ht[s][1])return;for(s=0;s<r.length;++s)if(i==r[s])return;var f=e[i],c="string";typeof f=="number"?(c="float",f=String(f)):f===!0||f===!1?(c="boolean",f=f?"1":"0"):f=String(f),n.push(te(Ri(i),f,{"dt:dt":c}))}}),t&&Ye(t).forEach(function(i){if(Object.prototype.hasOwnProperty.call(t,i)&&!(e&&Object.prototype.hasOwnProperty.call(e,i))){var s=t[i],f="string";typeof s=="number"?(f="float",s=String(s)):s===!0||s===!1?(f="boolean",s=s?"1":"0"):s instanceof Date?(f="dateTime.tz",s=s.toISOString()):s=String(s),n.push(te(Ri(i),s,{"dt:dt":f}))}}),"<"+a+' xmlns="'+Rr.o+'">'+n.join("")+"</"+a+">"}function $0(e){var t=e.read_shift(4),r=e.read_shift(4);return new Date((r/1e7*Math.pow(2,32)+t/1e7-11644473600)*1e3).toISOString().replace(/\\.000/,"")}function iu(e){var t=typeof e=="string"?new Date(Date.parse(e)):e,r=t.getTime()/1e3+11644473600,a=r%Math.pow(2,32),n=(r-a)/Math.pow(2,32);a*=1e7,n*=1e7;var i=a/Math.pow(2,32)|0;i>0&&(a=a%Math.pow(2,32),n+=i);var s=G(8);return s.write_shift(4,a),s.write_shift(4,n),s}function kf(e,t,r){var a=e.l,n=e.read_shift(0,"lpstr-cp");if(r)for(;e.l-a&3;)++e.l;return n}function Tf(e,t,r){var a=e.read_shift(0,"lpwstr");return r&&(e.l+=4-(a.length+1&3)&3),a}function Ef(e,t,r){return t===31?Tf(e):kf(e,t,r)}function p0(e,t,r){return Ef(e,t,r===!1?0:4)}function su(e,t){if(!t)throw new Error("VtUnalignedString must have positive length");return Ef(e,t,0)}function fu(e){for(var t=e.read_shift(4),r=[],a=0;a!=t;++a){var n=e.l;r[a]=e.read_shift(0,"lpwstr").replace(_r,""),e.l-n&2&&(e.l+=2)}return r}function cu(e){for(var t=e.read_shift(4),r=[],a=0;a!=t;++a)r[a]=e.read_shift(0,"lpstr-cp").replace(_r,"");return r}function ou(e){var t=e.l,r=In(e,uf);e[e.l]==0&&e[e.l+1]==0&&e.l-t&2&&(e.l+=2);var a=In(e,Dr);return[r,a]}function lu(e){for(var t=e.read_shift(4),r=[],a=0;a<t/2;++a)r.push(ou(e));return r}function Ki(e,t){for(var r=e.read_shift(4),a={},n=0;n!=r;++n){var i=e.read_shift(4),s=e.read_shift(4);a[i]=e.read_shift(s,t===1200?"utf16le":"utf8").replace(_r,"").replace(Ca,"!"),t===1200&&s%2&&(e.l+=2)}return e.l&3&&(e.l=e.l>>2+1<<2),a}function Sf(e){var t=e.read_shift(4),r=e.slice(e.l,e.l+t);return e.l+=t,(t&3)>0&&(e.l+=4-(t&3)&3),r}function uu(e){var t={};return t.Size=e.read_shift(4),e.l+=t.Size+3-(t.Size-1)%4,t}function In(e,t,r){var a=e.read_shift(2),n,i=r||{};if(e.l+=2,t!==zi&&a!==t&&Vl.indexOf(t)===-1&&!((t&65534)==4126&&(a&65534)==4126))throw new Error("Expected type "+t+" saw "+a);switch(t===zi?a:t){case 2:return n=e.read_shift(2,"i"),i.raw||(e.l+=2),n;case 3:return n=e.read_shift(4,"i"),n;case 11:return e.read_shift(4)!==0;case 19:return n=e.read_shift(4),n;case 30:return kf(e,a,4).replace(_r,"");case 31:return Tf(e);case 64:return $0(e);case 65:return Sf(e);case 71:return uu(e);case 80:return p0(e,a,!i.raw).replace(_r,"");case 81:return su(e,a).replace(_r,"");case 4108:return lu(e);case 4126:case 4127:return a==4127?fu(e):cu(e);default:throw new Error("TypedPropertyValue unrecognized type "+t+" "+a)}}function Yi(e,t){var r=G(4),a=G(4);switch(r.write_shift(4,e==80?31:e),e){case 3:a.write_shift(-4,t);break;case 5:a=G(8),a.write_shift(8,t,"f");break;case 11:a.write_shift(4,t?1:0);break;case 64:a=iu(t);break;case 31:case 80:for(a=G(4+2*(t.length+1)+(t.length%2?0:2)),a.write_shift(4,t.length+1),a.write_shift(0,t,"dbcs");a.l!=a.length;)a.write_shift(1,0);break;default:throw new Error("TypedPropertyValue unrecognized type "+e+" "+t)}return or([r,a])}function Ji(e,t){var r=e.l,a=e.read_shift(4),n=e.read_shift(4),i=[],s=0,f=0,c=-1,o={};for(s=0;s!=n;++s){var l=e.read_shift(4),h=e.read_shift(4);i[s]=[l,h+r]}i.sort(function(T,g){return T[1]-g[1]});var x={};for(s=0;s!=n;++s){if(e.l!==i[s][1]){var d=!0;if(s>0&&t)switch(t[i[s-1][0]].t){case 2:e.l+2===i[s][1]&&(e.l+=2,d=!1);break;case 80:e.l<=i[s][1]&&(e.l=i[s][1],d=!1);break;case 4108:e.l<=i[s][1]&&(e.l=i[s][1],d=!1);break}if((!t||s==0)&&e.l<=i[s][1]&&(d=!1,e.l=i[s][1]),d)throw new Error("Read Error: Expected address "+i[s][1]+" at "+e.l+" :"+s)}if(t){var v=t[i[s][0]];if(x[v.n]=In(e,v.t,{raw:!0}),v.p==="version"&&(x[v.n]=String(x[v.n]>>16)+"."+("0000"+String(x[v.n]&65535)).slice(-4)),v.n=="CodePage")switch(x[v.n]){case 0:x[v.n]=1252;case 874:case 932:case 936:case 949:case 950:case 1250:case 1251:case 1253:case 1254:case 1255:case 1256:case 1257:case 1258:case 1e4:case 1200:case 1201:case 1252:case 65e3:case-536:case 65001:case-535:jr(f=x[v.n]>>>0&65535);break;default:throw new Error("Unsupported CodePage: "+x[v.n])}}else if(i[s][0]===1){if(f=x.CodePage=In(e,G0),jr(f),c!==-1){var u=e.l;e.l=i[c][1],o=Ki(e,f),e.l=u}}else if(i[s][0]===0){if(f===0){c=s,e.l=i[s+1][1];continue}o=Ki(e,f)}else{var m=o[i[s][0]],w;switch(e[e.l]){case 65:e.l+=4,w=Sf(e);break;case 30:e.l+=4,w=p0(e,e[e.l-4]).replace(/\\u0000+$/,"");break;case 31:e.l+=4,w=p0(e,e[e.l-4]).replace(/\\u0000+$/,"");break;case 3:e.l+=4,w=e.read_shift(4,"i");break;case 19:e.l+=4,w=e.read_shift(4);break;case 5:e.l+=4,w=e.read_shift(8,"f");break;case 11:e.l+=4,w=Ze(e,4);break;case 64:e.l+=4,w=Xe($0(e));break;default:throw new Error("unparsed value: "+e[e.l])}x[m]=w}}return e.l=r+a,x}var Ff=["CodePage","Thumbnail","_PID_LINKBASE","_PID_HLINKS","SystemIdentifier","FMTID"];function hu(e){switch(typeof e){case"boolean":return 11;case"number":return(e|0)==e?3:5;case"string":return 31;case"object":if(e instanceof Date)return 64;break}return-1}function qi(e,t,r){var a=G(8),n=[],i=[],s=8,f=0,c=G(8),o=G(8);if(c.write_shift(4,2),c.write_shift(4,1200),o.write_shift(4,1),i.push(c),n.push(o),s+=8+c.length,!t){o=G(8),o.write_shift(4,0),n.unshift(o);var l=[G(4)];for(l[0].write_shift(4,e.length),f=0;f<e.length;++f){var h=e[f][0];for(c=G(4+4+2*(h.length+1)+(h.length%2?0:2)),c.write_shift(4,f+2),c.write_shift(4,h.length+1),c.write_shift(0,h,"dbcs");c.l!=c.length;)c.write_shift(1,0);l.push(c)}c=or(l),i.unshift(c),s+=8+c.length}for(f=0;f<e.length;++f)if(!(t&&!t[e[f][0]])&&!(Ff.indexOf(e[f][0])>-1||pf.indexOf(e[f][0])>-1)&&e[f][1]!=null){var x=e[f][1],d=0;if(t){d=+t[e[f][0]];var v=r[d];if(v.p=="version"&&typeof x=="string"){var u=x.split(".");x=(+u[0]<<16)+(+u[1]||0)}c=Yi(v.t,x)}else{var m=hu(x);m==-1&&(m=31,x=String(x)),c=Yi(m,x)}i.push(c),o=G(8),o.write_shift(4,t?d:2+f),n.push(o),s+=8+c.length}var w=8*(i.length+1);for(f=0;f<i.length;++f)n[f].write_shift(4,w),w+=i[f].length;return a.write_shift(4,s),a.write_shift(4,i.length),or([a].concat(n).concat(i))}function Zi(e,t,r){var a=e.content;if(!a)return{};hr(a,0);var n,i,s,f,c=0;a.chk("feff","Byte Order: "),a.read_shift(2);var o=a.read_shift(4),l=a.read_shift(16);if(l!==ve.utils.consts.HEADER_CLSID&&l!==r)throw new Error("Bad PropertySet CLSID "+l);if(n=a.read_shift(4),n!==1&&n!==2)throw new Error("Unrecognized #Sets: "+n);if(i=a.read_shift(16),f=a.read_shift(4),n===1&&f!==a.l)throw new Error("Length mismatch: "+f+" !== "+a.l);n===2&&(s=a.read_shift(16),c=a.read_shift(4));var h=Ji(a,t),x={SystemIdentifier:o};for(var d in h)x[d]=h[d];if(x.FMTID=i,n===1)return x;if(c-a.l==2&&(a.l+=2),a.l!==c)throw new Error("Length mismatch 2: "+a.l+" !== "+c);var v;try{v=Ji(a,null)}catch{}for(d in v)x[d]=v[d];return x.FMTID=[i,s],x}function Qi(e,t,r,a,n,i){var s=G(n?68:48),f=[s];s.write_shift(2,65534),s.write_shift(2,0),s.write_shift(4,842412599),s.write_shift(16,ve.utils.consts.HEADER_CLSID,"hex"),s.write_shift(4,n?2:1),s.write_shift(16,t,"hex"),s.write_shift(4,n?68:48);var c=qi(e,r,a);if(f.push(c),n){var o=qi(n,null,null);s.write_shift(16,i,"hex"),s.write_shift(4,68+c.length),f.push(o)}return or(f)}function Ft(e,t){return e.read_shift(t),null}function xu(e,t){t||(t=G(e));for(var r=0;r<e;++r)t.write_shift(1,0);return t}function du(e,t,r){for(var a=[],n=e.l+t;e.l<n;)a.push(r(e,n-e.l));if(n!==e.l)throw new Error("Slurp error");return a}function Ze(e,t){return e.read_shift(t)===1}function Fr(e,t){return t||(t=G(2)),t.write_shift(2,+!!e),t}function ar(e){return e.read_shift(2,"u")}function $r(e,t){return t||(t=G(2)),t.write_shift(2,e),t}function yf(e,t){return du(e,t,ar)}function vu(e){var t=e.read_shift(1),r=e.read_shift(1);return r===1?t:t===1}function Af(e,t,r){return r||(r=G(2)),r.write_shift(1,t=="e"?+e:+!!e),r.write_shift(1,t=="e"?1:0),r}function rn(e,t,r){var a=e.read_shift(r&&r.biff>=12?2:1),n="sbcs-cont",i=Lr;if(r&&r.biff>=8&&(Lr=1200),!r||r.biff==8){var s=e.read_shift(1);s&&(n="dbcs-cont")}else r.biff==12&&(n="wstr");r.biff>=2&&r.biff<=5&&(n="cpstr");var f=a?e.read_shift(a,n):"";return Lr=i,f}function mu(e){var t=Lr;Lr=1200;var r=e.read_shift(2),a=e.read_shift(1),n=a&4,i=a&8,s=1+(a&1),f=0,c,o={};i&&(f=e.read_shift(2)),n&&(c=e.read_shift(4));var l=s==2?"dbcs-cont":"sbcs-cont",h=r===0?"":e.read_shift(r,l);return i&&(e.l+=4*f),n&&(e.l+=c),o.t=h,i||(o.raw="<t>"+o.t+"</t>",o.r=o.t),Lr=t,o}function pu(e){var t=e.t||"",r=1,a=G(3+(r>1?2:0));a.write_shift(2,t.length),a.write_shift(1,(r>1?8:0)|1),r>1&&a.write_shift(2,r);var n=G(2*t.length);n.write_shift(2*t.length,t,"utf16le");var i=[a,n];return or(i)}function Kt(e,t,r){var a;if(r){if(r.biff>=2&&r.biff<=5)return e.read_shift(t,"cpstr");if(r.biff>=12)return e.read_shift(t,"dbcs-cont")}var n=e.read_shift(1);return n===0?a=e.read_shift(t,"sbcs-cont"):a=e.read_shift(t,"dbcs-cont"),a}function tn(e,t,r){var a=e.read_shift(r&&r.biff==2?1:2);return a===0?(e.l++,""):Kt(e,a,r)}function aa(e,t,r){if(r.biff>5)return tn(e,t,r);var a=e.read_shift(1);return a===0?(e.l++,""):e.read_shift(a,r.biff<=4||!e.lens?"cpstr":"sbcs-cont")}function Cf(e,t,r){return r||(r=G(3+2*e.length)),r.write_shift(2,e.length),r.write_shift(1,1),r.write_shift(31,e,"utf16le"),r}function gu(e){var t=e.read_shift(1);e.l++;var r=e.read_shift(2);return e.l+=2,[t,r]}function _u(e){var t=e.read_shift(4),r=e.l,a=!1;t>24&&(e.l+=t-24,e.read_shift(16)==="795881f43b1d7f48af2c825dc4852763"&&(a=!0),e.l=r);var n=e.read_shift((a?t-24:t)>>1,"utf16le").replace(_r,"");return a&&(e.l+=24),n}function wu(e){for(var t=e.read_shift(2),r="";t-- >0;)r+="../";var a=e.read_shift(0,"lpstr-ansi");if(e.l+=2,e.read_shift(2)!=57005)throw new Error("Bad FileMoniker");var n=e.read_shift(4);if(n===0)return r+a.replace(/\\\\/g,"/");var i=e.read_shift(4);if(e.read_shift(2)!=3)throw new Error("Bad FileMoniker");var s=e.read_shift(i>>1,"utf16le").replace(_r,"");return r+s}function ku(e,t){var r=e.read_shift(16);switch(t-=16,r){case"e0c9ea79f9bace118c8200aa004ba90b":return _u(e,t);case"0303000000000000c000000000000046":return wu(e,t);default:throw new Error("Unsupported Moniker "+r)}}function vn(e){var t=e.read_shift(4),r=t>0?e.read_shift(t,"utf16le").replace(_r,""):"";return r}function es(e,t){t||(t=G(6+e.length*2)),t.write_shift(4,1+e.length);for(var r=0;r<e.length;++r)t.write_shift(2,e.charCodeAt(r));return t.write_shift(2,0),t}function Tu(e,t){var r=e.l+t,a=e.read_shift(4);if(a!==2)throw new Error("Unrecognized streamVersion: "+a);var n=e.read_shift(2);e.l+=2;var i,s,f,c,o="",l,h;n&16&&(i=vn(e,r-e.l)),n&128&&(s=vn(e,r-e.l)),(n&257)===257&&(f=vn(e,r-e.l)),(n&257)===1&&(c=ku(e,r-e.l)),n&8&&(o=vn(e,r-e.l)),n&32&&(l=e.read_shift(16)),n&64&&(h=$0(e)),e.l=r;var x=s||f||c||"";x&&o&&(x+="#"+o),x||(x="#"+o),n&2&&x.charAt(0)=="/"&&x.charAt(1)!="/"&&(x="file://"+x);var d={Target:x};return l&&(d.guid=l),h&&(d.time=h),i&&(d.Tooltip=i),d}function Eu(e){var t=G(512),r=0,a=e.Target;a.slice(0,7)=="file://"&&(a=a.slice(7));var n=a.indexOf("#"),i=n>-1?31:23;switch(a.charAt(0)){case"#":i=28;break;case".":i&=-3;break}t.write_shift(4,2),t.write_shift(4,i);var s=[8,6815827,6619237,4849780,83];for(r=0;r<s.length;++r)t.write_shift(4,s[r]);if(i==28)a=a.slice(1),es(a,t);else if(i&2){for(s="e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "),r=0;r<s.length;++r)t.write_shift(1,parseInt(s[r],16));var f=n>-1?a.slice(0,n):a;for(t.write_shift(4,2*(f.length+1)),r=0;r<f.length;++r)t.write_shift(2,f.charCodeAt(r));t.write_shift(2,0),i&8&&es(n>-1?a.slice(n+1):"",t)}else{for(s="03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" "),r=0;r<s.length;++r)t.write_shift(1,parseInt(s[r],16));for(var c=0;a.slice(c*3,c*3+3)=="../"||a.slice(c*3,c*3+3)=="..\\\\";)++c;for(t.write_shift(2,c),t.write_shift(4,a.length-3*c+1),r=0;r<a.length-3*c;++r)t.write_shift(1,a.charCodeAt(r+3*c)&255);for(t.write_shift(1,0),t.write_shift(2,65535),t.write_shift(2,57005),r=0;r<6;++r)t.write_shift(4,0)}return t.slice(0,t.l)}function Df(e){var t=e.read_shift(1),r=e.read_shift(1),a=e.read_shift(1),n=e.read_shift(1);return[t,r,a,n]}function If(e,t){var r=Df(e,t);return r[3]=0,r}function ht(e){var t=e.read_shift(2),r=e.read_shift(2),a=e.read_shift(2);return{r:t,c:r,ixfe:a}}function Yt(e,t,r,a){return a||(a=G(6)),a.write_shift(2,e),a.write_shift(2,t),a.write_shift(2,r||0),a}function Su(e){var t=e.read_shift(2),r=e.read_shift(2);return e.l+=8,{type:t,flags:r}}function Fu(e,t,r){return t===0?"":aa(e,t,r)}function yu(e,t,r){var a=r.biff>8?4:2,n=e.read_shift(a),i=e.read_shift(a,"i"),s=e.read_shift(a,"i");return[n,i,s]}function Of(e){var t=e.read_shift(2),r=X0(e);return[t,r]}function Au(e,t,r){e.l+=4,t-=4;var a=e.l+t,n=rn(e,t,r),i=e.read_shift(2);if(a-=e.l,i!==a)throw new Error("Malformed AddinUdf: padding = "+a+" != "+i);return e.l+=i,n}function Hn(e){var t=e.read_shift(2),r=e.read_shift(2),a=e.read_shift(2),n=e.read_shift(2);return{s:{c:a,r:t},e:{c:n,r}}}function Nf(e,t){return t||(t=G(8)),t.write_shift(2,e.s.r),t.write_shift(2,e.e.r),t.write_shift(2,e.s.c),t.write_shift(2,e.e.c),t}function Rf(e){var t=e.read_shift(2),r=e.read_shift(2),a=e.read_shift(1),n=e.read_shift(1);return{s:{c:a,r:t},e:{c:n,r}}}var Cu=Rf;function bf(e){e.l+=4;var t=e.read_shift(2),r=e.read_shift(2),a=e.read_shift(2);return e.l+=12,[r,t,a]}function Du(e){var t={};return e.l+=4,e.l+=16,t.fSharedNote=e.read_shift(2),e.l+=4,t}function Iu(e){var t={};return e.l+=4,e.cf=e.read_shift(2),t}function dr(e){e.l+=2,e.l+=e.read_shift(2)}var Ou={0:dr,4:dr,5:dr,6:dr,7:Iu,8:dr,9:dr,10:dr,11:dr,12:dr,13:Du,14:dr,15:dr,16:dr,17:dr,18:dr,19:dr,20:dr,21:bf};function Nu(e,t){for(var r=e.l+t,a=[];e.l<r;){var n=e.read_shift(2);e.l-=2;try{a.push(Ou[n](e,r-e.l))}catch{return e.l=r,a}}return e.l!=r&&(e.l=r),a}function mn(e,t){var r={BIFFVer:0,dt:0};switch(r.BIFFVer=e.read_shift(2),t-=2,t>=2&&(r.dt=e.read_shift(2),e.l-=2),r.BIFFVer){case 1536:case 1280:case 1024:case 768:case 512:case 2:case 7:break;default:if(t>6)throw new Error("Unexpected BIFF Ver "+r.BIFFVer)}return e.read_shift(t),r}function j0(e,t,r){var a=1536,n=16;switch(r.bookType){case"biff8":break;case"biff5":a=1280,n=8;break;case"biff4":a=4,n=6;break;case"biff3":a=3,n=6;break;case"biff2":a=2,n=4;break;case"xla":break;default:throw new Error("unsupported BIFF version")}var i=G(n);return i.write_shift(2,a),i.write_shift(2,t),n>4&&i.write_shift(2,29282),n>6&&i.write_shift(2,1997),n>8&&(i.write_shift(2,49161),i.write_shift(2,1),i.write_shift(2,1798),i.write_shift(2,0)),i}function Ru(e,t){return t===0||e.read_shift(2),1200}function bu(e,t,r){if(r.enc)return e.l+=t,"";var a=e.l,n=aa(e,0,r);return e.read_shift(t+a-e.l),n}function Pu(e,t){var r=!t||t.biff==8,a=G(r?112:54);for(a.write_shift(t.biff==8?2:1,7),r&&a.write_shift(1,0),a.write_shift(4,859007059),a.write_shift(4,5458548|(r?0:536870912));a.l<a.length;)a.write_shift(1,r?0:32);return a}function Lu(e,t,r){var a=r&&r.biff==8||t==2?e.read_shift(2):(e.l+=t,0);return{fDialog:a&16,fBelow:a&64,fRight:a&128}}function Bu(e,t,r){var a=e.read_shift(4),n=e.read_shift(1)&3,i=e.read_shift(1);switch(i){case 0:i="Worksheet";break;case 1:i="Macrosheet";break;case 2:i="Chartsheet";break;case 6:i="VBAModule";break}var s=rn(e,0,r);return s.length===0&&(s="Sheet1"),{pos:a,hs:n,dt:i,name:s}}function Mu(e,t){var r=!t||t.biff>=8?2:1,a=G(8+r*e.name.length);a.write_shift(4,e.pos),a.write_shift(1,e.hs||0),a.write_shift(1,e.dt),a.write_shift(1,e.name.length),t.biff>=8&&a.write_shift(1,1),a.write_shift(r*e.name.length,e.name,t.biff<8?"sbcs":"utf16le");var n=a.slice(0,a.l);return n.l=a.l,n}function Uu(e,t){for(var r=e.l+t,a=e.read_shift(4),n=e.read_shift(4),i=[],s=0;s!=n&&e.l<r;++s)i.push(mu(e));return i.Count=a,i.Unique=n,i}function Wu(e,t){var r=G(8);r.write_shift(4,e.Count),r.write_shift(4,e.Unique);for(var a=[],n=0;n<e.length;++n)a[n]=pu(e[n],t);var i=or([r].concat(a));return i.parts=[r.length].concat(a.map(function(s){return s.length})),i}function Hu(e,t){var r={};return r.dsst=e.read_shift(2),e.l+=t-2,r}function Vu(e){var t={};t.r=e.read_shift(2),t.c=e.read_shift(2),t.cnt=e.read_shift(2)-t.c;var r=e.read_shift(2);e.l+=4;var a=e.read_shift(1);return e.l+=3,a&7&&(t.level=a&7),a&32&&(t.hidden=!0),a&64&&(t.hpt=r/20),t}function Xu(e){var t=Su(e);if(t.type!=2211)throw new Error("Invalid Future Record "+t.type);var r=e.read_shift(4);return r!==0}function Gu(e){return e.read_shift(2),e.read_shift(4)}function rs(e,t,r){var a=0;r&&r.biff==2||(a=e.read_shift(2));var n=e.read_shift(2);r&&r.biff==2&&(a=1-(n>>15),n&=32767);var i={Unsynced:a&1,DyZero:(a&2)>>1,ExAsc:(a&4)>>2,ExDsc:(a&8)>>3};return[i,n]}function zu(e){var t=e.read_shift(2),r=e.read_shift(2),a=e.read_shift(2),n=e.read_shift(2),i=e.read_shift(2),s=e.read_shift(2),f=e.read_shift(2),c=e.read_shift(2),o=e.read_shift(2);return{Pos:[t,r],Dim:[a,n],Flags:i,CurTab:s,FirstTab:f,Selected:c,TabRatio:o}}function $u(){var e=G(18);return e.write_shift(2,0),e.write_shift(2,0),e.write_shift(2,29280),e.write_shift(2,17600),e.write_shift(2,56),e.write_shift(2,0),e.write_shift(2,0),e.write_shift(2,1),e.write_shift(2,500),e}function ju(e,t,r){if(r&&r.biff>=2&&r.biff<5)return{};var a=e.read_shift(2);return{RTL:a&64}}function Ku(e){var t=G(18),r=1718;return e&&e.RTL&&(r|=64),t.write_shift(2,r),t.write_shift(4,0),t.write_shift(4,64),t.write_shift(4,0),t.write_shift(4,0),t}function Yu(){}function Ju(e,t,r){var a={dyHeight:e.read_shift(2),fl:e.read_shift(2)};switch(r&&r.biff||8){case 2:break;case 3:case 4:e.l+=2;break;default:e.l+=10;break}return a.name=rn(e,0,r),a}function qu(e,t){var r=e.name||"Arial",a=t&&t.biff==5,n=a?15+r.length:16+2*r.length,i=G(n);return i.write_shift(2,(e.sz||12)*20),i.write_shift(4,0),i.write_shift(2,400),i.write_shift(4,0),i.write_shift(2,0),i.write_shift(1,r.length),a||i.write_shift(1,1),i.write_shift((a?1:2)*r.length,r,a?"sbcs":"utf16le"),i}function Zu(e){var t=ht(e);return t.isst=e.read_shift(4),t}function Qu(e,t,r,a){var n=G(10);return Yt(e,t,a,n),n.write_shift(4,r),n}function eh(e,t,r){r.biffguess&&r.biff==2&&(r.biff=5);var a=e.l+t,n=ht(e,6);r.biff==2&&e.l++;var i=tn(e,a-e.l,r);return n.val=i,n}function rh(e,t,r,a,n){var i=!n||n.biff==8,s=G(6+2+ +i+(1+i)*r.length);return Yt(e,t,a,s),s.write_shift(2,r.length),i&&s.write_shift(1,1),s.write_shift((1+i)*r.length,r,i?"utf16le":"sbcs"),s}function th(e,t,r){var a=e.read_shift(2),n=aa(e,0,r);return[a,n]}function ah(e,t,r,a){var n=r&&r.biff==5;a||(a=G(n?3+t.length:5+2*t.length)),a.write_shift(2,e),a.write_shift(n?1:2,t.length),n||a.write_shift(1,1),a.write_shift((n?1:2)*t.length,t,n?"sbcs":"utf16le");var i=a.length>a.l?a.slice(0,a.l):a;return i.l==null&&(i.l=i.length),i}var nh=aa;function ts(e,t,r){var a=e.l+t,n=r.biff==8||!r.biff?4:2,i=e.read_shift(n),s=e.read_shift(n),f=e.read_shift(2),c=e.read_shift(2);return e.l=a,{s:{r:i,c:f},e:{r:s,c}}}function ih(e,t){var r=t.biff==8||!t.biff?4:2,a=G(2*r+6);return a.write_shift(r,e.s.r),a.write_shift(r,e.e.r+1),a.write_shift(2,e.s.c),a.write_shift(2,e.e.c+1),a.write_shift(2,0),a}function sh(e){var t=e.read_shift(2),r=e.read_shift(2),a=Of(e);return{r:t,c:r,ixfe:a[0],rknum:a[1]}}function fh(e,t){for(var r=e.l+t-2,a=e.read_shift(2),n=e.read_shift(2),i=[];e.l<r;)i.push(Of(e));if(e.l!==r)throw new Error("MulRK read error");var s=e.read_shift(2);if(i.length!=s-n+1)throw new Error("MulRK length mismatch");return{r:a,c:n,C:s,rkrec:i}}function ch(e,t){for(var r=e.l+t-2,a=e.read_shift(2),n=e.read_shift(2),i=[];e.l<r;)i.push(e.read_shift(2));if(e.l!==r)throw new Error("MulBlank read error");var s=e.read_shift(2);if(i.length!=s-n+1)throw new Error("MulBlank length mismatch");return{r:a,c:n,C:s,ixfe:i}}function oh(e,t,r,a){var n={},i=e.read_shift(4),s=e.read_shift(4),f=e.read_shift(4),c=e.read_shift(2);return n.patternType=Xl[f>>26],a.cellStyles&&(n.alc=i&7,n.fWrap=i>>3&1,n.alcV=i>>4&7,n.fJustLast=i>>7&1,n.trot=i>>8&255,n.cIndent=i>>16&15,n.fShrinkToFit=i>>20&1,n.iReadOrder=i>>22&2,n.fAtrNum=i>>26&1,n.fAtrFnt=i>>27&1,n.fAtrAlc=i>>28&1,n.fAtrBdr=i>>29&1,n.fAtrPat=i>>30&1,n.fAtrProt=i>>31&1,n.dgLeft=s&15,n.dgRight=s>>4&15,n.dgTop=s>>8&15,n.dgBottom=s>>12&15,n.icvLeft=s>>16&127,n.icvRight=s>>23&127,n.grbitDiag=s>>30&3,n.icvTop=f&127,n.icvBottom=f>>7&127,n.icvDiag=f>>14&127,n.dgDiag=f>>21&15,n.icvFore=c&127,n.icvBack=c>>7&127,n.fsxButton=c>>14&1),n}function lh(e,t,r){var a={};return a.ifnt=e.read_shift(2),a.numFmtId=e.read_shift(2),a.flags=e.read_shift(2),a.fStyle=a.flags>>2&1,t-=6,a.data=oh(e,t,a.fStyle,r),a}function as(e,t,r,a){var n=r&&r.biff==5;a||(a=G(n?16:20)),a.write_shift(2,0),e.style?(a.write_shift(2,e.numFmtId||0),a.write_shift(2,65524)):(a.write_shift(2,e.numFmtId||0),a.write_shift(2,t<<4));var i=0;return e.numFmtId>0&&n&&(i|=1024),a.write_shift(4,i),a.write_shift(4,0),n||a.write_shift(4,0),a.write_shift(2,0),a}function uh(e){e.l+=4;var t=[e.read_shift(2),e.read_shift(2)];if(t[0]!==0&&t[0]--,t[1]!==0&&t[1]--,t[0]>7||t[1]>7)throw new Error("Bad Gutters: "+t.join("|"));return t}function hh(e){var t=G(8);return t.write_shift(4,0),t.write_shift(2,e[0]?e[0]+1:0),t.write_shift(2,e[1]?e[1]+1:0),t}function ns(e,t,r){var a=ht(e,6);(r.biff==2||t==9)&&++e.l;var n=vu(e,2);return a.val=n,a.t=n===!0||n===!1?"b":"e",a}function xh(e,t,r,a,n,i){var s=G(8);return Yt(e,t,a,s),Af(r,i,s),s}function dh(e,t,r){r.biffguess&&r.biff==2&&(r.biff=5);var a=ht(e,6),n=gr(e,8);return a.val=n,a}function vh(e,t,r,a){var n=G(14);return Yt(e,t,a,n),jt(r,n),n}var is=Fu;function mh(e,t,r){var a=e.l+t,n=e.read_shift(2),i=e.read_shift(2);if(r.sbcch=i,i==1025||i==14849)return[i,n];if(i<1||i>255)throw new Error("Unexpected SupBook type: "+i);for(var s=Kt(e,i),f=[];a>e.l;)f.push(tn(e));return[i,n,s,f]}function ss(e,t,r){var a=e.read_shift(2),n,i={fBuiltIn:a&1,fWantAdvise:a>>>1&1,fWantPict:a>>>2&1,fOle:a>>>3&1,fOleLink:a>>>4&1,cf:a>>>5&1023,fIcon:a>>>15&1};return r.sbcch===14849&&(n=Au(e,t-2,r)),i.body=n||e.read_shift(t-2),typeof n=="string"&&(i.Name=n),i}var ph=["_xlnm.Consolidate_Area","_xlnm.Auto_Open","_xlnm.Auto_Close","_xlnm.Extract","_xlnm.Database","_xlnm.Criteria","_xlnm.Print_Area","_xlnm.Print_Titles","_xlnm.Recorder","_xlnm.Data_Form","_xlnm.Auto_Activate","_xlnm.Auto_Deactivate","_xlnm.Sheet_Title","_xlnm._FilterDatabase"];function fs(e,t,r){var a=e.l+t,n=e.read_shift(2),i=e.read_shift(1),s=e.read_shift(1),f=e.read_shift(r&&r.biff==2?1:2),c=0;(!r||r.biff>=5)&&(r.biff!=5&&(e.l+=2),c=e.read_shift(2),r.biff==5&&(e.l+=2),e.l+=4);var o=Kt(e,s,r);n&32&&(o=ph[o.charCodeAt(0)]);var l=a-e.l;r&&r.biff==2&&--l;var h=a==e.l||f===0||!(l>0)?[]:Nv(e,l,r,f);return{chKey:i,Name:o,itab:c,rgce:h}}function Pf(e,t,r){if(r.biff<8)return gh(e,t,r);for(var a=[],n=e.l+t,i=e.read_shift(r.biff>8?4:2);i--!==0;)a.push(yu(e,r.biff>8?12:6,r));if(e.l!=n)throw new Error("Bad ExternSheet: "+e.l+" != "+n);return a}function gh(e,t,r){e[e.l+1]==3&&e[e.l]++;var a=rn(e,t,r);return a.charCodeAt(0)==3?a.slice(1):a}function _h(e,t,r){if(r.biff<8){e.l+=t;return}var a=e.read_shift(2),n=e.read_shift(2),i=Kt(e,a,r),s=Kt(e,n,r);return[i,s]}function wh(e,t,r){var a=Rf(e,6);e.l++;var n=e.read_shift(1);return t-=8,[Rv(e,t,r),n,a]}function cs(e,t,r){var a=Cu(e,6);switch(r.biff){case 2:e.l++,t-=7;break;case 3:case 4:e.l+=2,t-=8;break;default:e.l+=6,t-=12}return[a,Iv(e,t,r,a)]}function kh(e){var t=e.read_shift(4)!==0,r=e.read_shift(4)!==0,a=e.read_shift(4);return[t,r,a]}function Th(e,t,r){if(!(r.biff<8)){var a=e.read_shift(2),n=e.read_shift(2),i=e.read_shift(2),s=e.read_shift(2),f=aa(e,0,r);return r.biff<8&&e.read_shift(1),[{r:a,c:n},f,s,i]}}function Eh(e,t,r){return Th(e,t,r)}function Sh(e,t){for(var r=[],a=e.read_shift(2);a--;)r.push(Hn(e,t));return r}function Fh(e){var t=G(2+e.length*8);t.write_shift(2,e.length);for(var r=0;r<e.length;++r)Nf(e[r],t);return t}function yh(e,t,r){if(r&&r.biff<8)return Ch(e,t,r);var a=bf(e,22),n=Nu(e,t-22,a[1]);return{cmo:a,ft:n}}var Ah={8:function(e,t){var r=e.l+t;e.l+=10;var a=e.read_shift(2);e.l+=4,e.l+=2,e.l+=2,e.l+=2,e.l+=4;var n=e.read_shift(1);return e.l+=n,e.l=r,{fmt:a}}};function Ch(e,t,r){e.l+=4;var a=e.read_shift(2),n=e.read_shift(2),i=e.read_shift(2);e.l+=2,e.l+=2,e.l+=2,e.l+=2,e.l+=2,e.l+=2,e.l+=2,e.l+=2,e.l+=2,e.l+=6,t-=36;var s=[];return s.push((Ah[a]||kr)(e,t,r)),{cmo:[n,a,i],ft:s}}function Dh(e,t,r){var a=e.l,n="";try{e.l+=4;var i=(r.lastobj||{cmo:[0,0]}).cmo[1],s;[0,5,7,11,12,14].indexOf(i)==-1?e.l+=6:s=gu(e,6,r);var f=e.read_shift(2);e.read_shift(2),ar(e,2);var c=e.read_shift(2);e.l+=c;for(var o=1;o<e.lens.length-1;++o){if(e.l-a!=e.lens[o])throw new Error("TxO: bad continue record");var l=e[e.l],h=Kt(e,e.lens[o+1]-e.lens[o]-1);if(n+=h,n.length>=(l?f:2*f))break}if(n.length!==f&&n.length!==f*2)throw new Error("cchText: "+f+" != "+n.length);return e.l=a+t,{t:n}}catch{return e.l=a+t,{t:n}}}function Ih(e,t){var r=Hn(e,8);e.l+=16;var a=Tu(e,t-24);return[r,a]}function Oh(e){var t=G(24),r=Ge(e[0]);t.write_shift(2,r.r),t.write_shift(2,r.r),t.write_shift(2,r.c),t.write_shift(2,r.c);for(var a="d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "),n=0;n<16;++n)t.write_shift(1,parseInt(a[n],16));return or([t,Eu(e[1])])}function Nh(e,t){e.read_shift(2);var r=Hn(e,8),a=e.read_shift((t-10)/2,"dbcs-cont");return a=a.replace(_r,""),[r,a]}function Rh(e){var t=e[1].Tooltip,r=G(10+2*(t.length+1));r.write_shift(2,2048);var a=Ge(e[0]);r.write_shift(2,a.r),r.write_shift(2,a.r),r.write_shift(2,a.c),r.write_shift(2,a.c);for(var n=0;n<t.length;++n)r.write_shift(2,t.charCodeAt(n));return r.write_shift(2,0),r}function bh(e){var t=[0,0],r;return r=e.read_shift(2),t[0]=$i[r]||r,r=e.read_shift(2),t[1]=$i[r]||r,t}function Ph(e){return e||(e=G(4)),e.write_shift(2,1),e.write_shift(2,1),e}function Lh(e){for(var t=e.read_shift(2),r=[];t-- >0;)r.push(If(e,8));return r}function Bh(e){for(var t=e.read_shift(2),r=[];t-- >0;)r.push(If(e,8));return r}function Mh(e){e.l+=2;var t={cxfs:0,crc:0};return t.cxfs=e.read_shift(2),t.crc=e.read_shift(4),t}function Lf(e,t,r){if(!r.cellStyles)return kr(e,t);var a=r&&r.biff>=12?4:2,n=e.read_shift(a),i=e.read_shift(a),s=e.read_shift(a),f=e.read_shift(a),c=e.read_shift(2);a==2&&(e.l+=2);var o={s:n,e:i,w:s,ixfe:f,flags:c};return(r.biff>=5||!r.biff)&&(o.level=c>>8&7),o}function Uh(e,t){var r=G(12);r.write_shift(2,t),r.write_shift(2,t),r.write_shift(2,e.width*256),r.write_shift(2,0);var a=0;return e.hidden&&(a|=1),r.write_shift(1,a),a=e.level||0,r.write_shift(1,a),r.write_shift(2,0),r}function Wh(e,t){var r={};return t<32||(e.l+=16,r.header=gr(e,8),r.footer=gr(e,8),e.l+=2),r}function Hh(e,t,r){var a={area:!1};if(r.biff!=5)return e.l+=t,a;var n=e.read_shift(1);return e.l+=3,n&16&&(a.area=!0),a}function Vh(e){for(var t=G(2*e),r=0;r<e;++r)t.write_shift(2,r+1);return t}var Xh=ht,Gh=yf,zh=tn;function $h(e){var t=e.read_shift(2),r=e.read_shift(2),a=e.read_shift(4),n={fmt:t,env:r,len:a,data:e.slice(e.l,e.l+a)};return e.l+=a,n}function jh(e,t,r){r.biffguess&&r.biff==5&&(r.biff=2);var a=ht(e,6);++e.l;var n=aa(e,t-7,r);return a.t="str",a.val=n,a}function Kh(e){var t=ht(e,6);++e.l;var r=gr(e,8);return t.t="n",t.val=r,t}function Yh(e,t,r){var a=G(15);return fn(a,e,t),a.write_shift(8,r,"f"),a}function Jh(e){var t=ht(e,6);++e.l;var r=e.read_shift(2);return t.t="n",t.val=r,t}function qh(e,t,r){var a=G(9);return fn(a,e,t),a.write_shift(2,r),a}function Zh(e){var t=e.read_shift(1);return t===0?(e.l++,""):e.read_shift(t,"sbcs-cont")}function Qh(e,t){e.l+=6,e.l+=2,e.l+=1,e.l+=3,e.l+=1,e.l+=t-13}function e1(e,t,r){var a=e.l+t,n=ht(e,6),i=e.read_shift(2),s=Kt(e,i,r);return e.l=a,n.t="str",n.val=s,n}var r1=[2,3,48,49,131,139,140,245],g0=function(){var e={1:437,2:850,3:1252,4:1e4,100:852,101:866,102:865,103:861,104:895,105:620,106:737,107:857,120:950,121:949,122:936,123:932,124:874,125:1255,126:1256,150:10007,151:10029,152:10006,200:1250,201:1251,202:1254,203:1253,0:20127,8:865,9:437,10:850,11:437,13:437,14:850,15:437,16:850,17:437,18:850,19:932,20:850,21:437,22:850,23:865,24:437,25:437,26:850,27:437,28:863,29:850,31:852,34:852,35:852,36:860,37:850,38:866,55:850,64:852,77:936,78:949,79:950,80:874,87:1252,88:1252,89:1252,108:863,134:737,135:852,136:857,204:1257,255:16969},t=Bn({1:437,2:850,3:1252,4:1e4,100:852,101:866,102:865,103:861,104:895,105:620,106:737,107:857,120:950,121:949,122:936,123:932,124:874,125:1255,126:1256,150:10007,151:10029,152:10006,200:1250,201:1251,202:1254,203:1253,0:20127});function r(f,c){var o=[],l=It(1);switch(c.type){case"base64":l=br(Br(f));break;case"binary":l=br(f);break;case"buffer":case"array":l=f;break}hr(l,0);var h=l.read_shift(1),x=!!(h&136),d=!1,v=!1;switch(h){case 2:break;case 3:break;case 48:d=!0,x=!0;break;case 49:d=!0,x=!0;break;case 131:break;case 139:break;case 140:v=!0;break;case 245:break;default:throw new Error("DBF Unsupported Version: "+h.toString(16))}var u=0,m=521;h==2&&(u=l.read_shift(2)),l.l+=3,h!=2&&(u=l.read_shift(4)),u>1048576&&(u=1e6),h!=2&&(m=l.read_shift(2));var w=l.read_shift(2),T=c.codepage||1252;h!=2&&(l.l+=16,l.read_shift(1),l[l.l]!==0&&(T=e[l[l.l]]),l.l+=1,l.l+=2),v&&(l.l+=36);for(var g=[],N={},L=Math.min(l.length,h==2?521:m-10-(d?264:0)),O=v?32:11;l.l<L&&l[l.l]!=13;)switch(N={},N.name=Ie.utils.decode(T,l.slice(l.l,l.l+O)).replace(/[\\u0000\\r\\n].*$/g,""),l.l+=O,N.type=String.fromCharCode(l.read_shift(1)),h!=2&&!v&&(N.offset=l.read_shift(4)),N.len=l.read_shift(1),h==2&&(N.offset=l.read_shift(2)),N.dec=l.read_shift(1),N.name.length&&g.push(N),h!=2&&(l.l+=v?13:14),N.type){case"B":(!d||N.len!=8)&&c.WTF&&console.log("Skipping "+N.name+":"+N.type);break;case"G":case"P":c.WTF&&console.log("Skipping "+N.name+":"+N.type);break;case"+":case"0":case"@":case"C":case"D":case"F":case"I":case"L":case"M":case"N":case"O":case"T":case"Y":break;default:throw new Error("Unknown Field Type: "+N.type)}if(l[l.l]!==13&&(l.l=m-1),l.read_shift(1)!==13)throw new Error("DBF Terminator not found "+l.l+" "+l[l.l]);l.l=m;var F=0,b=0;for(o[0]=[],b=0;b!=g.length;++b)o[0][b]=g[b].name;for(;u-- >0;){if(l[l.l]===42){l.l+=w;continue}for(++l.l,o[++F]=[],b=0,b=0;b!=g.length;++b){var R=l.slice(l.l,l.l+g[b].len);l.l+=g[b].len,hr(R,0);var V=Ie.utils.decode(T,R);switch(g[b].type){case"C":V.trim().length&&(o[F][b]=V.replace(/\\s+$/,""));break;case"D":V.length===8?o[F][b]=new Date(+V.slice(0,4),+V.slice(4,6)-1,+V.slice(6,8)):o[F][b]=V;break;case"F":o[F][b]=parseFloat(V.trim());break;case"+":case"I":o[F][b]=v?R.read_shift(-4,"i")^2147483648:R.read_shift(4,"i");break;case"L":switch(V.trim().toUpperCase()){case"Y":case"T":o[F][b]=!0;break;case"N":case"F":o[F][b]=!1;break;case"":case"?":break;default:throw new Error("DBF Unrecognized L:|"+V+"|")}break;case"M":if(!x)throw new Error("DBF Unexpected MEMO for type "+h.toString(16));o[F][b]="##MEMO##"+(v?parseInt(V.trim(),10):R.read_shift(4));break;case"N":V=V.replace(/\\u0000/g,"").trim(),V&&V!="."&&(o[F][b]=+V||0);break;case"@":o[F][b]=new Date(R.read_shift(-8,"f")-621356832e5);break;case"T":o[F][b]=new Date((R.read_shift(4)-2440588)*864e5+R.read_shift(4));break;case"Y":o[F][b]=R.read_shift(4,"i")/1e4+R.read_shift(4,"i")/1e4*Math.pow(2,32);break;case"O":o[F][b]=-R.read_shift(-8,"f");break;case"B":if(d&&g[b].len==8){o[F][b]=R.read_shift(8,"f");break}case"G":case"P":R.l+=g[b].len;break;case"0":if(g[b].name==="_NullFlags")break;default:throw new Error("DBF Unsupported data type "+g[b].type)}}}if(h!=2&&l.l<l.length&&l[l.l++]!=26)throw new Error("DBF EOF Marker missing "+(l.l-1)+" of "+l.length+" "+l[l.l-1].toString(16));return c&&c.sheetRows&&(o=o.slice(0,c.sheetRows)),c.DBF=g,o}function a(f,c){var o=c||{};o.dateNF||(o.dateNF="yyyymmdd");var l=_a(r(f,o),o);return l["!cols"]=o.DBF.map(function(h){return{wch:h.len,DBF:h}}),delete o.DBF,l}function n(f,c){try{return Pt(a(f,c),c)}catch(o){if(c&&c.WTF)throw o}return{SheetNames:[],Sheets:{}}}var i={B:8,C:250,L:1,D:8,"?":0,"":0};function s(f,c){var o=c||{};if(+o.codepage>=0&&jr(+o.codepage),o.type=="string")throw new Error("Cannot write DBF to JS string");var l=Ir(),h=bn(f,{header:1,raw:!0,cellDates:!0}),x=h[0],d=h.slice(1),v=f["!cols"]||[],u=0,m=0,w=0,T=1;for(u=0;u<x.length;++u){if(((v[u]||{}).DBF||{}).name){x[u]=v[u].DBF.name,++w;continue}if(x[u]!=null){if(++w,typeof x[u]=="number"&&(x[u]=x[u].toString(10)),typeof x[u]!="string")throw new Error("DBF Invalid column name "+x[u]+" |"+typeof x[u]+"|");if(x.indexOf(x[u])!==u){for(m=0;m<1024;++m)if(x.indexOf(x[u]+"_"+m)==-1){x[u]+="_"+m;break}}}}var g=De(f["!ref"]),N=[],L=[],O=[];for(u=0;u<=g.e.c-g.s.c;++u){var F="",b="",R=0,V=[];for(m=0;m<d.length;++m)d[m][u]!=null&&V.push(d[m][u]);if(V.length==0||x[u]==null){N[u]="?";continue}for(m=0;m<V.length;++m){switch(typeof V[m]){case"number":b="B";break;case"string":b="C";break;case"boolean":b="L";break;case"object":b=V[m]instanceof Date?"D":"C";break;default:b="C"}R=Math.max(R,String(V[m]).length),F=F&&F!=b?"C":b}R>250&&(R=250),b=((v[u]||{}).DBF||{}).type,b=="C"&&v[u].DBF.len>R&&(R=v[u].DBF.len),F=="B"&&b=="N"&&(F="N",O[u]=v[u].DBF.dec,R=v[u].DBF.len),L[u]=F=="C"||b=="N"?R:i[F]||0,T+=L[u],N[u]=F}var X=l.next(32);for(X.write_shift(4,318902576),X.write_shift(4,d.length),X.write_shift(2,296+32*w),X.write_shift(2,T),u=0;u<4;++u)X.write_shift(4,0);for(X.write_shift(4,0|(+t[Gt]||3)<<8),u=0,m=0;u<x.length;++u)if(x[u]!=null){var P=l.next(32),ee=(x[u].slice(-10)+"\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0\\0").slice(0,11);P.write_shift(1,ee,"sbcs"),P.write_shift(1,N[u]=="?"?"C":N[u],"sbcs"),P.write_shift(4,m),P.write_shift(1,L[u]||i[N[u]]||0),P.write_shift(1,O[u]||0),P.write_shift(1,2),P.write_shift(4,0),P.write_shift(1,0),P.write_shift(4,0),P.write_shift(4,0),m+=L[u]||i[N[u]]||0}var le=l.next(264);for(le.write_shift(4,13),u=0;u<65;++u)le.write_shift(4,0);for(u=0;u<d.length;++u){var re=l.next(T);for(re.write_shift(1,0),m=0;m<x.length;++m)if(x[m]!=null)switch(N[m]){case"L":re.write_shift(1,d[u][m]==null?63:d[u][m]?84:70);break;case"B":re.write_shift(8,d[u][m]||0,"f");break;case"N":var de="0";for(typeof d[u][m]=="number"&&(de=d[u][m].toFixed(O[m]||0)),w=0;w<L[m]-de.length;++w)re.write_shift(1,32);re.write_shift(1,de,"sbcs");break;case"D":d[u][m]?(re.write_shift(4,("0000"+d[u][m].getFullYear()).slice(-4),"sbcs"),re.write_shift(2,("00"+(d[u][m].getMonth()+1)).slice(-2),"sbcs"),re.write_shift(2,("00"+d[u][m].getDate()).slice(-2),"sbcs")):re.write_shift(8,"00000000","sbcs");break;case"C":var ue=String(d[u][m]!=null?d[u][m]:"").slice(0,L[m]);for(re.write_shift(1,ue,"sbcs"),w=0;w<L[m]-ue.length;++w)re.write_shift(1,32);break}}return l.next(1).write_shift(1,26),l.end()}return{to_workbook:n,to_sheet:a,from_sheet:s}}(),Bf=function(){var e={AA:"\\xC0",BA:"\\xC1",CA:"\\xC2",DA:195,HA:"\\xC4",JA:197,AE:"\\xC8",BE:"\\xC9",CE:"\\xCA",HE:"\\xCB",AI:"\\xCC",BI:"\\xCD",CI:"\\xCE",HI:"\\xCF",AO:"\\xD2",BO:"\\xD3",CO:"\\xD4",DO:213,HO:"\\xD6",AU:"\\xD9",BU:"\\xDA",CU:"\\xDB",HU:"\\xDC",Aa:"\\xE0",Ba:"\\xE1",Ca:"\\xE2",Da:227,Ha:"\\xE4",Ja:229,Ae:"\\xE8",Be:"\\xE9",Ce:"\\xEA",He:"\\xEB",Ai:"\\xEC",Bi:"\\xED",Ci:"\\xEE",Hi:"\\xEF",Ao:"\\xF2",Bo:"\\xF3",Co:"\\xF4",Do:245,Ho:"\\xF6",Au:"\\xF9",Bu:"\\xFA",Cu:"\\xFB",Hu:"\\xFC",KC:"\\xC7",Kc:"\\xE7",q:"\\xE6",z:"\\u0153",a:"\\xC6",j:"\\u0152",DN:209,Dn:241,Hy:255,S:169,c:170,R:174,"B ":180,0:176,1:177,2:178,3:179,5:181,6:182,7:183,Q:185,k:186,b:208,i:216,l:222,s:240,y:248,"!":161,'"':162,"#":163,"(":164,"%":165,"'":167,"H ":168,"+":171,";":187,"<":188,"=":189,">":190,"?":191,"{":223},t=new RegExp("\\x1BN("+Ye(e).join("|").replace(/\\|\\|\\|/,"|\\\\||").replace(/([?()+])/g,"\\\\$1")+"|\\\\|)","gm"),r=function(x,d){var v=e[d];return typeof v=="number"?l0(v):v},a=function(x,d,v){var u=d.charCodeAt(0)-32<<4|v.charCodeAt(0)-48;return u==59?x:l0(u)};e["|"]=254;function n(x,d){switch(d.type){case"base64":return i(Br(x),d);case"binary":return i(x,d);case"buffer":return i(Se&&Buffer.isBuffer(x)?x.toString("binary"):bt(x),d);case"array":return i($t(x),d)}throw new Error("Unrecognized type "+d.type)}function i(x,d){var v=x.split(/[\\n\\r]+/),u=-1,m=-1,w=0,T=0,g=[],N=[],L=null,O={},F=[],b=[],R=[],V=0,X;for(+d.codepage>=0&&jr(+d.codepage);w!==v.length;++w){V=0;var P=v[w].trim().replace(/\\x1B([\\x20-\\x2F])([\\x30-\\x3F])/g,a).replace(t,r),ee=P.replace(/;;/g,"\\0").split(";").map(function(D){return D.replace(/\\u0000/g,";")}),le=ee[0],re;if(P.length>0)switch(le){case"ID":break;case"E":break;case"B":break;case"O":break;case"W":break;case"P":ee[1].charAt(0)=="P"&&N.push(P.slice(3).replace(/;;/g,";"));break;case"C":var de=!1,ue=!1,Fe=!1,ce=!1,xe=-1,K=-1;for(T=1;T<ee.length;++T)switch(ee[T].charAt(0)){case"A":break;case"X":m=parseInt(ee[T].slice(1))-1,ue=!0;break;case"Y":for(u=parseInt(ee[T].slice(1))-1,ue||(m=0),X=g.length;X<=u;++X)g[X]=[];break;case"K":re=ee[T].slice(1),re.charAt(0)==='"'?re=re.slice(1,re.length-1):re==="TRUE"?re=!0:re==="FALSE"?re=!1:isNaN(et(re))?isNaN(da(re).getDate())||(re=Xe(re)):(re=et(re),L!==null&&qt(L)&&(re=Un(re))),typeof Ie!="undefined"&&typeof re=="string"&&(d||{}).type!="string"&&(d||{}).codepage&&(re=Ie.utils.decode(d.codepage,re)),de=!0;break;case"E":ce=!0;var C=ha(ee[T].slice(1),{r:u,c:m});g[u][m]=[g[u][m],C];break;case"S":Fe=!0,g[u][m]=[g[u][m],"S5S"];break;case"G":break;case"R":xe=parseInt(ee[T].slice(1))-1;break;case"C":K=parseInt(ee[T].slice(1))-1;break;default:if(d&&d.WTF)throw new Error("SYLK bad record "+P)}if(de&&(g[u][m]&&g[u][m].length==2?g[u][m][0]=re:g[u][m]=re,L=null),Fe){if(ce)throw new Error("SYLK shared formula cannot have own formula");var U=xe>-1&&g[xe][K];if(!U||!U[1])throw new Error("SYLK shared formula cannot find base");g[u][m][1]=rc(U[1],{r:u-xe,c:m-K})}break;case"F":var I=0;for(T=1;T<ee.length;++T)switch(ee[T].charAt(0)){case"X":m=parseInt(ee[T].slice(1))-1,++I;break;case"Y":for(u=parseInt(ee[T].slice(1))-1,X=g.length;X<=u;++X)g[X]=[];break;case"M":V=parseInt(ee[T].slice(1))/20;break;case"F":break;case"G":break;case"P":L=N[parseInt(ee[T].slice(1))];break;case"S":break;case"D":break;case"N":break;case"W":for(R=ee[T].slice(1).split(" "),X=parseInt(R[0],10);X<=parseInt(R[1],10);++X)V=parseInt(R[2],10),b[X-1]=V===0?{hidden:!0}:{wch:V},Ot(b[X-1]);break;case"C":m=parseInt(ee[T].slice(1))-1,b[m]||(b[m]={});break;case"R":u=parseInt(ee[T].slice(1))-1,F[u]||(F[u]={}),V>0?(F[u].hpt=V,F[u].hpx=ma(V)):V===0&&(F[u].hidden=!0);break;default:if(d&&d.WTF)throw new Error("SYLK bad record "+P)}I<1&&(L=null);break;default:if(d&&d.WTF)throw new Error("SYLK bad record "+P)}}return F.length>0&&(O["!rows"]=F),b.length>0&&(O["!cols"]=b),d&&d.sheetRows&&(g=g.slice(0,d.sheetRows)),[g,O]}function s(x,d){var v=n(x,d),u=v[0],m=v[1],w=_a(u,d);return Ye(m).forEach(function(T){w[T]=m[T]}),w}function f(x,d){return Pt(s(x,d),d)}function c(x,d,v,u){var m="C;Y"+(v+1)+";X"+(u+1)+";K";switch(x.t){case"n":m+=x.v||0,x.f&&!x.F&&(m+=";E"+Q0(x.f,{r:v,c:u}));break;case"b":m+=x.v?"TRUE":"FALSE";break;case"e":m+=x.w||x.v;break;case"d":m+='"'+(x.w||x.v)+'"';break;case"s":m+='"'+x.v.replace(/"/g,"").replace(/;/g,";;")+'"';break}return m}function o(x,d){d.forEach(function(v,u){var m="F;W"+(u+1)+" "+(u+1)+" ";v.hidden?m+="0":(typeof v.width=="number"&&!v.wpx&&(v.wpx=$a(v.width)),typeof v.wpx=="number"&&!v.wch&&(v.wch=ja(v.wpx)),typeof v.wch=="number"&&(m+=Math.round(v.wch))),m.charAt(m.length-1)!=" "&&x.push(m)})}function l(x,d){d.forEach(function(v,u){var m="F;";v.hidden?m+="M0;":v.hpt?m+="M"+20*v.hpt+";":v.hpx&&(m+="M"+20*Ka(v.hpx)+";"),m.length>2&&x.push(m+"R"+(u+1))})}function h(x,d){var v=["ID;PWXL;N;E"],u=[],m=De(x["!ref"]),w,T=Array.isArray(x),g=\`\\r
\`;v.push("P;PGeneral"),v.push("F;P0;DG0G8;M255"),x["!cols"]&&o(v,x["!cols"]),x["!rows"]&&l(v,x["!rows"]),v.push("B;Y"+(m.e.r-m.s.r+1)+";X"+(m.e.c-m.s.c+1)+";D"+[m.s.c,m.s.r,m.e.c,m.e.r].join(" "));for(var N=m.s.r;N<=m.e.r;++N)for(var L=m.s.c;L<=m.e.c;++L){var O=pe({r:N,c:L});w=T?(x[N]||[])[L]:x[O],!(!w||w.v==null&&(!w.f||w.F))&&u.push(c(w,x,N,L,d))}return v.join(g)+g+u.join(g)+g+"E"+g}return{to_workbook:f,to_sheet:s,from_sheet:h}}(),Mf=function(){function e(i,s){switch(s.type){case"base64":return t(Br(i),s);case"binary":return t(i,s);case"buffer":return t(Se&&Buffer.isBuffer(i)?i.toString("binary"):bt(i),s);case"array":return t($t(i),s)}throw new Error("Unrecognized type "+s.type)}function t(i,s){for(var f=i.split(\`
\`),c=-1,o=-1,l=0,h=[];l!==f.length;++l){if(f[l].trim()==="BOT"){h[++c]=[],o=0;continue}if(!(c<0)){var x=f[l].trim().split(","),d=x[0],v=x[1];++l;for(var u=f[l]||"";(u.match(/["]/g)||[]).length&1&&l<f.length-1;)u+=\`
\`+f[++l];switch(u=u.trim(),+d){case-1:if(u==="BOT"){h[++c]=[],o=0;continue}else if(u!=="EOD")throw new Error("Unrecognized DIF special command "+u);break;case 0:u==="TRUE"?h[c][o]=!0:u==="FALSE"?h[c][o]=!1:isNaN(et(v))?isNaN(da(v).getDate())?h[c][o]=v:h[c][o]=Xe(v):h[c][o]=et(v),++o;break;case 1:u=u.slice(1,u.length-1),u=u.replace(/""/g,'"'),Fa&&u&&u.match(/^=".*"$/)&&(u=u.slice(2,-1)),h[c][o++]=u!==""?u:null;break}if(u==="EOD")break}}return s&&s.sheetRows&&(h=h.slice(0,s.sheetRows)),h}function r(i,s){return _a(e(i,s),s)}function a(i,s){return Pt(r(i,s),s)}var n=function(){var i=function(c,o,l,h,x){c.push(o),c.push(l+","+h),c.push('"'+x.replace(/"/g,'""')+'"')},s=function(c,o,l,h){c.push(o+","+l),c.push(o==1?'"'+h.replace(/"/g,'""')+'"':h)};return function(c){var o=[],l=De(c["!ref"]),h,x=Array.isArray(c);i(o,"TABLE",0,1,"sheetjs"),i(o,"VECTORS",0,l.e.r-l.s.r+1,""),i(o,"TUPLES",0,l.e.c-l.s.c+1,""),i(o,"DATA",0,0,"");for(var d=l.s.r;d<=l.e.r;++d){s(o,-1,0,"BOT");for(var v=l.s.c;v<=l.e.c;++v){var u=pe({r:d,c:v});if(h=x?(c[d]||[])[v]:c[u],!h){s(o,1,0,"");continue}switch(h.t){case"n":var m=Fa?h.w:h.v;!m&&h.v!=null&&(m=h.v),m==null?Fa&&h.f&&!h.F?s(o,1,0,"="+h.f):s(o,1,0,""):s(o,0,m,"V");break;case"b":s(o,0,h.v?1:0,h.v?"TRUE":"FALSE");break;case"s":s(o,1,0,!Fa||isNaN(h.v)?h.v:'="'+h.v+'"');break;case"d":h.w||(h.w=Mr(h.z||me[14],sr(Xe(h.v)))),Fa?s(o,0,h.w,"V"):s(o,1,0,h.w);break;default:s(o,1,0,"")}}}s(o,-1,0,"EOD");var w=\`\\r
\`,T=o.join(w);return T}}();return{to_workbook:a,to_sheet:r,from_sheet:n}}(),Uf=function(){function e(h){return h.replace(/\\\\b/g,"\\\\").replace(/\\\\c/g,":").replace(/\\\\n/g,\`
\`)}function t(h){return h.replace(/\\\\/g,"\\\\b").replace(/:/g,"\\\\c").replace(/\\n/g,"\\\\n")}function r(h,x){for(var d=h.split(\`
\`),v=-1,u=-1,m=0,w=[];m!==d.length;++m){var T=d[m].trim().split(":");if(T[0]==="cell"){var g=Ge(T[1]);if(w.length<=g.r)for(v=w.length;v<=g.r;++v)w[v]||(w[v]=[]);switch(v=g.r,u=g.c,T[2]){case"t":w[v][u]=e(T[3]);break;case"v":w[v][u]=+T[3];break;case"vtf":var N=T[T.length-1];case"vtc":switch(T[3]){case"nl":w[v][u]=!!+T[4];break;default:w[v][u]=+T[4];break}T[2]=="vtf"&&(w[v][u]=[w[v][u],N])}}}return x&&x.sheetRows&&(w=w.slice(0,x.sheetRows)),w}function a(h,x){return _a(r(h,x),x)}function n(h,x){return Pt(a(h,x),x)}var i=["socialcalc:version:1.5","MIME-Version: 1.0","Content-Type: multipart/mixed; boundary=SocialCalcSpreadsheetControlSave"].join(\`
\`),s=["--SocialCalcSpreadsheetControlSave","Content-type: text/plain; charset=UTF-8"].join(\`
\`)+\`
\`,f=["# SocialCalc Spreadsheet Control Save","part:sheet"].join(\`
\`),c="--SocialCalcSpreadsheetControlSave--";function o(h){if(!h||!h["!ref"])return"";for(var x=[],d=[],v,u="",m=yr(h["!ref"]),w=Array.isArray(h),T=m.s.r;T<=m.e.r;++T)for(var g=m.s.c;g<=m.e.c;++g)if(u=pe({r:T,c:g}),v=w?(h[T]||[])[g]:h[u],!(!v||v.v==null||v.t==="z")){switch(d=["cell",u,"t"],v.t){case"s":case"str":d.push(t(v.v));break;case"n":v.f?(d[2]="vtf",d[3]="n",d[4]=v.v,d[5]=t(v.f)):(d[2]="v",d[3]=v.v);break;case"b":d[2]="vt"+(v.f?"f":"c"),d[3]="nl",d[4]=v.v?"1":"0",d[5]=t(v.f||(v.v?"TRUE":"FALSE"));break;case"d":var N=sr(Xe(v.v));d[2]="vtc",d[3]="nd",d[4]=""+N,d[5]=v.w||Mr(v.z||me[14],N);break;case"e":continue}x.push(d.join(":"))}return x.push("sheet:c:"+(m.e.c-m.s.c+1)+":r:"+(m.e.r-m.s.r+1)+":tvf:1"),x.push("valueformat:1:text-wiki"),x.join(\`
\`)}function l(h){return[i,s,f,s,o(h),c].join(\`
\`)}return{to_workbook:n,to_sheet:a,from_sheet:l}}(),va=function(){function e(l,h,x,d,v){v.raw?h[x][d]=l:l===""||(l==="TRUE"?h[x][d]=!0:l==="FALSE"?h[x][d]=!1:isNaN(et(l))?isNaN(da(l).getDate())?h[x][d]=l:h[x][d]=Xe(l):h[x][d]=et(l))}function t(l,h){var x=h||{},d=[];if(!l||l.length===0)return d;for(var v=l.split(/[\\r\\n]/),u=v.length-1;u>=0&&v[u].length===0;)--u;for(var m=10,w=0,T=0;T<=u;++T)w=v[T].indexOf(" "),w==-1?w=v[T].length:w++,m=Math.max(m,w);for(T=0;T<=u;++T){d[T]=[];var g=0;for(e(v[T].slice(0,m).trim(),d,T,g,x),g=1;g<=(v[T].length-m)/10+1;++g)e(v[T].slice(m+(g-1)*10,m+g*10).trim(),d,T,g,x)}return x.sheetRows&&(d=d.slice(0,x.sheetRows)),d}var r={44:",",9:"	",59:";",124:"|"},a={44:3,9:2,59:1,124:0};function n(l){for(var h={},x=!1,d=0,v=0;d<l.length;++d)(v=l.charCodeAt(d))==34?x=!x:!x&&v in r&&(h[v]=(h[v]||0)+1);v=[];for(d in h)Object.prototype.hasOwnProperty.call(h,d)&&v.push([h[d],d]);if(!v.length){h=a;for(d in h)Object.prototype.hasOwnProperty.call(h,d)&&v.push([h[d],d])}return v.sort(function(u,m){return u[0]-m[0]||a[u[1]]-a[m[1]]}),r[v.pop()[1]]||44}function i(l,h){var x=h||{},d="";Ke!=null&&x.dense==null&&(x.dense=Ke);var v=x.dense?[]:{},u={s:{c:0,r:0},e:{c:0,r:0}};l.slice(0,4)=="sep="?l.charCodeAt(5)==13&&l.charCodeAt(6)==10?(d=l.charAt(4),l=l.slice(7)):l.charCodeAt(5)==13||l.charCodeAt(5)==10?(d=l.charAt(4),l=l.slice(6)):d=n(l.slice(0,1024)):x&&x.FS?d=x.FS:d=n(l.slice(0,1024));var m=0,w=0,T=0,g=0,N=0,L=d.charCodeAt(0),O=!1,F=0,b=l.charCodeAt(0);l=l.replace(/\\r\\n/mg,\`
\`);var R=x.dateNF!=null?Ho(x.dateNF):null;function V(){var X=l.slice(g,N),P={};if(X.charAt(0)=='"'&&X.charAt(X.length-1)=='"'&&(X=X.slice(1,-1).replace(/""/g,'"')),X.length===0)P.t="z";else if(x.raw)P.t="s",P.v=X;else if(X.trim().length===0)P.t="s",P.v=X;else if(X.charCodeAt(0)==61)X.charCodeAt(1)==34&&X.charCodeAt(X.length-1)==34?(P.t="s",P.v=X.slice(2,-1).replace(/""/g,'"')):md(X)?(P.t="n",P.f=X.slice(1)):(P.t="s",P.v=X);else if(X=="TRUE")P.t="b",P.v=!0;else if(X=="FALSE")P.t="b",P.v=!1;else if(!isNaN(T=et(X)))P.t="n",x.cellText!==!1&&(P.w=X),P.v=T;else if(!isNaN(da(X).getDate())||R&&X.match(R)){P.z=x.dateNF||me[14];var ee=0;R&&X.match(R)&&(X=Vo(X,x.dateNF,X.match(R)||[]),ee=1),x.cellDates?(P.t="d",P.v=Xe(X,ee)):(P.t="n",P.v=sr(Xe(X,ee))),x.cellText!==!1&&(P.w=Mr(P.z,P.v instanceof Date?sr(P.v):P.v)),x.cellNF||delete P.z}else P.t="s",P.v=X;if(P.t=="z"||(x.dense?(v[m]||(v[m]=[]),v[m][w]=P):v[pe({c:w,r:m})]=P),g=N+1,b=l.charCodeAt(g),u.e.c<w&&(u.e.c=w),u.e.r<m&&(u.e.r=m),F==L)++w;else if(w=0,++m,x.sheetRows&&x.sheetRows<=m)return!0}e:for(;N<l.length;++N)switch(F=l.charCodeAt(N)){case 34:b===34&&(O=!O);break;case L:case 10:case 13:if(!O&&V())break e;break;default:break}return N-g>0&&V(),v["!ref"]=ke(u),v}function s(l,h){return!(h&&h.PRN)||h.FS||l.slice(0,4)=="sep="||l.indexOf("	")>=0||l.indexOf(",")>=0||l.indexOf(";")>=0?i(l,h):_a(t(l,h),h)}function f(l,h){var x="",d=h.type=="string"?[0,0,0,0]:ci(l,h);switch(h.type){case"base64":x=Br(l);break;case"binary":x=l;break;case"buffer":h.codepage==65001?x=l.toString("utf8"):h.codepage&&typeof Ie!="undefined"?x=Ie.utils.decode(h.codepage,l):x=Se&&Buffer.isBuffer(l)?l.toString("binary"):bt(l);break;case"array":x=$t(l);break;case"string":x=l;break;default:throw new Error("Unrecognized type "+h.type)}return d[0]==239&&d[1]==187&&d[2]==191?x=Me(x.slice(3)):h.type!="string"&&h.type!="buffer"&&h.codepage==65001?x=Me(x):h.type=="binary"&&typeof Ie!="undefined"&&h.codepage&&(x=Ie.utils.decode(h.codepage,Ie.utils.encode(28591,x))),x.slice(0,19)=="socialcalc:version:"?Uf.to_sheet(h.type=="string"?x:Me(x),h):s(x,h)}function c(l,h){return Pt(f(l,h),h)}function o(l){for(var h=[],x=De(l["!ref"]),d,v=Array.isArray(l),u=x.s.r;u<=x.e.r;++u){for(var m=[],w=x.s.c;w<=x.e.c;++w){var T=pe({r:u,c:w});if(d=v?(l[u]||[])[w]:l[T],!d||d.v==null){m.push("          ");continue}for(var g=(d.w||(lt(d),d.w)||"").slice(0,10);g.length<10;)g+=" ";m.push(g+(w===0?" ":""))}h.push(m.join(""))}return h.join(\`
\`)}return{to_workbook:c,to_sheet:f,from_sheet:o}}();function t1(e,t){var r=t||{},a=!!r.WTF;r.WTF=!0;try{var n=Bf.to_workbook(e,r);return r.WTF=a,n}catch(i){if(r.WTF=a,!i.message.match(/SYLK bad record ID/)&&a)throw i;return va.to_workbook(e,t)}}var Vt=function(){function e(C,U,I){if(C){hr(C,C.l||0);for(var D=I.Enum||xe;C.l<C.length;){var j=C.read_shift(2),se=D[j]||D[65535],Z=C.read_shift(2),Q=C.l+Z,Y=se.f&&se.f(C,Z,I);if(C.l=Q,U(Y,se,j))return}}}function t(C,U){switch(U.type){case"base64":return r(br(Br(C)),U);case"binary":return r(br(C),U);case"buffer":case"array":return r(C,U)}throw"Unsupported type "+U.type}function r(C,U){if(!C)return C;var I=U||{};Ke!=null&&I.dense==null&&(I.dense=Ke);var D=I.dense?[]:{},j="Sheet1",se="",Z=0,Q={},Y=[],we=[],A={s:{r:0,c:0},e:{r:0,c:0}},Re=I.sheetRows||0;if(C[2]==0&&(C[3]==8||C[3]==9)&&C.length>=16&&C[14]==5&&C[15]===108)throw new Error("Unsupported Works 3 for Mac file");if(C[2]==2)I.Enum=xe,e(C,function(oe,Je,Ur){switch(Ur){case 0:I.vers=oe,oe>=4096&&(I.qpro=!0);break;case 6:A=oe;break;case 204:oe&&(se=oe);break;case 222:se=oe;break;case 15:case 51:I.qpro||(oe[1].v=oe[1].v.slice(1));case 13:case 14:case 16:Ur==14&&(oe[2]&112)==112&&(oe[2]&15)>1&&(oe[2]&15)<15&&(oe[1].z=I.dateNF||me[14],I.cellDates&&(oe[1].t="d",oe[1].v=Un(oe[1].v))),I.qpro&&oe[3]>Z&&(D["!ref"]=ke(A),Q[j]=D,Y.push(j),D=I.dense?[]:{},A={s:{r:0,c:0},e:{r:0,c:0}},Z=oe[3],j=se||"Sheet"+(Z+1),se="");var at=I.dense?(D[oe[0].r]||[])[oe[0].c]:D[pe(oe[0])];if(at){at.t=oe[1].t,at.v=oe[1].v,oe[1].z!=null&&(at.z=oe[1].z),oe[1].f!=null&&(at.f=oe[1].f);break}I.dense?(D[oe[0].r]||(D[oe[0].r]=[]),D[oe[0].r][oe[0].c]=oe[1]):D[pe(oe[0])]=oe[1];break;default:}},I);else if(C[2]==26||C[2]==14)I.Enum=K,C[2]==14&&(I.qpro=!0,C.l=0),e(C,function(oe,Je,Ur){switch(Ur){case 204:j=oe;break;case 22:oe[1].v=oe[1].v.slice(1);case 23:case 24:case 25:case 37:case 39:case 40:if(oe[3]>Z&&(D["!ref"]=ke(A),Q[j]=D,Y.push(j),D=I.dense?[]:{},A={s:{r:0,c:0},e:{r:0,c:0}},Z=oe[3],j="Sheet"+(Z+1)),Re>0&&oe[0].r>=Re)break;I.dense?(D[oe[0].r]||(D[oe[0].r]=[]),D[oe[0].r][oe[0].c]=oe[1]):D[pe(oe[0])]=oe[1],A.e.c<oe[0].c&&(A.e.c=oe[0].c),A.e.r<oe[0].r&&(A.e.r=oe[0].r);break;case 27:oe[14e3]&&(we[oe[14e3][0]]=oe[14e3][1]);break;case 1537:we[oe[0]]=oe[1],oe[0]==Z&&(j=oe[1]);break;default:break}},I);else throw new Error("Unrecognized LOTUS BOF "+C[2]);if(D["!ref"]=ke(A),Q[se||j]=D,Y.push(se||j),!we.length)return{SheetNames:Y,Sheets:Q};for(var Ae={},be=[],Ce=0;Ce<we.length;++Ce)Q[Y[Ce]]?(be.push(we[Ce]||Y[Ce]),Ae[we[Ce]]=Q[we[Ce]]||Q[Y[Ce]]):(be.push(we[Ce]),Ae[we[Ce]]={"!ref":"A1"});return{SheetNames:be,Sheets:Ae}}function a(C,U){var I=U||{};if(+I.codepage>=0&&jr(+I.codepage),I.type=="string")throw new Error("Cannot write WK1 to JS string");var D=Ir(),j=De(C["!ref"]),se=Array.isArray(C),Z=[];ae(D,0,i(1030)),ae(D,6,c(j));for(var Q=Math.min(j.e.r,8191),Y=j.s.r;Y<=Q;++Y)for(var we=$e(Y),A=j.s.c;A<=j.e.c;++A){Y===j.s.r&&(Z[A]=Ve(A));var Re=Z[A]+we,Ae=se?(C[Y]||[])[A]:C[Re];if(!(!Ae||Ae.t=="z"))if(Ae.t=="n")(Ae.v|0)==Ae.v&&Ae.v>=-32768&&Ae.v<=32767?ae(D,13,d(Y,A,Ae.v)):ae(D,14,u(Y,A,Ae.v));else{var be=lt(Ae);ae(D,15,h(Y,A,be.slice(0,239)))}}return ae(D,1),D.end()}function n(C,U){var I=U||{};if(+I.codepage>=0&&jr(+I.codepage),I.type=="string")throw new Error("Cannot write WK3 to JS string");var D=Ir();ae(D,0,s(C));for(var j=0,se=0;j<C.SheetNames.length;++j)(C.Sheets[C.SheetNames[j]]||{})["!ref"]&&ae(D,27,ce(C.SheetNames[j],se++));var Z=0;for(j=0;j<C.SheetNames.length;++j){var Q=C.Sheets[C.SheetNames[j]];if(!(!Q||!Q["!ref"])){for(var Y=De(Q["!ref"]),we=Array.isArray(Q),A=[],Re=Math.min(Y.e.r,8191),Ae=Y.s.r;Ae<=Re;++Ae)for(var be=$e(Ae),Ce=Y.s.c;Ce<=Y.e.c;++Ce){Ae===Y.s.r&&(A[Ce]=Ve(Ce));var oe=A[Ce]+be,Je=we?(Q[Ae]||[])[Ce]:Q[oe];if(!(!Je||Je.t=="z"))if(Je.t=="n")ae(D,23,V(Ae,Ce,Z,Je.v));else{var Ur=lt(Je);ae(D,22,F(Ae,Ce,Z,Ur.slice(0,239)))}}++Z}}return ae(D,1),D.end()}function i(C){var U=G(2);return U.write_shift(2,C),U}function s(C){var U=G(26);U.write_shift(2,4096),U.write_shift(2,4),U.write_shift(4,0);for(var I=0,D=0,j=0,se=0;se<C.SheetNames.length;++se){var Z=C.SheetNames[se],Q=C.Sheets[Z];if(!(!Q||!Q["!ref"])){++j;var Y=yr(Q["!ref"]);I<Y.e.r&&(I=Y.e.r),D<Y.e.c&&(D=Y.e.c)}}return I>8191&&(I=8191),U.write_shift(2,I),U.write_shift(1,j),U.write_shift(1,D),U.write_shift(2,0),U.write_shift(2,0),U.write_shift(1,1),U.write_shift(1,2),U.write_shift(4,0),U.write_shift(4,0),U}function f(C,U,I){var D={s:{c:0,r:0},e:{c:0,r:0}};return U==8&&I.qpro?(D.s.c=C.read_shift(1),C.l++,D.s.r=C.read_shift(2),D.e.c=C.read_shift(1),C.l++,D.e.r=C.read_shift(2),D):(D.s.c=C.read_shift(2),D.s.r=C.read_shift(2),U==12&&I.qpro&&(C.l+=2),D.e.c=C.read_shift(2),D.e.r=C.read_shift(2),U==12&&I.qpro&&(C.l+=2),D.s.c==65535&&(D.s.c=D.e.c=D.s.r=D.e.r=0),D)}function c(C){var U=G(8);return U.write_shift(2,C.s.c),U.write_shift(2,C.s.r),U.write_shift(2,C.e.c),U.write_shift(2,C.e.r),U}function o(C,U,I){var D=[{c:0,r:0},{t:"n",v:0},0,0];return I.qpro&&I.vers!=20768?(D[0].c=C.read_shift(1),D[3]=C.read_shift(1),D[0].r=C.read_shift(2),C.l+=2):(D[2]=C.read_shift(1),D[0].c=C.read_shift(2),D[0].r=C.read_shift(2)),D}function l(C,U,I){var D=C.l+U,j=o(C,U,I);if(j[1].t="s",I.vers==20768){C.l++;var se=C.read_shift(1);return j[1].v=C.read_shift(se,"utf8"),j}return I.qpro&&C.l++,j[1].v=C.read_shift(D-C.l,"cstr"),j}function h(C,U,I){var D=G(7+I.length);D.write_shift(1,255),D.write_shift(2,U),D.write_shift(2,C),D.write_shift(1,39);for(var j=0;j<D.length;++j){var se=I.charCodeAt(j);D.write_shift(1,se>=128?95:se)}return D.write_shift(1,0),D}function x(C,U,I){var D=o(C,U,I);return D[1].v=C.read_shift(2,"i"),D}function d(C,U,I){var D=G(7);return D.write_shift(1,255),D.write_shift(2,U),D.write_shift(2,C),D.write_shift(2,I,"i"),D}function v(C,U,I){var D=o(C,U,I);return D[1].v=C.read_shift(8,"f"),D}function u(C,U,I){var D=G(13);return D.write_shift(1,255),D.write_shift(2,U),D.write_shift(2,C),D.write_shift(8,I,"f"),D}function m(C,U,I){var D=C.l+U,j=o(C,U,I);if(j[1].v=C.read_shift(8,"f"),I.qpro)C.l=D;else{var se=C.read_shift(2);N(C.slice(C.l,C.l+se),j),C.l+=se}return j}function w(C,U,I){var D=U&32768;return U&=-32769,U=(D?C:0)+(U>=8192?U-16384:U),(D?"":"$")+(I?Ve(U):$e(U))}var T={51:["FALSE",0],52:["TRUE",0],70:["LEN",1],80:["SUM",69],81:["AVERAGEA",69],82:["COUNTA",69],83:["MINA",69],84:["MAXA",69],111:["T",1]},g=["","","","","","","","","","+","-","*","/","^","=","<>","<=",">=","<",">","","","","","&","","","","","","",""];function N(C,U){hr(C,0);for(var I=[],D=0,j="",se="",Z="",Q="";C.l<C.length;){var Y=C[C.l++];switch(Y){case 0:I.push(C.read_shift(8,"f"));break;case 1:se=w(U[0].c,C.read_shift(2),!0),j=w(U[0].r,C.read_shift(2),!1),I.push(se+j);break;case 2:{var we=w(U[0].c,C.read_shift(2),!0),A=w(U[0].r,C.read_shift(2),!1);se=w(U[0].c,C.read_shift(2),!0),j=w(U[0].r,C.read_shift(2),!1),I.push(we+A+":"+se+j)}break;case 3:if(C.l<C.length){console.error("WK1 premature formula end");return}break;case 4:I.push("("+I.pop()+")");break;case 5:I.push(C.read_shift(2));break;case 6:{for(var Re="";Y=C[C.l++];)Re+=String.fromCharCode(Y);I.push('"'+Re.replace(/"/g,'""')+'"')}break;case 8:I.push("-"+I.pop());break;case 23:I.push("+"+I.pop());break;case 22:I.push("NOT("+I.pop()+")");break;case 20:case 21:Q=I.pop(),Z=I.pop(),I.push(["AND","OR"][Y-20]+"("+Z+","+Q+")");break;default:if(Y<32&&g[Y])Q=I.pop(),Z=I.pop(),I.push(Z+g[Y]+Q);else if(T[Y]){if(D=T[Y][1],D==69&&(D=C[C.l++]),D>I.length){console.error("WK1 bad formula parse 0x"+Y.toString(16)+":|"+I.join("|")+"|");return}var Ae=I.slice(-D);I.length-=D,I.push(T[Y][0]+"("+Ae.join(",")+")")}else return Y<=7?console.error("WK1 invalid opcode "+Y.toString(16)):Y<=24?console.error("WK1 unsupported op "+Y.toString(16)):Y<=30?console.error("WK1 invalid opcode "+Y.toString(16)):Y<=115?console.error("WK1 unsupported function opcode "+Y.toString(16)):console.error("WK1 unrecognized opcode "+Y.toString(16))}}I.length==1?U[1].f=""+I[0]:console.error("WK1 bad formula parse |"+I.join("|")+"|")}function L(C){var U=[{c:0,r:0},{t:"n",v:0},0];return U[0].r=C.read_shift(2),U[3]=C[C.l++],U[0].c=C[C.l++],U}function O(C,U){var I=L(C,U);return I[1].t="s",I[1].v=C.read_shift(U-4,"cstr"),I}function F(C,U,I,D){var j=G(6+D.length);j.write_shift(2,C),j.write_shift(1,I),j.write_shift(1,U),j.write_shift(1,39);for(var se=0;se<D.length;++se){var Z=D.charCodeAt(se);j.write_shift(1,Z>=128?95:Z)}return j.write_shift(1,0),j}function b(C,U){var I=L(C,U);I[1].v=C.read_shift(2);var D=I[1].v>>1;if(I[1].v&1)switch(D&7){case 0:D=(D>>3)*5e3;break;case 1:D=(D>>3)*500;break;case 2:D=(D>>3)/20;break;case 3:D=(D>>3)/200;break;case 4:D=(D>>3)/2e3;break;case 5:D=(D>>3)/2e4;break;case 6:D=(D>>3)/16;break;case 7:D=(D>>3)/64;break}return I[1].v=D,I}function R(C,U){var I=L(C,U),D=C.read_shift(4),j=C.read_shift(4),se=C.read_shift(2);if(se==65535)return D===0&&j===3221225472?(I[1].t="e",I[1].v=15):D===0&&j===3489660928?(I[1].t="e",I[1].v=42):I[1].v=0,I;var Z=se&32768;return se=(se&32767)-16446,I[1].v=(1-Z*2)*(j*Math.pow(2,se+32)+D*Math.pow(2,se)),I}function V(C,U,I,D){var j=G(14);if(j.write_shift(2,C),j.write_shift(1,I),j.write_shift(1,U),D==0)return j.write_shift(4,0),j.write_shift(4,0),j.write_shift(2,65535),j;var se=0,Z=0,Q=0,Y=0;return D<0&&(se=1,D=-D),Z=Math.log2(D)|0,D/=Math.pow(2,Z-31),Y=D>>>0,Y&2147483648||(D/=2,++Z,Y=D>>>0),D-=Y,Y|=2147483648,Y>>>=0,D*=Math.pow(2,32),Q=D>>>0,j.write_shift(4,Q),j.write_shift(4,Y),Z+=16383+(se?32768:0),j.write_shift(2,Z),j}function X(C,U){var I=R(C,14);return C.l+=U-14,I}function P(C,U){var I=L(C,U),D=C.read_shift(4);return I[1].v=D>>6,I}function ee(C,U){var I=L(C,U),D=C.read_shift(8,"f");return I[1].v=D,I}function le(C,U){var I=ee(C,14);return C.l+=U-10,I}function re(C,U){return C[C.l+U-1]==0?C.read_shift(U,"cstr"):""}function de(C,U){var I=C[C.l++];I>U-1&&(I=U-1);for(var D="";D.length<I;)D+=String.fromCharCode(C[C.l++]);return D}function ue(C,U,I){if(!(!I.qpro||U<21)){var D=C.read_shift(1);C.l+=17,C.l+=1,C.l+=2;var j=C.read_shift(U-21,"cstr");return[D,j]}}function Fe(C,U){for(var I={},D=C.l+U;C.l<D;){var j=C.read_shift(2);if(j==14e3){for(I[j]=[0,""],I[j][0]=C.read_shift(2);C[C.l];)I[j][1]+=String.fromCharCode(C[C.l]),C.l++;C.l++}}return I}function ce(C,U){var I=G(5+C.length);I.write_shift(2,14e3),I.write_shift(2,U);for(var D=0;D<C.length;++D){var j=C.charCodeAt(D);I[I.l++]=j>127?95:j}return I[I.l++]=0,I}var xe={0:{n:"BOF",f:ar},1:{n:"EOF"},2:{n:"CALCMODE"},3:{n:"CALCORDER"},4:{n:"SPLIT"},5:{n:"SYNC"},6:{n:"RANGE",f},7:{n:"WINDOW1"},8:{n:"COLW1"},9:{n:"WINTWO"},10:{n:"COLW2"},11:{n:"NAME"},12:{n:"BLANK"},13:{n:"INTEGER",f:x},14:{n:"NUMBER",f:v},15:{n:"LABEL",f:l},16:{n:"FORMULA",f:m},24:{n:"TABLE"},25:{n:"ORANGE"},26:{n:"PRANGE"},27:{n:"SRANGE"},28:{n:"FRANGE"},29:{n:"KRANGE1"},32:{n:"HRANGE"},35:{n:"KRANGE2"},36:{n:"PROTEC"},37:{n:"FOOTER"},38:{n:"HEADER"},39:{n:"SETUP"},40:{n:"MARGINS"},41:{n:"LABELFMT"},42:{n:"TITLES"},43:{n:"SHEETJS"},45:{n:"GRAPH"},46:{n:"NGRAPH"},47:{n:"CALCCOUNT"},48:{n:"UNFORMATTED"},49:{n:"CURSORW12"},50:{n:"WINDOW"},51:{n:"STRING",f:l},55:{n:"PASSWORD"},56:{n:"LOCKED"},60:{n:"QUERY"},61:{n:"QUERYNAME"},62:{n:"PRINT"},63:{n:"PRINTNAME"},64:{n:"GRAPH2"},65:{n:"GRAPHNAME"},66:{n:"ZOOM"},67:{n:"SYMSPLIT"},68:{n:"NSROWS"},69:{n:"NSCOLS"},70:{n:"RULER"},71:{n:"NNAME"},72:{n:"ACOMM"},73:{n:"AMACRO"},74:{n:"PARSE"},102:{n:"PRANGES??"},103:{n:"RRANGES??"},104:{n:"FNAME??"},105:{n:"MRANGES??"},204:{n:"SHEETNAMECS",f:re},222:{n:"SHEETNAMELP",f:de},65535:{n:""}},K={0:{n:"BOF"},1:{n:"EOF"},2:{n:"PASSWORD"},3:{n:"CALCSET"},4:{n:"WINDOWSET"},5:{n:"SHEETCELLPTR"},6:{n:"SHEETLAYOUT"},7:{n:"COLUMNWIDTH"},8:{n:"HIDDENCOLUMN"},9:{n:"USERRANGE"},10:{n:"SYSTEMRANGE"},11:{n:"ZEROFORCE"},12:{n:"SORTKEYDIR"},13:{n:"FILESEAL"},14:{n:"DATAFILLNUMS"},15:{n:"PRINTMAIN"},16:{n:"PRINTSTRING"},17:{n:"GRAPHMAIN"},18:{n:"GRAPHSTRING"},19:{n:"??"},20:{n:"ERRCELL"},21:{n:"NACELL"},22:{n:"LABEL16",f:O},23:{n:"NUMBER17",f:R},24:{n:"NUMBER18",f:b},25:{n:"FORMULA19",f:X},26:{n:"FORMULA1A"},27:{n:"XFORMAT",f:Fe},28:{n:"DTLABELMISC"},29:{n:"DTLABELCELL"},30:{n:"GRAPHWINDOW"},31:{n:"CPA"},32:{n:"LPLAUTO"},33:{n:"QUERY"},34:{n:"HIDDENSHEET"},35:{n:"??"},37:{n:"NUMBER25",f:P},38:{n:"??"},39:{n:"NUMBER27",f:ee},40:{n:"FORMULA28",f:le},142:{n:"??"},147:{n:"??"},150:{n:"??"},151:{n:"??"},152:{n:"??"},153:{n:"??"},154:{n:"??"},155:{n:"??"},156:{n:"??"},163:{n:"??"},174:{n:"??"},175:{n:"??"},176:{n:"??"},177:{n:"??"},184:{n:"??"},185:{n:"??"},186:{n:"??"},187:{n:"??"},188:{n:"??"},195:{n:"??"},201:{n:"??"},204:{n:"SHEETNAMECS",f:re},205:{n:"??"},206:{n:"??"},207:{n:"??"},208:{n:"??"},256:{n:"??"},259:{n:"??"},260:{n:"??"},261:{n:"??"},262:{n:"??"},263:{n:"??"},265:{n:"??"},266:{n:"??"},267:{n:"??"},268:{n:"??"},270:{n:"??"},271:{n:"??"},384:{n:"??"},389:{n:"??"},390:{n:"??"},393:{n:"??"},396:{n:"??"},512:{n:"??"},514:{n:"??"},513:{n:"??"},516:{n:"??"},517:{n:"??"},640:{n:"??"},641:{n:"??"},642:{n:"??"},643:{n:"??"},644:{n:"??"},645:{n:"??"},646:{n:"??"},647:{n:"??"},648:{n:"??"},658:{n:"??"},659:{n:"??"},660:{n:"??"},661:{n:"??"},662:{n:"??"},665:{n:"??"},666:{n:"??"},768:{n:"??"},772:{n:"??"},1537:{n:"SHEETINFOQP",f:ue},1600:{n:"??"},1602:{n:"??"},1793:{n:"??"},1794:{n:"??"},1795:{n:"??"},1796:{n:"??"},1920:{n:"??"},2048:{n:"??"},2049:{n:"??"},2052:{n:"??"},2688:{n:"??"},10998:{n:"??"},12849:{n:"??"},28233:{n:"??"},28484:{n:"??"},65535:{n:""}};return{sheet_to_wk1:a,book_to_wk3:n,to_workbook:t}}();function a1(e){var t={},r=e.match(Tr),a=0,n=!1;if(r)for(;a!=r.length;++a){var i=ge(r[a]);switch(i[0].replace(/\\w*:/g,"")){case"<condense":break;case"<extend":break;case"<shadow":if(!i.val)break;case"<shadow>":case"<shadow/>":t.shadow=1;break;case"</shadow>":break;case"<charset":if(i.val=="1")break;t.cp=T0[parseInt(i.val,10)];break;case"<outline":if(!i.val)break;case"<outline>":case"<outline/>":t.outline=1;break;case"</outline>":break;case"<rFont":t.name=i.val;break;case"<sz":t.sz=i.val;break;case"<strike":if(!i.val)break;case"<strike>":case"<strike/>":t.strike=1;break;case"</strike>":break;case"<u":if(!i.val)break;switch(i.val){case"double":t.uval="double";break;case"singleAccounting":t.uval="single-accounting";break;case"doubleAccounting":t.uval="double-accounting";break}case"<u>":case"<u/>":t.u=1;break;case"</u>":break;case"<b":if(i.val=="0")break;case"<b>":case"<b/>":t.b=1;break;case"</b>":break;case"<i":if(i.val=="0")break;case"<i>":case"<i/>":t.i=1;break;case"</i>":break;case"<color":i.rgb&&(t.color=i.rgb.slice(2,8));break;case"<color>":case"<color/>":case"</color>":break;case"<family":t.family=i.val;break;case"<family>":case"<family/>":case"</family>":break;case"<vertAlign":t.valign=i.val;break;case"<vertAlign>":case"<vertAlign/>":case"</vertAlign>":break;case"<scheme":break;case"<scheme>":case"<scheme/>":case"</scheme>":break;case"<extLst":case"<extLst>":case"</extLst>":break;case"<ext":n=!0;break;case"</ext>":n=!1;break;default:if(i[0].charCodeAt(1)!==47&&!n)throw new Error("Unrecognized rich format "+i[0])}}return t}var n1=function(){var e=Ha("t"),t=Ha("rPr");function r(i){var s=i.match(e);if(!s)return{t:"s",v:""};var f={t:"s",v:Oe(s[1])},c=i.match(t);return c&&(f.s=a1(c[1])),f}var a=/<(?:\\w+:)?r>/g,n=/<\\/(?:\\w+:)?r>/;return function(s){return s.replace(a,"").split(n).map(r).filter(function(f){return f.v})}}(),i1=function(){var t=/(\\r\\n|\\n)/g;function r(n,i,s){var f=[];n.u&&f.push("text-decoration: underline;"),n.uval&&f.push("text-underline-style:"+n.uval+";"),n.sz&&f.push("font-size:"+n.sz+"pt;"),n.outline&&f.push("text-effect: outline;"),n.shadow&&f.push("text-shadow: auto;"),i.push('<span style="'+f.join("")+'">'),n.b&&(i.push("<b>"),s.push("</b>")),n.i&&(i.push("<i>"),s.push("</i>")),n.strike&&(i.push("<s>"),s.push("</s>"));var c=n.valign||"";return c=="superscript"||c=="super"?c="sup":c=="subscript"&&(c="sub"),c!=""&&(i.push("<"+c+">"),s.push("</"+c+">")),s.push("</span>"),n}function a(n){var i=[[],n.v,[]];return n.v?(n.s&&r(n.s,i[0],i[2]),i[0].join("")+i[1].replace(t,"<br/>")+i[2].join("")):""}return function(i){return i.map(a).join("")}}(),s1=/<(?:\\w+:)?t[^>]*>([^<]*)<\\/(?:\\w+:)?t>/g,f1=/<(?:\\w+:)?r>/,c1=/<(?:\\w+:)?rPh.*?>([\\s\\S]*?)<\\/(?:\\w+:)?rPh>/g;function K0(e,t){var r=t?t.cellHTML:!0,a={};return e?(e.match(/^\\s*<(?:\\w+:)?t[^>]*>/)?(a.t=Oe(Me(e.slice(e.indexOf(">")+1).split(/<\\/(?:\\w+:)?t>/)[0]||"")),a.r=Me(e),r&&(a.h=I0(a.t))):e.match(f1)&&(a.r=Me(e),a.t=Oe(Me((e.replace(c1,"").match(s1)||[]).join("").replace(Tr,""))),r&&(a.h=i1(n1(a.r)))),a):{t:""}}var o1=/<(?:\\w+:)?sst([^>]*)>([\\s\\S]*)<\\/(?:\\w+:)?sst>/,l1=/<(?:\\w+:)?(?:si|sstItem)>/g,u1=/<\\/(?:\\w+:)?(?:si|sstItem)>/;function h1(e,t){var r=[],a="";if(!e)return r;var n=e.match(o1);if(n){a=n[2].replace(l1,"").split(u1);for(var i=0;i!=a.length;++i){var s=K0(a[i].trim(),t);s!=null&&(r[r.length]=s)}n=ge(n[1]),r.Count=n.count,r.Unique=n.uniqueCount}return r}var x1=/^\\s|\\s$|[\\t\\n\\r]/;function Wf(e,t){if(!t.bookSST)return"";var r=[Qe];r[r.length]=te("sst",null,{xmlns:Zt[0],count:e.Count,uniqueCount:e.Unique});for(var a=0;a!=e.length;++a)if(e[a]!=null){var n=e[a],i="<si>";n.r?i+=n.r:(i+="<t",n.t||(n.t=""),n.t.match(x1)&&(i+=' xml:space="preserve"'),i+=">"+Be(n.t)+"</t>"),i+="</si>",r[r.length]=i}return r.length>2&&(r[r.length]="</sst>",r[1]=r[1].replace("/>",">")),r.join("")}function d1(e){return[e.read_shift(4),e.read_shift(4)]}function v1(e,t){var r=[],a=!1;return wt(e,function(i,s,f){switch(f){case 159:r.Count=i[0],r.Unique=i[1];break;case 19:r.push(i);break;case 160:return!0;case 35:a=!0;break;case 36:a=!1;break;default:if(s.T,!a||t.WTF)throw new Error("Unexpected record 0x"+f.toString(16))}}),r}function m1(e,t){return t||(t=G(8)),t.write_shift(4,e.Count),t.write_shift(4,e.Unique),t}var p1=Al;function g1(e){var t=Ir();J(t,159,m1(e));for(var r=0;r<e.length;++r)J(t,19,p1(e[r]));return J(t,160),t.end()}function Hf(e){if(typeof Ie!="undefined")return Ie.utils.encode(Gt,e);for(var t=[],r=e.split(""),a=0;a<r.length;++a)t[a]=r[a].charCodeAt(0);return t}function gt(e,t){var r={};return r.Major=e.read_shift(2),r.Minor=e.read_shift(2),t>=4&&(e.l+=t-4),r}function _1(e){var t={};return t.id=e.read_shift(0,"lpp4"),t.R=gt(e,4),t.U=gt(e,4),t.W=gt(e,4),t}function w1(e){for(var t=e.read_shift(4),r=e.l+t-4,a={},n=e.read_shift(4),i=[];n-- >0;)i.push({t:e.read_shift(4),v:e.read_shift(0,"lpp4")});if(a.name=e.read_shift(0,"lpp4"),a.comps=i,e.l!=r)throw new Error("Bad DataSpaceMapEntry: "+e.l+" != "+r);return a}function k1(e){var t=[];e.l+=4;for(var r=e.read_shift(4);r-- >0;)t.push(w1(e));return t}function T1(e){var t=[];e.l+=4;for(var r=e.read_shift(4);r-- >0;)t.push(e.read_shift(0,"lpp4"));return t}function E1(e){var t={};return e.read_shift(4),e.l+=4,t.id=e.read_shift(0,"lpp4"),t.name=e.read_shift(0,"lpp4"),t.R=gt(e,4),t.U=gt(e,4),t.W=gt(e,4),t}function S1(e){var t=E1(e);if(t.ename=e.read_shift(0,"8lpp4"),t.blksz=e.read_shift(4),t.cmode=e.read_shift(4),e.read_shift(4)!=4)throw new Error("Bad !Primary record");return t}function Vf(e,t){var r=e.l+t,a={};a.Flags=e.read_shift(4)&63,e.l+=4,a.AlgID=e.read_shift(4);var n=!1;switch(a.AlgID){case 26126:case 26127:case 26128:n=a.Flags==36;break;case 26625:n=a.Flags==4;break;case 0:n=a.Flags==16||a.Flags==4||a.Flags==36;break;default:throw"Unrecognized encryption algorithm: "+a.AlgID}if(!n)throw new Error("Encryption Flags/AlgID mismatch");return a.AlgIDHash=e.read_shift(4),a.KeySize=e.read_shift(4),a.ProviderType=e.read_shift(4),e.l+=8,a.CSPName=e.read_shift(r-e.l>>1,"utf16le"),e.l=r,a}function Xf(e,t){var r={},a=e.l+t;return e.l+=4,r.Salt=e.slice(e.l,e.l+16),e.l+=16,r.Verifier=e.slice(e.l,e.l+16),e.l+=16,e.read_shift(4),r.VerifierHash=e.slice(e.l,a),e.l=a,r}function F1(e){var t=gt(e);switch(t.Minor){case 2:return[t.Minor,y1(e,t)];case 3:return[t.Minor,A1(e,t)];case 4:return[t.Minor,C1(e,t)]}throw new Error("ECMA-376 Encrypted file unrecognized Version: "+t.Minor)}function y1(e){var t=e.read_shift(4);if((t&63)!=36)throw new Error("EncryptionInfo mismatch");var r=e.read_shift(4),a=Vf(e,r),n=Xf(e,e.length-e.l);return{t:"Std",h:a,v:n}}function A1(){throw new Error("File is password-protected: ECMA-376 Extensible")}function C1(e){var t=["saltSize","blockSize","keyBits","hashSize","cipherAlgorithm","cipherChaining","hashAlgorithm","saltValue"];e.l+=4;var r=e.read_shift(e.length-e.l,"utf8"),a={};return r.replace(Tr,function(i){var s=ge(i);switch(ut(s[0])){case"<?xml":break;case"<encryption":case"</encryption>":break;case"<keyData":t.forEach(function(f){a[f]=s[f]});break;case"<dataIntegrity":a.encryptedHmacKey=s.encryptedHmacKey,a.encryptedHmacValue=s.encryptedHmacValue;break;case"<keyEncryptors>":case"<keyEncryptors":a.encs=[];break;case"</keyEncryptors>":break;case"<keyEncryptor":a.uri=s.uri;break;case"</keyEncryptor>":break;case"<encryptedKey":a.encs.push(s);break;default:throw s[0]}}),a}function D1(e,t){var r={},a=r.EncryptionVersionInfo=gt(e,4);if(t-=4,a.Minor!=2)throw new Error("unrecognized minor version code: "+a.Minor);if(a.Major>4||a.Major<2)throw new Error("unrecognized major version code: "+a.Major);r.Flags=e.read_shift(4),t-=4;var n=e.read_shift(4);return t-=4,r.EncryptionHeader=Vf(e,n),t-=n,r.EncryptionVerifier=Xf(e,t),r}function I1(e){var t={},r=t.EncryptionVersionInfo=gt(e,4);if(r.Major!=1||r.Minor!=1)throw"unrecognized version code "+r.Major+" : "+r.Minor;return t.Salt=e.read_shift(16),t.EncryptedVerifier=e.read_shift(16),t.EncryptedVerifierHash=e.read_shift(16),t}function Y0(e){var t=0,r,a=Hf(e),n=a.length+1,i,s,f,c,o;for(r=It(n),r[0]=a.length,i=1;i!=n;++i)r[i]=a[i-1];for(i=n-1;i>=0;--i)s=r[i],f=t&16384?1:0,c=t<<1&32767,o=f|c,t=o^s;return t^52811}var Gf=function(){var e=[187,255,255,186,255,255,185,128,0,190,15,0,191,15,0],t=[57840,7439,52380,33984,4364,3600,61902,12606,6258,57657,54287,34041,10252,43370,20163],r=[44796,19929,39858,10053,20106,40212,10761,31585,63170,64933,60267,50935,40399,11199,17763,35526,1453,2906,5812,11624,23248,885,1770,3540,7080,14160,28320,56640,55369,41139,20807,41614,21821,43642,17621,28485,56970,44341,19019,38038,14605,29210,60195,50791,40175,10751,21502,43004,24537,18387,36774,3949,7898,15796,31592,63184,47201,24803,49606,37805,14203,28406,56812,17824,35648,1697,3394,6788,13576,27152,43601,17539,35078,557,1114,2228,4456,30388,60776,51953,34243,7079,14158,28316,14128,28256,56512,43425,17251,34502,7597,13105,26210,52420,35241,883,1766,3532,4129,8258,16516,33032,4657,9314,18628],a=function(s){return(s/2|s*128)&255},n=function(s,f){return a(s^f)},i=function(s){for(var f=t[s.length-1],c=104,o=s.length-1;o>=0;--o)for(var l=s[o],h=0;h!=7;++h)l&64&&(f^=r[c]),l*=2,--c;return f};return function(s){for(var f=Hf(s),c=i(f),o=f.length,l=It(16),h=0;h!=16;++h)l[h]=0;var x,d,v;for((o&1)===1&&(x=c>>8,l[o]=n(e[0],x),--o,x=c&255,d=f[f.length-1],l[o]=n(d,x));o>0;)--o,x=c>>8,l[o]=n(f[o],x),--o,x=c&255,l[o]=n(f[o],x);for(o=15,v=15-f.length;v>0;)x=c>>8,l[o]=n(e[v],x),--o,--v,x=c&255,l[o]=n(f[o],x),--o,--v;return l}}(),O1=function(e,t,r,a,n){n||(n=t),a||(a=Gf(e));var i,s;for(i=0;i!=t.length;++i)s=t[i],s^=a[r],s=(s>>5|s<<3)&255,n[i]=s,++r;return[n,r,a]},N1=function(e){var t=0,r=Gf(e);return function(a){var n=O1("",a,t,r);return t=n[1],n[0]}};function R1(e,t,r,a){var n={key:ar(e),verificationBytes:ar(e)};return r.password&&(n.verifier=Y0(r.password)),a.valid=n.verificationBytes===n.verifier,a.valid&&(a.insitu=N1(r.password)),n}function b1(e,t,r){var a=r||{};return a.Info=e.read_shift(2),e.l-=2,a.Info===1?a.Data=I1(e,t):a.Data=D1(e,t),a}function P1(e,t,r){var a={Type:r.biff>=8?e.read_shift(2):0};return a.Type?b1(e,t-2,a):R1(e,r.biff>=8?t:t-2,r,a),a}var zf=function(){function e(n,i){switch(i.type){case"base64":return t(Br(n),i);case"binary":return t(n,i);case"buffer":return t(Se&&Buffer.isBuffer(n)?n.toString("binary"):bt(n),i);case"array":return t($t(n),i)}throw new Error("Unrecognized type "+i.type)}function t(n,i){var s=i||{},f=s.dense?[]:{},c=n.match(/\\\\trowd.*?\\\\row\\b/g);if(!c.length)throw new Error("RTF missing table");var o={s:{c:0,r:0},e:{c:0,r:c.length-1}};return c.forEach(function(l,h){Array.isArray(f)&&(f[h]=[]);for(var x=/\\\\\\w+\\b/g,d=0,v,u=-1;v=x.exec(l);){switch(v[0]){case"\\\\cell":var m=l.slice(d,x.lastIndex-v[0].length);if(m[0]==" "&&(m=m.slice(1)),++u,m.length){var w={v:m,t:"s"};Array.isArray(f)?f[h][u]=w:f[pe({r:h,c:u})]=w}break}d=x.lastIndex}u>o.e.c&&(o.e.c=u)}),f["!ref"]=ke(o),f}function r(n,i){return Pt(e(n,i),i)}function a(n){for(var i=["{\\\\rtf1\\\\ansi"],s=De(n["!ref"]),f,c=Array.isArray(n),o=s.s.r;o<=s.e.r;++o){i.push("\\\\trowd\\\\trautofit1");for(var l=s.s.c;l<=s.e.c;++l)i.push("\\\\cellx"+(l+1));for(i.push("\\\\pard\\\\intbl"),l=s.s.c;l<=s.e.c;++l){var h=pe({r:o,c:l});f=c?(n[o]||[])[l]:n[h],!(!f||f.v==null&&(!f.f||f.F))&&(i.push(" "+(f.w||(lt(f),f.w))),i.push("\\\\cell"))}i.push("\\\\pard\\\\intbl\\\\row")}return i.join("")+"}"}return{to_workbook:r,to_sheet:e,from_sheet:a}}();function L1(e){var t=e.slice(e[0]==="#"?1:0).slice(0,6);return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]}function za(e){for(var t=0,r=1;t!=3;++t)r=r*256+(e[t]>255?255:e[t]<0?0:e[t]);return r.toString(16).toUpperCase().slice(1)}function B1(e){var t=e[0]/255,r=e[1]/255,a=e[2]/255,n=Math.max(t,r,a),i=Math.min(t,r,a),s=n-i;if(s===0)return[0,0,t];var f=0,c=0,o=n+i;switch(c=s/(o>1?2-o:o),n){case t:f=((r-a)/s+6)%6;break;case r:f=(a-t)/s+2;break;case a:f=(t-r)/s+4;break}return[f/6,c,o/2]}function M1(e){var t=e[0],r=e[1],a=e[2],n=r*2*(a<.5?a:1-a),i=a-n/2,s=[i,i,i],f=6*t,c;if(r!==0)switch(f|0){case 0:case 6:c=n*f,s[0]+=n,s[1]+=c;break;case 1:c=n*(2-f),s[0]+=c,s[1]+=n;break;case 2:c=n*(f-2),s[1]+=n,s[2]+=c;break;case 3:c=n*(4-f),s[1]+=c,s[2]+=n;break;case 4:c=n*(f-4),s[2]+=n,s[0]+=c;break;case 5:c=n*(6-f),s[2]+=c,s[0]+=n;break}for(var o=0;o!=3;++o)s[o]=Math.round(s[o]*255);return s}function On(e,t){if(t===0)return e;var r=B1(L1(e));return t<0?r[2]=r[2]*(1+t):r[2]=1-(1-r[2])*(1-t),za(M1(r))}var $f=6,U1=15,W1=1,pr=$f;function $a(e){return Math.floor((e+Math.round(128/pr)/256)*pr)}function ja(e){return Math.floor((e-5)/pr*100+.5)/100}function Nn(e){return Math.round((e*pr+5)/pr*256)/256}function r0(e){return Nn(ja($a(e)))}function J0(e){var t=Math.abs(e-r0(e)),r=pr;if(t>.005)for(pr=W1;pr<U1;++pr)Math.abs(e-r0(e))<=t&&(t=Math.abs(e-r0(e)),r=pr);pr=r}function Ot(e){e.width?(e.wpx=$a(e.width),e.wch=ja(e.wpx),e.MDW=pr):e.wpx?(e.wch=ja(e.wpx),e.width=Nn(e.wch),e.MDW=pr):typeof e.wch=="number"&&(e.width=Nn(e.wch),e.wpx=$a(e.width),e.MDW=pr),e.customWidth&&delete e.customWidth}var H1=96,jf=H1;function Ka(e){return e*96/jf}function ma(e){return e*jf/96}var V1={None:"none",Solid:"solid",Gray50:"mediumGray",Gray75:"darkGray",Gray25:"lightGray",HorzStripe:"darkHorizontal",VertStripe:"darkVertical",ReverseDiagStripe:"darkDown",DiagStripe:"darkUp",DiagCross:"darkGrid",ThickDiagCross:"darkTrellis",ThinHorzStripe:"lightHorizontal",ThinVertStripe:"lightVertical",ThinReverseDiagStripe:"lightDown",ThinHorzCross:"lightGrid"};function X1(e,t,r,a){t.Borders=[];var n={},i=!1;(e[0].match(Tr)||[]).forEach(function(s){var f=ge(s);switch(ut(f[0])){case"<borders":case"<borders>":case"</borders>":break;case"<border":case"<border>":case"<border/>":n={},f.diagonalUp&&(n.diagonalUp=He(f.diagonalUp)),f.diagonalDown&&(n.diagonalDown=He(f.diagonalDown)),t.Borders.push(n);break;case"</border>":break;case"<left/>":break;case"<left":case"<left>":break;case"</left>":break;case"<right/>":break;case"<right":case"<right>":break;case"</right>":break;case"<top/>":break;case"<top":case"<top>":break;case"</top>":break;case"<bottom/>":break;case"<bottom":case"<bottom>":break;case"</bottom>":break;case"<diagonal":case"<diagonal>":case"<diagonal/>":break;case"</diagonal>":break;case"<horizontal":case"<horizontal>":case"<horizontal/>":break;case"</horizontal>":break;case"<vertical":case"<vertical>":case"<vertical/>":break;case"</vertical>":break;case"<start":case"<start>":case"<start/>":break;case"</start>":break;case"<end":case"<end>":case"<end/>":break;case"</end>":break;case"<color":case"<color>":break;case"<color/>":case"</color>":break;case"<extLst":case"<extLst>":case"</extLst>":break;case"<ext":i=!0;break;case"</ext>":i=!1;break;default:if(a&&a.WTF&&!i)throw new Error("unrecognized "+f[0]+" in borders")}})}function G1(e,t,r,a){t.Fills=[];var n={},i=!1;(e[0].match(Tr)||[]).forEach(function(s){var f=ge(s);switch(ut(f[0])){case"<fills":case"<fills>":case"</fills>":break;case"<fill>":case"<fill":case"<fill/>":n={},t.Fills.push(n);break;case"</fill>":break;case"<gradientFill>":break;case"<gradientFill":case"</gradientFill>":t.Fills.push(n),n={};break;case"<patternFill":case"<patternFill>":f.patternType&&(n.patternType=f.patternType);break;case"<patternFill/>":case"</patternFill>":break;case"<bgColor":n.bgColor||(n.bgColor={}),f.indexed&&(n.bgColor.indexed=parseInt(f.indexed,10)),f.theme&&(n.bgColor.theme=parseInt(f.theme,10)),f.tint&&(n.bgColor.tint=parseFloat(f.tint)),f.rgb&&(n.bgColor.rgb=f.rgb.slice(-6));break;case"<bgColor/>":case"</bgColor>":break;case"<fgColor":n.fgColor||(n.fgColor={}),f.theme&&(n.fgColor.theme=parseInt(f.theme,10)),f.tint&&(n.fgColor.tint=parseFloat(f.tint)),f.rgb!=null&&(n.fgColor.rgb=f.rgb.slice(-6));break;case"<fgColor/>":case"</fgColor>":break;case"<stop":case"<stop/>":break;case"</stop>":break;case"<color":case"<color/>":break;case"</color>":break;case"<extLst":case"<extLst>":case"</extLst>":break;case"<ext":i=!0;break;case"</ext>":i=!1;break;default:if(a&&a.WTF&&!i)throw new Error("unrecognized "+f[0]+" in fills")}})}function z1(e,t,r,a){t.Fonts=[];var n={},i=!1;(e[0].match(Tr)||[]).forEach(function(s){var f=ge(s);switch(ut(f[0])){case"<fonts":case"<fonts>":case"</fonts>":break;case"<font":case"<font>":break;case"</font>":case"<font/>":t.Fonts.push(n),n={};break;case"<name":f.val&&(n.name=Me(f.val));break;case"<name/>":case"</name>":break;case"<b":n.bold=f.val?He(f.val):1;break;case"<b/>":n.bold=1;break;case"<i":n.italic=f.val?He(f.val):1;break;case"<i/>":n.italic=1;break;case"<u":switch(f.val){case"none":n.underline=0;break;case"single":n.underline=1;break;case"double":n.underline=2;break;case"singleAccounting":n.underline=33;break;case"doubleAccounting":n.underline=34;break}break;case"<u/>":n.underline=1;break;case"<strike":n.strike=f.val?He(f.val):1;break;case"<strike/>":n.strike=1;break;case"<outline":n.outline=f.val?He(f.val):1;break;case"<outline/>":n.outline=1;break;case"<shadow":n.shadow=f.val?He(f.val):1;break;case"<shadow/>":n.shadow=1;break;case"<condense":n.condense=f.val?He(f.val):1;break;case"<condense/>":n.condense=1;break;case"<extend":n.extend=f.val?He(f.val):1;break;case"<extend/>":n.extend=1;break;case"<sz":f.val&&(n.sz=+f.val);break;case"<sz/>":case"</sz>":break;case"<vertAlign":f.val&&(n.vertAlign=f.val);break;case"<vertAlign/>":case"</vertAlign>":break;case"<family":f.val&&(n.family=parseInt(f.val,10));break;case"<family/>":case"</family>":break;case"<scheme":f.val&&(n.scheme=f.val);break;case"<scheme/>":case"</scheme>":break;case"<charset":if(f.val=="1")break;f.codepage=T0[parseInt(f.val,10)];break;case"<color":if(n.color||(n.color={}),f.auto&&(n.color.auto=He(f.auto)),f.rgb)n.color.rgb=f.rgb.slice(-6);else if(f.indexed){n.color.index=parseInt(f.indexed,10);var c=Wt[n.color.index];n.color.index==81&&(c=Wt[1]),c||(c=Wt[1]),n.color.rgb=c[0].toString(16)+c[1].toString(16)+c[2].toString(16)}else f.theme&&(n.color.theme=parseInt(f.theme,10),f.tint&&(n.color.tint=parseFloat(f.tint)),f.theme&&r.themeElements&&r.themeElements.clrScheme&&(n.color.rgb=On(r.themeElements.clrScheme[n.color.theme].rgb,n.color.tint||0)));break;case"<color/>":case"</color>":break;case"<AlternateContent":i=!0;break;case"</AlternateContent>":i=!1;break;case"<extLst":case"<extLst>":case"</extLst>":break;case"<ext":i=!0;break;case"</ext>":i=!1;break;default:if(a&&a.WTF&&!i)throw new Error("unrecognized "+f[0]+" in fonts")}})}function $1(e,t,r){t.NumberFmt=[];for(var a=Ye(me),n=0;n<a.length;++n)t.NumberFmt[a[n]]=me[a[n]];var i=e[0].match(Tr);if(i)for(n=0;n<i.length;++n){var s=ge(i[n]);switch(ut(s[0])){case"<numFmts":case"</numFmts>":case"<numFmts/>":case"<numFmts>":break;case"<numFmt":{var f=Oe(Me(s.formatCode)),c=parseInt(s.numFmtId,10);if(t.NumberFmt[c]=f,c>0){if(c>392){for(c=392;c>60&&t.NumberFmt[c]!=null;--c);t.NumberFmt[c]=f}ot(f,c)}}break;case"</numFmt>":break;default:if(r.WTF)throw new Error("unrecognized "+s[0]+" in numFmts")}}}function j1(e){var t=["<numFmts>"];return[[5,8],[23,26],[41,44],[50,392]].forEach(function(r){for(var a=r[0];a<=r[1];++a)e[a]!=null&&(t[t.length]=te("numFmt",null,{numFmtId:a,formatCode:Be(e[a])}))}),t.length===1?"":(t[t.length]="</numFmts>",t[0]=te("numFmts",null,{count:t.length-2}).replace("/>",">"),t.join(""))}var pn=["numFmtId","fillId","fontId","borderId","xfId"],gn=["applyAlignment","applyBorder","applyFill","applyFont","applyNumberFormat","applyProtection","pivotButton","quotePrefix"];function K1(e,t,r){t.CellXf=[];var a,n=!1;(e[0].match(Tr)||[]).forEach(function(i){var s=ge(i),f=0;switch(ut(s[0])){case"<cellXfs":case"<cellXfs>":case"<cellXfs/>":case"</cellXfs>":break;case"<xf":case"<xf/>":for(a=s,delete a[0],f=0;f<pn.length;++f)a[pn[f]]&&(a[pn[f]]=parseInt(a[pn[f]],10));for(f=0;f<gn.length;++f)a[gn[f]]&&(a[gn[f]]=He(a[gn[f]]));if(t.NumberFmt&&a.numFmtId>392){for(f=392;f>60;--f)if(t.NumberFmt[a.numFmtId]==t.NumberFmt[f]){a.numFmtId=f;break}}t.CellXf.push(a);break;case"</xf>":break;case"<alignment":case"<alignment/>":var c={};s.vertical&&(c.vertical=s.vertical),s.horizontal&&(c.horizontal=s.horizontal),s.textRotation!=null&&(c.textRotation=s.textRotation),s.indent&&(c.indent=s.indent),s.wrapText&&(c.wrapText=He(s.wrapText)),a.alignment=c;break;case"</alignment>":break;case"<protection":break;case"</protection>":case"<protection/>":break;case"<AlternateContent":n=!0;break;case"</AlternateContent>":n=!1;break;case"<extLst":case"<extLst>":case"</extLst>":break;case"<ext":n=!0;break;case"</ext>":n=!1;break;default:if(r&&r.WTF&&!n)throw new Error("unrecognized "+s[0]+" in cellXfs")}})}function Y1(e){var t=[];return t[t.length]=te("cellXfs",null),e.forEach(function(r){t[t.length]=te("xf",null,r)}),t[t.length]="</cellXfs>",t.length===2?"":(t[0]=te("cellXfs",null,{count:t.length-2}).replace("/>",">"),t.join(""))}var J1=function(){var t=/<(?:\\w+:)?numFmts([^>]*)>[\\S\\s]*?<\\/(?:\\w+:)?numFmts>/,r=/<(?:\\w+:)?cellXfs([^>]*)>[\\S\\s]*?<\\/(?:\\w+:)?cellXfs>/,a=/<(?:\\w+:)?fills([^>]*)>[\\S\\s]*?<\\/(?:\\w+:)?fills>/,n=/<(?:\\w+:)?fonts([^>]*)>[\\S\\s]*?<\\/(?:\\w+:)?fonts>/,i=/<(?:\\w+:)?borders([^>]*)>[\\S\\s]*?<\\/(?:\\w+:)?borders>/;return function(f,c,o){var l={};if(!f)return l;f=f.replace(/<!--([\\s\\S]*?)-->/mg,"").replace(/<!DOCTYPE[^\\[]*\\[[^\\]]*\\]>/gm,"");var h;return(h=f.match(t))&&$1(h,l,o),(h=f.match(n))&&z1(h,l,c,o),(h=f.match(a))&&G1(h,l,c,o),(h=f.match(i))&&X1(h,l,c,o),(h=f.match(r))&&K1(h,l,o),l}}();function Kf(e,t){var r=[Qe,te("styleSheet",null,{xmlns:Zt[0],"xmlns:vt":ir.vt})],a;return e.SSF&&(a=j1(e.SSF))!=null&&(r[r.length]=a),r[r.length]='<fonts count="1"><font><sz val="12"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font></fonts>',r[r.length]='<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>',r[r.length]='<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>',r[r.length]='<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>',(a=Y1(t.cellXfs))&&(r[r.length]=a),r[r.length]='<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>',r[r.length]='<dxfs count="0"/>',r[r.length]='<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>',r.length>2&&(r[r.length]="</styleSheet>",r[1]=r[1].replace("/>",">")),r.join("")}function q1(e,t){var r=e.read_shift(2),a=wr(e,t-2);return[r,a]}function Z1(e,t,r){r||(r=G(6+4*t.length)),r.write_shift(2,e),lr(t,r);var a=r.length>r.l?r.slice(0,r.l):r;return r.l==null&&(r.l=r.length),a}function Q1(e,t,r){var a={};a.sz=e.read_shift(2)/20;var n=bl(e,2,r);n.fItalic&&(a.italic=1),n.fCondense&&(a.condense=1),n.fExtend&&(a.extend=1),n.fShadow&&(a.shadow=1),n.fOutline&&(a.outline=1),n.fStrikeout&&(a.strike=1);var i=e.read_shift(2);switch(i===700&&(a.bold=1),e.read_shift(2)){case 1:a.vertAlign="superscript";break;case 2:a.vertAlign="subscript";break}var s=e.read_shift(1);s!=0&&(a.underline=s);var f=e.read_shift(1);f>0&&(a.family=f);var c=e.read_shift(1);switch(c>0&&(a.charset=c),e.l++,a.color=Rl(e,8),e.read_shift(1)){case 1:a.scheme="major";break;case 2:a.scheme="minor";break}return a.name=wr(e,t-21),a}function ex(e,t){t||(t=G(25+4*32)),t.write_shift(2,e.sz*20),Pl(e,t),t.write_shift(2,e.bold?700:400);var r=0;e.vertAlign=="superscript"?r=1:e.vertAlign=="subscript"&&(r=2),t.write_shift(2,r),t.write_shift(1,e.underline||0),t.write_shift(1,e.family||0),t.write_shift(1,e.charset||0),t.write_shift(1,0),Cn(e.color,t);var a=0;return e.scheme=="major"&&(a=1),e.scheme=="minor"&&(a=2),t.write_shift(1,a),lr(e.name,t),t.length>t.l?t.slice(0,t.l):t}var rx=["none","solid","mediumGray","darkGray","lightGray","darkHorizontal","darkVertical","darkDown","darkUp","darkGrid","darkTrellis","lightHorizontal","lightVertical","lightDown","lightUp","lightGrid","lightTrellis","gray125","gray0625"],t0,tx=kr;function os(e,t){t||(t=G(4*3+8*7+16*1)),t0||(t0=Bn(rx));var r=t0[e.patternType];r==null&&(r=40),t.write_shift(4,r);var a=0;if(r!=40)for(Cn({auto:1},t),Cn({auto:1},t);a<12;++a)t.write_shift(4,0);else{for(;a<4;++a)t.write_shift(4,0);for(;a<12;++a)t.write_shift(4,0)}return t.length>t.l?t.slice(0,t.l):t}function ax(e,t){var r=e.l+t,a=e.read_shift(2),n=e.read_shift(2);return e.l=r,{ixfe:a,numFmtId:n}}function Yf(e,t,r){r||(r=G(16)),r.write_shift(2,t||0),r.write_shift(2,e.numFmtId||0),r.write_shift(2,0),r.write_shift(2,0),r.write_shift(2,0),r.write_shift(1,0),r.write_shift(1,0);var a=0;return r.write_shift(1,a),r.write_shift(1,0),r.write_shift(1,0),r.write_shift(1,0),r}function ya(e,t){return t||(t=G(10)),t.write_shift(1,0),t.write_shift(1,0),t.write_shift(4,0),t.write_shift(4,0),t}var nx=kr;function ix(e,t){return t||(t=G(51)),t.write_shift(1,0),ya(null,t),ya(null,t),ya(null,t),ya(null,t),ya(null,t),t.length>t.l?t.slice(0,t.l):t}function sx(e,t){return t||(t=G(12+4*10)),t.write_shift(4,e.xfId),t.write_shift(2,1),t.write_shift(1,+e.builtinId),t.write_shift(1,0),An(e.name||"",t),t.length>t.l?t.slice(0,t.l):t}function fx(e,t,r){var a=G(2052);return a.write_shift(4,e),An(t,a),An(r,a),a.length>a.l?a.slice(0,a.l):a}function cx(e,t,r){var a={};a.NumberFmt=[];for(var n in me)a.NumberFmt[n]=me[n];a.CellXf=[],a.Fonts=[];var i=[],s=!1;return wt(e,function(c,o,l){switch(l){case 44:a.NumberFmt[c[0]]=c[1],ot(c[1],c[0]);break;case 43:a.Fonts.push(c),c.color.theme!=null&&t&&t.themeElements&&t.themeElements.clrScheme&&(c.color.rgb=On(t.themeElements.clrScheme[c.color.theme].rgb,c.color.tint||0));break;case 1025:break;case 45:break;case 46:break;case 47:i[i.length-1]==617&&a.CellXf.push(c);break;case 48:case 507:case 572:case 475:break;case 1171:case 2102:case 1130:case 512:case 2095:case 3072:break;case 35:s=!0;break;case 36:s=!1;break;case 37:i.push(l),s=!0;break;case 38:i.pop(),s=!1;break;default:if(o.T>0)i.push(l);else if(o.T<0)i.pop();else if(!s||r.WTF&&i[i.length-1]!=37)throw new Error("Unexpected record 0x"+l.toString(16))}}),a}function ox(e,t){if(t){var r=0;[[5,8],[23,26],[41,44],[50,392]].forEach(function(a){for(var n=a[0];n<=a[1];++n)t[n]!=null&&++r}),r!=0&&(J(e,615,rt(r)),[[5,8],[23,26],[41,44],[50,392]].forEach(function(a){for(var n=a[0];n<=a[1];++n)t[n]!=null&&J(e,44,Z1(n,t[n]))}),J(e,616))}}function lx(e){var t=1;t!=0&&(J(e,611,rt(t)),J(e,43,ex({sz:12,color:{theme:1},name:"Calibri",family:2,scheme:"minor"})),J(e,612))}function ux(e){var t=2;t!=0&&(J(e,603,rt(t)),J(e,45,os({patternType:"none"})),J(e,45,os({patternType:"gray125"})),J(e,604))}function hx(e){var t=1;t!=0&&(J(e,613,rt(t)),J(e,46,ix({})),J(e,614))}function xx(e){var t=1;J(e,626,rt(t)),J(e,47,Yf({numFmtId:0,fontId:0,fillId:0,borderId:0},65535)),J(e,627)}function dx(e,t){J(e,617,rt(t.length)),t.forEach(function(r){J(e,47,Yf(r,0))}),J(e,618)}function vx(e){var t=1;J(e,619,rt(t)),J(e,48,sx({xfId:0,builtinId:0,name:"Normal"})),J(e,620)}function mx(e){var t=0;J(e,505,rt(t)),J(e,506)}function px(e){var t=0;J(e,508,fx(t,"TableStyleMedium9","PivotStyleMedium4")),J(e,509)}function gx(e,t){var r=Ir();return J(r,278),ox(r,e.SSF),lx(r,e),ux(r,e),hx(r,e),xx(r,e),dx(r,t.cellXfs),vx(r,e),mx(r,e),px(r,e),J(r,279),r.end()}var _x=["</a:lt1>","</a:dk1>","</a:lt2>","</a:dk2>","</a:accent1>","</a:accent2>","</a:accent3>","</a:accent4>","</a:accent5>","</a:accent6>","</a:hlink>","</a:folHlink>"];function wx(e,t,r){t.themeElements.clrScheme=[];var a={};(e[0].match(Tr)||[]).forEach(function(n){var i=ge(n);switch(i[0]){case"<a:clrScheme":case"</a:clrScheme>":break;case"<a:srgbClr":a.rgb=i.val;break;case"<a:sysClr":a.rgb=i.lastClr;break;case"<a:dk1>":case"</a:dk1>":case"<a:lt1>":case"</a:lt1>":case"<a:dk2>":case"</a:dk2>":case"<a:lt2>":case"</a:lt2>":case"<a:accent1>":case"</a:accent1>":case"<a:accent2>":case"</a:accent2>":case"<a:accent3>":case"</a:accent3>":case"<a:accent4>":case"</a:accent4>":case"<a:accent5>":case"</a:accent5>":case"<a:accent6>":case"</a:accent6>":case"<a:hlink>":case"</a:hlink>":case"<a:folHlink>":case"</a:folHlink>":i[0].charAt(1)==="/"?(t.themeElements.clrScheme[_x.indexOf(i[0])]=a,a={}):a.name=i[0].slice(3,i[0].length-1);break;default:if(r&&r.WTF)throw new Error("Unrecognized "+i[0]+" in clrScheme")}})}function kx(){}function Tx(){}var Ex=/<a:clrScheme([^>]*)>[\\s\\S]*<\\/a:clrScheme>/,Sx=/<a:fontScheme([^>]*)>[\\s\\S]*<\\/a:fontScheme>/,Fx=/<a:fmtScheme([^>]*)>[\\s\\S]*<\\/a:fmtScheme>/;function yx(e,t,r){t.themeElements={};var a;[["clrScheme",Ex,wx],["fontScheme",Sx,kx],["fmtScheme",Fx,Tx]].forEach(function(n){if(!(a=e.match(n[1])))throw new Error(n[0]+" not found in themeElements");n[2](a,t,r)})}var Ax=/<a:themeElements([^>]*)>[\\s\\S]*<\\/a:themeElements>/;function Jf(e,t){(!e||e.length===0)&&(e=q0());var r,a={};if(!(r=e.match(Ax)))throw new Error("themeElements not found in theme");return yx(r[0],a,t),a.raw=e,a}function q0(e,t){if(t&&t.themeXLSX)return t.themeXLSX;if(e&&typeof e.raw=="string")return e.raw;var r=[Qe];return r[r.length]='<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">',r[r.length]="<a:themeElements>",r[r.length]='<a:clrScheme name="Office">',r[r.length]='<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>',r[r.length]='<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>',r[r.length]='<a:dk2><a:srgbClr val="1F497D"/></a:dk2>',r[r.length]='<a:lt2><a:srgbClr val="EEECE1"/></a:lt2>',r[r.length]='<a:accent1><a:srgbClr val="4F81BD"/></a:accent1>',r[r.length]='<a:accent2><a:srgbClr val="C0504D"/></a:accent2>',r[r.length]='<a:accent3><a:srgbClr val="9BBB59"/></a:accent3>',r[r.length]='<a:accent4><a:srgbClr val="8064A2"/></a:accent4>',r[r.length]='<a:accent5><a:srgbClr val="4BACC6"/></a:accent5>',r[r.length]='<a:accent6><a:srgbClr val="F79646"/></a:accent6>',r[r.length]='<a:hlink><a:srgbClr val="0000FF"/></a:hlink>',r[r.length]='<a:folHlink><a:srgbClr val="800080"/></a:folHlink>',r[r.length]="</a:clrScheme>",r[r.length]='<a:fontScheme name="Office">',r[r.length]="<a:majorFont>",r[r.length]='<a:latin typeface="Cambria"/>',r[r.length]='<a:ea typeface=""/>',r[r.length]='<a:cs typeface=""/>',r[r.length]='<a:font script="Jpan" typeface="\\uFF2D\\uFF33 \\uFF30\\u30B4\\u30B7\\u30C3\\u30AF"/>',r[r.length]='<a:font script="Hang" typeface="\\uB9D1\\uC740 \\uACE0\\uB515"/>',r[r.length]='<a:font script="Hans" typeface="\\u5B8B\\u4F53"/>',r[r.length]='<a:font script="Hant" typeface="\\u65B0\\u7D30\\u660E\\u9AD4"/>',r[r.length]='<a:font script="Arab" typeface="Times New Roman"/>',r[r.length]='<a:font script="Hebr" typeface="Times New Roman"/>',r[r.length]='<a:font script="Thai" typeface="Tahoma"/>',r[r.length]='<a:font script="Ethi" typeface="Nyala"/>',r[r.length]='<a:font script="Beng" typeface="Vrinda"/>',r[r.length]='<a:font script="Gujr" typeface="Shruti"/>',r[r.length]='<a:font script="Khmr" typeface="MoolBoran"/>',r[r.length]='<a:font script="Knda" typeface="Tunga"/>',r[r.length]='<a:font script="Guru" typeface="Raavi"/>',r[r.length]='<a:font script="Cans" typeface="Euphemia"/>',r[r.length]='<a:font script="Cher" typeface="Plantagenet Cherokee"/>',r[r.length]='<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>',r[r.length]='<a:font script="Tibt" typeface="Microsoft Himalaya"/>',r[r.length]='<a:font script="Thaa" typeface="MV Boli"/>',r[r.length]='<a:font script="Deva" typeface="Mangal"/>',r[r.length]='<a:font script="Telu" typeface="Gautami"/>',r[r.length]='<a:font script="Taml" typeface="Latha"/>',r[r.length]='<a:font script="Syrc" typeface="Estrangelo Edessa"/>',r[r.length]='<a:font script="Orya" typeface="Kalinga"/>',r[r.length]='<a:font script="Mlym" typeface="Kartika"/>',r[r.length]='<a:font script="Laoo" typeface="DokChampa"/>',r[r.length]='<a:font script="Sinh" typeface="Iskoola Pota"/>',r[r.length]='<a:font script="Mong" typeface="Mongolian Baiti"/>',r[r.length]='<a:font script="Viet" typeface="Times New Roman"/>',r[r.length]='<a:font script="Uigh" typeface="Microsoft Uighur"/>',r[r.length]='<a:font script="Geor" typeface="Sylfaen"/>',r[r.length]="</a:majorFont>",r[r.length]="<a:minorFont>",r[r.length]='<a:latin typeface="Calibri"/>',r[r.length]='<a:ea typeface=""/>',r[r.length]='<a:cs typeface=""/>',r[r.length]='<a:font script="Jpan" typeface="\\uFF2D\\uFF33 \\uFF30\\u30B4\\u30B7\\u30C3\\u30AF"/>',r[r.length]='<a:font script="Hang" typeface="\\uB9D1\\uC740 \\uACE0\\uB515"/>',r[r.length]='<a:font script="Hans" typeface="\\u5B8B\\u4F53"/>',r[r.length]='<a:font script="Hant" typeface="\\u65B0\\u7D30\\u660E\\u9AD4"/>',r[r.length]='<a:font script="Arab" typeface="Arial"/>',r[r.length]='<a:font script="Hebr" typeface="Arial"/>',r[r.length]='<a:font script="Thai" typeface="Tahoma"/>',r[r.length]='<a:font script="Ethi" typeface="Nyala"/>',r[r.length]='<a:font script="Beng" typeface="Vrinda"/>',r[r.length]='<a:font script="Gujr" typeface="Shruti"/>',r[r.length]='<a:font script="Khmr" typeface="DaunPenh"/>',r[r.length]='<a:font script="Knda" typeface="Tunga"/>',r[r.length]='<a:font script="Guru" typeface="Raavi"/>',r[r.length]='<a:font script="Cans" typeface="Euphemia"/>',r[r.length]='<a:font script="Cher" typeface="Plantagenet Cherokee"/>',r[r.length]='<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>',r[r.length]='<a:font script="Tibt" typeface="Microsoft Himalaya"/>',r[r.length]='<a:font script="Thaa" typeface="MV Boli"/>',r[r.length]='<a:font script="Deva" typeface="Mangal"/>',r[r.length]='<a:font script="Telu" typeface="Gautami"/>',r[r.length]='<a:font script="Taml" typeface="Latha"/>',r[r.length]='<a:font script="Syrc" typeface="Estrangelo Edessa"/>',r[r.length]='<a:font script="Orya" typeface="Kalinga"/>',r[r.length]='<a:font script="Mlym" typeface="Kartika"/>',r[r.length]='<a:font script="Laoo" typeface="DokChampa"/>',r[r.length]='<a:font script="Sinh" typeface="Iskoola Pota"/>',r[r.length]='<a:font script="Mong" typeface="Mongolian Baiti"/>',r[r.length]='<a:font script="Viet" typeface="Arial"/>',r[r.length]='<a:font script="Uigh" typeface="Microsoft Uighur"/>',r[r.length]='<a:font script="Geor" typeface="Sylfaen"/>',r[r.length]="</a:minorFont>",r[r.length]="</a:fontScheme>",r[r.length]='<a:fmtScheme name="Office">',r[r.length]="<a:fillStyleLst>",r[r.length]='<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>',r[r.length]='<a:gradFill rotWithShape="1">',r[r.length]="<a:gsLst>",r[r.length]='<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="50000"/><a:satMod val="300000"/></a:schemeClr></a:gs>',r[r.length]='<a:gs pos="35000"><a:schemeClr val="phClr"><a:tint val="37000"/><a:satMod val="300000"/></a:schemeClr></a:gs>',r[r.length]='<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="15000"/><a:satMod val="350000"/></a:schemeClr></a:gs>',r[r.length]="</a:gsLst>",r[r.length]='<a:lin ang="16200000" scaled="1"/>',r[r.length]="</a:gradFill>",r[r.length]='<a:gradFill rotWithShape="1">',r[r.length]="<a:gsLst>",r[r.length]='<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="100000"/><a:shade val="100000"/><a:satMod val="130000"/></a:schemeClr></a:gs>',r[r.length]='<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="50000"/><a:shade val="100000"/><a:satMod val="350000"/></a:schemeClr></a:gs>',r[r.length]="</a:gsLst>",r[r.length]='<a:lin ang="16200000" scaled="0"/>',r[r.length]="</a:gradFill>",r[r.length]="</a:fillStyleLst>",r[r.length]="<a:lnStyleLst>",r[r.length]='<a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"><a:shade val="95000"/><a:satMod val="105000"/></a:schemeClr></a:solidFill><a:prstDash val="solid"/></a:ln>',r[r.length]='<a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>',r[r.length]='<a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>',r[r.length]="</a:lnStyleLst>",r[r.length]="<a:effectStyleLst>",r[r.length]="<a:effectStyle>",r[r.length]="<a:effectLst>",r[r.length]='<a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw>',r[r.length]="</a:effectLst>",r[r.length]="</a:effectStyle>",r[r.length]="<a:effectStyle>",r[r.length]="<a:effectLst>",r[r.length]='<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>',r[r.length]="</a:effectLst>",r[r.length]="</a:effectStyle>",r[r.length]="<a:effectStyle>",r[r.length]="<a:effectLst>",r[r.length]='<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>',r[r.length]="</a:effectLst>",r[r.length]='<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d>',r[r.length]='<a:sp3d><a:bevelT w="63500" h="25400"/></a:sp3d>',r[r.length]="</a:effectStyle>",r[r.length]="</a:effectStyleLst>",r[r.length]="<a:bgFillStyleLst>",r[r.length]='<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>',r[r.length]='<a:gradFill rotWithShape="1">',r[r.length]="<a:gsLst>",r[r.length]='<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/><a:satMod val="350000"/></a:schemeClr></a:gs>',r[r.length]='<a:gs pos="40000"><a:schemeClr val="phClr"><a:tint val="45000"/><a:shade val="99000"/><a:satMod val="350000"/></a:schemeClr></a:gs>',r[r.length]='<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="20000"/><a:satMod val="255000"/></a:schemeClr></a:gs>',r[r.length]="</a:gsLst>",r[r.length]='<a:path path="circle"><a:fillToRect l="50000" t="-80000" r="50000" b="180000"/></a:path>',r[r.length]="</a:gradFill>",r[r.length]='<a:gradFill rotWithShape="1">',r[r.length]="<a:gsLst>",r[r.length]='<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="80000"/><a:satMod val="300000"/></a:schemeClr></a:gs>',r[r.length]='<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="30000"/><a:satMod val="200000"/></a:schemeClr></a:gs>',r[r.length]="</a:gsLst>",r[r.length]='<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>',r[r.length]="</a:gradFill>",r[r.length]="</a:bgFillStyleLst>",r[r.length]="</a:fmtScheme>",r[r.length]="</a:themeElements>",r[r.length]="<a:objectDefaults>",r[r.length]="<a:spDef>",r[r.length]='<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="1"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="3"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="2"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></a:style>',r[r.length]="</a:spDef>",r[r.length]="<a:lnDef>",r[r.length]='<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="2"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="1"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></a:style>',r[r.length]="</a:lnDef>",r[r.length]="</a:objectDefaults>",r[r.length]="<a:extraClrSchemeLst/>",r[r.length]="</a:theme>",r.join("")}function Cx(e,t,r){var a=e.l+t,n=e.read_shift(4);if(n!==124226){if(!r.cellStyles){e.l=a;return}var i=e.slice(e.l);e.l=a;var s;try{s=zs(i,{type:"array"})}catch{return}var f=Pr(s,"theme/theme/theme1.xml",!0);if(f)return Jf(f,r)}}function Dx(e){return e.read_shift(4)}function Ix(e){var t={};switch(t.xclrType=e.read_shift(2),t.nTintShade=e.read_shift(2),t.xclrType){case 0:e.l+=4;break;case 1:t.xclrValue=Ox(e,4);break;case 2:t.xclrValue=Df(e,4);break;case 3:t.xclrValue=Dx(e,4);break;case 4:e.l+=4;break}return e.l+=8,t}function Ox(e,t){return kr(e,t)}function Nx(e,t){return kr(e,t)}function Rx(e){var t=e.read_shift(2),r=e.read_shift(2)-4,a=[t];switch(t){case 4:case 5:case 7:case 8:case 9:case 10:case 11:case 13:a[1]=Ix(e,r);break;case 6:a[1]=Nx(e,r);break;case 14:case 15:a[1]=e.read_shift(r===1?1:2);break;default:throw new Error("Unrecognized ExtProp type: "+t+" "+r)}return a}function bx(e,t){var r=e.l+t;e.l+=2;var a=e.read_shift(2);e.l+=2;for(var n=e.read_shift(2),i=[];n-- >0;)i.push(Rx(e,r-e.l));return{ixfe:a,ext:i}}function Px(e,t){t.forEach(function(r){switch(r[0]){case 4:break;case 5:break;case 6:break;case 7:break;case 8:break;case 9:break;case 10:break;case 11:break;case 13:break;case 14:break;case 15:break}})}function Lx(e,t){return{flags:e.read_shift(4),version:e.read_shift(4),name:wr(e,t-8)}}function Bx(e){var t=G(12+2*e.name.length);return t.write_shift(4,e.flags),t.write_shift(4,e.version),lr(e.name,t),t.slice(0,t.l)}function Mx(e){for(var t=[],r=e.read_shift(4);r-- >0;)t.push([e.read_shift(4),e.read_shift(4)]);return t}function Ux(e){var t=G(4+8*e.length);t.write_shift(4,e.length);for(var r=0;r<e.length;++r)t.write_shift(4,e[r][0]),t.write_shift(4,e[r][1]);return t}function Wx(e,t){var r=G(8+2*t.length);return r.write_shift(4,e),lr(t,r),r.slice(0,r.l)}function Hx(e){return e.l+=4,e.read_shift(4)!=0}function Vx(e,t){var r=G(8);return r.write_shift(4,e),r.write_shift(4,t?1:0),r}function Xx(e,t,r){var a={Types:[],Cell:[],Value:[]},n=r||{},i=[],s=!1,f=2;return wt(e,function(c,o,l){switch(l){case 335:a.Types.push({name:c.name});break;case 51:c.forEach(function(h){f==1?a.Cell.push({type:a.Types[h[0]-1].name,index:h[1]}):f==0&&a.Value.push({type:a.Types[h[0]-1].name,index:h[1]})});break;case 337:f=c?1:0;break;case 338:f=2;break;case 35:i.push(l),s=!0;break;case 36:i.pop(),s=!1;break;default:if(!o.T){if(!s||n.WTF&&i[i.length-1]!=35)throw new Error("Unexpected record 0x"+l.toString(16))}}}),a}function Gx(){var e=Ir();return J(e,332),J(e,334,rt(1)),J(e,335,Bx({name:"XLDAPR",version:12e4,flags:3496657072})),J(e,336),J(e,339,Wx(1,"XLDAPR")),J(e,52),J(e,35,rt(514)),J(e,4096,rt(0)),J(e,4097,$r(1)),J(e,36),J(e,53),J(e,340),J(e,337,Vx(1,!0)),J(e,51,Ux([[1,0]])),J(e,338),J(e,333),e.end()}function zx(e,t,r){var a={Types:[],Cell:[],Value:[]};if(!e)return a;var n=!1,i=2,s;return e.replace(Tr,function(f){var c=ge(f);switch(ut(c[0])){case"<?xml":break;case"<metadata":case"</metadata>":break;case"<metadataTypes":case"</metadataTypes>":break;case"<metadataType":a.Types.push({name:c.name});break;case"</metadataType>":break;case"<futureMetadata":for(var o=0;o<a.Types.length;++o)a.Types[o].name==c.name&&(s=a.Types[o]);break;case"</futureMetadata>":break;case"<bk>":break;case"</bk>":break;case"<rc":i==1?a.Cell.push({type:a.Types[c.t-1].name,index:+c.v}):i==0&&a.Value.push({type:a.Types[c.t-1].name,index:+c.v});break;case"</rc>":break;case"<cellMetadata":i=1;break;case"</cellMetadata>":i=2;break;case"<valueMetadata":i=0;break;case"</valueMetadata>":i=2;break;case"<extLst":case"<extLst>":case"</extLst>":case"<extLst/>":break;case"<ext":n=!0;break;case"</ext>":n=!1;break;case"<rvb":if(!s)break;s.offsets||(s.offsets=[]),s.offsets.push(+c.i);break;default:if(!n&&r.WTF)throw new Error("unrecognized "+c[0]+" in metadata")}return f}),a}function qf(){var e=[Qe];return e.push(\`<metadata xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:xlrd="http://schemas.microsoft.com/office/spreadsheetml/2017/richdata" xmlns:xda="http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray">
  <metadataTypes count="1">
    <metadataType name="XLDAPR" minSupportedVersion="120000" copy="1" pasteAll="1" pasteValues="1" merge="1" splitFirst="1" rowColShift="1" clearFormats="1" clearComments="1" assign="1" coerce="1" cellMeta="1"/>
  </metadataTypes>
  <futureMetadata name="XLDAPR" count="1">
    <bk>
      <extLst>
        <ext uri="{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}">
          <xda:dynamicArrayProperties fDynamic="1" fCollapsed="0"/>
        </ext>
      </extLst>
    </bk>
  </futureMetadata>
  <cellMetadata count="1">
    <bk>
      <rc t="1" v="0"/>
    </bk>
  </cellMetadata>
</metadata>\`),e.join("")}function $x(e){var t=[];if(!e)return t;var r=1;return(e.match(Tr)||[]).forEach(function(a){var n=ge(a);switch(n[0]){case"<?xml":break;case"<calcChain":case"<calcChain>":case"</calcChain>":break;case"<c":delete n[0],n.i?r=n.i:n.i=r,t.push(n);break}}),t}function jx(e){var t={};t.i=e.read_shift(4);var r={};r.r=e.read_shift(4),r.c=e.read_shift(4),t.r=pe(r);var a=e.read_shift(1);return a&2&&(t.l="1"),a&8&&(t.a="1"),t}function Kx(e,t,r){var a=[],n=!1;return wt(e,function(s,f,c){switch(c){case 63:a.push(s);break;default:if(!f.T){if(!n||r.WTF)throw new Error("Unexpected record 0x"+c.toString(16))}}}),a}function Yx(e,t,r,a){if(!e)return e;var n=a||{},i=!1,s=!1;wt(e,function(c,o,l){if(!s)switch(l){case 359:case 363:case 364:case 366:case 367:case 368:case 369:case 370:case 371:case 472:case 577:case 578:case 579:case 580:case 581:case 582:case 583:case 584:case 585:case 586:case 587:break;case 35:i=!0;break;case 36:i=!1;break;default:if(!o.T){if(!i||n.WTF)throw new Error("Unexpected record 0x"+l.toString(16))}}},n)}function Jx(e,t){if(!e)return"??";var r=(e.match(/<c:chart [^>]*r:id="([^"]*)"/)||["",""])[1];return t["!id"][r].Target}var oa=1024;function Zf(e,t){for(var r=[21600,21600],a=["m0,0l0",r[1],r[0],r[1],r[0],"0xe"].join(","),n=[te("xml",null,{"xmlns:v":Rr.v,"xmlns:o":Rr.o,"xmlns:x":Rr.x,"xmlns:mv":Rr.mv}).replace(/\\/>/,">"),te("o:shapelayout",te("o:idmap",null,{"v:ext":"edit",data:e}),{"v:ext":"edit"}),te("v:shapetype",[te("v:stroke",null,{joinstyle:"miter"}),te("v:path",null,{gradientshapeok:"t","o:connecttype":"rect"})].join(""),{id:"_x0000_t202","o:spt":202,coordsize:r.join(","),path:a})];oa<e*1e3;)oa+=1e3;return t.forEach(function(i){var s=Ge(i[0]),f={color2:"#BEFF82",type:"gradient"};f.type=="gradient"&&(f.angle="-180");var c=f.type=="gradient"?te("o:fill",null,{type:"gradientUnscaled","v:ext":"view"}):null,o=te("v:fill",c,f),l={on:"t",obscured:"t"};++oa,n=n.concat(["<v:shape"+Va({id:"_x0000_s"+oa,type:"#_x0000_t202",style:"position:absolute; margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:10"+(i[1].hidden?";visibility:hidden":""),fillcolor:"#ECFAD4",strokecolor:"#edeaa1"})+">",o,te("v:shadow",null,l),te("v:path",null,{"o:connecttype":"none"}),'<v:textbox><div style="text-align:left"></div></v:textbox>','<x:ClientData ObjectType="Note">',"<x:MoveWithCells/>","<x:SizeWithCells/>",xr("x:Anchor",[s.c+1,0,s.r+1,0,s.c+3,20,s.r+5,20].join(",")),xr("x:AutoFill","False"),xr("x:Row",String(s.r)),xr("x:Column",String(s.c)),i[1].hidden?"":"<x:Visible/>","</x:ClientData>","</v:shape>"])}),n.push("</xml>"),n.join("")}function ls(e,t,r,a){var n=Array.isArray(e),i;t.forEach(function(s){var f=Ge(s.ref);if(n?(e[f.r]||(e[f.r]=[]),i=e[f.r][f.c]):i=e[s.ref],!i){i={t:"z"},n?e[f.r][f.c]=i:e[s.ref]=i;var c=De(e["!ref"]||"BDWGO1000001:A1");c.s.r>f.r&&(c.s.r=f.r),c.e.r<f.r&&(c.e.r=f.r),c.s.c>f.c&&(c.s.c=f.c),c.e.c<f.c&&(c.e.c=f.c);var o=ke(c);o!==e["!ref"]&&(e["!ref"]=o)}i.c||(i.c=[]);var l={a:s.author,t:s.t,r:s.r,T:r};s.h&&(l.h=s.h);for(var h=i.c.length-1;h>=0;--h){if(!r&&i.c[h].T)return;r&&!i.c[h].T&&i.c.splice(h,1)}if(r&&a){for(h=0;h<a.length;++h)if(l.a==a[h].id){l.a=a[h].name||l.a;break}}i.c.push(l)})}function qx(e,t){if(e.match(/<(?:\\w+:)?comments *\\/>/))return[];var r=[],a=[],n=e.match(/<(?:\\w+:)?authors>([\\s\\S]*)<\\/(?:\\w+:)?authors>/);n&&n[1]&&n[1].split(/<\\/\\w*:?author>/).forEach(function(s){if(!(s===""||s.trim()==="")){var f=s.match(/<(?:\\w+:)?author[^>]*>(.*)/);f&&r.push(f[1])}});var i=e.match(/<(?:\\w+:)?commentList>([\\s\\S]*)<\\/(?:\\w+:)?commentList>/);return i&&i[1]&&i[1].split(/<\\/\\w*:?comment>/).forEach(function(s){if(!(s===""||s.trim()==="")){var f=s.match(/<(?:\\w+:)?comment[^>]*>/);if(f){var c=ge(f[0]),o={author:c.authorId&&r[c.authorId]||"sheetjsghost",ref:c.ref,guid:c.guid},l=Ge(c.ref);if(!(t.sheetRows&&t.sheetRows<=l.r)){var h=s.match(/<(?:\\w+:)?text>([\\s\\S]*)<\\/(?:\\w+:)?text>/),x=!!h&&!!h[1]&&K0(h[1])||{r:"",t:"",h:""};o.r=x.r,x.r=="<t></t>"&&(x.t=x.h=""),o.t=(x.t||"").replace(/\\r\\n/g,\`
\`).replace(/\\r/g,\`
\`),t.cellHTML&&(o.h=x.h),a.push(o)}}}}),a}function Qf(e){var t=[Qe,te("comments",null,{xmlns:Zt[0]})],r=[];return t.push("<authors>"),e.forEach(function(a){a[1].forEach(function(n){var i=Be(n.a);r.indexOf(i)==-1&&(r.push(i),t.push("<author>"+i+"</author>")),n.T&&n.ID&&r.indexOf("tc="+n.ID)==-1&&(r.push("tc="+n.ID),t.push("<author>tc="+n.ID+"</author>"))})}),r.length==0&&(r.push("SheetJ5"),t.push("<author>SheetJ5</author>")),t.push("</authors>"),t.push("<commentList>"),e.forEach(function(a){var n=0,i=[];if(a[1][0]&&a[1][0].T&&a[1][0].ID?n=r.indexOf("tc="+a[1][0].ID):a[1].forEach(function(c){c.a&&(n=r.indexOf(Be(c.a))),i.push(c.t||"")}),t.push('<comment ref="'+a[0]+'" authorId="'+n+'"><text>'),i.length<=1)t.push(xr("t",Be(i[0]||"")));else{for(var s=\`Comment:
    \`+i[0]+\`
\`,f=1;f<i.length;++f)s+=\`Reply:
    \`+i[f]+\`
\`;t.push(xr("t",Be(s)))}t.push("</text></comment>")}),t.push("</commentList>"),t.length>2&&(t[t.length]="</comments>",t[1]=t[1].replace("/>",">")),t.join("")}function Zx(e,t){var r=[],a=!1,n={},i=0;return e.replace(Tr,function(f,c){var o=ge(f);switch(ut(o[0])){case"<?xml":break;case"<ThreadedComments":break;case"</ThreadedComments>":break;case"<threadedComment":n={author:o.personId,guid:o.id,ref:o.ref,T:1};break;case"</threadedComment>":n.t!=null&&r.push(n);break;case"<text>":case"<text":i=c+f.length;break;case"</text>":n.t=e.slice(i,c).replace(/\\r\\n/g,\`
\`).replace(/\\r/g,\`
\`);break;case"<mentions":case"<mentions>":a=!0;break;case"</mentions>":a=!1;break;case"<extLst":case"<extLst>":case"</extLst>":case"<extLst/>":break;case"<ext":a=!0;break;case"</ext>":a=!1;break;default:if(!a&&t.WTF)throw new Error("unrecognized "+o[0]+" in threaded comments")}return f}),r}function Qx(e,t,r){var a=[Qe,te("ThreadedComments",null,{xmlns:ir.TCMNT}).replace(/[\\/]>/,">")];return e.forEach(function(n){var i="";(n[1]||[]).forEach(function(s,f){if(!s.T){delete s.ID;return}s.a&&t.indexOf(s.a)==-1&&t.push(s.a);var c={ref:n[0],id:"{54EE7951-7262-4200-6969-"+("000000000000"+r.tcid++).slice(-12)+"}"};f==0?i=c.id:c.parentId=i,s.ID=c.id,s.a&&(c.personId="{54EE7950-7262-4200-6969-"+("000000000000"+t.indexOf(s.a)).slice(-12)+"}"),a.push(te("threadedComment",xr("text",s.t||""),c))})}),a.push("</ThreadedComments>"),a.join("")}function ed(e,t){var r=[],a=!1;return e.replace(Tr,function(i){var s=ge(i);switch(ut(s[0])){case"<?xml":break;case"<personList":break;case"</personList>":break;case"<person":r.push({name:s.displayname,id:s.id});break;case"</person>":break;case"<extLst":case"<extLst>":case"</extLst>":case"<extLst/>":break;case"<ext":a=!0;break;case"</ext>":a=!1;break;default:if(!a&&t.WTF)throw new Error("unrecognized "+s[0]+" in threaded comments")}return i}),r}function rd(e){var t=[Qe,te("personList",null,{xmlns:ir.TCMNT,"xmlns:x":Zt[0]}).replace(/[\\/]>/,">")];return e.forEach(function(r,a){t.push(te("person",null,{displayName:r,id:"{54EE7950-7262-4200-6969-"+("000000000000"+a).slice(-12)+"}",userId:r,providerId:"None"}))}),t.push("</personList>"),t.join("")}function td(e){var t={};t.iauthor=e.read_shift(4);var r=ta(e,16);return t.rfx=r.s,t.ref=pe(r.s),e.l+=16,t}function ad(e,t){return t==null&&(t=G(36)),t.write_shift(4,e[1].iauthor),wa(e[0],t),t.write_shift(4,0),t.write_shift(4,0),t.write_shift(4,0),t.write_shift(4,0),t}var nd=wr;function id(e){return lr(e.slice(0,54))}function sd(e,t){var r=[],a=[],n={},i=!1;return wt(e,function(f,c,o){switch(o){case 632:a.push(f);break;case 635:n=f;break;case 637:n.t=f.t,n.h=f.h,n.r=f.r;break;case 636:if(n.author=a[n.iauthor],delete n.iauthor,t.sheetRows&&n.rfx&&t.sheetRows<=n.rfx.r)break;n.t||(n.t=""),delete n.rfx,r.push(n);break;case 3072:break;case 35:i=!0;break;case 36:i=!1;break;case 37:break;case 38:break;default:if(!c.T){if(!i||t.WTF)throw new Error("Unexpected record 0x"+o.toString(16))}}}),r}function fd(e){var t=Ir(),r=[];return J(t,628),J(t,630),e.forEach(function(a){a[1].forEach(function(n){r.indexOf(n.a)>-1||(r.push(n.a.slice(0,54)),J(t,632,id(n.a)))})}),J(t,631),J(t,633),e.forEach(function(a){a[1].forEach(function(n){n.iauthor=r.indexOf(n.a);var i={s:Ge(a[0]),e:Ge(a[0])};J(t,635,ad([i,n])),n.t&&n.t.length>0&&J(t,637,Dl(n)),J(t,636),delete n.iauthor})}),J(t,634),J(t,629),t.end()}var cd="application/vnd.ms-office.vbaProject";function od(e){var t=ve.utils.cfb_new({root:"R"});return e.FullPaths.forEach(function(r,a){if(!(r.slice(-1)==="/"||!r.match(/_VBA_PROJECT_CUR/))){var n=r.replace(/^[^\\/]*/,"R").replace(/\\/_VBA_PROJECT_CUR\\u0000*/,"");ve.utils.cfb_add(t,n,e.FileIndex[a].content)}}),ve.write(t)}function ld(e,t){t.FullPaths.forEach(function(r,a){if(a!=0){var n=r.replace(/[^\\/]*[\\/]/,"/_VBA_PROJECT_CUR/");n.slice(-1)!=="/"&&ve.utils.cfb_add(e,n,t.FileIndex[a].content)}})}var ec=["xlsb","xlsm","xlam","biff8","xla"];function ud(){return{"!type":"dialog"}}function hd(){return{"!type":"dialog"}}function xd(){return{"!type":"macro"}}function dd(){return{"!type":"macro"}}var ha=function(){var e=/(^|[^A-Za-z_])R(\\[?-?\\d+\\]|[1-9]\\d*|)C(\\[?-?\\d+\\]|[1-9]\\d*|)(?![A-Za-z0-9_])/g,t={r:0,c:0};function r(a,n,i,s){var f=!1,c=!1;i.length==0?c=!0:i.charAt(0)=="["&&(c=!0,i=i.slice(1,-1)),s.length==0?f=!0:s.charAt(0)=="["&&(f=!0,s=s.slice(1,-1));var o=i.length>0?parseInt(i,10)|0:0,l=s.length>0?parseInt(s,10)|0:0;return f?l+=t.c:--l,c?o+=t.r:--o,n+(f?"":"$")+Ve(l)+(c?"":"$")+$e(o)}return function(n,i){return t=i,n.replace(e,r)}}(),Z0=/(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\\d{4}|104[0-7]\\d{3}|1048[0-4]\\d{2}|10485[0-6]\\d|104857[0-6]|[1-9]\\d{0,5})(?![_.\\(A-Za-z0-9])/g,Q0=function(){return function(t,r){return t.replace(Z0,function(a,n,i,s,f,c){var o=U0(s)-(i?0:r.c),l=M0(c)-(f?0:r.r),h=l==0?"":f?l+1:"["+l+"]",x=o==0?"":i?o+1:"["+o+"]";return n+"R"+h+"C"+x})}}();function rc(e,t){return e.replace(Z0,function(r,a,n,i,s,f){return a+(n=="$"?n+i:Ve(U0(i)+t.c))+(s=="$"?s+f:$e(M0(f)+t.r))})}function vd(e,t,r){var a=yr(t),n=a.s,i=Ge(r),s={r:i.r-n.r,c:i.c-n.c};return rc(e,s)}function md(e){return e.length!=1}function us(e){return e.replace(/_xlfn\\./g,"")}function rr(e){e.l+=1}function Nt(e,t){var r=e.read_shift(t==1?1:2);return[r&16383,r>>14&1,r>>15&1]}function tc(e,t,r){var a=2;if(r){if(r.biff>=2&&r.biff<=5)return ac(e,t,r);r.biff==12&&(a=4)}var n=e.read_shift(a),i=e.read_shift(a),s=Nt(e,2),f=Nt(e,2);return{s:{r:n,c:s[0],cRel:s[1],rRel:s[2]},e:{r:i,c:f[0],cRel:f[1],rRel:f[2]}}}function ac(e){var t=Nt(e,2),r=Nt(e,2),a=e.read_shift(1),n=e.read_shift(1);return{s:{r:t[0],c:a,cRel:t[1],rRel:t[2]},e:{r:r[0],c:n,cRel:r[1],rRel:r[2]}}}function pd(e,t,r){if(r.biff<8)return ac(e,t,r);var a=e.read_shift(r.biff==12?4:2),n=e.read_shift(r.biff==12?4:2),i=Nt(e,2),s=Nt(e,2);return{s:{r:a,c:i[0],cRel:i[1],rRel:i[2]},e:{r:n,c:s[0],cRel:s[1],rRel:s[2]}}}function nc(e,t,r){if(r&&r.biff>=2&&r.biff<=5)return gd(e,t,r);var a=e.read_shift(r&&r.biff==12?4:2),n=Nt(e,2);return{r:a,c:n[0],cRel:n[1],rRel:n[2]}}function gd(e){var t=Nt(e,2),r=e.read_shift(1);return{r:t[0],c:r,cRel:t[1],rRel:t[2]}}function _d(e){var t=e.read_shift(2),r=e.read_shift(2);return{r:t,c:r&255,fQuoted:!!(r&16384),cRel:r>>15,rRel:r>>15}}function wd(e,t,r){var a=r&&r.biff?r.biff:8;if(a>=2&&a<=5)return kd(e,t,r);var n=e.read_shift(a>=12?4:2),i=e.read_shift(2),s=(i&16384)>>14,f=(i&32768)>>15;if(i&=16383,f==1)for(;n>524287;)n-=1048576;if(s==1)for(;i>8191;)i=i-16384;return{r:n,c:i,cRel:s,rRel:f}}function kd(e){var t=e.read_shift(2),r=e.read_shift(1),a=(t&32768)>>15,n=(t&16384)>>14;return t&=16383,a==1&&t>=8192&&(t=t-16384),n==1&&r>=128&&(r=r-256),{r:t,c:r,cRel:n,rRel:a}}function Td(e,t,r){var a=(e[e.l++]&96)>>5,n=tc(e,r.biff>=2&&r.biff<=5?6:8,r);return[a,n]}function Ed(e,t,r){var a=(e[e.l++]&96)>>5,n=e.read_shift(2,"i"),i=8;if(r)switch(r.biff){case 5:e.l+=12,i=6;break;case 12:i=12;break}var s=tc(e,i,r);return[a,n,s]}function Sd(e,t,r){var a=(e[e.l++]&96)>>5;return e.l+=r&&r.biff>8?12:r.biff<8?6:8,[a]}function Fd(e,t,r){var a=(e[e.l++]&96)>>5,n=e.read_shift(2),i=8;if(r)switch(r.biff){case 5:e.l+=12,i=6;break;case 12:i=12;break}return e.l+=i,[a,n]}function yd(e,t,r){var a=(e[e.l++]&96)>>5,n=pd(e,t-1,r);return[a,n]}function Ad(e,t,r){var a=(e[e.l++]&96)>>5;return e.l+=r.biff==2?6:r.biff==12?14:7,[a]}function hs(e){var t=e[e.l+1]&1,r=1;return e.l+=4,[t,r]}function Cd(e,t,r){e.l+=2;for(var a=e.read_shift(r&&r.biff==2?1:2),n=[],i=0;i<=a;++i)n.push(e.read_shift(r&&r.biff==2?1:2));return n}function Dd(e,t,r){var a=e[e.l+1]&255?1:0;return e.l+=2,[a,e.read_shift(r&&r.biff==2?1:2)]}function Id(e,t,r){var a=e[e.l+1]&255?1:0;return e.l+=2,[a,e.read_shift(r&&r.biff==2?1:2)]}function Od(e){var t=e[e.l+1]&255?1:0;return e.l+=2,[t,e.read_shift(2)]}function Nd(e,t,r){var a=e[e.l+1]&255?1:0;return e.l+=r&&r.biff==2?3:4,[a]}function ic(e){var t=e.read_shift(1),r=e.read_shift(1);return[t,r]}function Rd(e){return e.read_shift(2),ic(e,2)}function bd(e){return e.read_shift(2),ic(e,2)}function Pd(e,t,r){var a=(e[e.l]&96)>>5;e.l+=1;var n=nc(e,0,r);return[a,n]}function Ld(e,t,r){var a=(e[e.l]&96)>>5;e.l+=1;var n=wd(e,0,r);return[a,n]}function Bd(e,t,r){var a=(e[e.l]&96)>>5;e.l+=1;var n=e.read_shift(2);r&&r.biff==5&&(e.l+=12);var i=nc(e,0,r);return[a,n,i]}function Md(e,t,r){var a=(e[e.l]&96)>>5;e.l+=1;var n=e.read_shift(r&&r.biff<=3?1:2);return[Hv[n],cc[n],a]}function Ud(e,t,r){var a=e[e.l++],n=e.read_shift(1),i=r&&r.biff<=3?[a==88?-1:0,e.read_shift(1)]:Wd(e);return[n,(i[0]===0?cc:Wv)[i[1]]]}function Wd(e){return[e[e.l+1]>>7,e.read_shift(2)&32767]}function Hd(e,t,r){e.l+=r&&r.biff==2?3:4}function Vd(e,t,r){if(e.l++,r&&r.biff==12)return[e.read_shift(4,"i"),0];var a=e.read_shift(2),n=e.read_shift(r&&r.biff==2?1:2);return[a,n]}function Xd(e){return e.l++,kt[e.read_shift(1)]}function Gd(e){return e.l++,e.read_shift(2)}function zd(e){return e.l++,e.read_shift(1)!==0}function $d(e){return e.l++,gr(e,8)}function jd(e,t,r){return e.l++,rn(e,t-1,r)}function Kd(e,t){var r=[e.read_shift(1)];if(t==12)switch(r[0]){case 2:r[0]=4;break;case 4:r[0]=16;break;case 0:r[0]=1;break;case 1:r[0]=2;break}switch(r[0]){case 4:r[1]=Ze(e,1)?"TRUE":"FALSE",t!=12&&(e.l+=7);break;case 37:case 16:r[1]=kt[e[e.l]],e.l+=t==12?4:8;break;case 0:e.l+=8;break;case 1:r[1]=gr(e,8);break;case 2:r[1]=aa(e,0,{biff:t>0&&t<8?2:t});break;default:throw new Error("Bad SerAr: "+r[0])}return r}function Yd(e,t,r){for(var a=e.read_shift(r.biff==12?4:2),n=[],i=0;i!=a;++i)n.push((r.biff==12?ta:Hn)(e,8));return n}function Jd(e,t,r){var a=0,n=0;r.biff==12?(a=e.read_shift(4),n=e.read_shift(4)):(n=1+e.read_shift(1),a=1+e.read_shift(2)),r.biff>=2&&r.biff<8&&(--a,--n==0&&(n=256));for(var i=0,s=[];i!=a&&(s[i]=[]);++i)for(var f=0;f!=n;++f)s[i][f]=Kd(e,r.biff);return s}function qd(e,t,r){var a=e.read_shift(1)>>>5&3,n=!r||r.biff>=8?4:2,i=e.read_shift(n);switch(r.biff){case 2:e.l+=5;break;case 3:case 4:e.l+=8;break;case 5:e.l+=12;break}return[a,0,i]}function Zd(e,t,r){if(r.biff==5)return Qd(e,t,r);var a=e.read_shift(1)>>>5&3,n=e.read_shift(2),i=e.read_shift(4);return[a,n,i]}function Qd(e){var t=e.read_shift(1)>>>5&3,r=e.read_shift(2,"i");e.l+=8;var a=e.read_shift(2);return e.l+=12,[t,r,a]}function ev(e,t,r){var a=e.read_shift(1)>>>5&3;e.l+=r&&r.biff==2?3:4;var n=e.read_shift(r&&r.biff==2?1:2);return[a,n]}function rv(e,t,r){var a=e.read_shift(1)>>>5&3,n=e.read_shift(r&&r.biff==2?1:2);return[a,n]}function tv(e,t,r){var a=e.read_shift(1)>>>5&3;return e.l+=4,r.biff<8&&e.l--,r.biff==12&&(e.l+=2),[a]}function av(e,t,r){var a=(e[e.l++]&96)>>5,n=e.read_shift(2),i=4;if(r)switch(r.biff){case 5:i=15;break;case 12:i=6;break}return e.l+=i,[a,n]}var nv=kr,iv=kr,sv=kr;function an(e,t,r){return e.l+=2,[_d(e,4,r)]}function ei(e){return e.l+=6,[]}var fv=an,cv=ei,ov=ei,lv=an;function sc(e){return e.l+=2,[ar(e),e.read_shift(2)&1]}var uv=an,hv=sc,xv=ei,dv=an,vv=an,mv=["Data","All","Headers","??","?Data2","??","?DataHeaders","??","Totals","??","??","??","?DataTotals","??","??","??","?Current"];function pv(e){e.l+=2;var t=e.read_shift(2),r=e.read_shift(2),a=e.read_shift(4),n=e.read_shift(2),i=e.read_shift(2),s=mv[r>>2&31];return{ixti:t,coltype:r&3,rt:s,idx:a,c:n,C:i}}function gv(e){return e.l+=2,[e.read_shift(4)]}function _v(e,t,r){return e.l+=5,e.l+=2,e.l+=r.biff==2?1:4,["PTGSHEET"]}function wv(e,t,r){return e.l+=r.biff==2?4:5,["PTGENDSHEET"]}function kv(e){var t=e.read_shift(1)>>>5&3,r=e.read_shift(2);return[t,r]}function Tv(e){var t=e.read_shift(1)>>>5&3,r=e.read_shift(2);return[t,r]}function Ev(e){return e.l+=4,[0,0]}var xs={1:{n:"PtgExp",f:Vd},2:{n:"PtgTbl",f:sv},3:{n:"PtgAdd",f:rr},4:{n:"PtgSub",f:rr},5:{n:"PtgMul",f:rr},6:{n:"PtgDiv",f:rr},7:{n:"PtgPower",f:rr},8:{n:"PtgConcat",f:rr},9:{n:"PtgLt",f:rr},10:{n:"PtgLe",f:rr},11:{n:"PtgEq",f:rr},12:{n:"PtgGe",f:rr},13:{n:"PtgGt",f:rr},14:{n:"PtgNe",f:rr},15:{n:"PtgIsect",f:rr},16:{n:"PtgUnion",f:rr},17:{n:"PtgRange",f:rr},18:{n:"PtgUplus",f:rr},19:{n:"PtgUminus",f:rr},20:{n:"PtgPercent",f:rr},21:{n:"PtgParen",f:rr},22:{n:"PtgMissArg",f:rr},23:{n:"PtgStr",f:jd},26:{n:"PtgSheet",f:_v},27:{n:"PtgEndSheet",f:wv},28:{n:"PtgErr",f:Xd},29:{n:"PtgBool",f:zd},30:{n:"PtgInt",f:Gd},31:{n:"PtgNum",f:$d},32:{n:"PtgArray",f:Ad},33:{n:"PtgFunc",f:Md},34:{n:"PtgFuncVar",f:Ud},35:{n:"PtgName",f:qd},36:{n:"PtgRef",f:Pd},37:{n:"PtgArea",f:Td},38:{n:"PtgMemArea",f:ev},39:{n:"PtgMemErr",f:nv},40:{n:"PtgMemNoMem",f:iv},41:{n:"PtgMemFunc",f:rv},42:{n:"PtgRefErr",f:tv},43:{n:"PtgAreaErr",f:Sd},44:{n:"PtgRefN",f:Ld},45:{n:"PtgAreaN",f:yd},46:{n:"PtgMemAreaN",f:kv},47:{n:"PtgMemNoMemN",f:Tv},57:{n:"PtgNameX",f:Zd},58:{n:"PtgRef3d",f:Bd},59:{n:"PtgArea3d",f:Ed},60:{n:"PtgRefErr3d",f:av},61:{n:"PtgAreaErr3d",f:Fd},255:{}},Sv={64:32,96:32,65:33,97:33,66:34,98:34,67:35,99:35,68:36,100:36,69:37,101:37,70:38,102:38,71:39,103:39,72:40,104:40,73:41,105:41,74:42,106:42,75:43,107:43,76:44,108:44,77:45,109:45,78:46,110:46,79:47,111:47,88:34,120:34,89:57,121:57,90:58,122:58,91:59,123:59,92:60,124:60,93:61,125:61},Fv={1:{n:"PtgElfLel",f:sc},2:{n:"PtgElfRw",f:dv},3:{n:"PtgElfCol",f:fv},6:{n:"PtgElfRwV",f:vv},7:{n:"PtgElfColV",f:lv},10:{n:"PtgElfRadical",f:uv},11:{n:"PtgElfRadicalS",f:xv},13:{n:"PtgElfColS",f:cv},15:{n:"PtgElfColSV",f:ov},16:{n:"PtgElfRadicalLel",f:hv},25:{n:"PtgList",f:pv},29:{n:"PtgSxName",f:gv},255:{}},yv={0:{n:"PtgAttrNoop",f:Ev},1:{n:"PtgAttrSemi",f:Nd},2:{n:"PtgAttrIf",f:Id},4:{n:"PtgAttrChoose",f:Cd},8:{n:"PtgAttrGoto",f:Dd},16:{n:"PtgAttrSum",f:Hd},32:{n:"PtgAttrBaxcel",f:hs},33:{n:"PtgAttrBaxcel",f:hs},64:{n:"PtgAttrSpace",f:Rd},65:{n:"PtgAttrSpaceSemi",f:bd},128:{n:"PtgAttrIfError",f:Od},255:{}};function nn(e,t,r,a){if(a.biff<8)return kr(e,t);for(var n=e.l+t,i=[],s=0;s!==r.length;++s)switch(r[s][0]){case"PtgArray":r[s][1]=Jd(e,0,a),i.push(r[s][1]);break;case"PtgMemArea":r[s][2]=Yd(e,r[s][1],a),i.push(r[s][2]);break;case"PtgExp":a&&a.biff==12&&(r[s][1][1]=e.read_shift(4),i.push(r[s][1]));break;case"PtgList":case"PtgElfRadicalS":case"PtgElfColS":case"PtgElfColSV":throw"Unsupported "+r[s][0];default:break}return t=n-e.l,t!==0&&i.push(kr(e,t)),i}function sn(e,t,r){for(var a=e.l+t,n,i,s=[];a!=e.l;)t=a-e.l,i=e[e.l],n=xs[i]||xs[Sv[i]],(i===24||i===25)&&(n=(i===24?Fv:yv)[e[e.l+1]]),!n||!n.f?kr(e,t):s.push([n.n,n.f(e,t,r)]);return s}function Av(e){for(var t=[],r=0;r<e.length;++r){for(var a=e[r],n=[],i=0;i<a.length;++i){var s=a[i];if(s)switch(s[0]){case 2:n.push('"'+s[1].replace(/"/g,'""')+'"');break;default:n.push(s[1])}else n.push("")}t.push(n.join(","))}return t.join(";")}var Cv={PtgAdd:"+",PtgConcat:"&",PtgDiv:"/",PtgEq:"=",PtgGe:">=",PtgGt:">",PtgLe:"<=",PtgLt:"<",PtgMul:"*",PtgNe:"<>",PtgPower:"^",PtgSub:"-"};function Dv(e,t){if(!e&&!(t&&t.biff<=5&&t.biff>=2))throw new Error("empty sheet name");return/[^\\w\\u4E00-\\u9FFF\\u3040-\\u30FF]/.test(e)?"'"+e+"'":e}function fc(e,t,r){if(!e)return"SH33TJSERR0";if(r.biff>8&&(!e.XTI||!e.XTI[t]))return e.SheetNames[t];if(!e.XTI)return"SH33TJSERR6";var a=e.XTI[t];if(r.biff<8)return t>1e4&&(t-=65536),t<0&&(t=-t),t==0?"":e.XTI[t-1];if(!a)return"SH33TJSERR1";var n="";if(r.biff>8)switch(e[a[0]][0]){case 357:return n=a[1]==-1?"#REF":e.SheetNames[a[1]],a[1]==a[2]?n:n+":"+e.SheetNames[a[2]];case 358:return r.SID!=null?e.SheetNames[r.SID]:"SH33TJSSAME"+e[a[0]][0];case 355:default:return"SH33TJSSRC"+e[a[0]][0]}switch(e[a[0]][0][0]){case 1025:return n=a[1]==-1?"#REF":e.SheetNames[a[1]]||"SH33TJSERR3",a[1]==a[2]?n:n+":"+e.SheetNames[a[2]];case 14849:return e[a[0]].slice(1).map(function(i){return i.Name}).join(";;");default:return e[a[0]][0][3]?(n=a[1]==-1?"#REF":e[a[0]][0][3][a[1]]||"SH33TJSERR4",a[1]==a[2]?n:n+":"+e[a[0]][0][3][a[2]]):"SH33TJSERR2"}}function ds(e,t,r){var a=fc(e,t,r);return a=="#REF"?a:Dv(a,r)}function mr(e,t,r,a,n){var i=n&&n.biff||8,s={s:{c:0,r:0},e:{c:0,r:0}},f=[],c,o,l,h=0,x=0,d,v="";if(!e[0]||!e[0][0])return"";for(var u=-1,m="",w=0,T=e[0].length;w<T;++w){var g=e[0][w];switch(g[0]){case"PtgUminus":f.push("-"+f.pop());break;case"PtgUplus":f.push("+"+f.pop());break;case"PtgPercent":f.push(f.pop()+"%");break;case"PtgAdd":case"PtgConcat":case"PtgDiv":case"PtgEq":case"PtgGe":case"PtgGt":case"PtgLe":case"PtgLt":case"PtgMul":case"PtgNe":case"PtgPower":case"PtgSub":if(c=f.pop(),o=f.pop(),u>=0){switch(e[0][u][1][0]){case 0:m=ze(" ",e[0][u][1][1]);break;case 1:m=ze("\\r",e[0][u][1][1]);break;default:if(m="",n.WTF)throw new Error("Unexpected PtgAttrSpaceType "+e[0][u][1][0])}o=o+m,u=-1}f.push(o+Cv[g[0]]+c);break;case"PtgIsect":c=f.pop(),o=f.pop(),f.push(o+" "+c);break;case"PtgUnion":c=f.pop(),o=f.pop(),f.push(o+","+c);break;case"PtgRange":c=f.pop(),o=f.pop(),f.push(o+":"+c);break;case"PtgAttrChoose":break;case"PtgAttrGoto":break;case"PtgAttrIf":break;case"PtgAttrIfError":break;case"PtgRef":l=Oa(g[1][1],s,n),f.push(Na(l,i));break;case"PtgRefN":l=r?Oa(g[1][1],r,n):g[1][1],f.push(Na(l,i));break;case"PtgRef3d":h=g[1][1],l=Oa(g[1][2],s,n),v=ds(a,h,n);var N=v;f.push(v+"!"+Na(l,i));break;case"PtgFunc":case"PtgFuncVar":var L=g[1][0],O=g[1][1];L||(L=0),L&=127;var F=L==0?[]:f.slice(-L);f.length-=L,O==="User"&&(O=F.shift()),f.push(O+"("+F.join(",")+")");break;case"PtgBool":f.push(g[1]?"TRUE":"FALSE");break;case"PtgInt":f.push(g[1]);break;case"PtgNum":f.push(String(g[1]));break;case"PtgStr":f.push('"'+g[1].replace(/"/g,'""')+'"');break;case"PtgErr":f.push(g[1]);break;case"PtgAreaN":d=Xi(g[1][1],r?{s:r}:s,n),f.push(Zn(d,n));break;case"PtgArea":d=Xi(g[1][1],s,n),f.push(Zn(d,n));break;case"PtgArea3d":h=g[1][1],d=g[1][2],v=ds(a,h,n),f.push(v+"!"+Zn(d,n));break;case"PtgAttrSum":f.push("SUM("+f.pop()+")");break;case"PtgAttrBaxcel":case"PtgAttrSemi":break;case"PtgName":x=g[1][2];var b=(a.names||[])[x-1]||(a[0]||[])[x],R=b?b.Name:"SH33TJSNAME"+String(x);R&&R.slice(0,6)=="_xlfn."&&!n.xlfn&&(R=R.slice(6)),f.push(R);break;case"PtgNameX":var V=g[1][1];x=g[1][2];var X;if(n.biff<=5)V<0&&(V=-V),a[V]&&(X=a[V][x]);else{var P="";if(((a[V]||[])[0]||[])[0]==14849||(((a[V]||[])[0]||[])[0]==1025?a[V][x]&&a[V][x].itab>0&&(P=a.SheetNames[a[V][x].itab-1]+"!"):P=a.SheetNames[x-1]+"!"),a[V]&&a[V][x])P+=a[V][x].Name;else if(a[0]&&a[0][x])P+=a[0][x].Name;else{var ee=(fc(a,V,n)||"").split(";;");ee[x-1]?P=ee[x-1]:P+="SH33TJSERRX"}f.push(P);break}X||(X={Name:"SH33TJSERRY"}),f.push(X.Name);break;case"PtgParen":var le="(",re=")";if(u>=0){switch(m="",e[0][u][1][0]){case 2:le=ze(" ",e[0][u][1][1])+le;break;case 3:le=ze("\\r",e[0][u][1][1])+le;break;case 4:re=ze(" ",e[0][u][1][1])+re;break;case 5:re=ze("\\r",e[0][u][1][1])+re;break;default:if(n.WTF)throw new Error("Unexpected PtgAttrSpaceType "+e[0][u][1][0])}u=-1}f.push(le+f.pop()+re);break;case"PtgRefErr":f.push("#REF!");break;case"PtgRefErr3d":f.push("#REF!");break;case"PtgExp":l={c:g[1][1],r:g[1][0]};var de={c:r.c,r:r.r};if(a.sharedf[pe(l)]){var ue=a.sharedf[pe(l)];f.push(mr(ue,s,de,a,n))}else{var Fe=!1;for(c=0;c!=a.arrayf.length;++c)if(o=a.arrayf[c],!(l.c<o[0].s.c||l.c>o[0].e.c)&&!(l.r<o[0].s.r||l.r>o[0].e.r)){f.push(mr(o[1],s,de,a,n)),Fe=!0;break}Fe||f.push(g[1])}break;case"PtgArray":f.push("{"+Av(g[1])+"}");break;case"PtgMemArea":break;case"PtgAttrSpace":case"PtgAttrSpaceSemi":u=w;break;case"PtgTbl":break;case"PtgMemErr":break;case"PtgMissArg":f.push("");break;case"PtgAreaErr":f.push("#REF!");break;case"PtgAreaErr3d":f.push("#REF!");break;case"PtgList":f.push("Table"+g[1].idx+"[#"+g[1].rt+"]");break;case"PtgMemAreaN":case"PtgMemNoMemN":case"PtgAttrNoop":case"PtgSheet":case"PtgEndSheet":break;case"PtgMemFunc":break;case"PtgMemNoMem":break;case"PtgElfCol":case"PtgElfColS":case"PtgElfColSV":case"PtgElfColV":case"PtgElfLel":case"PtgElfRadical":case"PtgElfRadicalLel":case"PtgElfRadicalS":case"PtgElfRw":case"PtgElfRwV":throw new Error("Unsupported ELFs");case"PtgSxName":throw new Error("Unrecognized Formula Token: "+String(g));default:throw new Error("Unrecognized Formula Token: "+String(g))}var ce=["PtgAttrSpace","PtgAttrSpaceSemi","PtgAttrGoto"];if(n.biff!=3&&u>=0&&ce.indexOf(e[0][w][0])==-1){g=e[0][u];var xe=!0;switch(g[1][0]){case 4:xe=!1;case 0:m=ze(" ",g[1][1]);break;case 5:xe=!1;case 1:m=ze("\\r",g[1][1]);break;default:if(m="",n.WTF)throw new Error("Unexpected PtgAttrSpaceType "+g[1][0])}f.push((xe?m:"")+f.pop()+(xe?"":m)),u=-1}}if(f.length>1&&n.WTF)throw new Error("bad formula stack");return f[0]}function Iv(e,t,r){var a=e.l+t,n=r.biff==2?1:2,i,s=e.read_shift(n);if(s==65535)return[[],kr(e,t-2)];var f=sn(e,s,r);return t!==s+n&&(i=nn(e,t-s-n,f,r)),e.l=a,[f,i]}function Ov(e,t,r){var a=e.l+t,n=r.biff==2?1:2,i,s=e.read_shift(n);if(s==65535)return[[],kr(e,t-2)];var f=sn(e,s,r);return t!==s+n&&(i=nn(e,t-s-n,f,r)),e.l=a,[f,i]}function Nv(e,t,r,a){var n=e.l+t,i=sn(e,a,r),s;return n!==e.l&&(s=nn(e,n-e.l,i,r)),[i,s]}function Rv(e,t,r){var a=e.l+t,n,i=e.read_shift(2),s=sn(e,i,r);return i==65535?[[],kr(e,t-2)]:(t!==i+2&&(n=nn(e,a-i-2,s,r)),[s,n])}function bv(e){var t;if(mt(e,e.l+6)!==65535)return[gr(e),"n"];switch(e[e.l]){case 0:return e.l+=8,["String","s"];case 1:return t=e[e.l+2]===1,e.l+=8,[t,"b"];case 2:return t=e[e.l+2],e.l+=8,[t,"e"];case 3:return e.l+=8,["","s"]}return[]}function Pv(e){if(e==null){var t=G(8);return t.write_shift(1,3),t.write_shift(1,0),t.write_shift(2,0),t.write_shift(2,0),t.write_shift(2,65535),t}else if(typeof e=="number")return jt(e);return jt(0)}function a0(e,t,r){var a=e.l+t,n=ht(e,6);r.biff==2&&++e.l;var i=bv(e,8),s=e.read_shift(1);r.biff!=2&&(e.read_shift(1),r.biff>=5&&e.read_shift(4));var f=Ov(e,a-e.l,r);return{cell:n,val:i[0],formula:f,shared:s>>3&1,tt:i[1]}}function Lv(e,t,r,a,n){var i=Yt(t,r,n),s=Pv(e.v),f=G(6),c=33;f.write_shift(2,c),f.write_shift(4,0);for(var o=G(e.bf.length),l=0;l<e.bf.length;++l)o[l]=e.bf[l];var h=or([i,s,f,o]);return h}function Vn(e,t,r){var a=e.read_shift(4),n=sn(e,a,r),i=e.read_shift(4),s=i>0?nn(e,i,n,r):null;return[n,s]}var Bv=Vn,Xn=Vn,Mv=Vn,Uv=Vn,Wv={0:"BEEP",1:"OPEN",2:"OPEN.LINKS",3:"CLOSE.ALL",4:"SAVE",5:"SAVE.AS",6:"FILE.DELETE",7:"PAGE.SETUP",8:"PRINT",9:"PRINTER.SETUP",10:"QUIT",11:"NEW.WINDOW",12:"ARRANGE.ALL",13:"WINDOW.SIZE",14:"WINDOW.MOVE",15:"FULL",16:"CLOSE",17:"RUN",22:"SET.PRINT.AREA",23:"SET.PRINT.TITLES",24:"SET.PAGE.BREAK",25:"REMOVE.PAGE.BREAK",26:"FONT",27:"DISPLAY",28:"PROTECT.DOCUMENT",29:"PRECISION",30:"A1.R1C1",31:"CALCULATE.NOW",32:"CALCULATION",34:"DATA.FIND",35:"EXTRACT",36:"DATA.DELETE",37:"SET.DATABASE",38:"SET.CRITERIA",39:"SORT",40:"DATA.SERIES",41:"TABLE",42:"FORMAT.NUMBER",43:"ALIGNMENT",44:"STYLE",45:"BORDER",46:"CELL.PROTECTION",47:"COLUMN.WIDTH",48:"UNDO",49:"CUT",50:"COPY",51:"PASTE",52:"CLEAR",53:"PASTE.SPECIAL",54:"EDIT.DELETE",55:"INSERT",56:"FILL.RIGHT",57:"FILL.DOWN",61:"DEFINE.NAME",62:"CREATE.NAMES",63:"FORMULA.GOTO",64:"FORMULA.FIND",65:"SELECT.LAST.CELL",66:"SHOW.ACTIVE.CELL",67:"GALLERY.AREA",68:"GALLERY.BAR",69:"GALLERY.COLUMN",70:"GALLERY.LINE",71:"GALLERY.PIE",72:"GALLERY.SCATTER",73:"COMBINATION",74:"PREFERRED",75:"ADD.OVERLAY",76:"GRIDLINES",77:"SET.PREFERRED",78:"AXES",79:"LEGEND",80:"ATTACH.TEXT",81:"ADD.ARROW",82:"SELECT.CHART",83:"SELECT.PLOT.AREA",84:"PATTERNS",85:"MAIN.CHART",86:"OVERLAY",87:"SCALE",88:"FORMAT.LEGEND",89:"FORMAT.TEXT",90:"EDIT.REPEAT",91:"PARSE",92:"JUSTIFY",93:"HIDE",94:"UNHIDE",95:"WORKSPACE",96:"FORMULA",97:"FORMULA.FILL",98:"FORMULA.ARRAY",99:"DATA.FIND.NEXT",100:"DATA.FIND.PREV",101:"FORMULA.FIND.NEXT",102:"FORMULA.FIND.PREV",103:"ACTIVATE",104:"ACTIVATE.NEXT",105:"ACTIVATE.PREV",106:"UNLOCKED.NEXT",107:"UNLOCKED.PREV",108:"COPY.PICTURE",109:"SELECT",110:"DELETE.NAME",111:"DELETE.FORMAT",112:"VLINE",113:"HLINE",114:"VPAGE",115:"HPAGE",116:"VSCROLL",117:"HSCROLL",118:"ALERT",119:"NEW",120:"CANCEL.COPY",121:"SHOW.CLIPBOARD",122:"MESSAGE",124:"PASTE.LINK",125:"APP.ACTIVATE",126:"DELETE.ARROW",127:"ROW.HEIGHT",128:"FORMAT.MOVE",129:"FORMAT.SIZE",130:"FORMULA.REPLACE",131:"SEND.KEYS",132:"SELECT.SPECIAL",133:"APPLY.NAMES",134:"REPLACE.FONT",135:"FREEZE.PANES",136:"SHOW.INFO",137:"SPLIT",138:"ON.WINDOW",139:"ON.DATA",140:"DISABLE.INPUT",142:"OUTLINE",143:"LIST.NAMES",144:"FILE.CLOSE",145:"SAVE.WORKBOOK",146:"DATA.FORM",147:"COPY.CHART",148:"ON.TIME",149:"WAIT",150:"FORMAT.FONT",151:"FILL.UP",152:"FILL.LEFT",153:"DELETE.OVERLAY",155:"SHORT.MENUS",159:"SET.UPDATE.STATUS",161:"COLOR.PALETTE",162:"DELETE.STYLE",163:"WINDOW.RESTORE",164:"WINDOW.MAXIMIZE",166:"CHANGE.LINK",167:"CALCULATE.DOCUMENT",168:"ON.KEY",169:"APP.RESTORE",170:"APP.MOVE",171:"APP.SIZE",172:"APP.MINIMIZE",173:"APP.MAXIMIZE",174:"BRING.TO.FRONT",175:"SEND.TO.BACK",185:"MAIN.CHART.TYPE",186:"OVERLAY.CHART.TYPE",187:"SELECT.END",188:"OPEN.MAIL",189:"SEND.MAIL",190:"STANDARD.FONT",191:"CONSOLIDATE",192:"SORT.SPECIAL",193:"GALLERY.3D.AREA",194:"GALLERY.3D.COLUMN",195:"GALLERY.3D.LINE",196:"GALLERY.3D.PIE",197:"VIEW.3D",198:"GOAL.SEEK",199:"WORKGROUP",200:"FILL.GROUP",201:"UPDATE.LINK",202:"PROMOTE",203:"DEMOTE",204:"SHOW.DETAIL",206:"UNGROUP",207:"OBJECT.PROPERTIES",208:"SAVE.NEW.OBJECT",209:"SHARE",210:"SHARE.NAME",211:"DUPLICATE",212:"APPLY.STYLE",213:"ASSIGN.TO.OBJECT",214:"OBJECT.PROTECTION",215:"HIDE.OBJECT",216:"SET.EXTRACT",217:"CREATE.PUBLISHER",218:"SUBSCRIBE.TO",219:"ATTRIBUTES",220:"SHOW.TOOLBAR",222:"PRINT.PREVIEW",223:"EDIT.COLOR",224:"SHOW.LEVELS",225:"FORMAT.MAIN",226:"FORMAT.OVERLAY",227:"ON.RECALC",228:"EDIT.SERIES",229:"DEFINE.STYLE",240:"LINE.PRINT",243:"ENTER.DATA",249:"GALLERY.RADAR",250:"MERGE.STYLES",251:"EDITION.OPTIONS",252:"PASTE.PICTURE",253:"PASTE.PICTURE.LINK",254:"SPELLING",256:"ZOOM",259:"INSERT.OBJECT",260:"WINDOW.MINIMIZE",265:"SOUND.NOTE",266:"SOUND.PLAY",267:"FORMAT.SHAPE",268:"EXTEND.POLYGON",269:"FORMAT.AUTO",272:"GALLERY.3D.BAR",273:"GALLERY.3D.SURFACE",274:"FILL.AUTO",276:"CUSTOMIZE.TOOLBAR",277:"ADD.TOOL",278:"EDIT.OBJECT",279:"ON.DOUBLECLICK",280:"ON.ENTRY",281:"WORKBOOK.ADD",282:"WORKBOOK.MOVE",283:"WORKBOOK.COPY",284:"WORKBOOK.OPTIONS",285:"SAVE.WORKSPACE",288:"CHART.WIZARD",289:"DELETE.TOOL",290:"MOVE.TOOL",291:"WORKBOOK.SELECT",292:"WORKBOOK.ACTIVATE",293:"ASSIGN.TO.TOOL",295:"COPY.TOOL",296:"RESET.TOOL",297:"CONSTRAIN.NUMERIC",298:"PASTE.TOOL",302:"WORKBOOK.NEW",305:"SCENARIO.CELLS",306:"SCENARIO.DELETE",307:"SCENARIO.ADD",308:"SCENARIO.EDIT",309:"SCENARIO.SHOW",310:"SCENARIO.SHOW.NEXT",311:"SCENARIO.SUMMARY",312:"PIVOT.TABLE.WIZARD",313:"PIVOT.FIELD.PROPERTIES",314:"PIVOT.FIELD",315:"PIVOT.ITEM",316:"PIVOT.ADD.FIELDS",318:"OPTIONS.CALCULATION",319:"OPTIONS.EDIT",320:"OPTIONS.VIEW",321:"ADDIN.MANAGER",322:"MENU.EDITOR",323:"ATTACH.TOOLBARS",324:"VBAActivate",325:"OPTIONS.CHART",328:"VBA.INSERT.FILE",330:"VBA.PROCEDURE.DEFINITION",336:"ROUTING.SLIP",338:"ROUTE.DOCUMENT",339:"MAIL.LOGON",342:"INSERT.PICTURE",343:"EDIT.TOOL",344:"GALLERY.DOUGHNUT",350:"CHART.TREND",352:"PIVOT.ITEM.PROPERTIES",354:"WORKBOOK.INSERT",355:"OPTIONS.TRANSITION",356:"OPTIONS.GENERAL",370:"FILTER.ADVANCED",373:"MAIL.ADD.MAILER",374:"MAIL.DELETE.MAILER",375:"MAIL.REPLY",376:"MAIL.REPLY.ALL",377:"MAIL.FORWARD",378:"MAIL.NEXT.LETTER",379:"DATA.LABEL",380:"INSERT.TITLE",381:"FONT.PROPERTIES",382:"MACRO.OPTIONS",383:"WORKBOOK.HIDE",384:"WORKBOOK.UNHIDE",385:"WORKBOOK.DELETE",386:"WORKBOOK.NAME",388:"GALLERY.CUSTOM",390:"ADD.CHART.AUTOFORMAT",391:"DELETE.CHART.AUTOFORMAT",392:"CHART.ADD.DATA",393:"AUTO.OUTLINE",394:"TAB.ORDER",395:"SHOW.DIALOG",396:"SELECT.ALL",397:"UNGROUP.SHEETS",398:"SUBTOTAL.CREATE",399:"SUBTOTAL.REMOVE",400:"RENAME.OBJECT",412:"WORKBOOK.SCROLL",413:"WORKBOOK.NEXT",414:"WORKBOOK.PREV",415:"WORKBOOK.TAB.SPLIT",416:"FULL.SCREEN",417:"WORKBOOK.PROTECT",420:"SCROLLBAR.PROPERTIES",421:"PIVOT.SHOW.PAGES",422:"TEXT.TO.COLUMNS",423:"FORMAT.CHARTTYPE",424:"LINK.FORMAT",425:"TRACER.DISPLAY",430:"TRACER.NAVIGATE",431:"TRACER.CLEAR",432:"TRACER.ERROR",433:"PIVOT.FIELD.GROUP",434:"PIVOT.FIELD.UNGROUP",435:"CHECKBOX.PROPERTIES",436:"LABEL.PROPERTIES",437:"LISTBOX.PROPERTIES",438:"EDITBOX.PROPERTIES",439:"PIVOT.REFRESH",440:"LINK.COMBO",441:"OPEN.TEXT",442:"HIDE.DIALOG",443:"SET.DIALOG.FOCUS",444:"ENABLE.OBJECT",445:"PUSHBUTTON.PROPERTIES",446:"SET.DIALOG.DEFAULT",447:"FILTER",448:"FILTER.SHOW.ALL",449:"CLEAR.OUTLINE",450:"FUNCTION.WIZARD",451:"ADD.LIST.ITEM",452:"SET.LIST.ITEM",453:"REMOVE.LIST.ITEM",454:"SELECT.LIST.ITEM",455:"SET.CONTROL.VALUE",456:"SAVE.COPY.AS",458:"OPTIONS.LISTS.ADD",459:"OPTIONS.LISTS.DELETE",460:"SERIES.AXES",461:"SERIES.X",462:"SERIES.Y",463:"ERRORBAR.X",464:"ERRORBAR.Y",465:"FORMAT.CHART",466:"SERIES.ORDER",467:"MAIL.LOGOFF",468:"CLEAR.ROUTING.SLIP",469:"APP.ACTIVATE.MICROSOFT",470:"MAIL.EDIT.MAILER",471:"ON.SHEET",472:"STANDARD.WIDTH",473:"SCENARIO.MERGE",474:"SUMMARY.INFO",475:"FIND.FILE",476:"ACTIVE.CELL.FONT",477:"ENABLE.TIPWIZARD",478:"VBA.MAKE.ADDIN",480:"INSERTDATATABLE",481:"WORKGROUP.OPTIONS",482:"MAIL.SEND.MAILER",485:"AUTOCORRECT",489:"POST.DOCUMENT",491:"PICKLIST",493:"VIEW.SHOW",494:"VIEW.DEFINE",495:"VIEW.DELETE",509:"SHEET.BACKGROUND",510:"INSERT.MAP.OBJECT",511:"OPTIONS.MENONO",517:"MSOCHECKS",518:"NORMAL",519:"LAYOUT",520:"RM.PRINT.AREA",521:"CLEAR.PRINT.AREA",522:"ADD.PRINT.AREA",523:"MOVE.BRK",545:"HIDECURR.NOTE",546:"HIDEALL.NOTES",547:"DELETE.NOTE",548:"TRAVERSE.NOTES",549:"ACTIVATE.NOTES",620:"PROTECT.REVISIONS",621:"UNPROTECT.REVISIONS",647:"OPTIONS.ME",653:"WEB.PUBLISH",667:"NEWWEBQUERY",673:"PIVOT.TABLE.CHART",753:"OPTIONS.SAVE",755:"OPTIONS.SPELL",808:"HIDEALL.INKANNOTS"},cc={0:"COUNT",1:"IF",2:"ISNA",3:"ISERROR",4:"SUM",5:"AVERAGE",6:"MIN",7:"MAX",8:"ROW",9:"COLUMN",10:"NA",11:"NPV",12:"STDEV",13:"DOLLAR",14:"FIXED",15:"SIN",16:"COS",17:"TAN",18:"ATAN",19:"PI",20:"SQRT",21:"EXP",22:"LN",23:"LOG10",24:"ABS",25:"INT",26:"SIGN",27:"ROUND",28:"LOOKUP",29:"INDEX",30:"REPT",31:"MID",32:"LEN",33:"VALUE",34:"TRUE",35:"FALSE",36:"AND",37:"OR",38:"NOT",39:"MOD",40:"DCOUNT",41:"DSUM",42:"DAVERAGE",43:"DMIN",44:"DMAX",45:"DSTDEV",46:"VAR",47:"DVAR",48:"TEXT",49:"LINEST",50:"TREND",51:"LOGEST",52:"GROWTH",53:"GOTO",54:"HALT",55:"RETURN",56:"PV",57:"FV",58:"NPER",59:"PMT",60:"RATE",61:"MIRR",62:"IRR",63:"RAND",64:"MATCH",65:"DATE",66:"TIME",67:"DAY",68:"MONTH",69:"YEAR",70:"WEEKDAY",71:"HOUR",72:"MINUTE",73:"SECOND",74:"NOW",75:"AREAS",76:"ROWS",77:"COLUMNS",78:"OFFSET",79:"ABSREF",80:"RELREF",81:"ARGUMENT",82:"SEARCH",83:"TRANSPOSE",84:"ERROR",85:"STEP",86:"TYPE",87:"ECHO",88:"SET.NAME",89:"CALLER",90:"DEREF",91:"WINDOWS",92:"SERIES",93:"DOCUMENTS",94:"ACTIVE.CELL",95:"SELECTION",96:"RESULT",97:"ATAN2",98:"ASIN",99:"ACOS",100:"CHOOSE",101:"HLOOKUP",102:"VLOOKUP",103:"LINKS",104:"INPUT",105:"ISREF",106:"GET.FORMULA",107:"GET.NAME",108:"SET.VALUE",109:"LOG",110:"EXEC",111:"CHAR",112:"LOWER",113:"UPPER",114:"PROPER",115:"LEFT",116:"RIGHT",117:"EXACT",118:"TRIM",119:"REPLACE",120:"SUBSTITUTE",121:"CODE",122:"NAMES",123:"DIRECTORY",124:"FIND",125:"CELL",126:"ISERR",127:"ISTEXT",128:"ISNUMBER",129:"ISBLANK",130:"T",131:"N",132:"FOPEN",133:"FCLOSE",134:"FSIZE",135:"FREADLN",136:"FREAD",137:"FWRITELN",138:"FWRITE",139:"FPOS",140:"DATEVALUE",141:"TIMEVALUE",142:"SLN",143:"SYD",144:"DDB",145:"GET.DEF",146:"REFTEXT",147:"TEXTREF",148:"INDIRECT",149:"REGISTER",150:"CALL",151:"ADD.BAR",152:"ADD.MENU",153:"ADD.COMMAND",154:"ENABLE.COMMAND",155:"CHECK.COMMAND",156:"RENAME.COMMAND",157:"SHOW.BAR",158:"DELETE.MENU",159:"DELETE.COMMAND",160:"GET.CHART.ITEM",161:"DIALOG.BOX",162:"CLEAN",163:"MDETERM",164:"MINVERSE",165:"MMULT",166:"FILES",167:"IPMT",168:"PPMT",169:"COUNTA",170:"CANCEL.KEY",171:"FOR",172:"WHILE",173:"BREAK",174:"NEXT",175:"INITIATE",176:"REQUEST",177:"POKE",178:"EXECUTE",179:"TERMINATE",180:"RESTART",181:"HELP",182:"GET.BAR",183:"PRODUCT",184:"FACT",185:"GET.CELL",186:"GET.WORKSPACE",187:"GET.WINDOW",188:"GET.DOCUMENT",189:"DPRODUCT",190:"ISNONTEXT",191:"GET.NOTE",192:"NOTE",193:"STDEVP",194:"VARP",195:"DSTDEVP",196:"DVARP",197:"TRUNC",198:"ISLOGICAL",199:"DCOUNTA",200:"DELETE.BAR",201:"UNREGISTER",204:"USDOLLAR",205:"FINDB",206:"SEARCHB",207:"REPLACEB",208:"LEFTB",209:"RIGHTB",210:"MIDB",211:"LENB",212:"ROUNDUP",213:"ROUNDDOWN",214:"ASC",215:"DBCS",216:"RANK",219:"ADDRESS",220:"DAYS360",221:"TODAY",222:"VDB",223:"ELSE",224:"ELSE.IF",225:"END.IF",226:"FOR.CELL",227:"MEDIAN",228:"SUMPRODUCT",229:"SINH",230:"COSH",231:"TANH",232:"ASINH",233:"ACOSH",234:"ATANH",235:"DGET",236:"CREATE.OBJECT",237:"VOLATILE",238:"LAST.ERROR",239:"CUSTOM.UNDO",240:"CUSTOM.REPEAT",241:"FORMULA.CONVERT",242:"GET.LINK.INFO",243:"TEXT.BOX",244:"INFO",245:"GROUP",246:"GET.OBJECT",247:"DB",248:"PAUSE",251:"RESUME",252:"FREQUENCY",253:"ADD.TOOLBAR",254:"DELETE.TOOLBAR",255:"User",256:"RESET.TOOLBAR",257:"EVALUATE",258:"GET.TOOLBAR",259:"GET.TOOL",260:"SPELLING.CHECK",261:"ERROR.TYPE",262:"APP.TITLE",263:"WINDOW.TITLE",264:"SAVE.TOOLBAR",265:"ENABLE.TOOL",266:"PRESS.TOOL",267:"REGISTER.ID",268:"GET.WORKBOOK",269:"AVEDEV",270:"BETADIST",271:"GAMMALN",272:"BETAINV",273:"BINOMDIST",274:"CHIDIST",275:"CHIINV",276:"COMBIN",277:"CONFIDENCE",278:"CRITBINOM",279:"EVEN",280:"EXPONDIST",281:"FDIST",282:"FINV",283:"FISHER",284:"FISHERINV",285:"FLOOR",286:"GAMMADIST",287:"GAMMAINV",288:"CEILING",289:"HYPGEOMDIST",290:"LOGNORMDIST",291:"LOGINV",292:"NEGBINOMDIST",293:"NORMDIST",294:"NORMSDIST",295:"NORMINV",296:"NORMSINV",297:"STANDARDIZE",298:"ODD",299:"PERMUT",300:"POISSON",301:"TDIST",302:"WEIBULL",303:"SUMXMY2",304:"SUMX2MY2",305:"SUMX2PY2",306:"CHITEST",307:"CORREL",308:"COVAR",309:"FORECAST",310:"FTEST",311:"INTERCEPT",312:"PEARSON",313:"RSQ",314:"STEYX",315:"SLOPE",316:"TTEST",317:"PROB",318:"DEVSQ",319:"GEOMEAN",320:"HARMEAN",321:"SUMSQ",322:"KURT",323:"SKEW",324:"ZTEST",325:"LARGE",326:"SMALL",327:"QUARTILE",328:"PERCENTILE",329:"PERCENTRANK",330:"MODE",331:"TRIMMEAN",332:"TINV",334:"MOVIE.COMMAND",335:"GET.MOVIE",336:"CONCATENATE",337:"POWER",338:"PIVOT.ADD.DATA",339:"GET.PIVOT.TABLE",340:"GET.PIVOT.FIELD",341:"GET.PIVOT.ITEM",342:"RADIANS",343:"DEGREES",344:"SUBTOTAL",345:"SUMIF",346:"COUNTIF",347:"COUNTBLANK",348:"SCENARIO.GET",349:"OPTIONS.LISTS.GET",350:"ISPMT",351:"DATEDIF",352:"DATESTRING",353:"NUMBERSTRING",354:"ROMAN",355:"OPEN.DIALOG",356:"SAVE.DIALOG",357:"VIEW.GET",358:"GETPIVOTDATA",359:"HYPERLINK",360:"PHONETIC",361:"AVERAGEA",362:"MAXA",363:"MINA",364:"STDEVPA",365:"VARPA",366:"STDEVA",367:"VARA",368:"BAHTTEXT",369:"THAIDAYOFWEEK",370:"THAIDIGIT",371:"THAIMONTHOFYEAR",372:"THAINUMSOUND",373:"THAINUMSTRING",374:"THAISTRINGLENGTH",375:"ISTHAIDIGIT",376:"ROUNDBAHTDOWN",377:"ROUNDBAHTUP",378:"THAIYEAR",379:"RTD",380:"CUBEVALUE",381:"CUBEMEMBER",382:"CUBEMEMBERPROPERTY",383:"CUBERANKEDMEMBER",384:"HEX2BIN",385:"HEX2DEC",386:"HEX2OCT",387:"DEC2BIN",388:"DEC2HEX",389:"DEC2OCT",390:"OCT2BIN",391:"OCT2HEX",392:"OCT2DEC",393:"BIN2DEC",394:"BIN2OCT",395:"BIN2HEX",396:"IMSUB",397:"IMDIV",398:"IMPOWER",399:"IMABS",400:"IMSQRT",401:"IMLN",402:"IMLOG2",403:"IMLOG10",404:"IMSIN",405:"IMCOS",406:"IMEXP",407:"IMARGUMENT",408:"IMCONJUGATE",409:"IMAGINARY",410:"IMREAL",411:"COMPLEX",412:"IMSUM",413:"IMPRODUCT",414:"SERIESSUM",415:"FACTDOUBLE",416:"SQRTPI",417:"QUOTIENT",418:"DELTA",419:"GESTEP",420:"ISEVEN",421:"ISODD",422:"MROUND",423:"ERF",424:"ERFC",425:"BESSELJ",426:"BESSELK",427:"BESSELY",428:"BESSELI",429:"XIRR",430:"XNPV",431:"PRICEMAT",432:"YIELDMAT",433:"INTRATE",434:"RECEIVED",435:"DISC",436:"PRICEDISC",437:"YIELDDISC",438:"TBILLEQ",439:"TBILLPRICE",440:"TBILLYIELD",441:"PRICE",442:"YIELD",443:"DOLLARDE",444:"DOLLARFR",445:"NOMINAL",446:"EFFECT",447:"CUMPRINC",448:"CUMIPMT",449:"EDATE",450:"EOMONTH",451:"YEARFRAC",452:"COUPDAYBS",453:"COUPDAYS",454:"COUPDAYSNC",455:"COUPNCD",456:"COUPNUM",457:"COUPPCD",458:"DURATION",459:"MDURATION",460:"ODDLPRICE",461:"ODDLYIELD",462:"ODDFPRICE",463:"ODDFYIELD",464:"RANDBETWEEN",465:"WEEKNUM",466:"AMORDEGRC",467:"AMORLINC",468:"CONVERT",724:"SHEETJS",469:"ACCRINT",470:"ACCRINTM",471:"WORKDAY",472:"NETWORKDAYS",473:"GCD",474:"MULTINOMIAL",475:"LCM",476:"FVSCHEDULE",477:"CUBEKPIMEMBER",478:"CUBESET",479:"CUBESETCOUNT",480:"IFERROR",481:"COUNTIFS",482:"SUMIFS",483:"AVERAGEIF",484:"AVERAGEIFS"},Hv={2:1,3:1,10:0,15:1,16:1,17:1,18:1,19:0,20:1,21:1,22:1,23:1,24:1,25:1,26:1,27:2,30:2,31:3,32:1,33:1,34:0,35:0,38:1,39:2,40:3,41:3,42:3,43:3,44:3,45:3,47:3,48:2,53:1,61:3,63:0,65:3,66:3,67:1,68:1,69:1,70:1,71:1,72:1,73:1,74:0,75:1,76:1,77:1,79:2,80:2,83:1,85:0,86:1,89:0,90:1,94:0,95:0,97:2,98:1,99:1,101:3,102:3,105:1,106:1,108:2,111:1,112:1,113:1,114:1,117:2,118:1,119:4,121:1,126:1,127:1,128:1,129:1,130:1,131:1,133:1,134:1,135:1,136:2,137:2,138:2,140:1,141:1,142:3,143:4,144:4,161:1,162:1,163:1,164:1,165:2,172:1,175:2,176:2,177:3,178:2,179:1,184:1,186:1,189:3,190:1,195:3,196:3,197:1,198:1,199:3,201:1,207:4,210:3,211:1,212:2,213:2,214:1,215:1,225:0,229:1,230:1,231:1,232:1,233:1,234:1,235:3,244:1,247:4,252:2,257:1,261:1,271:1,273:4,274:2,275:2,276:2,277:3,278:3,279:1,280:3,281:3,282:3,283:1,284:1,285:2,286:4,287:3,288:2,289:4,290:3,291:3,292:3,293:4,294:1,295:3,296:1,297:3,298:1,299:2,300:3,301:3,302:4,303:2,304:2,305:2,306:2,307:2,308:2,309:3,310:2,311:2,312:2,313:2,314:2,315:2,316:4,325:2,326:2,327:2,328:2,331:2,332:2,337:2,342:1,343:1,346:2,347:1,350:4,351:3,352:1,353:2,360:1,368:1,369:1,370:1,371:1,372:1,373:1,374:1,375:1,376:1,377:1,378:1,382:3,385:1,392:1,393:1,396:2,397:2,398:2,399:1,400:1,401:1,402:1,403:1,404:1,405:1,406:1,407:1,408:1,409:1,410:1,414:4,415:1,416:1,417:2,420:1,421:1,422:2,424:1,425:2,426:2,427:2,428:2,430:3,438:3,439:3,440:3,443:2,444:2,445:2,446:2,447:6,448:6,449:2,450:2,464:2,468:3,476:2,479:1,480:2,65535:0};function vs(e){return e.slice(0,3)=="of:"&&(e=e.slice(3)),e.charCodeAt(0)==61&&(e=e.slice(1),e.charCodeAt(0)==61&&(e=e.slice(1))),e=e.replace(/COM\\.MICROSOFT\\./g,""),e=e.replace(/\\[((?:\\.[A-Z]+[0-9]+)(?::\\.[A-Z]+[0-9]+)?)\\]/g,function(t,r){return r.replace(/\\./g,"")}),e=e.replace(/\\[.(#[A-Z]*[?!])\\]/g,"$1"),e.replace(/[;~]/g,",").replace(/\\|/g,";")}function Vv(e){var t="of:="+e.replace(Z0,"$1[.$2$3$4$5]").replace(/\\]:\\[/g,":");return t.replace(/;/g,"|").replace(/,/g,";")}function n0(e){var t=e.split(":"),r=t[0].split(".")[0];return[r,t[0].split(".")[1]+(t.length>1?":"+(t[1].split(".")[1]||t[1].split(".")[0]):"")]}function Xv(e){return e.replace(/\\./,"!")}var ba={},xa={},Pa=typeof Map!="undefined";function ri(e,t,r){var a=0,n=e.length;if(r){if(Pa?r.has(t):Object.prototype.hasOwnProperty.call(r,t)){for(var i=Pa?r.get(t):r[t];a<i.length;++a)if(e[i[a]].t===t)return e.Count++,i[a]}}else for(;a<n;++a)if(e[a].t===t)return e.Count++,a;return e[n]={t},e.Count++,e.Unique++,r&&(Pa?(r.has(t)||r.set(t,[]),r.get(t).push(n)):(Object.prototype.hasOwnProperty.call(r,t)||(r[t]=[]),r[t].push(n))),n}function Gn(e,t){var r={min:e+1,max:e+1},a=-1;return t.MDW&&(pr=t.MDW),t.width!=null?r.customWidth=1:t.wpx!=null?a=ja(t.wpx):t.wch!=null&&(a=t.wch),a>-1?(r.width=Nn(a),r.customWidth=1):t.width!=null&&(r.width=t.width),t.hidden&&(r.hidden=!0),t.level!=null&&(r.outlineLevel=r.level=t.level),r}function Xt(e,t){if(e){var r=[.7,.7,.75,.75,.3,.3];t=="xlml"&&(r=[1,1,1,1,.5,.5]),e.left==null&&(e.left=r[0]),e.right==null&&(e.right=r[1]),e.top==null&&(e.top=r[2]),e.bottom==null&&(e.bottom=r[3]),e.header==null&&(e.header=r[4]),e.footer==null&&(e.footer=r[5])}}function Lt(e,t,r){var a=r.revssf[t.z!=null?t.z:"General"],n=60,i=e.length;if(a==null&&r.ssf){for(;n<392;++n)if(r.ssf[n]==null){ot(t.z,n),r.ssf[n]=t.z,r.revssf[t.z]=a=n;break}}for(n=0;n!=i;++n)if(e[n].numFmtId===a)return n;return e[i]={numFmtId:a,fontId:0,fillId:0,borderId:0,xfId:0,applyNumberFormat:1},i}function oc(e,t,r,a,n,i){try{a.cellNF&&(e.z=me[t])}catch(f){if(a.WTF)throw f}if(!(e.t==="z"&&!a.cellStyles)){if(e.t==="d"&&typeof e.v=="string"&&(e.v=Xe(e.v)),(!a||a.cellText!==!1)&&e.t!=="z")try{if(me[t]==null&&ot(Wo[t]||"General",t),e.t==="e")e.w=e.w||kt[e.v];else if(t===0)if(e.t==="n")(e.v|0)===e.v?e.w=e.v.toString(10):e.w=Wa(e.v);else if(e.t==="d"){var s=sr(e.v);(s|0)===s?e.w=s.toString(10):e.w=Wa(s)}else{if(e.v===void 0)return"";e.w=zt(e.v,xa)}else e.t==="d"?e.w=Mr(t,sr(e.v),xa):e.w=Mr(t,e.v,xa)}catch(f){if(a.WTF)throw f}if(a.cellStyles&&r!=null)try{e.s=i.Fills[r],e.s.fgColor&&e.s.fgColor.theme&&!e.s.fgColor.rgb&&(e.s.fgColor.rgb=On(n.themeElements.clrScheme[e.s.fgColor.theme].rgb,e.s.fgColor.tint||0),a.WTF&&(e.s.fgColor.raw_rgb=n.themeElements.clrScheme[e.s.fgColor.theme].rgb)),e.s.bgColor&&e.s.bgColor.theme&&(e.s.bgColor.rgb=On(n.themeElements.clrScheme[e.s.bgColor.theme].rgb,e.s.bgColor.tint||0),a.WTF&&(e.s.bgColor.raw_rgb=n.themeElements.clrScheme[e.s.bgColor.theme].rgb))}catch(f){if(a.WTF&&i.Fills)throw f}}}function Gv(e,t,r){if(e&&e["!ref"]){var a=De(e["!ref"]);if(a.e.c<a.s.c||a.e.r<a.s.r)throw new Error("Bad range ("+r+"): "+e["!ref"])}}function zv(e,t){var r=De(t);r.s.r<=r.e.r&&r.s.c<=r.e.c&&r.s.r>=0&&r.s.c>=0&&(e["!ref"]=ke(r))}var $v=/<(?:\\w:)?mergeCell ref="[A-Z0-9:]+"\\s*[\\/]?>/g,jv=/<(?:\\w+:)?sheetData[^>]*>([\\s\\S]*)<\\/(?:\\w+:)?sheetData>/,Kv=/<(?:\\w:)?hyperlink [^>]*>/mg,Yv=/"(\\w*:\\w*)"/,Jv=/<(?:\\w:)?col\\b[^>]*[\\/]?>/g,qv=/<(?:\\w:)?autoFilter[^>]*([\\/]|>([\\s\\S]*)<\\/(?:\\w:)?autoFilter)>/g,Zv=/<(?:\\w:)?pageMargins[^>]*\\/>/g,lc=/<(?:\\w:)?sheetPr\\b(?:[^>a-z][^>]*)?\\/>/,Qv=/<(?:\\w:)?sheetPr[^>]*(?:[\\/]|>([\\s\\S]*)<\\/(?:\\w:)?sheetPr)>/,em=/<(?:\\w:)?sheetViews[^>]*(?:[\\/]|>([\\s\\S]*)<\\/(?:\\w:)?sheetViews)>/;function rm(e,t,r,a,n,i,s){if(!e)return e;a||(a={"!id":{}}),Ke!=null&&t.dense==null&&(t.dense=Ke);var f=t.dense?[]:{},c={s:{r:2e6,c:2e6},e:{r:0,c:0}},o="",l="",h=e.match(jv);h?(o=e.slice(0,h.index),l=e.slice(h.index+h[0].length)):o=l=e;var x=o.match(lc);x?ti(x[0],f,n,r):(x=o.match(Qv))&&am(x[0],x[1]||"",f,n,r,s,i);var d=(o.match(/<(?:\\w*:)?dimension/)||{index:-1}).index;if(d>0){var v=o.slice(d,d+50).match(Yv);v&&zv(f,v[1])}var u=o.match(em);u&&u[1]&&mm(u[1],n);var m=[];if(t.cellStyles){var w=o.match(Jv);w&&um(m,w)}h&&_m(h[1],f,t,c,i,s);var T=l.match(qv);T&&(f["!autofilter"]=xm(T[0]));var g=[],N=l.match($v);if(N)for(d=0;d!=N.length;++d)g[d]=De(N[d].slice(N[d].indexOf('"')+1));var L=l.match(Kv);L&&cm(f,L,a);var O=l.match(Zv);if(O&&(f["!margins"]=om(ge(O[0]))),!f["!ref"]&&c.e.c>=c.s.c&&c.e.r>=c.s.r&&(f["!ref"]=ke(c)),t.sheetRows>0&&f["!ref"]){var F=De(f["!ref"]);t.sheetRows<=+F.e.r&&(F.e.r=t.sheetRows-1,F.e.r>c.e.r&&(F.e.r=c.e.r),F.e.r<F.s.r&&(F.s.r=F.e.r),F.e.c>c.e.c&&(F.e.c=c.e.c),F.e.c<F.s.c&&(F.s.c=F.e.c),f["!fullref"]=f["!ref"],f["!ref"]=ke(F))}return m.length>0&&(f["!cols"]=m),g.length>0&&(f["!merges"]=g),f}function tm(e){if(e.length===0)return"";for(var t='<mergeCells count="'+e.length+'">',r=0;r!=e.length;++r)t+='<mergeCell ref="'+ke(e[r])+'"/>';return t+"</mergeCells>"}function ti(e,t,r,a){var n=ge(e);r.Sheets[a]||(r.Sheets[a]={}),n.codeName&&(r.Sheets[a].CodeName=Oe(Me(n.codeName)))}function am(e,t,r,a,n){ti(e.slice(0,e.indexOf(">")),r,a,n)}function nm(e,t,r,a,n){var i=!1,s={},f=null;if(a.bookType!=="xlsx"&&t.vbaraw){var c=t.SheetNames[r];try{t.Workbook&&(c=t.Workbook.Sheets[r].CodeName||c)}catch{}i=!0,s.codeName=ct(Be(c))}if(e&&e["!outline"]){var o={summaryBelow:1,summaryRight:1};e["!outline"].above&&(o.summaryBelow=0),e["!outline"].left&&(o.summaryRight=0),f=(f||"")+te("outlinePr",null,o)}!i&&!f||(n[n.length]=te("sheetPr",f,s))}var im=["objects","scenarios","selectLockedCells","selectUnlockedCells"],sm=["formatColumns","formatRows","formatCells","insertColumns","insertRows","insertHyperlinks","deleteColumns","deleteRows","sort","autoFilter","pivotTables"];function fm(e){var t={sheet:1};return im.forEach(function(r){e[r]!=null&&e[r]&&(t[r]="1")}),sm.forEach(function(r){e[r]!=null&&!e[r]&&(t[r]="0")}),e.password&&(t.password=Y0(e.password).toString(16).toUpperCase()),te("sheetProtection",null,t)}function cm(e,t,r){for(var a=Array.isArray(e),n=0;n!=t.length;++n){var i=ge(Me(t[n]),!0);if(!i.ref)return;var s=((r||{})["!id"]||[])[i.id];s?(i.Target=s.Target,i.location&&(i.Target+="#"+Oe(i.location))):(i.Target="#"+Oe(i.location),s={Target:i.Target,TargetMode:"Internal"}),i.Rel=s,i.tooltip&&(i.Tooltip=i.tooltip,delete i.tooltip);for(var f=De(i.ref),c=f.s.r;c<=f.e.r;++c)for(var o=f.s.c;o<=f.e.c;++o){var l=pe({c:o,r:c});a?(e[c]||(e[c]=[]),e[c][o]||(e[c][o]={t:"z",v:void 0}),e[c][o].l=i):(e[l]||(e[l]={t:"z",v:void 0}),e[l].l=i)}}}function om(e){var t={};return["left","right","top","bottom","header","footer"].forEach(function(r){e[r]&&(t[r]=parseFloat(e[r]))}),t}function lm(e){return Xt(e),te("pageMargins",null,e)}function um(e,t){for(var r=!1,a=0;a!=t.length;++a){var n=ge(t[a],!0);n.hidden&&(n.hidden=He(n.hidden));var i=parseInt(n.min,10)-1,s=parseInt(n.max,10)-1;for(n.outlineLevel&&(n.level=+n.outlineLevel||0),delete n.min,delete n.max,n.width=+n.width,!r&&n.width&&(r=!0,J0(n.width)),Ot(n);i<=s;)e[i++]=Ue(n)}}function hm(e,t){for(var r=["<cols>"],a,n=0;n!=t.length;++n)(a=t[n])&&(r[r.length]=te("col",null,Gn(n,a)));return r[r.length]="</cols>",r.join("")}function xm(e){var t={ref:(e.match(/ref="([^"]*)"/)||[])[1]};return t}function dm(e,t,r,a){var n=typeof e.ref=="string"?e.ref:ke(e.ref);r.Workbook||(r.Workbook={Sheets:[]}),r.Workbook.Names||(r.Workbook.Names=[]);var i=r.Workbook.Names,s=yr(n);s.s.r==s.e.r&&(s.e.r=yr(t["!ref"]).e.r,n=ke(s));for(var f=0;f<i.length;++f){var c=i[f];if(c.Name=="_xlnm._FilterDatabase"&&c.Sheet==a){c.Ref="'"+r.SheetNames[a]+"'!"+n;break}}return f==i.length&&i.push({Name:"_xlnm._FilterDatabase",Sheet:a,Ref:"'"+r.SheetNames[a]+"'!"+n}),te("autoFilter",null,{ref:n})}var vm=/<(?:\\w:)?sheetView(?:[^>a-z][^>]*)?\\/?>/;function mm(e,t){t.Views||(t.Views=[{}]),(e.match(vm)||[]).forEach(function(r,a){var n=ge(r);t.Views[a]||(t.Views[a]={}),+n.zoomScale&&(t.Views[a].zoom=+n.zoomScale),He(n.rightToLeft)&&(t.Views[a].RTL=!0)})}function pm(e,t,r,a){var n={workbookViewId:"0"};return(((a||{}).Workbook||{}).Views||[])[0]&&(n.rightToLeft=a.Workbook.Views[0].RTL?"1":"0"),te("sheetViews",te("sheetView",null,n),{})}function gm(e,t,r,a){if(e.c&&r["!comments"].push([t,e.c]),e.v===void 0&&typeof e.f!="string"||e.t==="z"&&!e.f)return"";var n="",i=e.t,s=e.v;if(e.t!=="z")switch(e.t){case"b":n=e.v?"1":"0";break;case"n":n=""+e.v;break;case"e":n=kt[e.v];break;case"d":a&&a.cellDates?n=Xe(e.v,-1).toISOString():(e=Ue(e),e.t="n",n=""+(e.v=sr(Xe(e.v)))),typeof e.z=="undefined"&&(e.z=me[14]);break;default:n=e.v;break}var f=xr("v",Be(n)),c={r:t},o=Lt(a.cellXfs,e,a);switch(o!==0&&(c.s=o),e.t){case"n":break;case"d":c.t="d";break;case"b":c.t="b";break;case"e":c.t="e";break;case"z":break;default:if(e.v==null){delete e.t;break}if(e.v.length>32767)throw new Error("Text length must not exceed 32767 characters");if(a&&a.bookSST){f=xr("v",""+ri(a.Strings,e.v,a.revStrings)),c.t="s";break}c.t="str";break}if(e.t!=i&&(e.t=i,e.v=s),typeof e.f=="string"&&e.f){var l=e.F&&e.F.slice(0,t.length)==t?{t:"array",ref:e.F}:null;f=te("f",Be(e.f),l)+(e.v!=null?f:"")}return e.l&&r["!links"].push([t,e.l]),e.D&&(c.cm=1),te("c",f,c)}var _m=function(){var e=/<(?:\\w+:)?c[ \\/>]/,t=/<\\/(?:\\w+:)?row>/,r=/r=["']([^"']*)["']/,a=/<(?:\\w+:)?is>([\\S\\s]*?)<\\/(?:\\w+:)?is>/,n=/ref=["']([^"']*)["']/,i=Ha("v"),s=Ha("f");return function(c,o,l,h,x,d){for(var v=0,u="",m=[],w=[],T=0,g=0,N=0,L="",O,F,b=0,R=0,V,X,P=0,ee=0,le=Array.isArray(d.CellXf),re,de=[],ue=[],Fe=Array.isArray(o),ce=[],xe={},K=!1,C=!!l.sheetStubs,U=c.split(t),I=0,D=U.length;I!=D;++I){u=U[I].trim();var j=u.length;if(j!==0){var se=0;e:for(v=0;v<j;++v)switch(u[v]){case">":if(u[v-1]!="/"){++v;break e}if(l&&l.cellStyles){if(F=ge(u.slice(se,v),!0),b=F.r!=null?parseInt(F.r,10):b+1,R=-1,l.sheetRows&&l.sheetRows<b)continue;xe={},K=!1,F.ht&&(K=!0,xe.hpt=parseFloat(F.ht),xe.hpx=ma(xe.hpt)),F.hidden=="1"&&(K=!0,xe.hidden=!0),F.outlineLevel!=null&&(K=!0,xe.level=+F.outlineLevel),K&&(ce[b-1]=xe)}break;case"<":se=v;break}if(se>=v)break;if(F=ge(u.slice(se,v),!0),b=F.r!=null?parseInt(F.r,10):b+1,R=-1,!(l.sheetRows&&l.sheetRows<b)){h.s.r>b-1&&(h.s.r=b-1),h.e.r<b-1&&(h.e.r=b-1),l&&l.cellStyles&&(xe={},K=!1,F.ht&&(K=!0,xe.hpt=parseFloat(F.ht),xe.hpx=ma(xe.hpt)),F.hidden=="1"&&(K=!0,xe.hidden=!0),F.outlineLevel!=null&&(K=!0,xe.level=+F.outlineLevel),K&&(ce[b-1]=xe)),m=u.slice(v).split(e);for(var Z=0;Z!=m.length&&m[Z].trim().charAt(0)=="<";++Z);for(m=m.slice(Z),v=0;v!=m.length;++v)if(u=m[v].trim(),u.length!==0){if(w=u.match(r),T=v,g=0,N=0,u="<c "+(u.slice(0,1)=="<"?">":"")+u,w!=null&&w.length===2){for(T=0,L=w[1],g=0;g!=L.length&&!((N=L.charCodeAt(g)-64)<1||N>26);++g)T=26*T+N;--T,R=T}else++R;for(g=0;g!=u.length&&u.charCodeAt(g)!==62;++g);if(++g,F=ge(u.slice(0,g),!0),F.r||(F.r=pe({r:b-1,c:R})),L=u.slice(g),O={t:""},(w=L.match(i))!=null&&w[1]!==""&&(O.v=Oe(w[1])),l.cellFormula){if((w=L.match(s))!=null&&w[1]!==""){if(O.f=Oe(Me(w[1])).replace(/\\r\\n/g,\`
\`),l.xlfn||(O.f=us(O.f)),w[0].indexOf('t="array"')>-1)O.F=(L.match(n)||[])[1],O.F.indexOf(":")>-1&&de.push([De(O.F),O.F]);else if(w[0].indexOf('t="shared"')>-1){X=ge(w[0]);var Q=Oe(Me(w[1]));l.xlfn||(Q=us(Q)),ue[parseInt(X.si,10)]=[X,Q,F.r]}}else(w=L.match(/<f[^>]*\\/>/))&&(X=ge(w[0]),ue[X.si]&&(O.f=vd(ue[X.si][1],ue[X.si][2],F.r)));var Y=Ge(F.r);for(g=0;g<de.length;++g)Y.r>=de[g][0].s.r&&Y.r<=de[g][0].e.r&&Y.c>=de[g][0].s.c&&Y.c<=de[g][0].e.c&&(O.F=de[g][1])}if(F.t==null&&O.v===void 0)if(O.f||O.F)O.v=0,O.t="n";else if(C)O.t="z";else continue;else O.t=F.t||"n";switch(h.s.c>R&&(h.s.c=R),h.e.c<R&&(h.e.c=R),O.t){case"n":if(O.v==""||O.v==null){if(!C)continue;O.t="z"}else O.v=parseFloat(O.v);break;case"s":if(typeof O.v=="undefined"){if(!C)continue;O.t="z"}else V=ba[parseInt(O.v,10)],O.v=V.t,O.r=V.r,l.cellHTML&&(O.h=V.h);break;case"str":O.t="s",O.v=O.v!=null?Me(O.v):"",l.cellHTML&&(O.h=I0(O.v));break;case"inlineStr":w=L.match(a),O.t="s",w!=null&&(V=K0(w[1]))?(O.v=V.t,l.cellHTML&&(O.h=V.h)):O.v="";break;case"b":O.v=He(O.v);break;case"d":l.cellDates?O.v=Xe(O.v,1):(O.v=sr(Xe(O.v,1)),O.t="n");break;case"e":(!l||l.cellText!==!1)&&(O.w=O.v),O.v=hf[O.v];break}if(P=ee=0,re=null,le&&F.s!==void 0&&(re=d.CellXf[F.s],re!=null&&(re.numFmtId!=null&&(P=re.numFmtId),l.cellStyles&&re.fillId!=null&&(ee=re.fillId))),oc(O,P,ee,l,x,d),l.cellDates&&le&&O.t=="n"&&qt(me[P])&&(O.t="d",O.v=Un(O.v)),F.cm&&l.xlmeta){var we=(l.xlmeta.Cell||[])[+F.cm-1];we&&we.type=="XLDAPR"&&(O.D=!0)}if(Fe){var A=Ge(F.r);o[A.r]||(o[A.r]=[]),o[A.r][A.c]=O}else o[F.r]=O}}}}ce.length>0&&(o["!rows"]=ce)}}();function wm(e,t,r,a){var n=[],i=[],s=De(e["!ref"]),f="",c,o="",l=[],h=0,x=0,d=e["!rows"],v=Array.isArray(e),u={r:o},m,w=-1;for(x=s.s.c;x<=s.e.c;++x)l[x]=Ve(x);for(h=s.s.r;h<=s.e.r;++h){for(i=[],o=$e(h),x=s.s.c;x<=s.e.c;++x){c=l[x]+o;var T=v?(e[h]||[])[x]:e[c];T!==void 0&&(f=gm(T,c,e,t,r,a))!=null&&i.push(f)}(i.length>0||d&&d[h])&&(u={r:o},d&&d[h]&&(m=d[h],m.hidden&&(u.hidden=1),w=-1,m.hpx?w=Ka(m.hpx):m.hpt&&(w=m.hpt),w>-1&&(u.ht=w,u.customHeight=1),m.level&&(u.outlineLevel=m.level)),n[n.length]=te("row",i.join(""),u))}if(d)for(;h<d.length;++h)d&&d[h]&&(u={r:h+1},m=d[h],m.hidden&&(u.hidden=1),w=-1,m.hpx?w=Ka(m.hpx):m.hpt&&(w=m.hpt),w>-1&&(u.ht=w,u.customHeight=1),m.level&&(u.outlineLevel=m.level),n[n.length]=te("row","",u));return n.join("")}function uc(e,t,r,a){var n=[Qe,te("worksheet",null,{xmlns:Zt[0],"xmlns:r":ir.r})],i=r.SheetNames[e],s=0,f="",c=r.Sheets[i];c==null&&(c={});var o=c["!ref"]||"A1",l=De(o);if(l.e.c>16383||l.e.r>1048575){if(t.WTF)throw new Error("Range "+o+" exceeds format limit A1:XFD1048576");l.e.c=Math.min(l.e.c,16383),l.e.r=Math.min(l.e.c,1048575),o=ke(l)}a||(a={}),c["!comments"]=[];var h=[];nm(c,r,e,t,n),n[n.length]=te("dimension",null,{ref:o}),n[n.length]=pm(c,t,e,r),t.sheetFormat&&(n[n.length]=te("sheetFormatPr",null,{defaultRowHeight:t.sheetFormat.defaultRowHeight||"16",baseColWidth:t.sheetFormat.baseColWidth||"10",outlineLevelRow:t.sheetFormat.outlineLevelRow||"7"})),c["!cols"]!=null&&c["!cols"].length>0&&(n[n.length]=hm(c,c["!cols"])),n[s=n.length]="<sheetData/>",c["!links"]=[],c["!ref"]!=null&&(f=wm(c,t,e,r,a),f.length>0&&(n[n.length]=f)),n.length>s+1&&(n[n.length]="</sheetData>",n[s]=n[s].replace("/>",">")),c["!protect"]&&(n[n.length]=fm(c["!protect"])),c["!autofilter"]!=null&&(n[n.length]=dm(c["!autofilter"],c,r,e)),c["!merges"]!=null&&c["!merges"].length>0&&(n[n.length]=tm(c["!merges"]));var x=-1,d,v=-1;return c["!links"].length>0&&(n[n.length]="<hyperlinks>",c["!links"].forEach(function(u){u[1].Target&&(d={ref:u[0]},u[1].Target.charAt(0)!="#"&&(v=Le(a,-1,Be(u[1].Target).replace(/#.*$/,""),Ee.HLINK),d["r:id"]="rId"+v),(x=u[1].Target.indexOf("#"))>-1&&(d.location=Be(u[1].Target.slice(x+1))),u[1].Tooltip&&(d.tooltip=Be(u[1].Tooltip)),n[n.length]=te("hyperlink",null,d))}),n[n.length]="</hyperlinks>"),delete c["!links"],c["!margins"]!=null&&(n[n.length]=lm(c["!margins"])),(!t||t.ignoreEC||t.ignoreEC==null)&&(n[n.length]=xr("ignoredErrors",te("ignoredError",null,{numberStoredAsText:1,sqref:o}))),h.length>0&&(v=Le(a,-1,"../drawings/drawing"+(e+1)+".xml",Ee.DRAW),n[n.length]=te("drawing",null,{"r:id":"rId"+v}),c["!drawing"]=h),c["!comments"].length>0&&(v=Le(a,-1,"../drawings/vmlDrawing"+(e+1)+".vml",Ee.VML),n[n.length]=te("legacyDrawing",null,{"r:id":"rId"+v}),c["!legacy"]=v),n.length>1&&(n[n.length]="</worksheet>",n[1]=n[1].replace("/>",">")),n.join("")}function km(e,t){var r={},a=e.l+t;r.r=e.read_shift(4),e.l+=4;var n=e.read_shift(2);e.l+=1;var i=e.read_shift(1);return e.l=a,i&7&&(r.level=i&7),i&16&&(r.hidden=!0),i&32&&(r.hpt=n/20),r}function Tm(e,t,r){var a=G(145),n=(r["!rows"]||[])[e]||{};a.write_shift(4,e),a.write_shift(4,0);var i=320;n.hpx?i=Ka(n.hpx)*20:n.hpt&&(i=n.hpt*20),a.write_shift(2,i),a.write_shift(1,0);var s=0;n.level&&(s|=n.level),n.hidden&&(s|=16),(n.hpx||n.hpt)&&(s|=32),a.write_shift(1,s),a.write_shift(1,0);var f=0,c=a.l;a.l+=4;for(var o={r:e,c:0},l=0;l<16;++l)if(!(t.s.c>l+1<<10||t.e.c<l<<10)){for(var h=-1,x=-1,d=l<<10;d<l+1<<10;++d){o.c=d;var v=Array.isArray(r)?(r[o.r]||[])[o.c]:r[pe(o)];v&&(h<0&&(h=d),x=d)}h<0||(++f,a.write_shift(4,h),a.write_shift(4,x))}var u=a.l;return a.l=c,a.write_shift(4,f),a.l=u,a.length>a.l?a.slice(0,a.l):a}function Em(e,t,r,a){var n=Tm(a,r,t);(n.length>17||(t["!rows"]||[])[a])&&J(e,0,n)}var Sm=ta,Fm=wa;function ym(){}function Am(e,t){var r={},a=e[e.l];return++e.l,r.above=!(a&64),r.left=!(a&128),e.l+=18,r.name=Il(e,t-19),r}function Cm(e,t,r){r==null&&(r=G(84+4*e.length));var a=192;t&&(t.above&&(a&=-65),t.left&&(a&=-129)),r.write_shift(1,a);for(var n=1;n<3;++n)r.write_shift(1,0);return Cn({auto:1},r),r.write_shift(-4,-1),r.write_shift(-4,-1),ff(e,r),r.slice(0,r.l)}function Dm(e){var t=Yr(e);return[t]}function Im(e,t,r){return r==null&&(r=G(8)),Qt(t,r)}function Om(e){var t=ea(e);return[t]}function Nm(e,t,r){return r==null&&(r=G(4)),ra(t,r)}function Rm(e){var t=Yr(e),r=e.read_shift(1);return[t,r,"b"]}function bm(e,t,r){return r==null&&(r=G(9)),Qt(t,r),r.write_shift(1,e.v?1:0),r}function Pm(e){var t=ea(e),r=e.read_shift(1);return[t,r,"b"]}function Lm(e,t,r){return r==null&&(r=G(5)),ra(t,r),r.write_shift(1,e.v?1:0),r}function Bm(e){var t=Yr(e),r=e.read_shift(1);return[t,r,"e"]}function Mm(e,t,r){return r==null&&(r=G(9)),Qt(t,r),r.write_shift(1,e.v),r}function Um(e){var t=ea(e),r=e.read_shift(1);return[t,r,"e"]}function Wm(e,t,r){return r==null&&(r=G(8)),ra(t,r),r.write_shift(1,e.v),r.write_shift(2,0),r.write_shift(1,0),r}function Hm(e){var t=Yr(e),r=e.read_shift(4);return[t,r,"s"]}function Vm(e,t,r){return r==null&&(r=G(12)),Qt(t,r),r.write_shift(4,t.v),r}function Xm(e){var t=ea(e),r=e.read_shift(4);return[t,r,"s"]}function Gm(e,t,r){return r==null&&(r=G(8)),ra(t,r),r.write_shift(4,t.v),r}function zm(e){var t=Yr(e),r=gr(e);return[t,r,"n"]}function $m(e,t,r){return r==null&&(r=G(16)),Qt(t,r),jt(e.v,r),r}function hc(e){var t=ea(e),r=gr(e);return[t,r,"n"]}function jm(e,t,r){return r==null&&(r=G(12)),ra(t,r),jt(e.v,r),r}function Km(e){var t=Yr(e),r=X0(e);return[t,r,"n"]}function Ym(e,t,r){return r==null&&(r=G(12)),Qt(t,r),cf(e.v,r),r}function Jm(e){var t=ea(e),r=X0(e);return[t,r,"n"]}function qm(e,t,r){return r==null&&(r=G(8)),ra(t,r),cf(e.v,r),r}function Zm(e){var t=Yr(e),r=W0(e);return[t,r,"is"]}function Qm(e){var t=Yr(e),r=wr(e);return[t,r,"str"]}function ep(e,t,r){return r==null&&(r=G(12+4*e.v.length)),Qt(t,r),lr(e.v,r),r.length>r.l?r.slice(0,r.l):r}function rp(e){var t=ea(e),r=wr(e);return[t,r,"str"]}function tp(e,t,r){return r==null&&(r=G(8+4*e.v.length)),ra(t,r),lr(e.v,r),r.length>r.l?r.slice(0,r.l):r}function ap(e,t,r){var a=e.l+t,n=Yr(e);n.r=r["!row"];var i=e.read_shift(1),s=[n,i,"b"];if(r.cellFormula){e.l+=2;var f=Xn(e,a-e.l,r);s[3]=mr(f,null,n,r.supbooks,r)}else e.l=a;return s}function np(e,t,r){var a=e.l+t,n=Yr(e);n.r=r["!row"];var i=e.read_shift(1),s=[n,i,"e"];if(r.cellFormula){e.l+=2;var f=Xn(e,a-e.l,r);s[3]=mr(f,null,n,r.supbooks,r)}else e.l=a;return s}function ip(e,t,r){var a=e.l+t,n=Yr(e);n.r=r["!row"];var i=gr(e),s=[n,i,"n"];if(r.cellFormula){e.l+=2;var f=Xn(e,a-e.l,r);s[3]=mr(f,null,n,r.supbooks,r)}else e.l=a;return s}function sp(e,t,r){var a=e.l+t,n=Yr(e);n.r=r["!row"];var i=wr(e),s=[n,i,"str"];if(r.cellFormula){e.l+=2;var f=Xn(e,a-e.l,r);s[3]=mr(f,null,n,r.supbooks,r)}else e.l=a;return s}var fp=ta,cp=wa;function op(e,t){return t==null&&(t=G(4)),t.write_shift(4,e),t}function lp(e,t){var r=e.l+t,a=ta(e,16),n=H0(e),i=wr(e),s=wr(e),f=wr(e);e.l=r;var c={rfx:a,relId:n,loc:i,display:f};return s&&(c.Tooltip=s),c}function up(e,t){var r=G(50+4*(e[1].Target.length+(e[1].Tooltip||"").length));wa({s:Ge(e[0]),e:Ge(e[0])},r),V0("rId"+t,r);var a=e[1].Target.indexOf("#"),n=a==-1?"":e[1].Target.slice(a+1);return lr(n||"",r),lr(e[1].Tooltip||"",r),lr("",r),r.slice(0,r.l)}function hp(){}function xp(e,t,r){var a=e.l+t,n=of(e,16),i=e.read_shift(1),s=[n];if(s[2]=i,r.cellFormula){var f=Bv(e,a-e.l,r);s[1]=f}else e.l=a;return s}function dp(e,t,r){var a=e.l+t,n=ta(e,16),i=[n];if(r.cellFormula){var s=Uv(e,a-e.l,r);i[1]=s,e.l=a}else e.l=a;return i}function vp(e,t,r){r==null&&(r=G(18));var a=Gn(e,t);r.write_shift(-4,e),r.write_shift(-4,e),r.write_shift(4,(a.width||10)*256),r.write_shift(4,0);var n=0;return t.hidden&&(n|=1),typeof a.width=="number"&&(n|=2),t.level&&(n|=t.level<<8),r.write_shift(2,n),r}var xc=["left","right","top","bottom","header","footer"];function mp(e){var t={};return xc.forEach(function(r){t[r]=gr(e,8)}),t}function pp(e,t){return t==null&&(t=G(6*8)),Xt(e),xc.forEach(function(r){jt(e[r],t)}),t}function gp(e){var t=e.read_shift(2);return e.l+=28,{RTL:t&32}}function _p(e,t,r){r==null&&(r=G(30));var a=924;return(((t||{}).Views||[])[0]||{}).RTL&&(a|=32),r.write_shift(2,a),r.write_shift(4,0),r.write_shift(4,0),r.write_shift(4,0),r.write_shift(1,0),r.write_shift(1,0),r.write_shift(2,0),r.write_shift(2,100),r.write_shift(2,0),r.write_shift(2,0),r.write_shift(2,0),r.write_shift(4,0),r}function wp(e){var t=G(24);return t.write_shift(4,4),t.write_shift(4,1),wa(e,t),t}function kp(e,t){return t==null&&(t=G(16*4+2)),t.write_shift(2,e.password?Y0(e.password):0),t.write_shift(4,1),[["objects",!1],["scenarios",!1],["formatCells",!0],["formatColumns",!0],["formatRows",!0],["insertColumns",!0],["insertRows",!0],["insertHyperlinks",!0],["deleteColumns",!0],["deleteRows",!0],["selectLockedCells",!1],["sort",!0],["autoFilter",!0],["pivotTables",!0],["selectUnlockedCells",!1]].forEach(function(r){r[1]?t.write_shift(4,e[r[0]]!=null&&!e[r[0]]?1:0):t.write_shift(4,e[r[0]]!=null&&e[r[0]]?0:1)}),t}function Tp(){}function Ep(){}function Sp(e,t,r,a,n,i,s){if(!e)return e;var f=t||{};a||(a={"!id":{}}),Ke!=null&&f.dense==null&&(f.dense=Ke);var c=f.dense?[]:{},o,l={s:{r:2e6,c:2e6},e:{r:0,c:0}},h=[],x=!1,d=!1,v,u,m,w,T,g,N,L,O,F=[];f.biff=12,f["!row"]=0;var b=0,R=!1,V=[],X={},P=f.supbooks||n.supbooks||[[]];if(P.sharedf=X,P.arrayf=V,P.SheetNames=n.SheetNames||n.Sheets.map(function(xe){return xe.name}),!f.supbooks&&(f.supbooks=P,n.Names))for(var ee=0;ee<n.Names.length;++ee)P[0][ee+1]=n.Names[ee];var le=[],re=[],de=!1;Ya[16]={n:"BrtShortReal",f:hc};var ue,Fe;if(wt(e,function(K,C,U){if(!d)switch(U){case 148:o=K;break;case 0:v=K,f.sheetRows&&f.sheetRows<=v.r&&(d=!0),L=$e(w=v.r),f["!row"]=v.r,(K.hidden||K.hpt||K.level!=null)&&(K.hpt&&(K.hpx=ma(K.hpt)),re[K.r]=K);break;case 2:case 3:case 4:case 5:case 6:case 7:case 8:case 9:case 10:case 11:case 13:case 14:case 15:case 16:case 17:case 18:case 62:switch(u={t:K[2]},K[2]){case"n":u.v=K[1];break;case"s":N=ba[K[1]],u.v=N.t,u.r=N.r;break;case"b":u.v=!!K[1];break;case"e":u.v=K[1],f.cellText!==!1&&(u.w=kt[u.v]);break;case"str":u.t="s",u.v=K[1];break;case"is":u.t="s",u.v=K[1].t;break}if((m=s.CellXf[K[0].iStyleRef])&&oc(u,m.numFmtId,null,f,i,s),T=K[0].c==-1?T+1:K[0].c,f.dense?(c[w]||(c[w]=[]),c[w][T]=u):c[Ve(T)+L]=u,f.cellFormula){for(R=!1,b=0;b<V.length;++b){var I=V[b];v.r>=I[0].s.r&&v.r<=I[0].e.r&&T>=I[0].s.c&&T<=I[0].e.c&&(u.F=ke(I[0]),R=!0)}!R&&K.length>3&&(u.f=K[3])}if(l.s.r>v.r&&(l.s.r=v.r),l.s.c>T&&(l.s.c=T),l.e.r<v.r&&(l.e.r=v.r),l.e.c<T&&(l.e.c=T),f.cellDates&&m&&u.t=="n"&&qt(me[m.numFmtId])){var D=At(u.v);D&&(u.t="d",u.v=new Date(D.y,D.m-1,D.d,D.H,D.M,D.S,D.u))}ue&&(ue.type=="XLDAPR"&&(u.D=!0),ue=void 0),Fe&&(Fe=void 0);break;case 1:case 12:if(!f.sheetStubs||x)break;u={t:"z",v:void 0},T=K[0].c==-1?T+1:K[0].c,f.dense?(c[w]||(c[w]=[]),c[w][T]=u):c[Ve(T)+L]=u,l.s.r>v.r&&(l.s.r=v.r),l.s.c>T&&(l.s.c=T),l.e.r<v.r&&(l.e.r=v.r),l.e.c<T&&(l.e.c=T),ue&&(ue.type=="XLDAPR"&&(u.D=!0),ue=void 0),Fe&&(Fe=void 0);break;case 176:F.push(K);break;case 49:ue=((f.xlmeta||{}).Cell||[])[K-1];break;case 494:var j=a["!id"][K.relId];for(j?(K.Target=j.Target,K.loc&&(K.Target+="#"+K.loc),K.Rel=j):K.relId==""&&(K.Target="#"+K.loc),w=K.rfx.s.r;w<=K.rfx.e.r;++w)for(T=K.rfx.s.c;T<=K.rfx.e.c;++T)f.dense?(c[w]||(c[w]=[]),c[w][T]||(c[w][T]={t:"z",v:void 0}),c[w][T].l=K):(g=pe({c:T,r:w}),c[g]||(c[g]={t:"z",v:void 0}),c[g].l=K);break;case 426:if(!f.cellFormula)break;V.push(K),O=f.dense?c[w][T]:c[Ve(T)+L],O.f=mr(K[1],l,{r:v.r,c:T},P,f),O.F=ke(K[0]);break;case 427:if(!f.cellFormula)break;X[pe(K[0].s)]=K[1],O=f.dense?c[w][T]:c[Ve(T)+L],O.f=mr(K[1],l,{r:v.r,c:T},P,f);break;case 60:if(!f.cellStyles)break;for(;K.e>=K.s;)le[K.e--]={width:K.w/256,hidden:!!(K.flags&1),level:K.level},de||(de=!0,J0(K.w/256)),Ot(le[K.e+1]);break;case 161:c["!autofilter"]={ref:ke(K)};break;case 476:c["!margins"]=K;break;case 147:n.Sheets[r]||(n.Sheets[r]={}),K.name&&(n.Sheets[r].CodeName=K.name),(K.above||K.left)&&(c["!outline"]={above:K.above,left:K.left});break;case 137:n.Views||(n.Views=[{}]),n.Views[0]||(n.Views[0]={}),K.RTL&&(n.Views[0].RTL=!0);break;case 485:break;case 64:case 1053:break;case 151:break;case 152:case 175:case 644:case 625:case 562:case 396:case 1112:case 1146:case 471:case 1050:case 649:case 1105:case 589:case 607:case 564:case 1055:case 168:case 174:case 1180:case 499:case 507:case 550:case 171:case 167:case 1177:case 169:case 1181:case 551:case 552:case 661:case 639:case 478:case 537:case 477:case 536:case 1103:case 680:case 1104:case 1024:case 663:case 535:case 678:case 504:case 1043:case 428:case 170:case 3072:case 50:case 2070:case 1045:break;case 35:x=!0;break;case 36:x=!1;break;case 37:h.push(U),x=!0;break;case 38:h.pop(),x=!1;break;default:if(!C.T){if(!x||f.WTF)throw new Error("Unexpected record 0x"+U.toString(16))}}},f),delete f.supbooks,delete f["!row"],!c["!ref"]&&(l.s.r<2e6||o&&(o.e.r>0||o.e.c>0||o.s.r>0||o.s.c>0))&&(c["!ref"]=ke(o||l)),f.sheetRows&&c["!ref"]){var ce=De(c["!ref"]);f.sheetRows<=+ce.e.r&&(ce.e.r=f.sheetRows-1,ce.e.r>l.e.r&&(ce.e.r=l.e.r),ce.e.r<ce.s.r&&(ce.s.r=ce.e.r),ce.e.c>l.e.c&&(ce.e.c=l.e.c),ce.e.c<ce.s.c&&(ce.s.c=ce.e.c),c["!fullref"]=c["!ref"],c["!ref"]=ke(ce))}return F.length>0&&(c["!merges"]=F),le.length>0&&(c["!cols"]=le),re.length>0&&(c["!rows"]=re),c}function Fp(e,t,r,a,n,i,s){if(t.v===void 0)return!1;var f="";switch(t.t){case"b":f=t.v?"1":"0";break;case"d":t=Ue(t),t.z=t.z||me[14],t.v=sr(Xe(t.v)),t.t="n";break;case"n":case"e":f=""+t.v;break;default:f=t.v;break}var c={r,c:a};switch(c.s=Lt(n.cellXfs,t,n),t.l&&i["!links"].push([pe(c),t.l]),t.c&&i["!comments"].push([pe(c),t.c]),t.t){case"s":case"str":return n.bookSST?(f=ri(n.Strings,t.v,n.revStrings),c.t="s",c.v=f,s?J(e,18,Gm(t,c)):J(e,7,Vm(t,c))):(c.t="str",s?J(e,17,tp(t,c)):J(e,6,ep(t,c))),!0;case"n":return t.v==(t.v|0)&&t.v>-1e3&&t.v<1e3?s?J(e,13,qm(t,c)):J(e,2,Ym(t,c)):s?J(e,16,jm(t,c)):J(e,5,$m(t,c)),!0;case"b":return c.t="b",s?J(e,15,Lm(t,c)):J(e,4,bm(t,c)),!0;case"e":return c.t="e",s?J(e,14,Wm(t,c)):J(e,3,Mm(t,c)),!0}return s?J(e,12,Nm(t,c)):J(e,1,Im(t,c)),!0}function yp(e,t,r,a){var n=De(t["!ref"]||"A1"),i,s="",f=[];J(e,145);var c=Array.isArray(t),o=n.e.r;t["!rows"]&&(o=Math.max(n.e.r,t["!rows"].length-1));for(var l=n.s.r;l<=o;++l){s=$e(l),Em(e,t,n,l);var h=!1;if(l<=n.e.r)for(var x=n.s.c;x<=n.e.c;++x){l===n.s.r&&(f[x]=Ve(x)),i=f[x]+s;var d=c?(t[l]||[])[x]:t[i];if(!d){h=!1;continue}h=Fp(e,d,l,x,a,t,h)}}J(e,146)}function Ap(e,t){!t||!t["!merges"]||(J(e,177,op(t["!merges"].length)),t["!merges"].forEach(function(r){J(e,176,cp(r))}),J(e,178))}function Cp(e,t){!t||!t["!cols"]||(J(e,390),t["!cols"].forEach(function(r,a){r&&J(e,60,vp(a,r))}),J(e,391))}function Dp(e,t){!t||!t["!ref"]||(J(e,648),J(e,649,wp(De(t["!ref"]))),J(e,650))}function Ip(e,t,r){t["!links"].forEach(function(a){if(a[1].Target){var n=Le(r,-1,a[1].Target.replace(/#.*$/,""),Ee.HLINK);J(e,494,up(a,n))}}),delete t["!links"]}function Op(e,t,r,a){if(t["!comments"].length>0){var n=Le(a,-1,"../drawings/vmlDrawing"+(r+1)+".vml",Ee.VML);J(e,551,V0("rId"+n)),t["!legacy"]=n}}function Np(e,t,r,a){if(t["!autofilter"]){var n=t["!autofilter"],i=typeof n.ref=="string"?n.ref:ke(n.ref);r.Workbook||(r.Workbook={Sheets:[]}),r.Workbook.Names||(r.Workbook.Names=[]);var s=r.Workbook.Names,f=yr(i);f.s.r==f.e.r&&(f.e.r=yr(t["!ref"]).e.r,i=ke(f));for(var c=0;c<s.length;++c){var o=s[c];if(o.Name=="_xlnm._FilterDatabase"&&o.Sheet==a){o.Ref="'"+r.SheetNames[a]+"'!"+i;break}}c==s.length&&s.push({Name:"_xlnm._FilterDatabase",Sheet:a,Ref:"'"+r.SheetNames[a]+"'!"+i}),J(e,161,wa(De(i))),J(e,162)}}function Rp(e,t,r){J(e,133),J(e,137,_p(t,r)),J(e,138),J(e,134)}function bp(e,t){t["!protect"]&&J(e,535,kp(t["!protect"]))}function Pp(e,t,r,a){var n=Ir(),i=r.SheetNames[e],s=r.Sheets[i]||{},f=i;try{r&&r.Workbook&&(f=r.Workbook.Sheets[e].CodeName||f)}catch{}var c=De(s["!ref"]||"A1");if(c.e.c>16383||c.e.r>1048575){if(t.WTF)throw new Error("Range "+(s["!ref"]||"A1")+" exceeds format limit A1:XFD1048576");c.e.c=Math.min(c.e.c,16383),c.e.r=Math.min(c.e.c,1048575)}return s["!links"]=[],s["!comments"]=[],J(n,129),(r.vbaraw||s["!outline"])&&J(n,147,Cm(f,s["!outline"])),J(n,148,Fm(c)),Rp(n,s,r.Workbook),Cp(n,s,e,t,r),yp(n,s,e,t,r),bp(n,s),Np(n,s,r,e),Ap(n,s),Ip(n,s,a),s["!margins"]&&J(n,476,pp(s["!margins"])),(!t||t.ignoreEC||t.ignoreEC==null)&&Dp(n,s),Op(n,s,e,a),J(n,130),n.end()}function Lp(e){var t=[],r=e.match(/^<c:numCache>/),a;(e.match(/<c:pt idx="(\\d*)">(.*?)<\\/c:pt>/mg)||[]).forEach(function(i){var s=i.match(/<c:pt idx="(\\d*?)"><c:v>(.*)<\\/c:v><\\/c:pt>/);s&&(t[+s[1]]=r?+s[2]:s[2])});var n=Oe((e.match(/<c:formatCode>([\\s\\S]*?)<\\/c:formatCode>/)||["","General"])[1]);return(e.match(/<c:f>(.*?)<\\/c:f>/mg)||[]).forEach(function(i){a=i.replace(/<.*?>/g,"")}),[t,n,a]}function Bp(e,t,r,a,n,i){var s=i||{"!type":"chart"};if(!e)return i;var f=0,c=0,o="A",l={s:{r:2e6,c:2e6},e:{r:0,c:0}};return(e.match(/<c:numCache>[\\s\\S]*?<\\/c:numCache>/gm)||[]).forEach(function(h){var x=Lp(h);l.s.r=l.s.c=0,l.e.c=f,o=Ve(f),x[0].forEach(function(d,v){s[o+$e(v)]={t:"n",v:d,z:x[1]},c=v}),l.e.r<c&&(l.e.r=c),++f}),f>0&&(s["!ref"]=ke(l)),s}function Mp(e,t,r,a,n){if(!e)return e;a||(a={"!id":{}});var i={"!type":"chart","!drawel":null,"!rel":""},s,f=e.match(lc);return f&&ti(f[0],i,n,r),(s=e.match(/drawing r:id="(.*?)"/))&&(i["!rel"]=s[1]),a["!id"][i["!rel"]]&&(i["!drawel"]=a["!id"][i["!rel"]]),i}function Up(e,t){e.l+=10;var r=wr(e,t-10);return{name:r}}function Wp(e,t,r,a,n){if(!e)return e;a||(a={"!id":{}});var i={"!type":"chart","!drawel":null,"!rel":""},s=[],f=!1;return wt(e,function(o,l,h){switch(h){case 550:i["!rel"]=o;break;case 651:n.Sheets[r]||(n.Sheets[r]={}),o.name&&(n.Sheets[r].CodeName=o.name);break;case 562:case 652:case 669:case 679:case 551:case 552:case 476:case 3072:break;case 35:f=!0;break;case 36:f=!1;break;case 37:s.push(h);break;case 38:s.pop();break;default:if(l.T>0)s.push(h);else if(l.T<0)s.pop();else if(!f||t.WTF)throw new Error("Unexpected record 0x"+h.toString(16))}},t),a["!id"][i["!rel"]]&&(i["!drawel"]=a["!id"][i["!rel"]]),i}var ai=[["allowRefreshQuery",!1,"bool"],["autoCompressPictures",!0,"bool"],["backupFile",!1,"bool"],["checkCompatibility",!1,"bool"],["CodeName",""],["date1904",!1,"bool"],["defaultThemeVersion",0,"int"],["filterPrivacy",!1,"bool"],["hidePivotFieldList",!1,"bool"],["promptedSolutions",!1,"bool"],["publishItems",!1,"bool"],["refreshAllConnections",!1,"bool"],["saveExternalLinkValues",!0,"bool"],["showBorderUnselectedTables",!0,"bool"],["showInkAnnotation",!0,"bool"],["showObjects","all"],["showPivotChartFilter",!1,"bool"],["updateLinks","userSet"]],Hp=[["activeTab",0,"int"],["autoFilterDateGrouping",!0,"bool"],["firstSheet",0,"int"],["minimized",!1,"bool"],["showHorizontalScroll",!0,"bool"],["showSheetTabs",!0,"bool"],["showVerticalScroll",!0,"bool"],["tabRatio",600,"int"],["visibility","visible"]],Vp=[],Xp=[["calcCompleted","true"],["calcMode","auto"],["calcOnSave","true"],["concurrentCalc","true"],["fullCalcOnLoad","false"],["fullPrecision","true"],["iterate","false"],["iterateCount","100"],["iterateDelta","0.001"],["refMode","A1"]];function ms(e,t){for(var r=0;r!=e.length;++r)for(var a=e[r],n=0;n!=t.length;++n){var i=t[n];if(a[i[0]]==null)a[i[0]]=i[1];else switch(i[2]){case"bool":typeof a[i[0]]=="string"&&(a[i[0]]=He(a[i[0]]));break;case"int":typeof a[i[0]]=="string"&&(a[i[0]]=parseInt(a[i[0]],10));break}}}function ps(e,t){for(var r=0;r!=t.length;++r){var a=t[r];if(e[a[0]]==null)e[a[0]]=a[1];else switch(a[2]){case"bool":typeof e[a[0]]=="string"&&(e[a[0]]=He(e[a[0]]));break;case"int":typeof e[a[0]]=="string"&&(e[a[0]]=parseInt(e[a[0]],10));break}}}function dc(e){ps(e.WBProps,ai),ps(e.CalcPr,Xp),ms(e.WBView,Hp),ms(e.Sheets,Vp),xa.date1904=He(e.WBProps.date1904)}function Gp(e){return!e.Workbook||!e.Workbook.WBProps?"false":He(e.Workbook.WBProps.date1904)?"true":"false"}var zp="][*?/\\\\".split("");function vc(e,t){if(e.length>31){if(t)return!1;throw new Error("Sheet names cannot exceed 31 chars")}var r=!0;return zp.forEach(function(a){if(e.indexOf(a)!=-1){if(!t)throw new Error("Sheet name cannot contain : \\\\ / ? * [ ]");r=!1}}),r}function $p(e,t,r){e.forEach(function(a,n){vc(a);for(var i=0;i<n;++i)if(a==e[i])throw new Error("Duplicate Sheet Name: "+a);if(r){var s=t&&t[n]&&t[n].CodeName||a;if(s.charCodeAt(0)==95&&s.length>22)throw new Error("Bad Code Name: Worksheet"+s)}})}function mc(e){if(!e||!e.SheetNames||!e.Sheets)throw new Error("Invalid Workbook");if(!e.SheetNames.length)throw new Error("Workbook is empty");var t=e.Workbook&&e.Workbook.Sheets||[];$p(e.SheetNames,t,!!e.vbaraw);for(var r=0;r<e.SheetNames.length;++r)Gv(e.Sheets[e.SheetNames[r]],e.SheetNames[r],r)}var jp=/<\\w+:workbook/;function Kp(e,t){if(!e)throw new Error("Could not find file");var r={AppVersion:{},WBProps:{},WBView:[],Sheets:[],CalcPr:{},Names:[],xmlns:""},a=!1,n="xmlns",i={},s=0;if(e.replace(Tr,function(c,o){var l=ge(c);switch(ut(l[0])){case"<?xml":break;case"<workbook":c.match(jp)&&(n="xmlns"+c.match(/<(\\w+):/)[1]),r.xmlns=l[n];break;case"</workbook>":break;case"<fileVersion":delete l[0],r.AppVersion=l;break;case"<fileVersion/>":case"</fileVersion>":break;case"<fileSharing":break;case"<fileSharing/>":break;case"<workbookPr":case"<workbookPr/>":ai.forEach(function(h){if(l[h[0]]!=null)switch(h[2]){case"bool":r.WBProps[h[0]]=He(l[h[0]]);break;case"int":r.WBProps[h[0]]=parseInt(l[h[0]],10);break;default:r.WBProps[h[0]]=l[h[0]]}}),l.codeName&&(r.WBProps.CodeName=Me(l.codeName));break;case"</workbookPr>":break;case"<workbookProtection":break;case"<workbookProtection/>":break;case"<bookViews":case"<bookViews>":case"</bookViews>":break;case"<workbookView":case"<workbookView/>":delete l[0],r.WBView.push(l);break;case"</workbookView>":break;case"<sheets":case"<sheets>":case"</sheets>":break;case"<sheet":switch(l.state){case"hidden":l.Hidden=1;break;case"veryHidden":l.Hidden=2;break;default:l.Hidden=0}delete l.state,l.name=Oe(Me(l.name)),delete l[0],r.Sheets.push(l);break;case"</sheet>":break;case"<functionGroups":case"<functionGroups/>":break;case"<functionGroup":break;case"<externalReferences":case"</externalReferences>":case"<externalReferences>":break;case"<externalReference":break;case"<definedNames/>":break;case"<definedNames>":case"<definedNames":a=!0;break;case"</definedNames>":a=!1;break;case"<definedName":i={},i.Name=Me(l.name),l.comment&&(i.Comment=l.comment),l.localSheetId&&(i.Sheet=+l.localSheetId),He(l.hidden||"0")&&(i.Hidden=!0),s=o+c.length;break;case"</definedName>":i.Ref=Oe(Me(e.slice(s,o))),r.Names.push(i);break;case"<definedName/>":break;case"<calcPr":delete l[0],r.CalcPr=l;break;case"<calcPr/>":delete l[0],r.CalcPr=l;break;case"</calcPr>":break;case"<oleSize":break;case"<customWorkbookViews>":case"</customWorkbookViews>":case"<customWorkbookViews":break;case"<customWorkbookView":case"</customWorkbookView>":break;case"<pivotCaches>":case"</pivotCaches>":case"<pivotCaches":break;case"<pivotCache":break;case"<smartTagPr":case"<smartTagPr/>":break;case"<smartTagTypes":case"<smartTagTypes>":case"</smartTagTypes>":break;case"<smartTagType":break;case"<webPublishing":case"<webPublishing/>":break;case"<fileRecoveryPr":case"<fileRecoveryPr/>":break;case"<webPublishObjects>":case"<webPublishObjects":case"</webPublishObjects>":break;case"<webPublishObject":break;case"<extLst":case"<extLst>":case"</extLst>":case"<extLst/>":break;case"<ext":a=!0;break;case"</ext>":a=!1;break;case"<ArchID":break;case"<AlternateContent":case"<AlternateContent>":a=!0;break;case"</AlternateContent>":a=!1;break;case"<revisionPtr":break;default:if(!a&&t.WTF)throw new Error("unrecognized "+l[0]+" in workbook")}return c}),Zt.indexOf(r.xmlns)===-1)throw new Error("Unknown Namespace: "+r.xmlns);return dc(r),r}function pc(e){var t=[Qe];t[t.length]=te("workbook",null,{xmlns:Zt[0],"xmlns:r":ir.r});var r=e.Workbook&&(e.Workbook.Names||[]).length>0,a={codeName:"ThisWorkbook"};e.Workbook&&e.Workbook.WBProps&&(ai.forEach(function(f){e.Workbook.WBProps[f[0]]!=null&&e.Workbook.WBProps[f[0]]!=f[1]&&(a[f[0]]=e.Workbook.WBProps[f[0]])}),e.Workbook.WBProps.CodeName&&(a.codeName=e.Workbook.WBProps.CodeName,delete a.CodeName)),t[t.length]=te("workbookPr",null,a);var n=e.Workbook&&e.Workbook.Sheets||[],i=0;if(n&&n[0]&&n[0].Hidden){for(t[t.length]="<bookViews>",i=0;i!=e.SheetNames.length&&!(!n[i]||!n[i].Hidden);++i);i==e.SheetNames.length&&(i=0),t[t.length]='<workbookView firstSheet="'+i+'" activeTab="'+i+'"/>',t[t.length]="</bookViews>"}for(t[t.length]="<sheets>",i=0;i!=e.SheetNames.length;++i){var s={name:Be(e.SheetNames[i].slice(0,31))};if(s.sheetId=""+(i+1),s["r:id"]="rId"+(i+1),n[i])switch(n[i].Hidden){case 1:s.state="hidden";break;case 2:s.state="veryHidden";break}t[t.length]=te("sheet",null,s)}return t[t.length]="</sheets>",r&&(t[t.length]="<definedNames>",e.Workbook&&e.Workbook.Names&&e.Workbook.Names.forEach(function(f){var c={name:f.Name};f.Comment&&(c.comment=f.Comment),f.Sheet!=null&&(c.localSheetId=""+f.Sheet),f.Hidden&&(c.hidden="1"),f.Ref&&(t[t.length]=te("definedName",Be(f.Ref),c))}),t[t.length]="</definedNames>"),t.length>2&&(t[t.length]="</workbook>",t[1]=t[1].replace("/>",">")),t.join("")}function Yp(e,t){var r={};return r.Hidden=e.read_shift(4),r.iTabID=e.read_shift(4),r.strRelID=h0(e,t-8),r.name=wr(e),r}function Jp(e,t){return t||(t=G(127)),t.write_shift(4,e.Hidden),t.write_shift(4,e.iTabID),V0(e.strRelID,t),lr(e.name.slice(0,31),t),t.length>t.l?t.slice(0,t.l):t}function qp(e,t){var r={},a=e.read_shift(4);r.defaultThemeVersion=e.read_shift(4);var n=t>8?wr(e):"";return n.length>0&&(r.CodeName=n),r.autoCompressPictures=!!(a&65536),r.backupFile=!!(a&64),r.checkCompatibility=!!(a&4096),r.date1904=!!(a&1),r.filterPrivacy=!!(a&8),r.hidePivotFieldList=!!(a&1024),r.promptedSolutions=!!(a&16),r.publishItems=!!(a&2048),r.refreshAllConnections=!!(a&262144),r.saveExternalLinkValues=!!(a&128),r.showBorderUnselectedTables=!!(a&4),r.showInkAnnotation=!!(a&32),r.showObjects=["all","placeholders","none"][a>>13&3],r.showPivotChartFilter=!!(a&32768),r.updateLinks=["userSet","never","always"][a>>8&3],r}function Zp(e,t){t||(t=G(72));var r=0;return e&&e.filterPrivacy&&(r|=8),t.write_shift(4,r),t.write_shift(4,0),ff(e&&e.CodeName||"ThisWorkbook",t),t.slice(0,t.l)}function Qp(e,t){var r={};return e.read_shift(4),r.ArchID=e.read_shift(4),e.l+=t-8,r}function e2(e,t,r){var a=e.l+t;e.l+=4,e.l+=1;var n=e.read_shift(4),i=Ol(e),s=Mv(e,0,r),f=H0(e);e.l=a;var c={Name:i,Ptg:s};return n<268435455&&(c.Sheet=n),f&&(c.Comment=f),c}function r2(e,t){var r={AppVersion:{},WBProps:{},WBView:[],Sheets:[],CalcPr:{},xmlns:""},a=[],n=!1;t||(t={}),t.biff=12;var i=[],s=[[]];return s.SheetNames=[],s.XTI=[],Ya[16]={n:"BrtFRTArchID$",f:Qp},wt(e,function(c,o,l){switch(l){case 156:s.SheetNames.push(c.name),r.Sheets.push(c);break;case 153:r.WBProps=c;break;case 39:c.Sheet!=null&&(t.SID=c.Sheet),c.Ref=mr(c.Ptg,null,null,s,t),delete t.SID,delete c.Ptg,i.push(c);break;case 1036:break;case 357:case 358:case 355:case 667:s[0].length?s.push([l,c]):s[0]=[l,c],s[s.length-1].XTI=[];break;case 362:s.length===0&&(s[0]=[],s[0].XTI=[]),s[s.length-1].XTI=s[s.length-1].XTI.concat(c),s.XTI=s.XTI.concat(c);break;case 361:break;case 2071:case 158:case 143:case 664:case 353:break;case 3072:case 3073:case 534:case 677:case 157:case 610:case 2050:case 155:case 548:case 676:case 128:case 665:case 2128:case 2125:case 549:case 2053:case 596:case 2076:case 2075:case 2082:case 397:case 154:case 1117:case 553:case 2091:break;case 35:a.push(l),n=!0;break;case 36:a.pop(),n=!1;break;case 37:a.push(l),n=!0;break;case 38:a.pop(),n=!1;break;case 16:break;default:if(!o.T){if(!n||t.WTF&&a[a.length-1]!=37&&a[a.length-1]!=35)throw new Error("Unexpected record 0x"+l.toString(16))}}},t),dc(r),r.Names=i,r.supbooks=s,r}function t2(e,t){J(e,143);for(var r=0;r!=t.SheetNames.length;++r){var a=t.Workbook&&t.Workbook.Sheets&&t.Workbook.Sheets[r]&&t.Workbook.Sheets[r].Hidden||0,n={Hidden:a,iTabID:r+1,strRelID:"rId"+(r+1),name:t.SheetNames[r]};J(e,156,Jp(n))}J(e,144)}function a2(e,t){t||(t=G(127));for(var r=0;r!=4;++r)t.write_shift(4,0);return lr("SheetJS",t),lr(Ma.version,t),lr(Ma.version,t),lr("7262",t),t.length>t.l?t.slice(0,t.l):t}function n2(e,t){t||(t=G(29)),t.write_shift(-4,0),t.write_shift(-4,460),t.write_shift(4,28800),t.write_shift(4,17600),t.write_shift(4,500),t.write_shift(4,e),t.write_shift(4,e);var r=120;return t.write_shift(1,r),t.length>t.l?t.slice(0,t.l):t}function i2(e,t){if(!(!t.Workbook||!t.Workbook.Sheets)){for(var r=t.Workbook.Sheets,a=0,n=-1,i=-1;a<r.length;++a)!r[a]||!r[a].Hidden&&n==-1?n=a:r[a].Hidden==1&&i==-1&&(i=a);i>n||(J(e,135),J(e,158,n2(n)),J(e,136))}}function s2(e,t){var r=Ir();return J(r,131),J(r,128,a2()),J(r,153,Zp(e.Workbook&&e.Workbook.WBProps||null)),i2(r,e,t),t2(r,e,t),J(r,132),r.end()}function f2(e,t,r){return t.slice(-4)===".bin"?r2(e,r):Kp(e,r)}function c2(e,t,r,a,n,i,s,f){return t.slice(-4)===".bin"?Sp(e,a,r,n,i,s,f):rm(e,a,r,n,i,s,f)}function o2(e,t,r,a,n,i,s,f){return t.slice(-4)===".bin"?Wp(e,a,r,n,i,s,f):Mp(e,a,r,n,i,s,f)}function l2(e,t,r,a,n,i,s,f){return t.slice(-4)===".bin"?xd(e,a,r,n,i,s,f):dd(e,a,r,n,i,s,f)}function u2(e,t,r,a,n,i,s,f){return t.slice(-4)===".bin"?ud(e,a,r,n,i,s,f):hd(e,a,r,n,i,s,f)}function h2(e,t,r,a){return t.slice(-4)===".bin"?cx(e,r,a):J1(e,r,a)}function x2(e,t,r){return Jf(e,r)}function d2(e,t,r){return t.slice(-4)===".bin"?v1(e,r):h1(e,r)}function v2(e,t,r){return t.slice(-4)===".bin"?sd(e,r):qx(e,r)}function m2(e,t,r){return t.slice(-4)===".bin"?Kx(e,t,r):$x(e,t,r)}function p2(e,t,r,a){return r.slice(-4)===".bin"?Yx(e,t,r,a):void 0}function g2(e,t,r){return t.slice(-4)===".bin"?Xx(e,t,r):zx(e,t,r)}function _2(e,t,r){return(t.slice(-4)===".bin"?s2:pc)(e,r)}function w2(e,t,r,a,n){return(t.slice(-4)===".bin"?Pp:uc)(e,r,a,n)}function k2(e,t,r){return(t.slice(-4)===".bin"?gx:Kf)(e,r)}function T2(e,t,r){return(t.slice(-4)===".bin"?g1:Wf)(e,r)}function E2(e,t,r){return(t.slice(-4)===".bin"?fd:Qf)(e,r)}function S2(e){return(e.slice(-4)===".bin"?Gx:qf)()}var gc=/([\\w:]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g,_c=/([\\w:]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;function Zr(e,t){var r=e.split(/\\s+/),a=[];if(t||(a[0]=r[0]),r.length===1)return a;var n=e.match(gc),i,s,f,c;if(n)for(c=0;c!=n.length;++c)i=n[c].match(_c),(s=i[1].indexOf(":"))===-1?a[i[1]]=i[2].slice(1,i[2].length-1):(i[1].slice(0,6)==="xmlns:"?f="xmlns"+i[1].slice(6):f=i[1].slice(s+1),a[f]=i[2].slice(1,i[2].length-1));return a}function F2(e){var t=e.split(/\\s+/),r={};if(t.length===1)return r;var a=e.match(gc),n,i,s,f;if(a)for(f=0;f!=a.length;++f)n=a[f].match(_c),(i=n[1].indexOf(":"))===-1?r[n[1]]=n[2].slice(1,n[2].length-1):(n[1].slice(0,6)==="xmlns:"?s="xmlns"+n[1].slice(6):s=n[1].slice(i+1),r[s]=n[2].slice(1,n[2].length-1));return r}var La;function y2(e,t){var r=La[e]||Oe(e);return r==="General"?zt(t):Mr(r,t)}function A2(e,t,r,a){var n=a;switch((r[0].match(/dt:dt="([\\w.]+)"/)||["",""])[1]){case"boolean":n=He(a);break;case"i2":case"int":n=parseInt(a,10);break;case"r4":case"float":n=parseFloat(a);break;case"date":case"dateTime.tz":n=Xe(a);break;case"i8":case"string":case"fixed":case"uuid":case"bin.base64":break;default:throw new Error("bad custprop:"+r[0])}e[Oe(t)]=n}function C2(e,t,r){if(e.t!=="z"){if(!r||r.cellText!==!1)try{e.t==="e"?e.w=e.w||kt[e.v]:t==="General"?e.t==="n"?(e.v|0)===e.v?e.w=e.v.toString(10):e.w=Wa(e.v):e.w=zt(e.v):e.w=y2(t||"General",e.v)}catch(i){if(r.WTF)throw i}try{var a=La[t]||t||"General";if(r.cellNF&&(e.z=a),r.cellDates&&e.t=="n"&&qt(a)){var n=At(e.v);n&&(e.t="d",e.v=new Date(n.y,n.m-1,n.d,n.H,n.M,n.S,n.u))}}catch(i){if(r.WTF)throw i}}}function D2(e,t,r){if(r.cellStyles&&t.Interior){var a=t.Interior;a.Pattern&&(a.patternType=V1[a.Pattern]||a.Pattern)}e[t.ID]=t}function I2(e,t,r,a,n,i,s,f,c,o){var l="General",h=a.StyleID,x={};o=o||{};var d=[],v=0;for(h===void 0&&f&&(h=f.StyleID),h===void 0&&s&&(h=s.StyleID);i[h]!==void 0&&(i[h].nf&&(l=i[h].nf),i[h].Interior&&d.push(i[h].Interior),!!i[h].Parent);)h=i[h].Parent;switch(r.Type){case"Boolean":a.t="b",a.v=He(e);break;case"String":a.t="s",a.r=bi(Oe(e)),a.v=e.indexOf("<")>-1?Oe(t||e).replace(/<.*?>/g,""):a.r;break;case"DateTime":e.slice(-1)!="Z"&&(e+="Z"),a.v=(Xe(e)-new Date(Date.UTC(1899,11,30)))/(24*60*60*1e3),a.v!==a.v?a.v=Oe(e):a.v<60&&(a.v=a.v-1),(!l||l=="General")&&(l="yyyy-mm-dd");case"Number":a.v===void 0&&(a.v=+e),a.t||(a.t="n");break;case"Error":a.t="e",a.v=hf[e],o.cellText!==!1&&(a.w=e);break;default:e==""&&t==""?a.t="z":(a.t="s",a.v=bi(t||e));break}if(C2(a,l,o),o.cellFormula!==!1)if(a.Formula){var u=Oe(a.Formula);u.charCodeAt(0)==61&&(u=u.slice(1)),a.f=ha(u,n),delete a.Formula,a.ArrayRange=="RC"?a.F=ha("RC:RC",n):a.ArrayRange&&(a.F=ha(a.ArrayRange,n),c.push([De(a.F),a.F]))}else for(v=0;v<c.length;++v)n.r>=c[v][0].s.r&&n.r<=c[v][0].e.r&&n.c>=c[v][0].s.c&&n.c<=c[v][0].e.c&&(a.F=c[v][1]);o.cellStyles&&(d.forEach(function(m){!x.patternType&&m.patternType&&(x.patternType=m.patternType)}),a.s=x),a.StyleID!==void 0&&(a.ixfe=a.StyleID)}function O2(e){e.t=e.v||"",e.t=e.t.replace(/\\r\\n/g,\`
\`).replace(/\\r/g,\`
\`),e.v=e.w=e.ixfe=void 0}function i0(e,t){var r=t||{};pa();var a=ca(O0(e));(r.type=="binary"||r.type=="array"||r.type=="base64")&&(typeof Ie!="undefined"?a=Ie.utils.decode(65001,kn(a)):a=Me(a));var n=a.slice(0,1024).toLowerCase(),i=!1;if(n=n.replace(/".*?"/g,""),(n.indexOf(">")&1023)>Math.min(n.indexOf(",")&1023,n.indexOf(";")&1023)){var s=Ue(r);return s.type="string",va.to_workbook(a,s)}if(n.indexOf("<?xml")==-1&&["html","table","head","meta","script","style","div"].forEach(function(Je){n.indexOf("<"+Je)>=0&&(i=!0)}),i)return xg(a,r);La={"General Number":"General","General Date":me[22],"Long Date":"dddd, mmmm dd, yyyy","Medium Date":me[15],"Short Date":me[14],"Long Time":me[19],"Medium Time":me[18],"Short Time":me[20],Currency:'"$"#,##0.00_);[Red]\\\\("$"#,##0.00\\\\)',Fixed:me[2],Standard:me[4],Percent:me[10],Scientific:me[11],"Yes/No":'"Yes";"Yes";"No";@',"True/False":'"True";"True";"False";@',"On/Off":'"Yes";"Yes";"No";@'};var f,c=[],o;Ke!=null&&r.dense==null&&(r.dense=Ke);var l={},h=[],x=r.dense?[]:{},d="",v={},u={},m=Zr('<Data ss:Type="String">'),w=0,T=0,g=0,N={s:{r:2e6,c:2e6},e:{r:0,c:0}},L={},O={},F="",b=0,R=[],V={},X={},P=0,ee=[],le=[],re={},de=[],ue,Fe=!1,ce=[],xe=[],K={},C=0,U=0,I={Sheets:[],WBProps:{date1904:!1}},D={};Xa.lastIndex=0,a=a.replace(/<!--([\\s\\S]*?)-->/mg,"");for(var j="";f=Xa.exec(a);)switch(f[3]=(j=f[3]).toLowerCase()){case"data":if(j=="data"){if(f[1]==="/"){if((o=c.pop())[0]!==f[3])throw new Error("Bad state: "+o.join("|"))}else f[0].charAt(f[0].length-2)!=="/"&&c.push([f[3],!0]);break}if(c[c.length-1][1])break;f[1]==="/"?I2(a.slice(w,f.index),F,m,c[c.length-1][0]=="comment"?re:v,{c:T,r:g},L,de[T],u,ce,r):(F="",m=Zr(f[0]),w=f.index+f[0].length);break;case"cell":if(f[1]==="/")if(le.length>0&&(v.c=le),(!r.sheetRows||r.sheetRows>g)&&v.v!==void 0&&(r.dense?(x[g]||(x[g]=[]),x[g][T]=v):x[Ve(T)+$e(g)]=v),v.HRef&&(v.l={Target:Oe(v.HRef)},v.HRefScreenTip&&(v.l.Tooltip=v.HRefScreenTip),delete v.HRef,delete v.HRefScreenTip),(v.MergeAcross||v.MergeDown)&&(C=T+(parseInt(v.MergeAcross,10)|0),U=g+(parseInt(v.MergeDown,10)|0),R.push({s:{c:T,r:g},e:{c:C,r:U}})),!r.sheetStubs)v.MergeAcross?T=C+1:++T;else if(v.MergeAcross||v.MergeDown){for(var se=T;se<=C;++se)for(var Z=g;Z<=U;++Z)(se>T||Z>g)&&(r.dense?(x[Z]||(x[Z]=[]),x[Z][se]={t:"z"}):x[Ve(se)+$e(Z)]={t:"z"});T=C+1}else++T;else v=F2(f[0]),v.Index&&(T=+v.Index-1),T<N.s.c&&(N.s.c=T),T>N.e.c&&(N.e.c=T),f[0].slice(-2)==="/>"&&++T,le=[];break;case"row":f[1]==="/"||f[0].slice(-2)==="/>"?(g<N.s.r&&(N.s.r=g),g>N.e.r&&(N.e.r=g),f[0].slice(-2)==="/>"&&(u=Zr(f[0]),u.Index&&(g=+u.Index-1)),T=0,++g):(u=Zr(f[0]),u.Index&&(g=+u.Index-1),K={},(u.AutoFitHeight=="0"||u.Height)&&(K.hpx=parseInt(u.Height,10),K.hpt=Ka(K.hpx),xe[g]=K),u.Hidden=="1"&&(K.hidden=!0,xe[g]=K));break;case"worksheet":if(f[1]==="/"){if((o=c.pop())[0]!==f[3])throw new Error("Bad state: "+o.join("|"));h.push(d),N.s.r<=N.e.r&&N.s.c<=N.e.c&&(x["!ref"]=ke(N),r.sheetRows&&r.sheetRows<=N.e.r&&(x["!fullref"]=x["!ref"],N.e.r=r.sheetRows-1,x["!ref"]=ke(N))),R.length&&(x["!merges"]=R),de.length>0&&(x["!cols"]=de),xe.length>0&&(x["!rows"]=xe),l[d]=x}else N={s:{r:2e6,c:2e6},e:{r:0,c:0}},g=T=0,c.push([f[3],!1]),o=Zr(f[0]),d=Oe(o.Name),x=r.dense?[]:{},R=[],ce=[],xe=[],D={name:d,Hidden:0},I.Sheets.push(D);break;case"table":if(f[1]==="/"){if((o=c.pop())[0]!==f[3])throw new Error("Bad state: "+o.join("|"))}else{if(f[0].slice(-2)=="/>")break;c.push([f[3],!1]),de=[],Fe=!1}break;case"style":f[1]==="/"?D2(L,O,r):O=Zr(f[0]);break;case"numberformat":O.nf=Oe(Zr(f[0]).Format||"General"),La[O.nf]&&(O.nf=La[O.nf]);for(var Q=0;Q!=392&&me[Q]!=O.nf;++Q);if(Q==392){for(Q=57;Q!=392;++Q)if(me[Q]==null){ot(O.nf,Q);break}}break;case"column":if(c[c.length-1][0]!=="table")break;if(ue=Zr(f[0]),ue.Hidden&&(ue.hidden=!0,delete ue.Hidden),ue.Width&&(ue.wpx=parseInt(ue.Width,10)),!Fe&&ue.wpx>10){Fe=!0,pr=$f;for(var Y=0;Y<de.length;++Y)de[Y]&&Ot(de[Y])}Fe&&Ot(ue),de[ue.Index-1||de.length]=ue;for(var we=0;we<+ue.Span;++we)de[de.length]=Ue(ue);break;case"namedrange":if(f[1]==="/")break;I.Names||(I.Names=[]);var A=ge(f[0]),Re={Name:A.Name,Ref:ha(A.RefersTo.slice(1),{r:0,c:0})};I.Sheets.length>0&&(Re.Sheet=I.Sheets.length-1),I.Names.push(Re);break;case"namedcell":break;case"b":break;case"i":break;case"u":break;case"s":break;case"em":break;case"h2":break;case"h3":break;case"sub":break;case"sup":break;case"span":break;case"alignment":break;case"borders":break;case"border":break;case"font":if(f[0].slice(-2)==="/>")break;f[1]==="/"?F+=a.slice(b,f.index):b=f.index+f[0].length;break;case"interior":if(!r.cellStyles)break;O.Interior=Zr(f[0]);break;case"protection":break;case"author":case"title":case"description":case"created":case"keywords":case"subject":case"category":case"company":case"lastauthor":case"lastsaved":case"lastprinted":case"version":case"revision":case"totaltime":case"hyperlinkbase":case"manager":case"contentstatus":case"identifier":case"language":case"appname":if(f[0].slice(-2)==="/>")break;f[1]==="/"?tu(V,j,a.slice(P,f.index)):P=f.index+f[0].length;break;case"paragraphs":break;case"styles":case"workbook":if(f[1]==="/"){if((o=c.pop())[0]!==f[3])throw new Error("Bad state: "+o.join("|"))}else c.push([f[3],!1]);break;case"comment":if(f[1]==="/"){if((o=c.pop())[0]!==f[3])throw new Error("Bad state: "+o.join("|"));O2(re),le.push(re)}else c.push([f[3],!1]),o=Zr(f[0]),re={a:o.Author};break;case"autofilter":if(f[1]==="/"){if((o=c.pop())[0]!==f[3])throw new Error("Bad state: "+o.join("|"))}else if(f[0].charAt(f[0].length-2)!=="/"){var Ae=Zr(f[0]);x["!autofilter"]={ref:ha(Ae.Range).replace(/\\$/g,"")},c.push([f[3],!0])}break;case"name":break;case"datavalidation":if(f[1]==="/"){if((o=c.pop())[0]!==f[3])throw new Error("Bad state: "+o.join("|"))}else f[0].charAt(f[0].length-2)!=="/"&&c.push([f[3],!0]);break;case"pixelsperinch":break;case"componentoptions":case"documentproperties":case"customdocumentproperties":case"officedocumentsettings":case"pivottable":case"pivotcache":case"names":case"mapinfo":case"pagebreaks":case"querytable":case"sorting":case"schema":case"conditionalformatting":case"smarttagtype":case"smarttags":case"excelworkbook":case"workbookoptions":case"worksheetoptions":if(f[1]==="/"){if((o=c.pop())[0]!==f[3])throw new Error("Bad state: "+o.join("|"))}else f[0].charAt(f[0].length-2)!=="/"&&c.push([f[3],!0]);break;case"null":break;default:if(c.length==0&&f[3]=="document"||c.length==0&&f[3]=="uof")return Ts(a,r);var be=!0;switch(c[c.length-1][0]){case"officedocumentsettings":switch(f[3]){case"allowpng":break;case"removepersonalinformation":break;case"downloadcomponents":break;case"locationofcomponents":break;case"colors":break;case"color":break;case"index":break;case"rgb":break;case"targetscreensize":break;case"readonlyrecommended":break;default:be=!1}break;case"componentoptions":switch(f[3]){case"toolbar":break;case"hideofficelogo":break;case"spreadsheetautofit":break;case"label":break;case"caption":break;case"maxheight":break;case"maxwidth":break;case"nextsheetnumber":break;default:be=!1}break;case"excelworkbook":switch(f[3]){case"date1904":I.WBProps.date1904=!0;break;case"windowheight":break;case"windowwidth":break;case"windowtopx":break;case"windowtopy":break;case"tabratio":break;case"protectstructure":break;case"protectwindow":break;case"protectwindows":break;case"activesheet":break;case"displayinknotes":break;case"firstvisiblesheet":break;case"supbook":break;case"sheetname":break;case"sheetindex":break;case"sheetindexfirst":break;case"sheetindexlast":break;case"dll":break;case"acceptlabelsinformulas":break;case"donotsavelinkvalues":break;case"iteration":break;case"maxiterations":break;case"maxchange":break;case"path":break;case"xct":break;case"count":break;case"selectedsheets":break;case"calculation":break;case"uncalced":break;case"startupprompt":break;case"crn":break;case"externname":break;case"formula":break;case"colfirst":break;case"collast":break;case"wantadvise":break;case"boolean":break;case"error":break;case"text":break;case"ole":break;case"noautorecover":break;case"publishobjects":break;case"donotcalculatebeforesave":break;case"number":break;case"refmoder1c1":break;case"embedsavesmarttags":break;default:be=!1}break;case"workbookoptions":switch(f[3]){case"owcversion":break;case"height":break;case"width":break;default:be=!1}break;case"worksheetoptions":switch(f[3]){case"visible":if(f[0].slice(-2)!=="/>")if(f[1]==="/")switch(a.slice(P,f.index)){case"SheetHidden":D.Hidden=1;break;case"SheetVeryHidden":D.Hidden=2;break}else P=f.index+f[0].length;break;case"header":x["!margins"]||Xt(x["!margins"]={},"xlml"),isNaN(+ge(f[0]).Margin)||(x["!margins"].header=+ge(f[0]).Margin);break;case"footer":x["!margins"]||Xt(x["!margins"]={},"xlml"),isNaN(+ge(f[0]).Margin)||(x["!margins"].footer=+ge(f[0]).Margin);break;case"pagemargins":var Ce=ge(f[0]);x["!margins"]||Xt(x["!margins"]={},"xlml"),isNaN(+Ce.Top)||(x["!margins"].top=+Ce.Top),isNaN(+Ce.Left)||(x["!margins"].left=+Ce.Left),isNaN(+Ce.Right)||(x["!margins"].right=+Ce.Right),isNaN(+Ce.Bottom)||(x["!margins"].bottom=+Ce.Bottom);break;case"displayrighttoleft":I.Views||(I.Views=[]),I.Views[0]||(I.Views[0]={}),I.Views[0].RTL=!0;break;case"freezepanes":break;case"frozennosplit":break;case"splithorizontal":case"splitvertical":break;case"donotdisplaygridlines":break;case"activerow":break;case"activecol":break;case"toprowbottompane":break;case"leftcolumnrightpane":break;case"unsynced":break;case"print":break;case"printerrors":break;case"panes":break;case"scale":break;case"pane":break;case"number":break;case"layout":break;case"pagesetup":break;case"selected":break;case"protectobjects":break;case"enableselection":break;case"protectscenarios":break;case"validprinterinfo":break;case"horizontalresolution":break;case"verticalresolution":break;case"numberofcopies":break;case"activepane":break;case"toprowvisible":break;case"leftcolumnvisible":break;case"fittopage":break;case"rangeselection":break;case"papersizeindex":break;case"pagelayoutzoom":break;case"pagebreakzoom":break;case"filteron":break;case"fitwidth":break;case"fitheight":break;case"commentslayout":break;case"zoom":break;case"lefttoright":break;case"gridlines":break;case"allowsort":break;case"allowfilter":break;case"allowinsertrows":break;case"allowdeleterows":break;case"allowinsertcols":break;case"allowdeletecols":break;case"allowinserthyperlinks":break;case"allowformatcells":break;case"allowsizecols":break;case"allowsizerows":break;case"nosummaryrowsbelowdetail":x["!outline"]||(x["!outline"]={}),x["!outline"].above=!0;break;case"tabcolorindex":break;case"donotdisplayheadings":break;case"showpagelayoutzoom":break;case"nosummarycolumnsrightdetail":x["!outline"]||(x["!outline"]={}),x["!outline"].left=!0;break;case"blackandwhite":break;case"donotdisplayzeros":break;case"displaypagebreak":break;case"rowcolheadings":break;case"donotdisplayoutline":break;case"noorientation":break;case"allowusepivottables":break;case"zeroheight":break;case"viewablerange":break;case"selection":break;case"protectcontents":break;default:be=!1}break;case"pivottable":case"pivotcache":switch(f[3]){case"immediateitemsondrop":break;case"showpagemultipleitemlabel":break;case"compactrowindent":break;case"location":break;case"pivotfield":break;case"orientation":break;case"layoutform":break;case"layoutsubtotallocation":break;case"layoutcompactrow":break;case"position":break;case"pivotitem":break;case"datatype":break;case"datafield":break;case"sourcename":break;case"parentfield":break;case"ptlineitems":break;case"ptlineitem":break;case"countofsameitems":break;case"item":break;case"itemtype":break;case"ptsource":break;case"cacheindex":break;case"consolidationreference":break;case"filename":break;case"reference":break;case"nocolumngrand":break;case"norowgrand":break;case"blanklineafteritems":break;case"hidden":break;case"subtotal":break;case"basefield":break;case"mapchilditems":break;case"function":break;case"refreshonfileopen":break;case"printsettitles":break;case"mergelabels":break;case"defaultversion":break;case"refreshname":break;case"refreshdate":break;case"refreshdatecopy":break;case"versionlastrefresh":break;case"versionlastupdate":break;case"versionupdateablemin":break;case"versionrefreshablemin":break;case"calculation":break;default:be=!1}break;case"pagebreaks":switch(f[3]){case"colbreaks":break;case"colbreak":break;case"rowbreaks":break;case"rowbreak":break;case"colstart":break;case"colend":break;case"rowend":break;default:be=!1}break;case"autofilter":switch(f[3]){case"autofiltercolumn":break;case"autofiltercondition":break;case"autofilterand":break;case"autofilteror":break;default:be=!1}break;case"querytable":switch(f[3]){case"id":break;case"autoformatfont":break;case"autoformatpattern":break;case"querysource":break;case"querytype":break;case"enableredirections":break;case"refreshedinxl9":break;case"urlstring":break;case"htmltables":break;case"connection":break;case"commandtext":break;case"refreshinfo":break;case"notitles":break;case"nextid":break;case"columninfo":break;case"overwritecells":break;case"donotpromptforfile":break;case"textwizardsettings":break;case"source":break;case"number":break;case"decimal":break;case"thousandseparator":break;case"trailingminusnumbers":break;case"formatsettings":break;case"fieldtype":break;case"delimiters":break;case"tab":break;case"comma":break;case"autoformatname":break;case"versionlastedit":break;case"versionlastrefresh":break;default:be=!1}break;case"datavalidation":switch(f[3]){case"range":break;case"type":break;case"min":break;case"max":break;case"sort":break;case"descending":break;case"order":break;case"casesensitive":break;case"value":break;case"errorstyle":break;case"errormessage":break;case"errortitle":break;case"inputmessage":break;case"inputtitle":break;case"combohide":break;case"inputhide":break;case"condition":break;case"qualifier":break;case"useblank":break;case"value1":break;case"value2":break;case"format":break;case"cellrangelist":break;default:be=!1}break;case"sorting":case"conditionalformatting":switch(f[3]){case"range":break;case"type":break;case"min":break;case"max":break;case"sort":break;case"descending":break;case"order":break;case"casesensitive":break;case"value":break;case"errorstyle":break;case"errormessage":break;case"errortitle":break;case"cellrangelist":break;case"inputmessage":break;case"inputtitle":break;case"combohide":break;case"inputhide":break;case"condition":break;case"qualifier":break;case"useblank":break;case"value1":break;case"value2":break;case"format":break;default:be=!1}break;case"mapinfo":case"schema":case"data":switch(f[3]){case"map":break;case"entry":break;case"range":break;case"xpath":break;case"field":break;case"xsdtype":break;case"filteron":break;case"aggregate":break;case"elementtype":break;case"attributetype":break;case"schema":case"element":case"complextype":case"datatype":case"all":case"attribute":case"extends":break;case"row":break;default:be=!1}break;case"smarttags":break;default:be=!1;break}if(be||f[3].match(/!\\[CDATA/))break;if(!c[c.length-1][1])throw"Unrecognized tag: "+f[3]+"|"+c.join("|");if(c[c.length-1][0]==="customdocumentproperties"){if(f[0].slice(-2)==="/>")break;f[1]==="/"?A2(X,j,ee,a.slice(P,f.index)):(ee=f,P=f.index+f[0].length);break}if(r.WTF)throw"Unrecognized tag: "+f[3]+"|"+c.join("|")}var oe={};return!r.bookSheets&&!r.bookProps&&(oe.Sheets=l),oe.SheetNames=h,oe.Workbook=I,oe.SSF=Ue(me),oe.Props=V,oe.Custprops=X,oe}function _0(e,t){switch(si(t=t||{}),t.type||"base64"){case"base64":return i0(Br(e),t);case"binary":case"buffer":case"file":return i0(e,t);case"array":return i0(bt(e),t)}}function N2(e,t){var r=[];return e.Props&&r.push(au(e.Props,t)),e.Custprops&&r.push(nu(e.Props,e.Custprops,t)),r.join("")}function R2(){return""}function b2(e,t){var r=['<Style ss:ID="Default" ss:Name="Normal"><NumberFormat/></Style>'];return t.cellXfs.forEach(function(a,n){var i=[];i.push(te("NumberFormat",null,{"ss:Format":Be(me[a.numFmtId])}));var s={"ss:ID":"s"+(21+n)};r.push(te("Style",i.join(""),s))}),te("Styles",r.join(""))}function wc(e){return te("NamedRange",null,{"ss:Name":e.Name,"ss:RefersTo":"="+Q0(e.Ref,{r:0,c:0})})}function P2(e){if(!((e||{}).Workbook||{}).Names)return"";for(var t=e.Workbook.Names,r=[],a=0;a<t.length;++a){var n=t[a];n.Sheet==null&&(n.Name.match(/^_xlfn\\./)||r.push(wc(n)))}return te("Names",r.join(""))}function L2(e,t,r,a){if(!e||!((a||{}).Workbook||{}).Names)return"";for(var n=a.Workbook.Names,i=[],s=0;s<n.length;++s){var f=n[s];f.Sheet==r&&(f.Name.match(/^_xlfn\\./)||i.push(wc(f)))}return i.join("")}function B2(e,t,r,a){if(!e)return"";var n=[];if(e["!margins"]&&(n.push("<PageSetup>"),e["!margins"].header&&n.push(te("Header",null,{"x:Margin":e["!margins"].header})),e["!margins"].footer&&n.push(te("Footer",null,{"x:Margin":e["!margins"].footer})),n.push(te("PageMargins",null,{"x:Bottom":e["!margins"].bottom||"0.75","x:Left":e["!margins"].left||"0.7","x:Right":e["!margins"].right||"0.7","x:Top":e["!margins"].top||"0.75"})),n.push("</PageSetup>")),a&&a.Workbook&&a.Workbook.Sheets&&a.Workbook.Sheets[r])if(a.Workbook.Sheets[r].Hidden)n.push(te("Visible",a.Workbook.Sheets[r].Hidden==1?"SheetHidden":"SheetVeryHidden",{}));else{for(var i=0;i<r&&!(a.Workbook.Sheets[i]&&!a.Workbook.Sheets[i].Hidden);++i);i==r&&n.push("<Selected/>")}return((((a||{}).Workbook||{}).Views||[])[0]||{}).RTL&&n.push("<DisplayRightToLeft/>"),e["!protect"]&&(n.push(xr("ProtectContents","True")),e["!protect"].objects&&n.push(xr("ProtectObjects","True")),e["!protect"].scenarios&&n.push(xr("ProtectScenarios","True")),e["!protect"].selectLockedCells!=null&&!e["!protect"].selectLockedCells?n.push(xr("EnableSelection","NoSelection")):e["!protect"].selectUnlockedCells!=null&&!e["!protect"].selectUnlockedCells&&n.push(xr("EnableSelection","UnlockedCells")),[["formatCells","AllowFormatCells"],["formatColumns","AllowSizeCols"],["formatRows","AllowSizeRows"],["insertColumns","AllowInsertCols"],["insertRows","AllowInsertRows"],["insertHyperlinks","AllowInsertHyperlinks"],["deleteColumns","AllowDeleteCols"],["deleteRows","AllowDeleteRows"],["sort","AllowSort"],["autoFilter","AllowFilter"],["pivotTables","AllowUsePivotTables"]].forEach(function(s){e["!protect"][s[0]]&&n.push("<"+s[1]+"/>")})),n.length==0?"":te("WorksheetOptions",n.join(""),{xmlns:Rr.x})}function M2(e){return e.map(function(t){var r=sl(t.t||""),a=te("ss:Data",r,{xmlns:"http://www.w3.org/TR/REC-html40"});return te("Comment",a,{"ss:Author":t.a})}).join("")}function U2(e,t,r,a,n,i,s){if(!e||e.v==null&&e.f==null)return"";var f={};if(e.f&&(f["ss:Formula"]="="+Be(Q0(e.f,s))),e.F&&e.F.slice(0,t.length)==t){var c=Ge(e.F.slice(t.length+1));f["ss:ArrayRange"]="RC:R"+(c.r==s.r?"":"["+(c.r-s.r)+"]")+"C"+(c.c==s.c?"":"["+(c.c-s.c)+"]")}if(e.l&&e.l.Target&&(f["ss:HRef"]=Be(e.l.Target),e.l.Tooltip&&(f["x:HRefScreenTip"]=Be(e.l.Tooltip))),r["!merges"])for(var o=r["!merges"],l=0;l!=o.length;++l)o[l].s.c!=s.c||o[l].s.r!=s.r||(o[l].e.c>o[l].s.c&&(f["ss:MergeAcross"]=o[l].e.c-o[l].s.c),o[l].e.r>o[l].s.r&&(f["ss:MergeDown"]=o[l].e.r-o[l].s.r));var h="",x="";switch(e.t){case"z":if(!a.sheetStubs)return"";break;case"n":h="Number",x=String(e.v);break;case"b":h="Boolean",x=e.v?"1":"0";break;case"e":h="Error",x=kt[e.v];break;case"d":h="DateTime",x=new Date(e.v).toISOString(),e.z==null&&(e.z=e.z||me[14]);break;case"s":h="String",x=il(e.v||"");break}var d=Lt(a.cellXfs,e,a);f["ss:StyleID"]="s"+(21+d),f["ss:Index"]=s.c+1;var v=e.v!=null?x:"",u=e.t=="z"?"":'<Data ss:Type="'+h+'">'+v+"</Data>";return(e.c||[]).length>0&&(u+=M2(e.c)),te("Cell",u,f)}function W2(e,t){var r='<Row ss:Index="'+(e+1)+'"';return t&&(t.hpt&&!t.hpx&&(t.hpx=ma(t.hpt)),t.hpx&&(r+=' ss:AutoFitHeight="0" ss:Height="'+t.hpx+'"'),t.hidden&&(r+=' ss:Hidden="1"')),r+">"}function H2(e,t,r,a){if(!e["!ref"])return"";var n=De(e["!ref"]),i=e["!merges"]||[],s=0,f=[];e["!cols"]&&e["!cols"].forEach(function(m,w){Ot(m);var T=!!m.width,g=Gn(w,m),N={"ss:Index":w+1};T&&(N["ss:Width"]=$a(g.width)),m.hidden&&(N["ss:Hidden"]="1"),f.push(te("Column",null,N))});for(var c=Array.isArray(e),o=n.s.r;o<=n.e.r;++o){for(var l=[W2(o,(e["!rows"]||[])[o])],h=n.s.c;h<=n.e.c;++h){var x=!1;for(s=0;s!=i.length;++s)if(!(i[s].s.c>h)&&!(i[s].s.r>o)&&!(i[s].e.c<h)&&!(i[s].e.r<o)){(i[s].s.c!=h||i[s].s.r!=o)&&(x=!0);break}if(!x){var d={r:o,c:h},v=pe(d),u=c?(e[o]||[])[h]:e[v];l.push(U2(u,v,e,t,r,a,d))}}l.push("</Row>"),l.length>2&&f.push(l.join(""))}return f.join("")}function V2(e,t,r){var a=[],n=r.SheetNames[e],i=r.Sheets[n],s=i?L2(i,t,e,r):"";return s.length>0&&a.push("<Names>"+s+"</Names>"),s=i?H2(i,t,e,r):"",s.length>0&&a.push("<Table>"+s+"</Table>"),a.push(B2(i,t,e,r)),a.join("")}function X2(e,t){t||(t={}),e.SSF||(e.SSF=Ue(me)),e.SSF&&(pa(),Qa(e.SSF),t.revssf=Mn(e.SSF),t.revssf[e.SSF[65535]]=0,t.ssf=e.SSF,t.cellXfs=[],Lt(t.cellXfs,{},{revssf:{General:0}}));var r=[];r.push(N2(e,t)),r.push(R2(e,t)),r.push(""),r.push("");for(var a=0;a<e.SheetNames.length;++a)r.push(te("Worksheet",V2(a,t,e),{"ss:Name":Be(e.SheetNames[a])}));return r[2]=b2(e,t),r[3]=P2(e,t),Qe+te("Workbook",r.join(""),{xmlns:Rr.ss,"xmlns:o":Rr.o,"xmlns:x":Rr.x,"xmlns:ss":Rr.ss,"xmlns:dt":Rr.dt,"xmlns:html":Rr.html})}function G2(e){var t={},r=e.content;if(r.l=28,t.AnsiUserType=r.read_shift(0,"lpstr-ansi"),t.AnsiClipboardFormat=Ll(r),r.length-r.l<=4)return t;var a=r.read_shift(4);if(a==0||a>40||(r.l-=4,t.Reserved1=r.read_shift(0,"lpstr-ansi"),r.length-r.l<=4)||(a=r.read_shift(4),a!==1907505652)||(t.UnicodeClipboardFormat=Bl(r),a=r.read_shift(4),a==0||a>40))return t;r.l-=4,t.Reserved2=r.read_shift(0,"lpwstr")}var z2=[60,1084,2066,2165,2175];function $2(e,t,r,a,n){var i=a,s=[],f=r.slice(r.l,r.l+i);if(n&&n.enc&&n.enc.insitu&&f.length>0)switch(e){case 9:case 521:case 1033:case 2057:case 47:case 405:case 225:case 406:case 312:case 404:case 10:break;case 133:break;default:n.enc.insitu(f)}s.push(f),r.l+=i;for(var c=mt(r,r.l),o=w0[c],l=0;o!=null&&z2.indexOf(c)>-1;)i=mt(r,r.l+2),l=r.l+4,c==2066?l+=4:(c==2165||c==2175)&&(l+=12),f=r.slice(l,r.l+4+i),s.push(f),r.l+=4+i,o=w0[c=mt(r,r.l)];var h=or(s);hr(h,0);var x=0;h.lens=[];for(var d=0;d<s.length;++d)h.lens.push(x),x+=s[d].length;if(h.length<a)throw"XLS Record 0x"+e.toString(16)+" Truncated: "+h.length+" < "+a;return t.f(h,h.length,n)}function it(e,t,r){if(e.t!=="z"&&e.XF){var a=0;try{a=e.z||e.XF.numFmtId||0,t.cellNF&&(e.z=me[a])}catch(i){if(t.WTF)throw i}if(!t||t.cellText!==!1)try{e.t==="e"?e.w=e.w||kt[e.v]:a===0||a=="General"?e.t==="n"?(e.v|0)===e.v?e.w=e.v.toString(10):e.w=Wa(e.v):e.w=zt(e.v):e.w=Mr(a,e.v,{date1904:!!r,dateNF:t&&t.dateNF})}catch(i){if(t.WTF)throw i}if(t.cellDates&&a&&e.t=="n"&&qt(me[a]||String(a))){var n=At(e.v);n&&(e.t="d",e.v=new Date(n.y,n.m-1,n.d,n.H,n.M,n.S,n.u))}}}function _n(e,t,r){return{v:e,ixfe:t,t:r}}function j2(e,t){var r={opts:{}},a={};Ke!=null&&t.dense==null&&(t.dense=Ke);var n=t.dense?[]:{},i={},s={},f=null,c=[],o="",l={},h,x="",d,v,u,m,w={},T=[],g,N,L=[],O=[],F={Sheets:[],WBProps:{date1904:!1},Views:[{}]},b={},R=function(ye){return ye<8?Wt[ye]:ye<64&&O[ye-8]||Wt[ye]},V=function(ye,qe,Wr){var nr=qe.XF.data;if(!(!nr||!nr.patternType||!Wr||!Wr.cellStyles)){qe.s={},qe.s.patternType=nr.patternType;var Bt;(Bt=za(R(nr.icvFore)))&&(qe.s.fgColor={rgb:Bt}),(Bt=za(R(nr.icvBack)))&&(qe.s.bgColor={rgb:Bt})}},X=function(ye,qe,Wr){if(!(K>1)&&!(Wr.sheetRows&&ye.r>=Wr.sheetRows)){if(Wr.cellStyles&&qe.XF&&qe.XF.data&&V(ye,qe,Wr),delete qe.ixfe,delete qe.XF,h=ye,x=pe(ye),(!s||!s.s||!s.e)&&(s={s:{r:0,c:0},e:{r:0,c:0}}),ye.r<s.s.r&&(s.s.r=ye.r),ye.c<s.s.c&&(s.s.c=ye.c),ye.r+1>s.e.r&&(s.e.r=ye.r+1),ye.c+1>s.e.c&&(s.e.c=ye.c+1),Wr.cellFormula&&qe.f){for(var nr=0;nr<T.length;++nr)if(!(T[nr][0].s.c>ye.c||T[nr][0].s.r>ye.r)&&!(T[nr][0].e.c<ye.c||T[nr][0].e.r<ye.r)){qe.F=ke(T[nr][0]),(T[nr][0].s.c!=ye.c||T[nr][0].s.r!=ye.r)&&delete qe.f,qe.f&&(qe.f=""+mr(T[nr][1],s,ye,ce,P));break}}Wr.dense?(n[ye.r]||(n[ye.r]=[]),n[ye.r][ye.c]=qe):n[x]=qe}},P={enc:!1,sbcch:0,snames:[],sharedf:w,arrayf:T,rrtabid:[],lastuser:"",biff:8,codepage:0,winlocked:0,cellStyles:!!t&&!!t.cellStyles,WTF:!!t&&!!t.wtf};t.password&&(P.password=t.password);var ee,le=[],re=[],de=[],ue=[],Fe=!1,ce=[];ce.SheetNames=P.snames,ce.sharedf=P.sharedf,ce.arrayf=P.arrayf,ce.names=[],ce.XTI=[];var xe=0,K=0,C=0,U=[],I=[],D;P.codepage=1200,jr(1200);for(var j=!1;e.l<e.length-1;){var se=e.l,Z=e.read_shift(2);if(Z===0&&xe===10)break;var Q=e.l===e.length?0:e.read_shift(2),Y=w0[Z];if(Y&&Y.f){if(t.bookSheets&&xe===133&&Z!==133)break;if(xe=Z,Y.r===2||Y.r==12){var we=e.read_shift(2);if(Q-=2,!P.enc&&we!==Z&&((we&255)<<8|we>>8)!==Z)throw new Error("rt mismatch: "+we+"!="+Z);Y.r==12&&(e.l+=10,Q-=10)}var A={};if(Z===10?A=Y.f(e,Q,P):A=$2(Z,Y,e,Q,P),K==0&&[9,521,1033,2057].indexOf(xe)===-1)continue;switch(Z){case 34:r.opts.Date1904=F.WBProps.date1904=A;break;case 134:r.opts.WriteProtect=!0;break;case 47:if(P.enc||(e.l=0),P.enc=A,!t.password)throw new Error("File is password-protected");if(A.valid==null)throw new Error("Encryption scheme unsupported");if(!A.valid)throw new Error("Password is incorrect");break;case 92:P.lastuser=A;break;case 66:var Re=Number(A);switch(Re){case 21010:Re=1200;break;case 32768:Re=1e4;break;case 32769:Re=1252;break}jr(P.codepage=Re),j=!0;break;case 317:P.rrtabid=A;break;case 25:P.winlocked=A;break;case 439:r.opts.RefreshAll=A;break;case 12:r.opts.CalcCount=A;break;case 16:r.opts.CalcDelta=A;break;case 17:r.opts.CalcIter=A;break;case 13:r.opts.CalcMode=A;break;case 14:r.opts.CalcPrecision=A;break;case 95:r.opts.CalcSaveRecalc=A;break;case 15:P.CalcRefMode=A;break;case 2211:r.opts.FullCalc=A;break;case 129:A.fDialog&&(n["!type"]="dialog"),A.fBelow||((n["!outline"]||(n["!outline"]={})).above=!0),A.fRight||((n["!outline"]||(n["!outline"]={})).left=!0);break;case 224:L.push(A);break;case 430:ce.push([A]),ce[ce.length-1].XTI=[];break;case 35:case 547:ce[ce.length-1].push(A);break;case 24:case 536:D={Name:A.Name,Ref:mr(A.rgce,s,null,ce,P)},A.itab>0&&(D.Sheet=A.itab-1),ce.names.push(D),ce[0]||(ce[0]=[],ce[0].XTI=[]),ce[ce.length-1].push(A),A.Name=="_xlnm._FilterDatabase"&&A.itab>0&&A.rgce&&A.rgce[0]&&A.rgce[0][0]&&A.rgce[0][0][0]=="PtgArea3d"&&(I[A.itab-1]={ref:ke(A.rgce[0][0][1][2])});break;case 22:P.ExternCount=A;break;case 23:ce.length==0&&(ce[0]=[],ce[0].XTI=[]),ce[ce.length-1].XTI=ce[ce.length-1].XTI.concat(A),ce.XTI=ce.XTI.concat(A);break;case 2196:if(P.biff<8)break;D!=null&&(D.Comment=A[1]);break;case 18:n["!protect"]=A;break;case 19:A!==0&&P.WTF&&console.error("Password verifier: "+A);break;case 133:i[A.pos]=A,P.snames.push(A.name);break;case 10:{if(--K)break;if(s.e){if(s.e.r>0&&s.e.c>0){if(s.e.r--,s.e.c--,n["!ref"]=ke(s),t.sheetRows&&t.sheetRows<=s.e.r){var Ae=s.e.r;s.e.r=t.sheetRows-1,n["!fullref"]=n["!ref"],n["!ref"]=ke(s),s.e.r=Ae}s.e.r++,s.e.c++}le.length>0&&(n["!merges"]=le),re.length>0&&(n["!objects"]=re),de.length>0&&(n["!cols"]=de),ue.length>0&&(n["!rows"]=ue),F.Sheets.push(b)}o===""?l=n:a[o]=n,n=t.dense?[]:{}}break;case 9:case 521:case 1033:case 2057:{if(P.biff===8&&(P.biff={9:2,521:3,1033:4}[Z]||{512:2,768:3,1024:4,1280:5,1536:8,2:2,7:2}[A.BIFFVer]||8),P.biffguess=A.BIFFVer==0,A.BIFFVer==0&&A.dt==4096&&(P.biff=5,j=!0,jr(P.codepage=28591)),P.biff==8&&A.BIFFVer==0&&A.dt==16&&(P.biff=2),K++)break;if(n=t.dense?[]:{},P.biff<8&&!j&&(j=!0,jr(P.codepage=t.codepage||1252)),P.biff<5||A.BIFFVer==0&&A.dt==4096){o===""&&(o="Sheet1"),s={s:{r:0,c:0},e:{r:0,c:0}};var be={pos:e.l-Q,name:o};i[be.pos]=be,P.snames.push(o)}else o=(i[se]||{name:""}).name;A.dt==32&&(n["!type"]="chart"),A.dt==64&&(n["!type"]="macro"),le=[],re=[],P.arrayf=T=[],de=[],ue=[],Fe=!1,b={Hidden:(i[se]||{hs:0}).hs,name:o}}break;case 515:case 3:case 2:n["!type"]=="chart"&&(t.dense?(n[A.r]||[])[A.c]:n[pe({c:A.c,r:A.r})])&&++A.c,g={ixfe:A.ixfe,XF:L[A.ixfe]||{},v:A.val,t:"n"},C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X({c:A.c,r:A.r},g,t);break;case 5:case 517:g={ixfe:A.ixfe,XF:L[A.ixfe],v:A.val,t:A.t},C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X({c:A.c,r:A.r},g,t);break;case 638:g={ixfe:A.ixfe,XF:L[A.ixfe],v:A.rknum,t:"n"},C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X({c:A.c,r:A.r},g,t);break;case 189:for(var Ce=A.c;Ce<=A.C;++Ce){var oe=A.rkrec[Ce-A.c][0];g={ixfe:oe,XF:L[oe],v:A.rkrec[Ce-A.c][1],t:"n"},C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X({c:Ce,r:A.r},g,t)}break;case 6:case 518:case 1030:{if(A.val=="String"){f=A;break}if(g=_n(A.val,A.cell.ixfe,A.tt),g.XF=L[g.ixfe],t.cellFormula){var Je=A.formula;if(Je&&Je[0]&&Je[0][0]&&Je[0][0][0]=="PtgExp"){var Ur=Je[0][0][1][0],at=Je[0][0][1][1],xt=pe({r:Ur,c:at});w[xt]?g.f=""+mr(A.formula,s,A.cell,ce,P):g.F=((t.dense?(n[Ur]||[])[at]:n[xt])||{}).F}else g.f=""+mr(A.formula,s,A.cell,ce,P)}C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X(A.cell,g,t),f=A}break;case 7:case 519:if(f)f.val=A,g=_n(A,f.cell.ixfe,"s"),g.XF=L[g.ixfe],t.cellFormula&&(g.f=""+mr(f.formula,s,f.cell,ce,P)),C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X(f.cell,g,t),f=null;else throw new Error("String record expects Formula");break;case 33:case 545:{T.push(A);var ka=pe(A[0].s);if(d=t.dense?(n[A[0].s.r]||[])[A[0].s.c]:n[ka],t.cellFormula&&d){if(!f||!ka||!d)break;d.f=""+mr(A[1],s,A[0],ce,P),d.F=ke(A[0])}}break;case 1212:{if(!t.cellFormula)break;if(x){if(!f)break;w[pe(f.cell)]=A[0],d=t.dense?(n[f.cell.r]||[])[f.cell.c]:n[pe(f.cell)],(d||{}).f=""+mr(A[0],s,h,ce,P)}}break;case 253:g=_n(c[A.isst].t,A.ixfe,"s"),c[A.isst].h&&(g.h=c[A.isst].h),g.XF=L[g.ixfe],C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X({c:A.c,r:A.r},g,t);break;case 513:t.sheetStubs&&(g={ixfe:A.ixfe,XF:L[A.ixfe],t:"z"},C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X({c:A.c,r:A.r},g,t));break;case 190:if(t.sheetStubs)for(var Et=A.c;Et<=A.C;++Et){var Or=A.ixfe[Et-A.c];g={ixfe:Or,XF:L[Or],t:"z"},C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X({c:Et,r:A.r},g,t)}break;case 214:case 516:case 4:g=_n(A.val,A.ixfe,"s"),g.XF=L[g.ixfe],C>0&&(g.z=U[g.ixfe>>8&63]),it(g,t,r.opts.Date1904),X({c:A.c,r:A.r},g,t);break;case 0:case 512:K===1&&(s=A);break;case 252:c=A;break;case 1054:if(P.biff==4){U[C++]=A[1];for(var dt=0;dt<C+163&&me[dt]!=A[1];++dt);dt>=163&&ot(A[1],C+163)}else ot(A[1],A[0]);break;case 30:{U[C++]=A;for(var St=0;St<C+163&&me[St]!=A;++St);St>=163&&ot(A,C+163)}break;case 229:le=le.concat(A);break;case 93:re[A.cmo[0]]=P.lastobj=A;break;case 438:P.lastobj.TxO=A;break;case 127:P.lastobj.ImData=A;break;case 440:for(m=A[0].s.r;m<=A[0].e.r;++m)for(u=A[0].s.c;u<=A[0].e.c;++u)d=t.dense?(n[m]||[])[u]:n[pe({c:u,r:m})],d&&(d.l=A[1]);break;case 2048:for(m=A[0].s.r;m<=A[0].e.r;++m)for(u=A[0].s.c;u<=A[0].e.c;++u)d=t.dense?(n[m]||[])[u]:n[pe({c:u,r:m})],d&&d.l&&(d.l.Tooltip=A[1]);break;case 28:{if(P.biff<=5&&P.biff>=2)break;d=t.dense?(n[A[0].r]||[])[A[0].c]:n[pe(A[0])];var Ta=re[A[2]];d||(t.dense?(n[A[0].r]||(n[A[0].r]=[]),d=n[A[0].r][A[0].c]={t:"z"}):d=n[pe(A[0])]={t:"z"},s.e.r=Math.max(s.e.r,A[0].r),s.s.r=Math.min(s.s.r,A[0].r),s.e.c=Math.max(s.e.c,A[0].c),s.s.c=Math.min(s.s.c,A[0].c)),d.c||(d.c=[]),v={a:A[1],t:Ta.TxO.t},d.c.push(v)}break;case 2173:Px(L[A.ixfe],A.ext);break;case 125:{if(!P.cellStyles)break;for(;A.e>=A.s;)de[A.e--]={width:A.w/256,level:A.level||0,hidden:!!(A.flags&1)},Fe||(Fe=!0,J0(A.w/256)),Ot(de[A.e+1])}break;case 520:{var Er={};A.level!=null&&(ue[A.r]=Er,Er.level=A.level),A.hidden&&(ue[A.r]=Er,Er.hidden=!0),A.hpt&&(ue[A.r]=Er,Er.hpt=A.hpt,Er.hpx=ma(A.hpt))}break;case 38:case 39:case 40:case 41:n["!margins"]||Xt(n["!margins"]={}),n["!margins"][{38:"left",39:"right",40:"top",41:"bottom"}[Z]]=A;break;case 161:n["!margins"]||Xt(n["!margins"]={}),n["!margins"].header=A.header,n["!margins"].footer=A.footer;break;case 574:A.RTL&&(F.Views[0].RTL=!0);break;case 146:O=A;break;case 2198:ee=A;break;case 140:N=A;break;case 442:o?b.CodeName=A||b.name:F.WBProps.CodeName=A||"ThisWorkbook";break}}else Y||console.error("Missing Info for XLS Record 0x"+Z.toString(16)),e.l+=Q}return r.SheetNames=Ye(i).sort(function(nt,ye){return Number(nt)-Number(ye)}).map(function(nt){return i[nt].name}),t.bookSheets||(r.Sheets=a),!r.SheetNames.length&&l["!ref"]?(r.SheetNames.push("Sheet1"),r.Sheets&&(r.Sheets.Sheet1=l)):r.Preamble=l,r.Sheets&&I.forEach(function(nt,ye){r.Sheets[r.SheetNames[ye]]["!autofilter"]=nt}),r.Strings=c,r.SSF=Ue(me),P.enc&&(r.Encryption=P.enc),ee&&(r.Themes=ee),r.Metadata={},N!==void 0&&(r.Metadata.Country=N),ce.names.length>0&&(F.Names=ce.names),r.Workbook=F,r}var Ba={SI:"e0859ff2f94f6810ab9108002b27b3d9",DSI:"02d5cdd59c2e1b10939708002b2cf9ae",UDI:"05d5cdd59c2e1b10939708002b2cf9ae"};function K2(e,t,r){var a=ve.find(e,"/!DocumentSummaryInformation");if(a&&a.size>0)try{var n=Zi(a,x0,Ba.DSI);for(var i in n)t[i]=n[i]}catch(o){if(r.WTF)throw o}var s=ve.find(e,"/!SummaryInformation");if(s&&s.size>0)try{var f=Zi(s,d0,Ba.SI);for(var c in f)t[c]==null&&(t[c]=f[c])}catch(o){if(r.WTF)throw o}t.HeadingPairs&&t.TitlesOfParts&&(gf(t.HeadingPairs,t.TitlesOfParts,t,r),delete t.HeadingPairs,delete t.TitlesOfParts)}function Y2(e,t){var r=[],a=[],n=[],i=0,s,f=Ci(x0,"n"),c=Ci(d0,"n");if(e.Props)for(s=Ye(e.Props),i=0;i<s.length;++i)(Object.prototype.hasOwnProperty.call(f,s[i])?r:Object.prototype.hasOwnProperty.call(c,s[i])?a:n).push([s[i],e.Props[s[i]]]);if(e.Custprops)for(s=Ye(e.Custprops),i=0;i<s.length;++i)Object.prototype.hasOwnProperty.call(e.Props||{},s[i])||(Object.prototype.hasOwnProperty.call(f,s[i])?r:Object.prototype.hasOwnProperty.call(c,s[i])?a:n).push([s[i],e.Custprops[s[i]]]);var o=[];for(i=0;i<n.length;++i)Ff.indexOf(n[i][0])>-1||pf.indexOf(n[i][0])>-1||n[i][1]!=null&&o.push(n[i]);a.length&&ve.utils.cfb_add(t,"/SummaryInformation",Qi(a,Ba.SI,c,d0)),(r.length||o.length)&&ve.utils.cfb_add(t,"/DocumentSummaryInformation",Qi(r,Ba.DSI,f,x0,o.length?o:null,Ba.UDI))}function ni(e,t){t||(t={}),si(t),Ln(),t.codepage&&Pn(t.codepage);var r,a;if(e.FullPaths){if(ve.find(e,"/encryption"))throw new Error("File is password-protected");r=ve.find(e,"!CompObj"),a=ve.find(e,"/Workbook")||ve.find(e,"/Book")}else{switch(t.type){case"base64":e=br(Br(e));break;case"binary":e=br(e);break;case"buffer":break;case"array":Array.isArray(e)||(e=Array.prototype.slice.call(e));break}hr(e,0),a={content:e}}var n,i;if(r&&G2(r),t.bookProps&&!t.bookSheets)n={};else{var s=Se?"buffer":"array";if(a&&a.content)n=j2(a.content,t);else if((i=ve.find(e,"PerfectOffice_MAIN"))&&i.content)n=Vt.to_workbook(i.content,(t.type=s,t));else if((i=ve.find(e,"NativeContent_MAIN"))&&i.content)n=Vt.to_workbook(i.content,(t.type=s,t));else throw(i=ve.find(e,"MN0"))&&i.content?new Error("Unsupported Works 4 for Mac file"):new Error("Cannot find Workbook stream");t.bookVBA&&e.FullPaths&&ve.find(e,"/_VBA_PROJECT_CUR/VBA/dir")&&(n.vbaraw=od(e))}var f={};return e.FullPaths&&K2(e,f,t),n.Props=n.Custprops=f,t.bookFiles&&(n.cfb=e),n}function J2(e,t){var r=t||{},a=ve.utils.cfb_new({root:"R"}),n="/Workbook";switch(r.bookType||"xls"){case"xls":r.bookType="biff8";case"xla":r.bookType||(r.bookType="xla");case"biff8":n="/Workbook",r.biff=8;break;case"biff5":n="/Book",r.biff=5;break;default:throw new Error("invalid type "+r.bookType+" for XLS CFB")}return ve.utils.cfb_add(a,n,kc(e,r)),r.biff==8&&(e.Props||e.Custprops)&&Y2(e,a),r.biff==8&&e.vbaraw&&ld(a,ve.read(e.vbaraw,{type:typeof e.vbaraw=="string"?"binary":"buffer"})),a}var Ya={0:{f:km},1:{f:Dm},2:{f:Km},3:{f:Bm},4:{f:Rm},5:{f:zm},6:{f:Qm},7:{f:Hm},8:{f:sp},9:{f:ip},10:{f:ap},11:{f:np},12:{f:Om},13:{f:Jm},14:{f:Um},15:{f:Pm},16:{f:hc},17:{f:rp},18:{f:Xm},19:{f:W0},20:{},21:{},22:{},23:{},24:{},25:{},26:{},27:{},28:{},29:{},30:{},31:{},32:{},33:{},34:{},35:{T:1},36:{T:-1},37:{T:1},38:{T:-1},39:{f:e2},40:{},42:{},43:{f:Q1},44:{f:q1},45:{f:tx},46:{f:nx},47:{f:ax},48:{},49:{f:Sl},50:{},51:{f:Mx},52:{T:1},53:{T:-1},54:{T:1},55:{T:-1},56:{T:1},57:{T:-1},58:{},59:{},60:{f:Lf},62:{f:Zm},63:{f:jx},64:{f:Tp},65:{},66:{},67:{},68:{},69:{},70:{},128:{},129:{T:1},130:{T:-1},131:{T:1,f:kr,p:0},132:{T:-1},133:{T:1},134:{T:-1},135:{T:1},136:{T:-1},137:{T:1,f:gp},138:{T:-1},139:{T:1},140:{T:-1},141:{T:1},142:{T:-1},143:{T:1},144:{T:-1},145:{T:1},146:{T:-1},147:{f:Am},148:{f:Sm,p:16},151:{f:hp},152:{},153:{f:qp},154:{},155:{},156:{f:Yp},157:{},158:{},159:{T:1,f:d1},160:{T:-1},161:{T:1,f:ta},162:{T:-1},163:{T:1},164:{T:-1},165:{T:1},166:{T:-1},167:{},168:{},169:{},170:{},171:{},172:{T:1},173:{T:-1},174:{},175:{},176:{f:fp},177:{T:1},178:{T:-1},179:{T:1},180:{T:-1},181:{T:1},182:{T:-1},183:{T:1},184:{T:-1},185:{T:1},186:{T:-1},187:{T:1},188:{T:-1},189:{T:1},190:{T:-1},191:{T:1},192:{T:-1},193:{T:1},194:{T:-1},195:{T:1},196:{T:-1},197:{T:1},198:{T:-1},199:{T:1},200:{T:-1},201:{T:1},202:{T:-1},203:{T:1},204:{T:-1},205:{T:1},206:{T:-1},207:{T:1},208:{T:-1},209:{T:1},210:{T:-1},211:{T:1},212:{T:-1},213:{T:1},214:{T:-1},215:{T:1},216:{T:-1},217:{T:1},218:{T:-1},219:{T:1},220:{T:-1},221:{T:1},222:{T:-1},223:{T:1},224:{T:-1},225:{T:1},226:{T:-1},227:{T:1},228:{T:-1},229:{T:1},230:{T:-1},231:{T:1},232:{T:-1},233:{T:1},234:{T:-1},235:{T:1},236:{T:-1},237:{T:1},238:{T:-1},239:{T:1},240:{T:-1},241:{T:1},242:{T:-1},243:{T:1},244:{T:-1},245:{T:1},246:{T:-1},247:{T:1},248:{T:-1},249:{T:1},250:{T:-1},251:{T:1},252:{T:-1},253:{T:1},254:{T:-1},255:{T:1},256:{T:-1},257:{T:1},258:{T:-1},259:{T:1},260:{T:-1},261:{T:1},262:{T:-1},263:{T:1},264:{T:-1},265:{T:1},266:{T:-1},267:{T:1},268:{T:-1},269:{T:1},270:{T:-1},271:{T:1},272:{T:-1},273:{T:1},274:{T:-1},275:{T:1},276:{T:-1},277:{},278:{T:1},279:{T:-1},280:{T:1},281:{T:-1},282:{T:1},283:{T:1},284:{T:-1},285:{T:1},286:{T:-1},287:{T:1},288:{T:-1},289:{T:1},290:{T:-1},291:{T:1},292:{T:-1},293:{T:1},294:{T:-1},295:{T:1},296:{T:-1},297:{T:1},298:{T:-1},299:{T:1},300:{T:-1},301:{T:1},302:{T:-1},303:{T:1},304:{T:-1},305:{T:1},306:{T:-1},307:{T:1},308:{T:-1},309:{T:1},310:{T:-1},311:{T:1},312:{T:-1},313:{T:-1},314:{T:1},315:{T:-1},316:{T:1},317:{T:-1},318:{T:1},319:{T:-1},320:{T:1},321:{T:-1},322:{T:1},323:{T:-1},324:{T:1},325:{T:-1},326:{T:1},327:{T:-1},328:{T:1},329:{T:-1},330:{T:1},331:{T:-1},332:{T:1},333:{T:-1},334:{T:1},335:{f:Lx},336:{T:-1},337:{f:Hx,T:1},338:{T:-1},339:{T:1},340:{T:-1},341:{T:1},342:{T:-1},343:{T:1},344:{T:-1},345:{T:1},346:{T:-1},347:{T:1},348:{T:-1},349:{T:1},350:{T:-1},351:{},352:{},353:{T:1},354:{T:-1},355:{f:h0},357:{},358:{},359:{},360:{T:1},361:{},362:{f:Pf},363:{},364:{},366:{},367:{},368:{},369:{},370:{},371:{},372:{T:1},373:{T:-1},374:{T:1},375:{T:-1},376:{T:1},377:{T:-1},378:{T:1},379:{T:-1},380:{T:1},381:{T:-1},382:{T:1},383:{T:-1},384:{T:1},385:{T:-1},386:{T:1},387:{T:-1},388:{T:1},389:{T:-1},390:{T:1},391:{T:-1},392:{T:1},393:{T:-1},394:{T:1},395:{T:-1},396:{},397:{},398:{},399:{},400:{},401:{T:1},403:{},404:{},405:{},406:{},407:{},408:{},409:{},410:{},411:{},412:{},413:{},414:{},415:{},416:{},417:{},418:{},419:{},420:{},421:{},422:{T:1},423:{T:1},424:{T:-1},425:{T:-1},426:{f:xp},427:{f:dp},428:{},429:{T:1},430:{T:-1},431:{T:1},432:{T:-1},433:{T:1},434:{T:-1},435:{T:1},436:{T:-1},437:{T:1},438:{T:-1},439:{T:1},440:{T:-1},441:{T:1},442:{T:-1},443:{T:1},444:{T:-1},445:{T:1},446:{T:-1},447:{T:1},448:{T:-1},449:{T:1},450:{T:-1},451:{T:1},452:{T:-1},453:{T:1},454:{T:-1},455:{T:1},456:{T:-1},457:{T:1},458:{T:-1},459:{T:1},460:{T:-1},461:{T:1},462:{T:-1},463:{T:1},464:{T:-1},465:{T:1},466:{T:-1},467:{T:1},468:{T:-1},469:{T:1},470:{T:-1},471:{},472:{},473:{T:1},474:{T:-1},475:{},476:{f:mp},477:{},478:{},479:{T:1},480:{T:-1},481:{T:1},482:{T:-1},483:{T:1},484:{T:-1},485:{f:ym},486:{T:1},487:{T:-1},488:{T:1},489:{T:-1},490:{T:1},491:{T:-1},492:{T:1},493:{T:-1},494:{f:lp},495:{T:1},496:{T:-1},497:{T:1},498:{T:-1},499:{},500:{T:1},501:{T:-1},502:{T:1},503:{T:-1},504:{},505:{T:1},506:{T:-1},507:{},508:{T:1},509:{T:-1},510:{T:1},511:{T:-1},512:{},513:{},514:{T:1},515:{T:-1},516:{T:1},517:{T:-1},518:{T:1},519:{T:-1},520:{T:1},521:{T:-1},522:{},523:{},524:{},525:{},526:{},527:{},528:{T:1},529:{T:-1},530:{T:1},531:{T:-1},532:{T:1},533:{T:-1},534:{},535:{},536:{},537:{},538:{T:1},539:{T:-1},540:{T:1},541:{T:-1},542:{T:1},548:{},549:{},550:{f:h0},551:{},552:{},553:{},554:{T:1},555:{T:-1},556:{T:1},557:{T:-1},558:{T:1},559:{T:-1},560:{T:1},561:{T:-1},562:{},564:{},565:{T:1},566:{T:-1},569:{T:1},570:{T:-1},572:{},573:{T:1},574:{T:-1},577:{},578:{},579:{},580:{},581:{},582:{},583:{},584:{},585:{},586:{},587:{},588:{T:-1},589:{},590:{T:1},591:{T:-1},592:{T:1},593:{T:-1},594:{T:1},595:{T:-1},596:{},597:{T:1},598:{T:-1},599:{T:1},600:{T:-1},601:{T:1},602:{T:-1},603:{T:1},604:{T:-1},605:{T:1},606:{T:-1},607:{},608:{T:1},609:{T:-1},610:{},611:{T:1},612:{T:-1},613:{T:1},614:{T:-1},615:{T:1},616:{T:-1},617:{T:1},618:{T:-1},619:{T:1},620:{T:-1},625:{},626:{T:1},627:{T:-1},628:{T:1},629:{T:-1},630:{T:1},631:{T:-1},632:{f:nd},633:{T:1},634:{T:-1},635:{T:1,f:td},636:{T:-1},637:{f:Cl},638:{T:1},639:{},640:{T:-1},641:{T:1},642:{T:-1},643:{T:1},644:{},645:{T:-1},646:{T:1},648:{T:1},649:{},650:{T:-1},651:{f:Up},652:{},653:{T:1},654:{T:-1},655:{T:1},656:{T:-1},657:{T:1},658:{T:-1},659:{},660:{T:1},661:{},662:{T:-1},663:{},664:{T:1},665:{},666:{T:-1},667:{},668:{},669:{},671:{T:1},672:{T:-1},673:{T:1},674:{T:-1},675:{},676:{},677:{},678:{},679:{},680:{},681:{},1024:{},1025:{},1026:{T:1},1027:{T:-1},1028:{T:1},1029:{T:-1},1030:{},1031:{T:1},1032:{T:-1},1033:{T:1},1034:{T:-1},1035:{},1036:{},1037:{},1038:{T:1},1039:{T:-1},1040:{},1041:{T:1},1042:{T:-1},1043:{},1044:{},1045:{},1046:{T:1},1047:{T:-1},1048:{T:1},1049:{T:-1},1050:{},1051:{T:1},1052:{T:1},1053:{f:Ep},1054:{T:1},1055:{},1056:{T:1},1057:{T:-1},1058:{T:1},1059:{T:-1},1061:{},1062:{T:1},1063:{T:-1},1064:{T:1},1065:{T:-1},1066:{T:1},1067:{T:-1},1068:{T:1},1069:{T:-1},1070:{T:1},1071:{T:-1},1072:{T:1},1073:{T:-1},1075:{T:1},1076:{T:-1},1077:{T:1},1078:{T:-1},1079:{T:1},1080:{T:-1},1081:{T:1},1082:{T:-1},1083:{T:1},1084:{T:-1},1085:{},1086:{T:1},1087:{T:-1},1088:{T:1},1089:{T:-1},1090:{T:1},1091:{T:-1},1092:{T:1},1093:{T:-1},1094:{T:1},1095:{T:-1},1096:{},1097:{T:1},1098:{},1099:{T:-1},1100:{T:1},1101:{T:-1},1102:{},1103:{},1104:{},1105:{},1111:{},1112:{},1113:{T:1},1114:{T:-1},1115:{T:1},1116:{T:-1},1117:{},1118:{T:1},1119:{T:-1},1120:{T:1},1121:{T:-1},1122:{T:1},1123:{T:-1},1124:{T:1},1125:{T:-1},1126:{},1128:{T:1},1129:{T:-1},1130:{},1131:{T:1},1132:{T:-1},1133:{T:1},1134:{T:-1},1135:{T:1},1136:{T:-1},1137:{T:1},1138:{T:-1},1139:{T:1},1140:{T:-1},1141:{},1142:{T:1},1143:{T:-1},1144:{T:1},1145:{T:-1},1146:{},1147:{T:1},1148:{T:-1},1149:{T:1},1150:{T:-1},1152:{T:1},1153:{T:-1},1154:{T:-1},1155:{T:-1},1156:{T:-1},1157:{T:1},1158:{T:-1},1159:{T:1},1160:{T:-1},1161:{T:1},1162:{T:-1},1163:{T:1},1164:{T:-1},1165:{T:1},1166:{T:-1},1167:{T:1},1168:{T:-1},1169:{T:1},1170:{T:-1},1171:{},1172:{T:1},1173:{T:-1},1177:{},1178:{T:1},1180:{},1181:{},1182:{},2048:{T:1},2049:{T:-1},2050:{},2051:{T:1},2052:{T:-1},2053:{},2054:{},2055:{T:1},2056:{T:-1},2057:{T:1},2058:{T:-1},2060:{},2067:{},2068:{T:1},2069:{T:-1},2070:{},2071:{},2072:{T:1},2073:{T:-1},2075:{},2076:{},2077:{T:1},2078:{T:-1},2079:{},2080:{T:1},2081:{T:-1},2082:{},2083:{T:1},2084:{T:-1},2085:{T:1},2086:{T:-1},2087:{T:1},2088:{T:-1},2089:{T:1},2090:{T:-1},2091:{},2092:{},2093:{T:1},2094:{T:-1},2095:{},2096:{T:1},2097:{T:-1},2098:{T:1},2099:{T:-1},2100:{T:1},2101:{T:-1},2102:{},2103:{T:1},2104:{T:-1},2105:{},2106:{T:1},2107:{T:-1},2108:{},2109:{T:1},2110:{T:-1},2111:{T:1},2112:{T:-1},2113:{T:1},2114:{T:-1},2115:{},2116:{},2117:{},2118:{T:1},2119:{T:-1},2120:{},2121:{T:1},2122:{T:-1},2123:{T:1},2124:{T:-1},2125:{},2126:{T:1},2127:{T:-1},2128:{},2129:{T:1},2130:{T:-1},2131:{T:1},2132:{T:-1},2133:{T:1},2134:{},2135:{},2136:{},2137:{T:1},2138:{T:-1},2139:{T:1},2140:{T:-1},2141:{},3072:{},3073:{},4096:{T:1},4097:{T:-1},5002:{T:1},5003:{T:-1},5081:{T:1},5082:{T:-1},5083:{},5084:{T:1},5085:{T:-1},5086:{T:1},5087:{T:-1},5088:{},5089:{},5090:{},5092:{T:1},5093:{T:-1},5094:{},5095:{T:1},5096:{T:-1},5097:{},5099:{},65535:{n:""}},w0={6:{f:a0},10:{f:Ft},12:{f:ar},13:{f:ar},14:{f:Ze},15:{f:Ze},16:{f:gr},17:{f:Ze},18:{f:Ze},19:{f:ar},20:{f:is},21:{f:is},23:{f:Pf},24:{f:fs},25:{f:Ze},26:{},27:{},28:{f:Eh},29:{},34:{f:Ze},35:{f:ss},38:{f:gr},39:{f:gr},40:{f:gr},41:{f:gr},42:{f:Ze},43:{f:Ze},47:{f:P1},49:{f:Ju},51:{f:ar},60:{},61:{f:zu},64:{f:Ze},65:{f:Yu},66:{f:ar},77:{},80:{},81:{},82:{},85:{f:ar},89:{},90:{},91:{},92:{f:bu},93:{f:yh},94:{},95:{f:Ze},96:{},97:{},99:{f:Ze},125:{f:Lf},128:{f:uh},129:{f:Lu},130:{f:ar},131:{f:Ze},132:{f:Ze},133:{f:Bu},134:{},140:{f:bh},141:{f:ar},144:{},146:{f:Bh},151:{},152:{},153:{},154:{},155:{},156:{f:ar},157:{},158:{},160:{f:Gh},161:{f:Wh},174:{},175:{},176:{},177:{},178:{},180:{},181:{},182:{},184:{},185:{},189:{f:fh},190:{f:ch},193:{f:Ft},197:{},198:{},199:{},200:{},201:{},202:{f:Ze},203:{},204:{},205:{},206:{},207:{},208:{},209:{},210:{},211:{},213:{},215:{},216:{},217:{},218:{f:ar},220:{},221:{f:Ze},222:{},224:{f:lh},225:{f:Ru},226:{f:Ft},227:{},229:{f:Sh},233:{},235:{},236:{},237:{},239:{},240:{},241:{},242:{},244:{},245:{},246:{},247:{},248:{},249:{},251:{},252:{f:Uu},253:{f:Zu},255:{f:Hu},256:{},259:{},290:{},311:{},312:{},315:{},317:{f:yf},318:{},319:{},320:{},330:{},331:{},333:{},334:{},335:{},336:{},337:{},338:{},339:{},340:{},351:{},352:{f:Ze},353:{f:Ft},401:{},402:{},403:{},404:{},405:{},406:{},407:{},408:{},425:{},426:{},427:{},428:{},429:{},430:{f:mh},431:{f:Ze},432:{},433:{},434:{},437:{},438:{f:Dh},439:{f:Ze},440:{f:Ih},441:{},442:{f:tn},443:{},444:{f:ar},445:{},446:{},448:{f:Ft},449:{f:Gu,r:2},450:{f:Ft},512:{f:ts},513:{f:Xh},515:{f:dh},516:{f:eh},517:{f:ns},519:{f:zh},520:{f:Vu},523:{},545:{f:cs},549:{f:rs},566:{},574:{f:ju},638:{f:sh},659:{},1048:{},1054:{f:th},1084:{},1212:{f:wh},2048:{f:Nh},2049:{},2050:{},2051:{},2052:{},2053:{},2054:{},2055:{},2056:{},2057:{f:mn},2058:{},2059:{},2060:{},2061:{},2062:{},2063:{},2064:{},2066:{},2067:{},2128:{},2129:{},2130:{},2131:{},2132:{},2133:{},2134:{},2135:{},2136:{},2137:{},2138:{},2146:{},2147:{r:12},2148:{},2149:{},2150:{},2151:{f:Ft},2152:{},2154:{},2155:{},2156:{},2161:{},2162:{},2164:{},2165:{},2166:{},2167:{},2168:{},2169:{},2170:{},2171:{},2172:{f:Mh,r:12},2173:{f:bx,r:12},2174:{},2175:{},2180:{},2181:{},2182:{},2183:{},2184:{},2185:{},2186:{},2187:{},2188:{f:Ze,r:12},2189:{},2190:{r:12},2191:{},2192:{},2194:{},2195:{},2196:{f:_h,r:12},2197:{},2198:{f:Cx,r:12},2199:{},2200:{},2201:{},2202:{f:kh,r:12},2203:{f:Ft},2204:{},2205:{},2206:{},2207:{},2211:{f:Xu},2212:{},2213:{},2214:{},2215:{},4097:{},4098:{},4099:{},4102:{},4103:{},4105:{},4106:{},4107:{},4108:{},4109:{},4116:{},4117:{},4118:{},4119:{},4120:{},4121:{},4122:{},4123:{},4124:{},4125:{},4126:{},4127:{},4128:{},4129:{},4130:{},4132:{},4133:{},4134:{f:ar},4135:{},4146:{},4147:{},4148:{},4149:{},4154:{},4156:{},4157:{},4158:{},4159:{},4160:{},4161:{},4163:{},4164:{f:Hh},4165:{},4166:{},4168:{},4170:{},4171:{},4174:{},4175:{},4176:{},4177:{},4187:{},4188:{f:Lh},4189:{},4191:{},4192:{},4193:{},4194:{},4195:{},4196:{},4197:{},4198:{},4199:{},4200:{},0:{f:ts},1:{},2:{f:Jh},3:{f:Kh},4:{f:jh},5:{f:ns},7:{f:Zh},8:{},9:{f:mn},11:{},22:{f:ar},30:{f:nh},31:{},32:{},33:{f:cs},36:{},37:{f:rs},50:{f:Qh},62:{},52:{},67:{},68:{f:ar},69:{},86:{},126:{},127:{f:$h},135:{},136:{},137:{},145:{},148:{},149:{},150:{},169:{},171:{},188:{},191:{},192:{},194:{},195:{},214:{f:e1},223:{},234:{},354:{},421:{},518:{f:a0},521:{f:mn},536:{f:fs},547:{f:ss},561:{},579:{},1030:{f:a0},1033:{f:mn},1091:{},2157:{},2163:{},2177:{},2240:{},2241:{},2242:{},2243:{},2244:{},2245:{},2246:{},2247:{},2248:{},2249:{},2250:{},2251:{},2262:{r:12},29282:{}};function ae(e,t,r,a){var n=t;if(!isNaN(n)){var i=a||(r||[]).length||0,s=e.next(4);s.write_shift(2,n),s.write_shift(2,i),i>0&&B0(r)&&e.push(r)}}function q2(e,t,r,a){var n=a||(r||[]).length||0;if(n<=8224)return ae(e,t,r,n);var i=t;if(!isNaN(i)){for(var s=r.parts||[],f=0,c=0,o=0;o+(s[f]||8224)<=8224;)o+=s[f]||8224,f++;var l=e.next(4);for(l.write_shift(2,i),l.write_shift(2,o),e.push(r.slice(c,c+o)),c+=o;c<n;){for(l=e.next(4),l.write_shift(2,60),o=0;o+(s[f]||8224)<=8224;)o+=s[f]||8224,f++;l.write_shift(2,o),e.push(r.slice(c,c+o)),c+=o}}}function fn(e,t,r){return e||(e=G(7)),e.write_shift(2,t),e.write_shift(2,r),e.write_shift(2,0),e.write_shift(1,0),e}function Z2(e,t,r,a){var n=G(9);return fn(n,e,t),Af(r,a||"b",n),n}function Q2(e,t,r){var a=G(8+2*r.length);return fn(a,e,t),a.write_shift(1,r.length),a.write_shift(r.length,r,"sbcs"),a.l<a.length?a.slice(0,a.l):a}function eg(e,t,r,a){if(t.v!=null)switch(t.t){case"d":case"n":var n=t.t=="d"?sr(Xe(t.v)):t.v;n==(n|0)&&n>=0&&n<65536?ae(e,2,qh(r,a,n)):ae(e,3,Yh(r,a,n));return;case"b":case"e":ae(e,5,Z2(r,a,t.v,t.t));return;case"s":case"str":ae(e,4,Q2(r,a,(t.v||"").slice(0,255)));return}ae(e,1,fn(null,r,a))}function rg(e,t,r,a){var n=Array.isArray(t),i=De(t["!ref"]||"A1"),s,f="",c=[];if(i.e.c>255||i.e.r>16383){if(a.WTF)throw new Error("Range "+(t["!ref"]||"A1")+" exceeds format limit A1:IV16384");i.e.c=Math.min(i.e.c,255),i.e.r=Math.min(i.e.c,16383),s=ke(i)}for(var o=i.s.r;o<=i.e.r;++o){f=$e(o);for(var l=i.s.c;l<=i.e.c;++l){o===i.s.r&&(c[l]=Ve(l)),s=c[l]+f;var h=n?(t[o]||[])[l]:t[s];h&&eg(e,h,o,l,a)}}}function tg(e,t){var r=t||{};Ke!=null&&r.dense==null&&(r.dense=Ke);for(var a=Ir(),n=0,i=0;i<e.SheetNames.length;++i)e.SheetNames[i]==r.sheet&&(n=i);if(n==0&&r.sheet&&e.SheetNames[0]!=r.sheet)throw new Error("Sheet not found: "+r.sheet);return ae(a,r.biff==4?1033:r.biff==3?521:9,j0(e,16,r)),rg(a,e.Sheets[e.SheetNames[n]],n,r,e),ae(a,10),a.end()}function ag(e,t,r){ae(e,49,qu({sz:12,color:{theme:1},name:"Arial",family:2,scheme:"minor"},r))}function ng(e,t,r){t&&[[5,8],[23,26],[41,44],[50,392]].forEach(function(a){for(var n=a[0];n<=a[1];++n)t[n]!=null&&ae(e,1054,ah(n,t[n],r))})}function ig(e,t){var r=G(19);r.write_shift(4,2151),r.write_shift(4,0),r.write_shift(4,0),r.write_shift(2,3),r.write_shift(1,1),r.write_shift(4,0),ae(e,2151,r),r=G(39),r.write_shift(4,2152),r.write_shift(4,0),r.write_shift(4,0),r.write_shift(2,3),r.write_shift(1,0),r.write_shift(4,0),r.write_shift(2,1),r.write_shift(4,4),r.write_shift(2,0),Nf(De(t["!ref"]||"A1"),r),r.write_shift(4,4),ae(e,2152,r)}function sg(e,t){for(var r=0;r<16;++r)ae(e,224,as({numFmtId:0,style:!0},0,t));t.cellXfs.forEach(function(a){ae(e,224,as(a,0,t))})}function fg(e,t){for(var r=0;r<t["!links"].length;++r){var a=t["!links"][r];ae(e,440,Oh(a)),a[1].Tooltip&&ae(e,2048,Rh(a))}delete t["!links"]}function cg(e,t){if(t){var r=0;t.forEach(function(a,n){++r<=256&&a&&ae(e,125,Uh(Gn(n,a),n))})}}function og(e,t,r,a,n){var i=16+Lt(n.cellXfs,t,n);if(t.v==null&&!t.bf){ae(e,513,Yt(r,a,i));return}if(t.bf)ae(e,6,Lv(t,r,a,n,i));else switch(t.t){case"d":case"n":var s=t.t=="d"?sr(Xe(t.v)):t.v;ae(e,515,vh(r,a,s,i,n));break;case"b":case"e":ae(e,517,xh(r,a,t.v,i,n,t.t));break;case"s":case"str":if(n.bookSST){var f=ri(n.Strings,t.v,n.revStrings);ae(e,253,Qu(r,a,f,i,n))}else ae(e,516,rh(r,a,(t.v||"").slice(0,255),i,n));break;default:ae(e,513,Yt(r,a,i))}}function lg(e,t,r){var a=Ir(),n=r.SheetNames[e],i=r.Sheets[n]||{},s=(r||{}).Workbook||{},f=(s.Sheets||[])[e]||{},c=Array.isArray(i),o=t.biff==8,l,h="",x=[],d=De(i["!ref"]||"A1"),v=o?65536:16384;if(d.e.c>255||d.e.r>=v){if(t.WTF)throw new Error("Range "+(i["!ref"]||"A1")+" exceeds format limit A1:IV16384");d.e.c=Math.min(d.e.c,255),d.e.r=Math.min(d.e.c,v-1)}ae(a,2057,j0(r,16,t)),ae(a,13,$r(1)),ae(a,12,$r(100)),ae(a,15,Fr(!0)),ae(a,17,Fr(!1)),ae(a,16,jt(.001)),ae(a,95,Fr(!0)),ae(a,42,Fr(!1)),ae(a,43,Fr(!1)),ae(a,130,$r(1)),ae(a,128,hh([0,0])),ae(a,131,Fr(!1)),ae(a,132,Fr(!1)),o&&cg(a,i["!cols"]),ae(a,512,ih(d,t)),o&&(i["!links"]=[]);for(var u=d.s.r;u<=d.e.r;++u){h=$e(u);for(var m=d.s.c;m<=d.e.c;++m){u===d.s.r&&(x[m]=Ve(m)),l=x[m]+h;var w=c?(i[u]||[])[m]:i[l];w&&(og(a,w,u,m,t),o&&w.l&&i["!links"].push([l,w.l]))}}var T=f.CodeName||f.name||n;return o&&ae(a,574,Ku((s.Views||[])[0])),o&&(i["!merges"]||[]).length&&ae(a,229,Fh(i["!merges"])),o&&fg(a,i),ae(a,442,Cf(T,t)),o&&ig(a,i),ae(a,10),a.end()}function ug(e,t,r){var a=Ir(),n=(e||{}).Workbook||{},i=n.Sheets||[],s=n.WBProps||{},f=r.biff==8,c=r.biff==5;if(ae(a,2057,j0(e,5,r)),r.bookType=="xla"&&ae(a,135),ae(a,225,f?$r(1200):null),ae(a,193,xu(2)),c&&ae(a,191),c&&ae(a,192),ae(a,226),ae(a,92,Pu("SheetJS",r)),ae(a,66,$r(f?1200:1252)),f&&ae(a,353,$r(0)),f&&ae(a,448),ae(a,317,Vh(e.SheetNames.length)),f&&e.vbaraw&&ae(a,211),f&&e.vbaraw){var o=s.CodeName||"ThisWorkbook";ae(a,442,Cf(o,r))}ae(a,156,$r(17)),ae(a,25,Fr(!1)),ae(a,18,Fr(!1)),ae(a,19,$r(0)),f&&ae(a,431,Fr(!1)),f&&ae(a,444,$r(0)),ae(a,61,$u(r)),ae(a,64,Fr(!1)),ae(a,141,$r(0)),ae(a,34,Fr(Gp(e)=="true")),ae(a,14,Fr(!0)),f&&ae(a,439,Fr(!1)),ae(a,218,$r(0)),ag(a,e,r),ng(a,e.SSF,r),sg(a,r),f&&ae(a,352,Fr(!1));var l=a.end(),h=Ir();f&&ae(h,140,Ph()),f&&r.Strings&&q2(h,252,Wu(r.Strings,r)),ae(h,10);var x=h.end(),d=Ir(),v=0,u=0;for(u=0;u<e.SheetNames.length;++u)v+=(f?12:11)+(f?2:1)*e.SheetNames[u].length;var m=l.length+v+x.length;for(u=0;u<e.SheetNames.length;++u){var w=i[u]||{};ae(d,133,Mu({pos:m,hs:w.Hidden||0,dt:0,name:e.SheetNames[u]},r)),m+=t[u].length}var T=d.end();if(v!=T.length)throw new Error("BS8 "+v+" != "+T.length);var g=[];return l.length&&g.push(l),T.length&&g.push(T),x.length&&g.push(x),or(g)}function hg(e,t){var r=t||{},a=[];e&&!e.SSF&&(e.SSF=Ue(me)),e&&e.SSF&&(pa(),Qa(e.SSF),r.revssf=Mn(e.SSF),r.revssf[e.SSF[65535]]=0,r.ssf=e.SSF),r.Strings=[],r.Strings.Count=0,r.Strings.Unique=0,fi(r),r.cellXfs=[],Lt(r.cellXfs,{},{revssf:{General:0}}),e.Props||(e.Props={});for(var n=0;n<e.SheetNames.length;++n)a[a.length]=lg(n,r,e);return a.unshift(ug(e,a,r)),or(a)}function kc(e,t){for(var r=0;r<=e.SheetNames.length;++r){var a=e.Sheets[e.SheetNames[r]];if(!(!a||!a["!ref"])){var n=yr(a["!ref"]);n.e.c>255&&typeof console!="undefined"&&console.error&&console.error("Worksheet '"+e.SheetNames[r]+"' extends beyond column IV (255).  Data may be lost.")}}var i=t||{};switch(i.biff||2){case 8:case 5:return hg(e,t);case 4:case 3:case 2:return tg(e,t)}throw new Error("invalid type "+i.bookType+" for BIFF")}function gs(e,t){var r=t||{};Ke!=null&&r.dense==null&&(r.dense=Ke);var a=r.dense?[]:{};e=e.replace(/<!--.*?-->/g,"");var n=e.match(/<table/i);if(!n)throw new Error("Invalid HTML: could not find <table>");var i=e.match(/<\\/table/i),s=n.index,f=i&&i.index||e.length,c=Zo(e.slice(s,f),/(:?<tr[^>]*>)/i,"<tr>"),o=-1,l=0,h=0,x=0,d={s:{r:1e7,c:1e7},e:{r:0,c:0}},v=[];for(s=0;s<c.length;++s){var u=c[s].trim(),m=u.slice(0,3).toLowerCase();if(m=="<tr"){if(++o,r.sheetRows&&r.sheetRows<=o){--o;break}l=0;continue}if(!(m!="<td"&&m!="<th")){var w=u.split(/<\\/t[dh]>/i);for(f=0;f<w.length;++f){var T=w[f].trim();if(T.match(/<t[dh]/i)){for(var g=T,N=0;g.charAt(0)=="<"&&(N=g.indexOf(">"))>-1;)g=g.slice(N+1);for(var L=0;L<v.length;++L){var O=v[L];O.s.c==l&&O.s.r<o&&o<=O.e.r&&(l=O.e.c+1,L=-1)}var F=ge(T.slice(0,T.indexOf(">")));x=F.colspan?+F.colspan:1,((h=+F.rowspan)>1||x>1)&&v.push({s:{r:o,c:l},e:{r:o+(h||1)-1,c:l+x-1}});var b=F.t||F["data-t"]||"";if(!g.length){l+=x;continue}if(g=Ks(g),d.s.r>o&&(d.s.r=o),d.e.r<o&&(d.e.r=o),d.s.c>l&&(d.s.c=l),d.e.c<l&&(d.e.c=l),!g.length){l+=x;continue}var R={t:"s",v:g};r.raw||!g.trim().length||b=="s"||(g==="TRUE"?R={t:"b",v:!0}:g==="FALSE"?R={t:"b",v:!1}:isNaN(et(g))?isNaN(da(g).getDate())||(R={t:"d",v:Xe(g)},r.cellDates||(R={t:"n",v:sr(R.v)}),R.z=r.dateNF||me[14]):R={t:"n",v:et(g)}),r.dense?(a[o]||(a[o]=[]),a[o][l]=R):a[pe({r:o,c:l})]=R,l+=x}}}}return a["!ref"]=ke(d),v.length&&(a["!merges"]=v),a}function Tc(e,t,r,a){for(var n=e["!merges"]||[],i=[],s=t.s.c;s<=t.e.c;++s){for(var f=0,c=0,o=0;o<n.length;++o)if(!(n[o].s.r>r||n[o].s.c>s)&&!(n[o].e.r<r||n[o].e.c<s)){if(n[o].s.r<r||n[o].s.c<s){f=-1;break}f=n[o].e.r-n[o].s.r+1,c=n[o].e.c-n[o].s.c+1;break}if(!(f<0)){var l=pe({r,c:s}),h=a.dense?(e[r]||[])[s]:e[l],x=h&&h.v!=null&&(h.h||I0(h.w||(lt(h),h.w)||""))||"",d={};f>1&&(d.rowspan=f),c>1&&(d.colspan=c),a.editable?x='<span contenteditable="true">'+x+"</span>":h&&(d["data-t"]=h&&h.t||"z",h.v!=null&&(d["data-v"]=h.v),h.z!=null&&(d["data-z"]=h.z),h.l&&(h.l.Target||"#").charAt(0)!="#"&&(x='<a href="'+h.l.Target+'">'+x+"</a>")),d.id=(a.id||"sjs")+"-"+l,i.push(te("td",x,d))}}var v="<tr>";return v+i.join("")+"</tr>"}var Ec='<html><head><meta charset="utf-8"/><title>SheetJS Table Export</title></head><body>',Sc="</body></html>";function xg(e,t){var r=e.match(/<table[\\s\\S]*?>[\\s\\S]*?<\\/table>/gi);if(!r||r.length==0)throw new Error("Invalid HTML: could not find <table>");if(r.length==1)return Pt(gs(r[0],t),t);var a=hi();return r.forEach(function(n,i){xi(a,gs(n,t),"Sheet"+(i+1))}),a}function Fc(e,t,r){var a=[];return a.join("")+"<table"+(r&&r.id?' id="'+r.id+'"':"")+">"}function yc(e,t){var r=t||{},a=r.header!=null?r.header:Ec,n=r.footer!=null?r.footer:Sc,i=[a],s=yr(e["!ref"]);r.dense=Array.isArray(e),i.push(Fc(e,s,r));for(var f=s.s.r;f<=s.e.r;++f)i.push(Tc(e,s,f,r));return i.push("</table>"+n),i.join("")}function Ac(e,t,r){var a=r||{};Ke!=null&&(a.dense=Ke);var n=0,i=0;if(a.origin!=null)if(typeof a.origin=="number")n=a.origin;else{var s=typeof a.origin=="string"?Ge(a.origin):a.origin;n=s.r,i=s.c}var f=t.getElementsByTagName("tr"),c=Math.min(a.sheetRows||1e7,f.length),o={s:{r:0,c:0},e:{r:n,c:i}};if(e["!ref"]){var l=yr(e["!ref"]);o.s.r=Math.min(o.s.r,l.s.r),o.s.c=Math.min(o.s.c,l.s.c),o.e.r=Math.max(o.e.r,l.e.r),o.e.c=Math.max(o.e.c,l.e.c),n==-1&&(o.e.r=n=l.e.r+1)}var h=[],x=0,d=e["!rows"]||(e["!rows"]=[]),v=0,u=0,m=0,w=0,T=0,g=0;for(e["!cols"]||(e["!cols"]=[]);v<f.length&&u<c;++v){var N=f[v];if(_s(N)){if(a.display)continue;d[u]={hidden:!0}}var L=N.children;for(m=w=0;m<L.length;++m){var O=L[m];if(!(a.display&&_s(O))){var F=O.hasAttribute("data-v")?O.getAttribute("data-v"):O.hasAttribute("v")?O.getAttribute("v"):Ks(O.innerHTML),b=O.getAttribute("data-z")||O.getAttribute("z");for(x=0;x<h.length;++x){var R=h[x];R.s.c==w+i&&R.s.r<u+n&&u+n<=R.e.r&&(w=R.e.c+1-i,x=-1)}g=+O.getAttribute("colspan")||1,((T=+O.getAttribute("rowspan")||1)>1||g>1)&&h.push({s:{r:u+n,c:w+i},e:{r:u+n+(T||1)-1,c:w+i+(g||1)-1}});var V={t:"s",v:F},X=O.getAttribute("data-t")||O.getAttribute("t")||"";F!=null&&(F.length==0?V.t=X||"z":a.raw||F.trim().length==0||X=="s"||(F==="TRUE"?V={t:"b",v:!0}:F==="FALSE"?V={t:"b",v:!1}:isNaN(et(F))?isNaN(da(F).getDate())||(V={t:"d",v:Xe(F)},a.cellDates||(V={t:"n",v:sr(V.v)}),V.z=a.dateNF||me[14]):V={t:"n",v:et(F)})),V.z===void 0&&b!=null&&(V.z=b);var P="",ee=O.getElementsByTagName("A");if(ee&&ee.length)for(var le=0;le<ee.length&&!(ee[le].hasAttribute("href")&&(P=ee[le].getAttribute("href"),P.charAt(0)!="#"));++le);P&&P.charAt(0)!="#"&&(V.l={Target:P}),a.dense?(e[u+n]||(e[u+n]=[]),e[u+n][w+i]=V):e[pe({c:w+i,r:u+n})]=V,o.e.c<w+i&&(o.e.c=w+i),w+=g}}++u}return h.length&&(e["!merges"]=(e["!merges"]||[]).concat(h)),o.e.r=Math.max(o.e.r,u-1+n),e["!ref"]=ke(o),u>=c&&(e["!fullref"]=ke((o.e.r=f.length-v+u-1+n,o))),e}function Cc(e,t){var r=t||{},a=r.dense?[]:{};return Ac(a,e,t)}function dg(e,t){return Pt(Cc(e,t),t)}function _s(e){var t="",r=vg(e);return r&&(t=r(e).getPropertyValue("display")),t||(t=e.style&&e.style.display),t==="none"}function vg(e){return e.ownerDocument.defaultView&&typeof e.ownerDocument.defaultView.getComputedStyle=="function"?e.ownerDocument.defaultView.getComputedStyle:typeof getComputedStyle=="function"?getComputedStyle:null}function mg(e){var t=e.replace(/[\\t\\r\\n]/g," ").trim().replace(/ +/g," ").replace(/<text:s\\/>/g," ").replace(/<text:s text:c="(\\d+)"\\/>/g,function(a,n){return Array(parseInt(n,10)+1).join(" ")}).replace(/<text:tab[^>]*\\/>/g,"	").replace(/<text:line-break\\/>/g,\`
\`),r=Oe(t.replace(/<[^>]*>/g,""));return[r]}var ws={day:["d","dd"],month:["m","mm"],year:["y","yy"],hours:["h","hh"],minutes:["m","mm"],seconds:["s","ss"],"am-pm":["A/P","AM/PM"],"day-of-week":["ddd","dddd"],era:["e","ee"],quarter:["\\\\Qm",'m\\\\"th quarter"']};function Dc(e,t){var r=t||{};Ke!=null&&r.dense==null&&(r.dense=Ke);var a=O0(e),n=[],i,s,f={name:""},c="",o=0,l,h,x={},d=[],v=r.dense?[]:{},u,m,w={value:""},T="",g=0,N,L=[],O=-1,F=-1,b={s:{r:1e6,c:1e7},e:{r:0,c:0}},R=0,V={},X=[],P={},ee=0,le=0,re=[],de=1,ue=1,Fe=[],ce={Names:[]},xe={},K=["",""],C=[],U={},I="",D=0,j=!1,se=!1,Z=0;for(Xa.lastIndex=0,a=a.replace(/<!--([\\s\\S]*?)-->/mg,"").replace(/<!DOCTYPE[^\\[]*\\[[^\\]]*\\]>/gm,"");u=Xa.exec(a);)switch(u[3]=u[3].replace(/_.*$/,"")){case"table":case"\\u5DE5\\u4F5C\\u8868":u[1]==="/"?(b.e.c>=b.s.c&&b.e.r>=b.s.r?v["!ref"]=ke(b):v["!ref"]="A1:A1",r.sheetRows>0&&r.sheetRows<=b.e.r&&(v["!fullref"]=v["!ref"],b.e.r=r.sheetRows-1,v["!ref"]=ke(b)),X.length&&(v["!merges"]=X),re.length&&(v["!rows"]=re),l.name=l.\\u540D\\u79F0||l.name,typeof JSON!="undefined"&&JSON.stringify(l),d.push(l.name),x[l.name]=v,se=!1):u[0].charAt(u[0].length-2)!=="/"&&(l=ge(u[0],!1),O=F=-1,b.s.r=b.s.c=1e7,b.e.r=b.e.c=0,v=r.dense?[]:{},X=[],re=[],se=!0);break;case"table-row-group":u[1]==="/"?--R:++R;break;case"table-row":case"\\u884C":if(u[1]==="/"){O+=de,de=1;break}if(h=ge(u[0],!1),h.\\u884C\\u53F7?O=h.\\u884C\\u53F7-1:O==-1&&(O=0),de=+h["number-rows-repeated"]||1,de<10)for(Z=0;Z<de;++Z)R>0&&(re[O+Z]={level:R});F=-1;break;case"covered-table-cell":u[1]!=="/"&&++F,r.sheetStubs&&(r.dense?(v[O]||(v[O]=[]),v[O][F]={t:"z"}):v[pe({r:O,c:F})]={t:"z"}),T="",L=[];break;case"table-cell":case"\\u6570\\u636E":if(u[0].charAt(u[0].length-2)==="/")++F,w=ge(u[0],!1),ue=parseInt(w["number-columns-repeated"]||"1",10),m={t:"z",v:null},w.formula&&r.cellFormula!=!1&&(m.f=vs(Oe(w.formula))),(w.\\u6570\\u636E\\u7C7B\\u578B||w["value-type"])=="string"&&(m.t="s",m.v=Oe(w["string-value"]||""),r.dense?(v[O]||(v[O]=[]),v[O][F]=m):v[pe({r:O,c:F})]=m),F+=ue-1;else if(u[1]!=="/"){++F,T="",g=0,L=[],ue=1;var Q=de?O+de-1:O;if(F>b.e.c&&(b.e.c=F),F<b.s.c&&(b.s.c=F),O<b.s.r&&(b.s.r=O),Q>b.e.r&&(b.e.r=Q),w=ge(u[0],!1),C=[],U={},m={t:w.\\u6570\\u636E\\u7C7B\\u578B||w["value-type"],v:null},r.cellFormula)if(w.formula&&(w.formula=Oe(w.formula)),w["number-matrix-columns-spanned"]&&w["number-matrix-rows-spanned"]&&(ee=parseInt(w["number-matrix-rows-spanned"],10)||0,le=parseInt(w["number-matrix-columns-spanned"],10)||0,P={s:{r:O,c:F},e:{r:O+ee-1,c:F+le-1}},m.F=ke(P),Fe.push([P,m.F])),w.formula)m.f=vs(w.formula);else for(Z=0;Z<Fe.length;++Z)O>=Fe[Z][0].s.r&&O<=Fe[Z][0].e.r&&F>=Fe[Z][0].s.c&&F<=Fe[Z][0].e.c&&(m.F=Fe[Z][1]);switch((w["number-columns-spanned"]||w["number-rows-spanned"])&&(ee=parseInt(w["number-rows-spanned"],10)||0,le=parseInt(w["number-columns-spanned"],10)||0,P={s:{r:O,c:F},e:{r:O+ee-1,c:F+le-1}},X.push(P)),w["number-columns-repeated"]&&(ue=parseInt(w["number-columns-repeated"],10)),m.t){case"boolean":m.t="b",m.v=He(w["boolean-value"]);break;case"float":m.t="n",m.v=parseFloat(w.value);break;case"percentage":m.t="n",m.v=parseFloat(w.value);break;case"currency":m.t="n",m.v=parseFloat(w.value);break;case"date":m.t="d",m.v=Xe(w["date-value"]),r.cellDates||(m.t="n",m.v=sr(m.v)),m.z="m/d/yy";break;case"time":m.t="n",m.v=Yo(w["time-value"])/86400,r.cellDates&&(m.t="d",m.v=Un(m.v)),m.z="HH:MM:SS";break;case"number":m.t="n",m.v=parseFloat(w.\\u6570\\u636E\\u6570\\u503C);break;default:if(m.t==="string"||m.t==="text"||!m.t)m.t="s",w["string-value"]!=null&&(T=Oe(w["string-value"]),L=[]);else throw new Error("Unsupported value type "+m.t)}}else{if(j=!1,m.t==="s"&&(m.v=T||"",L.length&&(m.R=L),j=g==0),xe.Target&&(m.l=xe),C.length>0&&(m.c=C,C=[]),T&&r.cellText!==!1&&(m.w=T),j&&(m.t="z",delete m.v),(!j||r.sheetStubs)&&!(r.sheetRows&&r.sheetRows<=O))for(var Y=0;Y<de;++Y){if(ue=parseInt(w["number-columns-repeated"]||"1",10),r.dense)for(v[O+Y]||(v[O+Y]=[]),v[O+Y][F]=Y==0?m:Ue(m);--ue>0;)v[O+Y][F+ue]=Ue(m);else for(v[pe({r:O+Y,c:F})]=m;--ue>0;)v[pe({r:O+Y,c:F+ue})]=Ue(m);b.e.c<=F&&(b.e.c=F)}ue=parseInt(w["number-columns-repeated"]||"1",10),F+=ue-1,ue=0,m={},T="",L=[]}xe={};break;case"document":case"document-content":case"\\u7535\\u5B50\\u8868\\u683C\\u6587\\u6863":case"spreadsheet":case"\\u4E3B\\u4F53":case"scripts":case"styles":case"font-face-decls":case"master-styles":if(u[1]==="/"){if((i=n.pop())[0]!==u[3])throw"Bad state: "+i}else u[0].charAt(u[0].length-2)!=="/"&&n.push([u[3],!0]);break;case"annotation":if(u[1]==="/"){if((i=n.pop())[0]!==u[3])throw"Bad state: "+i;U.t=T,L.length&&(U.R=L),U.a=I,C.push(U)}else u[0].charAt(u[0].length-2)!=="/"&&n.push([u[3],!1]);I="",D=0,T="",g=0,L=[];break;case"creator":u[1]==="/"?I=a.slice(D,u.index):D=u.index+u[0].length;break;case"meta":case"\\u5143\\u6570\\u636E":case"settings":case"config-item-set":case"config-item-map-indexed":case"config-item-map-entry":case"config-item-map-named":case"shapes":case"frame":case"text-box":case"image":case"data-pilot-tables":case"list-style":case"form":case"dde-links":case"event-listeners":case"chart":if(u[1]==="/"){if((i=n.pop())[0]!==u[3])throw"Bad state: "+i}else u[0].charAt(u[0].length-2)!=="/"&&n.push([u[3],!1]);T="",g=0,L=[];break;case"scientific-number":break;case"currency-symbol":break;case"currency-style":break;case"number-style":case"percentage-style":case"date-style":case"time-style":if(u[1]==="/"){if(V[f.name]=c,(i=n.pop())[0]!==u[3])throw"Bad state: "+i}else u[0].charAt(u[0].length-2)!=="/"&&(c="",f=ge(u[0],!1),n.push([u[3],!0]));break;case"script":break;case"libraries":break;case"automatic-styles":break;case"default-style":case"page-layout":break;case"style":break;case"map":break;case"font-face":break;case"paragraph-properties":break;case"table-properties":break;case"table-column-properties":break;case"table-row-properties":break;case"table-cell-properties":break;case"number":switch(n[n.length-1][0]){case"time-style":case"date-style":s=ge(u[0],!1),c+=ws[u[3]][s.style==="long"?1:0];break}break;case"fraction":break;case"day":case"month":case"year":case"era":case"day-of-week":case"week-of-year":case"quarter":case"hours":case"minutes":case"seconds":case"am-pm":switch(n[n.length-1][0]){case"time-style":case"date-style":s=ge(u[0],!1),c+=ws[u[3]][s.style==="long"?1:0];break}break;case"boolean-style":break;case"boolean":break;case"text-style":break;case"text":if(u[0].slice(-2)==="/>")break;if(u[1]==="/")switch(n[n.length-1][0]){case"number-style":case"date-style":case"time-style":c+=a.slice(o,u.index);break}else o=u.index+u[0].length;break;case"named-range":s=ge(u[0],!1),K=n0(s["cell-range-address"]);var we={Name:s.name,Ref:K[0]+"!"+K[1]};se&&(we.Sheet=d.length),ce.Names.push(we);break;case"text-content":break;case"text-properties":break;case"embedded-text":break;case"body":case"\\u7535\\u5B50\\u8868\\u683C":break;case"forms":break;case"table-column":break;case"table-header-rows":break;case"table-rows":break;case"table-column-group":break;case"table-header-columns":break;case"table-columns":break;case"null-date":break;case"graphic-properties":break;case"calculation-settings":break;case"named-expressions":break;case"label-range":break;case"label-ranges":break;case"named-expression":break;case"sort":break;case"sort-by":break;case"sort-groups":break;case"tab":break;case"line-break":break;case"span":break;case"p":case"\\u6587\\u672C\\u4E32":if(["master-styles"].indexOf(n[n.length-1][0])>-1)break;if(u[1]==="/"&&(!w||!w["string-value"])){var A=mg(a.slice(g,u.index),N);T=(T.length>0?T+\`
\`:"")+A[0]}else N=ge(u[0],!1),g=u.index+u[0].length;break;case"s":break;case"database-range":if(u[1]==="/")break;try{K=n0(ge(u[0])["target-range-address"]),x[K[0]]["!autofilter"]={ref:K[1]}}catch{}break;case"date":break;case"object":break;case"title":case"\\u6807\\u9898":break;case"desc":break;case"binary-data":break;case"table-source":break;case"scenario":break;case"iteration":break;case"content-validations":break;case"content-validation":break;case"help-message":break;case"error-message":break;case"database-ranges":break;case"filter":break;case"filter-and":break;case"filter-or":break;case"filter-condition":break;case"list-level-style-bullet":break;case"list-level-style-number":break;case"list-level-properties":break;case"sender-firstname":case"sender-lastname":case"sender-initials":case"sender-title":case"sender-position":case"sender-email":case"sender-phone-private":case"sender-fax":case"sender-company":case"sender-phone-work":case"sender-street":case"sender-city":case"sender-postal-code":case"sender-country":case"sender-state-or-province":case"author-name":case"author-initials":case"chapter":case"file-name":case"template-name":case"sheet-name":break;case"event-listener":break;case"initial-creator":case"creation-date":case"print-date":case"generator":case"document-statistic":case"user-defined":case"editing-duration":case"editing-cycles":break;case"config-item":break;case"page-number":break;case"page-count":break;case"time":break;case"cell-range-source":break;case"detective":break;case"operation":break;case"highlighted-range":break;case"data-pilot-table":case"source-cell-range":case"source-service":case"data-pilot-field":case"data-pilot-level":case"data-pilot-subtotals":case"data-pilot-subtotal":case"data-pilot-members":case"data-pilot-member":case"data-pilot-display-info":case"data-pilot-sort-info":case"data-pilot-layout-info":case"data-pilot-field-reference":case"data-pilot-groups":case"data-pilot-group":case"data-pilot-group-member":break;case"rect":break;case"dde-connection-decls":case"dde-connection-decl":case"dde-link":case"dde-source":break;case"properties":break;case"property":break;case"a":if(u[1]!=="/"){if(xe=ge(u[0],!1),!xe.href)break;xe.Target=Oe(xe.href),delete xe.href,xe.Target.charAt(0)=="#"&&xe.Target.indexOf(".")>-1?(K=n0(xe.Target.slice(1)),xe.Target="#"+K[0]+"!"+K[1]):xe.Target.match(/^\\.\\.[\\\\\\/]/)&&(xe.Target=xe.Target.slice(3))}break;case"table-protection":break;case"data-pilot-grand-total":break;case"office-document-common-attrs":break;default:switch(u[2]){case"dc:":case"calcext:":case"loext:":case"ooo:":case"chartooo:":case"draw:":case"style:":case"chart:":case"form:":case"uof:":case"\\u8868:":case"\\u5B57:":break;default:if(r.WTF)throw new Error(u)}}var Re={Sheets:x,SheetNames:d,Workbook:ce};return r.bookSheets&&delete Re.Sheets,Re}function ks(e,t){t=t||{},zr(e,"META-INF/manifest.xml")&&Kl(tr(e,"META-INF/manifest.xml"),t);var r=Pr(e,"content.xml");if(!r)throw new Error("Missing content.xml in ODS / UOF file");var a=Dc(Me(r),t);return zr(e,"meta.xml")&&(a.Props=vf(tr(e,"meta.xml"))),a}function Ts(e,t){return Dc(e,t)}var pg=function(){var e=["<office:master-styles>",'<style:master-page style:name="mp1" style:page-layout-name="mp1">',"<style:header/>",'<style:header-left style:display="false"/>',"<style:footer/>",'<style:footer-left style:display="false"/>',"</style:master-page>","</office:master-styles>"].join(""),t="<office:document-styles "+Va({"xmlns:office":"urn:oasis:names:tc:opendocument:xmlns:office:1.0","xmlns:table":"urn:oasis:names:tc:opendocument:xmlns:table:1.0","xmlns:style":"urn:oasis:names:tc:opendocument:xmlns:style:1.0","xmlns:text":"urn:oasis:names:tc:opendocument:xmlns:text:1.0","xmlns:draw":"urn:oasis:names:tc:opendocument:xmlns:drawing:1.0","xmlns:fo":"urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0","xmlns:xlink":"http://www.w3.org/1999/xlink","xmlns:dc":"http://purl.org/dc/elements/1.1/","xmlns:number":"urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0","xmlns:svg":"urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0","xmlns:of":"urn:oasis:names:tc:opendocument:xmlns:of:1.2","office:version":"1.2"})+">"+e+"</office:document-styles>";return function(){return Qe+t}}(),Es=function(){var e=function(i){return Be(i).replace(/  +/g,function(s){return'<text:s text:c="'+s.length+'"/>'}).replace(/\\t/g,"<text:tab/>").replace(/\\n/g,"</text:p><text:p>").replace(/^ /,"<text:s/>").replace(/ $/,"<text:s/>")},t=\`          <table:table-cell />
\`,r=\`          <table:covered-table-cell/>
\`,a=function(i,s,f){var c=[];c.push('      <table:table table:name="'+Be(s.SheetNames[f])+\`" table:style-name="ta1">
\`);var o=0,l=0,h=yr(i["!ref"]||"A1"),x=i["!merges"]||[],d=0,v=Array.isArray(i);if(i["!cols"])for(l=0;l<=h.e.c;++l)c.push("        <table:table-column"+(i["!cols"][l]?' table:style-name="co'+i["!cols"][l].ods+'"':"")+\`></table:table-column>
\`);var u="",m=i["!rows"]||[];for(o=0;o<h.s.r;++o)u=m[o]?' table:style-name="ro'+m[o].ods+'"':"",c.push("        <table:table-row"+u+\`></table:table-row>
\`);for(;o<=h.e.r;++o){for(u=m[o]?' table:style-name="ro'+m[o].ods+'"':"",c.push("        <table:table-row"+u+\`>
\`),l=0;l<h.s.c;++l)c.push(t);for(;l<=h.e.c;++l){var w=!1,T={},g="";for(d=0;d!=x.length;++d)if(!(x[d].s.c>l)&&!(x[d].s.r>o)&&!(x[d].e.c<l)&&!(x[d].e.r<o)){(x[d].s.c!=l||x[d].s.r!=o)&&(w=!0),T["table:number-columns-spanned"]=x[d].e.c-x[d].s.c+1,T["table:number-rows-spanned"]=x[d].e.r-x[d].s.r+1;break}if(w){c.push(r);continue}var N=pe({r:o,c:l}),L=v?(i[o]||[])[l]:i[N];if(L&&L.f&&(T["table:formula"]=Be(Vv(L.f)),L.F&&L.F.slice(0,N.length)==N)){var O=yr(L.F);T["table:number-matrix-columns-spanned"]=O.e.c-O.s.c+1,T["table:number-matrix-rows-spanned"]=O.e.r-O.s.r+1}if(!L){c.push(t);continue}switch(L.t){case"b":g=L.v?"TRUE":"FALSE",T["office:value-type"]="boolean",T["office:boolean-value"]=L.v?"true":"false";break;case"n":g=L.w||String(L.v||0),T["office:value-type"]="float",T["office:value"]=L.v||0;break;case"s":case"str":g=L.v==null?"":L.v,T["office:value-type"]="string";break;case"d":g=L.w||Xe(L.v).toISOString(),T["office:value-type"]="date",T["office:date-value"]=Xe(L.v).toISOString(),T["table:style-name"]="ce1";break;default:c.push(t);continue}var F=e(g);if(L.l&&L.l.Target){var b=L.l.Target;b=b.charAt(0)=="#"?"#"+Xv(b.slice(1)):b,b.charAt(0)!="#"&&!b.match(/^\\w+:/)&&(b="../"+b),F=te("text:a",F,{"xlink:href":b.replace(/&/g,"&amp;")})}c.push("          "+te("table:table-cell",te("text:p",F,{}),T)+\`
\`)}c.push(\`        </table:table-row>
\`)}return c.push(\`      </table:table>
\`),c.join("")},n=function(i,s){i.push(\` <office:automatic-styles>
\`),i.push(\`  <number:date-style style:name="N37" number:automatic-order="true">
\`),i.push(\`   <number:month number:style="long"/>
\`),i.push(\`   <number:text>/</number:text>
\`),i.push(\`   <number:day number:style="long"/>
\`),i.push(\`   <number:text>/</number:text>
\`),i.push(\`   <number:year/>
\`),i.push(\`  </number:date-style>
\`);var f=0;s.SheetNames.map(function(o){return s.Sheets[o]}).forEach(function(o){if(o&&o["!cols"]){for(var l=0;l<o["!cols"].length;++l)if(o["!cols"][l]){var h=o["!cols"][l];if(h.width==null&&h.wpx==null&&h.wch==null)continue;Ot(h),h.ods=f;var x=o["!cols"][l].wpx+"px";i.push('  <style:style style:name="co'+f+\`" style:family="table-column">
\`),i.push('   <style:table-column-properties fo:break-before="auto" style:column-width="'+x+\`"/>
\`),i.push(\`  </style:style>
\`),++f}}});var c=0;s.SheetNames.map(function(o){return s.Sheets[o]}).forEach(function(o){if(o&&o["!rows"]){for(var l=0;l<o["!rows"].length;++l)if(o["!rows"][l]){o["!rows"][l].ods=c;var h=o["!rows"][l].hpx+"px";i.push('  <style:style style:name="ro'+c+\`" style:family="table-row">
\`),i.push('   <style:table-row-properties fo:break-before="auto" style:row-height="'+h+\`"/>
\`),i.push(\`  </style:style>
\`),++c}}}),i.push(\`  <style:style style:name="ta1" style:family="table" style:master-page-name="mp1">
\`),i.push(\`   <style:table-properties table:display="true" style:writing-mode="lr-tb"/>
\`),i.push(\`  </style:style>
\`),i.push(\`  <style:style style:name="ce1" style:family="table-cell" style:parent-style-name="Default" style:data-style-name="N37"/>
\`),i.push(\` </office:automatic-styles>
\`)};return function(s,f){var c=[Qe],o=Va({"xmlns:office":"urn:oasis:names:tc:opendocument:xmlns:office:1.0","xmlns:table":"urn:oasis:names:tc:opendocument:xmlns:table:1.0","xmlns:style":"urn:oasis:names:tc:opendocument:xmlns:style:1.0","xmlns:text":"urn:oasis:names:tc:opendocument:xmlns:text:1.0","xmlns:draw":"urn:oasis:names:tc:opendocument:xmlns:drawing:1.0","xmlns:fo":"urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0","xmlns:xlink":"http://www.w3.org/1999/xlink","xmlns:dc":"http://purl.org/dc/elements/1.1/","xmlns:meta":"urn:oasis:names:tc:opendocument:xmlns:meta:1.0","xmlns:number":"urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0","xmlns:presentation":"urn:oasis:names:tc:opendocument:xmlns:presentation:1.0","xmlns:svg":"urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0","xmlns:chart":"urn:oasis:names:tc:opendocument:xmlns:chart:1.0","xmlns:dr3d":"urn:oasis:names:tc:opendocument:xmlns:dr3d:1.0","xmlns:math":"http://www.w3.org/1998/Math/MathML","xmlns:form":"urn:oasis:names:tc:opendocument:xmlns:form:1.0","xmlns:script":"urn:oasis:names:tc:opendocument:xmlns:script:1.0","xmlns:ooo":"http://openoffice.org/2004/office","xmlns:ooow":"http://openoffice.org/2004/writer","xmlns:oooc":"http://openoffice.org/2004/calc","xmlns:dom":"http://www.w3.org/2001/xml-events","xmlns:xforms":"http://www.w3.org/2002/xforms","xmlns:xsd":"http://www.w3.org/2001/XMLSchema","xmlns:xsi":"http://www.w3.org/2001/XMLSchema-instance","xmlns:sheet":"urn:oasis:names:tc:opendocument:sh33tjs:1.0","xmlns:rpt":"http://openoffice.org/2005/report","xmlns:of":"urn:oasis:names:tc:opendocument:xmlns:of:1.2","xmlns:xhtml":"http://www.w3.org/1999/xhtml","xmlns:grddl":"http://www.w3.org/2003/g/data-view#","xmlns:tableooo":"http://openoffice.org/2009/table","xmlns:drawooo":"http://openoffice.org/2010/draw","xmlns:calcext":"urn:org:documentfoundation:names:experimental:calc:xmlns:calcext:1.0","xmlns:loext":"urn:org:documentfoundation:names:experimental:office:xmlns:loext:1.0","xmlns:field":"urn:openoffice:names:experimental:ooo-ms-interop:xmlns:field:1.0","xmlns:formx":"urn:openoffice:names:experimental:ooxml-odf-interop:xmlns:form:1.0","xmlns:css3t":"http://www.w3.org/TR/css3-text/","office:version":"1.2"}),l=Va({"xmlns:config":"urn:oasis:names:tc:opendocument:xmlns:config:1.0","office:mimetype":"application/vnd.oasis.opendocument.spreadsheet"});f.bookType=="fods"?(c.push("<office:document"+o+l+\`>
\`),c.push(df().replace(/office:document-meta/g,"office:meta"))):c.push("<office:document-content"+o+\`>
\`),n(c,s),c.push(\`  <office:body>
\`),c.push(\`    <office:spreadsheet>
\`);for(var h=0;h!=s.SheetNames.length;++h)c.push(a(s.Sheets[s.SheetNames[h]],s,h,f));return c.push(\`    </office:spreadsheet>
\`),c.push(\`  </office:body>
\`),f.bookType=="fods"?c.push("</office:document>"):c.push("</office:document-content>"),c.join("")}}();function Ic(e,t){if(t.bookType=="fods")return Es(e,t);var r=A0(),a="",n=[],i=[];return a="mimetype",Te(r,a,"application/vnd.oasis.opendocument.spreadsheet"),a="content.xml",Te(r,a,Es(e,t)),n.push([a,"text/xml"]),i.push([a,"ContentFile"]),a="styles.xml",Te(r,a,pg(e,t)),n.push([a,"text/xml"]),i.push([a,"StylesFile"]),a="meta.xml",Te(r,a,Qe+df()),n.push([a,"text/xml"]),i.push([a,"MetadataFile"]),a="manifest.rdf",Te(r,a,ql(i)),n.push([a,"application/rdf+xml"]),a="META-INF/manifest.xml",Te(r,a,Yl(n)),r}function Jt(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function k0(e){return typeof TextDecoder!="undefined"?new TextDecoder().decode(e):Me(bt(e))}function gg(e){return typeof TextEncoder!="undefined"?new TextEncoder().encode(e):br(ct(e))}function _g(e,t){e:for(var r=0;r<=e.length-t.length;++r){for(var a=0;a<t.length;++a)if(e[r+a]!=t[a])continue e;return!0}return!1}function Rt(e){var t=e.reduce(function(n,i){return n+i.length},0),r=new Uint8Array(t),a=0;return e.forEach(function(n){r.set(n,a),a+=n.length}),r}function Ss(e){return e-=e>>1&1431655765,e=(e&858993459)+(e>>2&858993459),(e+(e>>4)&252645135)*16843009>>>24}function wg(e,t){for(var r=(e[t+15]&127)<<7|e[t+14]>>1,a=e[t+14]&1,n=t+13;n>=t;--n)a=a*256+e[n];return(e[t+15]&128?-a:a)*Math.pow(10,r-6176)}function kg(e,t,r){var a=Math.floor(r==0?0:Math.LOG10E*Math.log(Math.abs(r)))+6176-20,n=r/Math.pow(10,a-6176);e[t+15]|=a>>7,e[t+14]|=(a&127)<<1;for(var i=0;n>=1;++i,n/=256)e[t+i]=n&255;e[t+15]|=r>=0?0:128}function Ja(e,t){var r=t?t[0]:0,a=e[r]&127;e:if(e[r++]>=128&&(a|=(e[r]&127)<<7,e[r++]<128||(a|=(e[r]&127)<<14,e[r++]<128)||(a|=(e[r]&127)<<21,e[r++]<128)||(a+=(e[r]&127)*Math.pow(2,28),++r,e[r++]<128)||(a+=(e[r]&127)*Math.pow(2,35),++r,e[r++]<128)||(a+=(e[r]&127)*Math.pow(2,42),++r,e[r++]<128)))break e;return t&&(t[0]=r),a}function Pe(e){var t=new Uint8Array(7);t[0]=e&127;var r=1;e:if(e>127){if(t[r-1]|=128,t[r]=e>>7&127,++r,e<=16383||(t[r-1]|=128,t[r]=e>>14&127,++r,e<=2097151)||(t[r-1]|=128,t[r]=e>>21&127,++r,e<=268435455)||(t[r-1]|=128,t[r]=e/256>>>21&127,++r,e<=34359738367)||(t[r-1]|=128,t[r]=e/65536>>>21&127,++r,e<=4398046511103))break e;t[r-1]|=128,t[r]=e/16777216>>>21&127,++r}return t.slice(0,r)}function je(e){var t=0,r=e[t]&127;e:if(e[t++]>=128){if(r|=(e[t]&127)<<7,e[t++]<128||(r|=(e[t]&127)<<14,e[t++]<128)||(r|=(e[t]&127)<<21,e[t++]<128))break e;r|=(e[t]&127)<<28}return r}function Ne(e){for(var t=[],r=[0];r[0]<e.length;){var a=r[0],n=Ja(e,r),i=n&7;n=Math.floor(n/8);var s=0,f;if(n==0)break;switch(i){case 0:{for(var c=r[0];e[r[0]++]>=128;);f=e.slice(c,r[0])}break;case 5:s=4,f=e.slice(r[0],r[0]+s),r[0]+=s;break;case 1:s=8,f=e.slice(r[0],r[0]+s),r[0]+=s;break;case 2:s=Ja(e,r),f=e.slice(r[0],r[0]+s),r[0]+=s;break;case 3:case 4:default:throw new Error("PB Type ".concat(i," for Field ").concat(n," at offset ").concat(a))}var o={data:f,type:i};t[n]==null?t[n]=[o]:t[n].push(o)}return t}function ur(e){var t=[];return e.forEach(function(r,a){r.forEach(function(n){n.data&&(t.push(Pe(a*8+n.type)),n.type==2&&t.push(Pe(n.data.length)),t.push(n.data))})}),Rt(t)}function ii(e,t){return(e==null?void 0:e.map(function(r){return t(r.data)}))||[]}function Xr(e){for(var t,r=[],a=[0];a[0]<e.length;){var n=Ja(e,a),i=Ne(e.slice(a[0],a[0]+n));a[0]+=n;var s={id:je(i[1][0].data),messages:[]};i[2].forEach(function(f){var c=Ne(f.data),o=je(c[3][0].data);s.messages.push({meta:c,data:e.slice(a[0],a[0]+o)}),a[0]+=o}),(t=i[3])!=null&&t[0]&&(s.merge=je(i[3][0].data)>>>0>0),r.push(s)}return r}function ia(e){var t=[];return e.forEach(function(r){var a=[];a[1]=[{data:Pe(r.id),type:0}],a[2]=[],r.merge!=null&&(a[3]=[{data:Pe(+!!r.merge),type:0}]);var n=[];r.messages.forEach(function(s){n.push(s.data),s.meta[3]=[{type:0,data:Pe(s.data.length)}],a[2].push({data:ur(s.meta),type:2})});var i=ur(a);t.push(Pe(i.length)),t.push(i),n.forEach(function(s){return t.push(s)})}),Rt(t)}function Tg(e,t){if(e!=0)throw new Error("Unexpected Snappy chunk type ".concat(e));for(var r=[0],a=Ja(t,r),n=[];r[0]<t.length;){var i=t[r[0]]&3;if(i==0){var s=t[r[0]++]>>2;if(s<60)++s;else{var f=s-59;s=t[r[0]],f>1&&(s|=t[r[0]+1]<<8),f>2&&(s|=t[r[0]+2]<<16),f>3&&(s|=t[r[0]+3]<<24),s>>>=0,s++,r[0]+=f}n.push(t.slice(r[0],r[0]+s)),r[0]+=s;continue}else{var c=0,o=0;if(i==1?(o=(t[r[0]]>>2&7)+4,c=(t[r[0]++]&224)<<3,c|=t[r[0]++]):(o=(t[r[0]++]>>2)+1,i==2?(c=t[r[0]]|t[r[0]+1]<<8,r[0]+=2):(c=(t[r[0]]|t[r[0]+1]<<8|t[r[0]+2]<<16|t[r[0]+3]<<24)>>>0,r[0]+=4)),n=[Rt(n)],c==0)throw new Error("Invalid offset 0");if(c>n[0].length)throw new Error("Invalid offset beyond length");if(o>=c)for(n.push(n[0].slice(-c)),o-=c;o>=n[n.length-1].length;)n.push(n[n.length-1]),o-=n[n.length-1].length;n.push(n[0].slice(-c,-c+o))}}var l=Rt(n);if(l.length!=a)throw new Error("Unexpected length: ".concat(l.length," != ").concat(a));return l}function Gr(e){for(var t=[],r=0;r<e.length;){var a=e[r++],n=e[r]|e[r+1]<<8|e[r+2]<<16;r+=3,t.push(Tg(a,e.slice(r,r+n))),r+=n}if(r!==e.length)throw new Error("data is not a valid framed stream!");return Rt(t)}function sa(e){for(var t=[],r=0;r<e.length;){var a=Math.min(e.length-r,268435455),n=new Uint8Array(4);t.push(n);var i=Pe(a),s=i.length;t.push(i),a<=60?(s++,t.push(new Uint8Array([a-1<<2]))):a<=256?(s+=2,t.push(new Uint8Array([240,a-1&255]))):a<=65536?(s+=3,t.push(new Uint8Array([244,a-1&255,a-1>>8&255]))):a<=16777216?(s+=4,t.push(new Uint8Array([248,a-1&255,a-1>>8&255,a-1>>16&255]))):a<=4294967296&&(s+=5,t.push(new Uint8Array([252,a-1&255,a-1>>8&255,a-1>>16&255,a-1>>>24&255]))),t.push(e.slice(r,r+a)),s+=a,n[0]=0,n[1]=s&255,n[2]=s>>8&255,n[3]=s>>16&255,r+=a}return Rt(t)}function Eg(e,t,r,a){var n=Jt(e),i=n.getUint32(4,!0),s=(a>1?12:8)+Ss(i&(a>1?3470:398))*4,f=-1,c=-1,o=NaN,l=new Date(2001,0,1);i&512&&(f=n.getUint32(s,!0),s+=4),s+=Ss(i&(a>1?12288:4096))*4,i&16&&(c=n.getUint32(s,!0),s+=4),i&32&&(o=n.getFloat64(s,!0),s+=8),i&64&&(l.setTime(l.getTime()+n.getFloat64(s,!0)*1e3),s+=8);var h;switch(e[2]){case 0:break;case 2:h={t:"n",v:o};break;case 3:h={t:"s",v:t[c]};break;case 5:h={t:"d",v:l};break;case 6:h={t:"b",v:o>0};break;case 7:h={t:"n",v:o/86400};break;case 8:h={t:"e",v:0};break;case 9:if(f>-1)h={t:"s",v:r[f]};else if(c>-1)h={t:"s",v:t[c]};else if(!isNaN(o))h={t:"n",v:o};else throw new Error("Unsupported cell type ".concat(e.slice(0,4)));break;default:throw new Error("Unsupported cell type ".concat(e.slice(0,4)))}return h}function Sg(e,t,r){var a=Jt(e),n=a.getUint32(8,!0),i=12,s=-1,f=-1,c=NaN,o=NaN,l=new Date(2001,0,1);n&1&&(c=wg(e,i),i+=16),n&2&&(o=a.getFloat64(i,!0),i+=8),n&4&&(l.setTime(l.getTime()+a.getFloat64(i,!0)*1e3),i+=8),n&8&&(f=a.getUint32(i,!0),i+=4),n&16&&(s=a.getUint32(i,!0),i+=4);var h;switch(e[1]){case 0:break;case 2:h={t:"n",v:c};break;case 3:h={t:"s",v:t[f]};break;case 5:h={t:"d",v:l};break;case 6:h={t:"b",v:o>0};break;case 7:h={t:"n",v:o/86400};break;case 8:h={t:"e",v:0};break;case 9:if(s>-1)h={t:"s",v:r[s]};else throw new Error("Unsupported cell type ".concat(e[1]," : ").concat(n&31," : ").concat(e.slice(0,4)));break;case 10:h={t:"n",v:c};break;default:throw new Error("Unsupported cell type ".concat(e[1]," : ").concat(n&31," : ").concat(e.slice(0,4)))}return h}function s0(e,t){var r=new Uint8Array(32),a=Jt(r),n=12,i=0;switch(r[0]=5,e.t){case"n":r[1]=2,kg(r,n,e.v),i|=1,n+=16;break;case"b":r[1]=6,a.setFloat64(n,e.v?1:0,!0),i|=2,n+=8;break;case"s":if(t.indexOf(e.v)==-1)throw new Error("Value ".concat(e.v," missing from SST!"));r[1]=3,a.setUint32(n,t.indexOf(e.v),!0),i|=8,n+=4;break;default:throw"unsupported cell type "+e.t}return a.setUint32(8,i,!0),r.slice(0,n)}function f0(e,t){var r=new Uint8Array(32),a=Jt(r),n=12,i=0;switch(r[0]=3,e.t){case"n":r[2]=2,a.setFloat64(n,e.v,!0),i|=32,n+=8;break;case"b":r[2]=6,a.setFloat64(n,e.v?1:0,!0),i|=32,n+=8;break;case"s":if(t.indexOf(e.v)==-1)throw new Error("Value ".concat(e.v," missing from SST!"));r[2]=3,a.setUint32(n,t.indexOf(e.v),!0),i|=16,n+=4;break;default:throw"unsupported cell type "+e.t}return a.setUint32(4,i,!0),r.slice(0,n)}function Fg(e,t,r){switch(e[0]){case 0:case 1:case 2:case 3:return Eg(e,t,r,e[0]);case 5:return Sg(e,t,r);default:throw new Error("Unsupported payload version ".concat(e[0]))}}function vr(e){var t=Ne(e);return Ja(t[1][0].data)}function Fs(e,t){var r=Ne(t.data),a=je(r[1][0].data),n=r[3],i=[];return(n||[]).forEach(function(s){var f=Ne(s.data),c=je(f[1][0].data)>>>0;switch(a){case 1:i[c]=k0(f[3][0].data);break;case 8:{var o=e[vr(f[9][0].data)][0],l=Ne(o.data),h=e[vr(l[1][0].data)][0],x=je(h.meta[1][0].data);if(x!=2001)throw new Error("2000 unexpected reference to ".concat(x));var d=Ne(h.data);i[c]=d[3].map(function(v){return k0(v.data)}).join("")}break}}),i}function yg(e,t){var r,a,n,i,s,f,c,o,l,h,x,d,v,u,m=Ne(e),w=je(m[1][0].data)>>>0,T=je(m[2][0].data)>>>0,g=((a=(r=m[8])==null?void 0:r[0])==null?void 0:a.data)&&je(m[8][0].data)>0||!1,N,L;if((i=(n=m[7])==null?void 0:n[0])!=null&&i.data&&t!=0)N=(f=(s=m[7])==null?void 0:s[0])==null?void 0:f.data,L=(o=(c=m[6])==null?void 0:c[0])==null?void 0:o.data;else if((h=(l=m[4])==null?void 0:l[0])!=null&&h.data&&t!=1)N=(d=(x=m[4])==null?void 0:x[0])==null?void 0:d.data,L=(u=(v=m[3])==null?void 0:v[0])==null?void 0:u.data;else throw"NUMBERS Tile missing ".concat(t," cell storage");for(var O=g?4:1,F=Jt(N),b=[],R=0;R<N.length/2;++R){var V=F.getUint16(R*2,!0);V<65535&&b.push([R,V])}if(b.length!=T)throw"Expected ".concat(T," cells, found ").concat(b.length);var X=[];for(R=0;R<b.length-1;++R)X[b[R][0]]=L.subarray(b[R][1]*O,b[R+1][1]*O);return b.length>=1&&(X[b[b.length-1][0]]=L.subarray(b[b.length-1][1]*O)),{R:w,cells:X}}function Ag(e,t){var r,a=Ne(t.data),n=(r=a==null?void 0:a[7])!=null&&r[0]?je(a[7][0].data)>>>0>0?1:0:-1,i=ii(a[5],function(s){return yg(s,n)});return{nrows:je(a[4][0].data)>>>0,data:i.reduce(function(s,f){return s[f.R]||(s[f.R]=[]),f.cells.forEach(function(c,o){if(s[f.R][o])throw new Error("Duplicate cell r=".concat(f.R," c=").concat(o));s[f.R][o]=c}),s},[])}}function Cg(e,t,r){var a,n=Ne(t.data),i={s:{r:0,c:0},e:{r:0,c:0}};if(i.e.r=(je(n[6][0].data)>>>0)-1,i.e.r<0)throw new Error("Invalid row varint ".concat(n[6][0].data));if(i.e.c=(je(n[7][0].data)>>>0)-1,i.e.c<0)throw new Error("Invalid col varint ".concat(n[7][0].data));r["!ref"]=ke(i);var s=Ne(n[4][0].data),f=Fs(e,e[vr(s[4][0].data)][0]),c=(a=s[17])!=null&&a[0]?Fs(e,e[vr(s[17][0].data)][0]):[],o=Ne(s[3][0].data),l=0;o[1].forEach(function(h){var x=Ne(h.data),d=e[vr(x[2][0].data)][0],v=je(d.meta[1][0].data);if(v!=6002)throw new Error("6001 unexpected reference to ".concat(v));var u=Ag(e,d);u.data.forEach(function(m,w){m.forEach(function(T,g){var N=pe({r:l+w,c:g}),L=Fg(T,f,c);L&&(r[N]=L)})}),l+=u.nrows})}function Dg(e,t){var r=Ne(t.data),a={"!ref":"A1"},n=e[vr(r[2][0].data)],i=je(n[0].meta[1][0].data);if(i!=6001)throw new Error("6000 unexpected reference to ".concat(i));return Cg(e,n[0],a),a}function Ig(e,t){var r,a=Ne(t.data),n={name:(r=a[1])!=null&&r[0]?k0(a[1][0].data):"",sheets:[]},i=ii(a[2],vr);return i.forEach(function(s){e[s].forEach(function(f){var c=je(f.meta[1][0].data);c==6e3&&n.sheets.push(Dg(e,f))})}),n}function Og(e,t){var r=hi(),a=Ne(t.data),n=ii(a[1],vr);if(n.forEach(function(i){e[i].forEach(function(s){var f=je(s.meta[1][0].data);if(f==2){var c=Ig(e,s);c.sheets.forEach(function(o,l){xi(r,o,l==0?c.name:c.name+"_"+l,!0)})}})}),r.SheetNames.length==0)throw new Error("Empty NUMBERS file");return r}function c0(e){var t,r,a,n,i={},s=[];if(e.FullPaths.forEach(function(c){if(c.match(/\\.iwpv2/))throw new Error("Unsupported password protection")}),e.FileIndex.forEach(function(c){if(c.name.match(/\\.iwa$/)){var o;try{o=Gr(c.content)}catch(h){return console.log("?? "+c.content.length+" "+(h.message||h))}var l;try{l=Xr(o)}catch(h){return console.log("## "+(h.message||h))}l.forEach(function(h){i[h.id]=h.messages,s.push(h.id)})}}),!s.length)throw new Error("File has no messages");var f=((n=(a=(r=(t=i==null?void 0:i[1])==null?void 0:t[0])==null?void 0:r.meta)==null?void 0:a[1])==null?void 0:n[0].data)&&je(i[1][0].meta[1][0].data)==1&&i[1][0];if(f||s.forEach(function(c){i[c].forEach(function(o){var l=je(o.meta[1][0].data)>>>0;if(l==1)if(!f)f=o;else throw new Error("Document has multiple roots")})}),!f)throw new Error("Cannot find Document root");return Og(i,f)}function Ng(e,t,r){var a,n,i,s;if(!((a=e[6])!=null&&a[0])||!((n=e[7])!=null&&n[0]))throw"Mutation only works on post-BNC storages!";var f=((s=(i=e[8])==null?void 0:i[0])==null?void 0:s.data)&&je(e[8][0].data)>0||!1;if(f)throw"Math only works with normal offsets";for(var c=0,o=Jt(e[7][0].data),l=0,h=[],x=Jt(e[4][0].data),d=0,v=[],u=0;u<t.length;++u){if(t[u]==null){o.setUint16(u*2,65535,!0),x.setUint16(u*2,65535);continue}o.setUint16(u*2,l,!0),x.setUint16(u*2,d,!0);var m,w;switch(typeof t[u]){case"string":m=s0({t:"s",v:t[u]},r),w=f0({t:"s",v:t[u]},r);break;case"number":m=s0({t:"n",v:t[u]},r),w=f0({t:"n",v:t[u]},r);break;case"boolean":m=s0({t:"b",v:t[u]},r),w=f0({t:"b",v:t[u]},r);break;default:throw new Error("Unsupported value "+t[u])}h.push(m),l+=m.length,v.push(w),d+=w.length,++c}for(e[2][0].data=Pe(c);u<e[7][0].data.length/2;++u)o.setUint16(u*2,65535,!0),x.setUint16(u*2,65535,!0);return e[6][0].data=Rt(h),e[3][0].data=Rt(v),c}function Rg(e,t){if(!t||!t.numbers)throw new Error("Must pass a \`numbers\` option -- check the README");var r=e.Sheets[e.SheetNames[0]];e.SheetNames.length>1&&console.error("The Numbers writer currently writes only the first table");var a=yr(r["!ref"]);a.s.r=a.s.c=0;var n=!1;a.e.c>9&&(n=!0,a.e.c=9),a.e.r>49&&(n=!0,a.e.r=49),n&&console.error("The Numbers writer is currently limited to ".concat(ke(a)));var i=bn(r,{range:a,header:1}),s=["~Sh33tJ5~"];i.forEach(function(I){return I.forEach(function(D){typeof D=="string"&&s.push(D)})});var f={},c=[],o=ve.read(t.numbers,{type:"base64"});o.FileIndex.map(function(I,D){return[I,o.FullPaths[D]]}).forEach(function(I){var D=I[0],j=I[1];if(D.type==2&&D.name.match(/\\.iwa/)){var se=D.content,Z=Gr(se),Q=Xr(Z);Q.forEach(function(Y){c.push(Y.id),f[Y.id]={deps:[],location:j,type:je(Y.messages[0].meta[1][0].data)}})}}),c.sort(function(I,D){return I-D});var l=c.filter(function(I){return I>1}).map(function(I){return[I,Pe(I)]});o.FileIndex.map(function(I,D){return[I,o.FullPaths[D]]}).forEach(function(I){var D=I[0],j=I[1];if(D.name.match(/\\.iwa/)){var se=Xr(Gr(D.content));se.forEach(function(Z){Z.messages.forEach(function(Q){l.forEach(function(Y){Z.messages.some(function(we){return je(we.meta[1][0].data)!=11006&&_g(we.data,Y[1])})&&f[Y[0]].deps.push(Z.id)})})})}});function h(){for(var I=927262;I<2e6;++I)if(!f[I])return I;throw new Error("Too many messages")}for(var x=ve.find(o,f[1].location),d=Xr(Gr(x.content)),v,u=0;u<d.length;++u){var m=d[u];m.id==1&&(v=m)}var w=vr(Ne(v.messages[0].data)[1][0].data);for(x=ve.find(o,f[w].location),d=Xr(Gr(x.content)),u=0;u<d.length;++u)m=d[u],m.id==w&&(v=m);for(w=vr(Ne(v.messages[0].data)[2][0].data),x=ve.find(o,f[w].location),d=Xr(Gr(x.content)),u=0;u<d.length;++u)m=d[u],m.id==w&&(v=m);for(w=vr(Ne(v.messages[0].data)[2][0].data),x=ve.find(o,f[w].location),d=Xr(Gr(x.content)),u=0;u<d.length;++u)m=d[u],m.id==w&&(v=m);var T=Ne(v.messages[0].data);{T[6][0].data=Pe(a.e.r+1),T[7][0].data=Pe(a.e.c+1);var g=vr(T[46][0].data),N=ve.find(o,f[g].location),L=Xr(Gr(N.content));{for(var O=0;O<L.length&&L[O].id!=g;++O);if(L[O].id!=g)throw"Bad ColumnRowUIDMapArchive";var F=Ne(L[O].messages[0].data);F[1]=[],F[2]=[],F[3]=[];for(var b=0;b<=a.e.c;++b){var R=[];R[1]=R[2]=[{type:0,data:Pe(b+420690)}],F[1].push({type:2,data:ur(R)}),F[2].push({type:0,data:Pe(b)}),F[3].push({type:0,data:Pe(b)})}F[4]=[],F[5]=[],F[6]=[];for(var V=0;V<=a.e.r;++V)R=[],R[1]=R[2]=[{type:0,data:Pe(V+726270)}],F[4].push({type:2,data:ur(R)}),F[5].push({type:0,data:Pe(V)}),F[6].push({type:0,data:Pe(V)});L[O].messages[0].data=ur(F)}N.content=sa(ia(L)),N.size=N.content.length,delete T[46];var X=Ne(T[4][0].data);{X[7][0].data=Pe(a.e.r+1);var P=Ne(X[1][0].data),ee=vr(P[2][0].data);N=ve.find(o,f[ee].location),L=Xr(Gr(N.content));{if(L[0].id!=ee)throw"Bad HeaderStorageBucket";var le=Ne(L[0].messages[0].data);for(V=0;V<i.length;++V){var re=Ne(le[2][0].data);re[1][0].data=Pe(V),re[4][0].data=Pe(i[V].length),le[2][V]={type:le[2][0].type,data:ur(re)}}L[0].messages[0].data=ur(le)}N.content=sa(ia(L)),N.size=N.content.length;var de=vr(X[2][0].data);N=ve.find(o,f[de].location),L=Xr(Gr(N.content));{if(L[0].id!=de)throw"Bad HeaderStorageBucket";for(le=Ne(L[0].messages[0].data),b=0;b<=a.e.c;++b)re=Ne(le[2][0].data),re[1][0].data=Pe(b),re[4][0].data=Pe(a.e.r+1),le[2][b]={type:le[2][0].type,data:ur(re)};L[0].messages[0].data=ur(le)}N.content=sa(ia(L)),N.size=N.content.length;var ue=vr(X[4][0].data);(function(){for(var I=ve.find(o,f[ue].location),D=Xr(Gr(I.content)),j,se=0;se<D.length;++se){var Z=D[se];Z.id==ue&&(j=Z)}var Q=Ne(j.messages[0].data);{Q[3]=[];var Y=[];s.forEach(function(Re,Ae){Y[1]=[{type:0,data:Pe(Ae)}],Y[2]=[{type:0,data:Pe(1)}],Y[3]=[{type:2,data:gg(Re)}],Q[3].push({type:2,data:ur(Y)})})}j.messages[0].data=ur(Q);var we=ia(D),A=sa(we);I.content=A,I.size=I.content.length})();var Fe=Ne(X[3][0].data);{var ce=Fe[1][0];delete Fe[2];var xe=Ne(ce.data);{var K=vr(xe[2][0].data);(function(){for(var I=ve.find(o,f[K].location),D=Xr(Gr(I.content)),j,se=0;se<D.length;++se){var Z=D[se];Z.id==K&&(j=Z)}var Q=Ne(j.messages[0].data);{delete Q[6],delete Fe[7];var Y=new Uint8Array(Q[5][0].data);Q[5]=[];for(var we=0,A=0;A<=a.e.r;++A){var Re=Ne(Y);we+=Ng(Re,i[A],s),Re[1][0].data=Pe(A),Q[5].push({data:ur(Re),type:2})}Q[1]=[{type:0,data:Pe(a.e.c+1)}],Q[2]=[{type:0,data:Pe(a.e.r+1)}],Q[3]=[{type:0,data:Pe(we)}],Q[4]=[{type:0,data:Pe(a.e.r+1)}]}j.messages[0].data=ur(Q);var Ae=ia(D),be=sa(Ae);I.content=be,I.size=I.content.length})()}ce.data=ur(xe)}X[3][0].data=ur(Fe)}T[4][0].data=ur(X)}v.messages[0].data=ur(T);var C=ia(d),U=sa(C);return x.content=U,x.size=x.content.length,o}function Oc(e){return function(r){for(var a=0;a!=e.length;++a){var n=e[a];r[n[0]]===void 0&&(r[n[0]]=n[1]),n[2]==="n"&&(r[n[0]]=Number(r[n[0]]))}}}function si(e){Oc([["cellNF",!1],["cellHTML",!0],["cellFormula",!0],["cellStyles",!1],["cellText",!0],["cellDates",!1],["sheetStubs",!1],["sheetRows",0,"n"],["bookDeps",!1],["bookSheets",!1],["bookProps",!1],["bookFiles",!1],["bookVBA",!1],["password",""],["WTF",!1]])(e)}function fi(e){Oc([["cellDates",!1],["bookSST",!1],["bookType","xlsx"],["compression",!1],["WTF",!1]])(e)}function bg(e){return Ee.WS.indexOf(e)>-1?"sheet":Ee.CS&&e==Ee.CS?"chart":Ee.DS&&e==Ee.DS?"dialog":Ee.MS&&e==Ee.MS?"macro":e&&e.length?e:"sheet"}function Pg(e,t){if(!e)return 0;try{e=t.map(function(a){return a.id||(a.id=a.strRelID),[a.name,e["!id"][a.id].Target,bg(e["!id"][a.id].Type)]})}catch{return null}return!e||e.length===0?null:e}function Lg(e,t,r,a,n,i,s,f,c,o,l,h){try{i[a]=Ra(Pr(e,r,!0),t);var x=tr(e,t),d;switch(f){case"sheet":d=c2(x,t,n,c,i[a],o,l,h);break;case"chart":if(d=o2(x,t,n,c,i[a],o,l,h),!d||!d["!drawel"])break;var v=Da(d["!drawel"].Target,t),u=Ga(v),m=Jx(Pr(e,v,!0),Ra(Pr(e,u,!0),v)),w=Da(m,v),T=Ga(w);d=Bp(Pr(e,w,!0),w,c,Ra(Pr(e,T,!0),w),o,d);break;case"macro":d=l2(x,t,n,c,i[a],o,l,h);break;case"dialog":d=u2(x,t,n,c,i[a],o,l,h);break;default:throw new Error("Unrecognized sheet type "+f)}s[a]=d;var g=[];i&&i[a]&&Ye(i[a]).forEach(function(N){var L="";if(i[a][N].Type==Ee.CMNT){L=Da(i[a][N].Target,t);var O=v2(tr(e,L,!0),L,c);if(!O||!O.length)return;ls(d,O,!1)}i[a][N].Type==Ee.TCMNT&&(L=Da(i[a][N].Target,t),g=g.concat(Zx(tr(e,L,!0),c)))}),g&&g.length&&ls(d,g,!0,c.people||[])}catch(N){if(c.WTF)throw N}}function Hr(e){return e.charAt(0)=="/"?e.slice(1):e}function Nc(e,t){if(pa(),t=t||{},si(t),zr(e,"META-INF/manifest.xml")||zr(e,"objectdata.xml"))return ks(e,t);if(zr(e,"Index/Document.iwa")){if(typeof Uint8Array=="undefined")throw new Error("NUMBERS file parsing requires Uint8Array support");if(typeof c0!="undefined"){if(e.FileIndex)return c0(e);var r=ve.utils.cfb_new();return Oi(e).forEach(function(le){Te(r,le,Gs(e,le))}),c0(r)}throw new Error("Unsupported NUMBERS file")}if(!zr(e,"[Content_Types].xml"))throw zr(e,"index.xml.gz")?new Error("Unsupported NUMBERS 08 file"):zr(e,"index.xml")?new Error("Unsupported NUMBERS 09 file"):new Error("Unsupported ZIP file");var a=Oi(e),n=$l(Pr(e,"[Content_Types].xml")),i=!1,s,f;if(n.workbooks.length===0&&(f="xl/workbook.xml",tr(e,f,!0)&&n.workbooks.push(f)),n.workbooks.length===0){if(f="xl/workbook.bin",!tr(e,f,!0))throw new Error("Could not find workbook");n.workbooks.push(f),i=!0}n.workbooks[0].slice(-3)=="bin"&&(i=!0);var c={},o={};if(!t.bookSheets&&!t.bookProps){if(ba=[],n.sst)try{ba=d2(tr(e,Hr(n.sst)),n.sst,t)}catch(le){if(t.WTF)throw le}t.cellStyles&&n.themes.length&&(c=x2(Pr(e,n.themes[0].replace(/^\\//,""),!0)||"",n.themes[0],t)),n.style&&(o=h2(tr(e,Hr(n.style)),n.style,c,t))}n.links.map(function(le){try{var re=Ra(Pr(e,Ga(Hr(le))),le);return p2(tr(e,Hr(le)),re,le,t)}catch{}});var l=f2(tr(e,Hr(n.workbooks[0])),n.workbooks[0],t),h={},x="";n.coreprops.length&&(x=tr(e,Hr(n.coreprops[0]),!0),x&&(h=vf(x)),n.extprops.length!==0&&(x=tr(e,Hr(n.extprops[0]),!0),x&&Ql(x,h,t)));var d={};(!t.bookSheets||t.bookProps)&&n.custprops.length!==0&&(x=Pr(e,Hr(n.custprops[0]),!0),x&&(d=ru(x,t)));var v={};if((t.bookSheets||t.bookProps)&&(l.Sheets?s=l.Sheets.map(function(re){return re.name}):h.Worksheets&&h.SheetNames.length>0&&(s=h.SheetNames),t.bookProps&&(v.Props=h,v.Custprops=d),t.bookSheets&&typeof s!="undefined"&&(v.SheetNames=s),t.bookSheets?v.SheetNames:t.bookProps))return v;s={};var u={};t.bookDeps&&n.calcchain&&(u=m2(tr(e,Hr(n.calcchain)),n.calcchain,t));var m=0,w={},T,g;{var N=l.Sheets;h.Worksheets=N.length,h.SheetNames=[];for(var L=0;L!=N.length;++L)h.SheetNames[L]=N[L].name}var O=i?"bin":"xml",F=n.workbooks[0].lastIndexOf("/"),b=(n.workbooks[0].slice(0,F+1)+"_rels/"+n.workbooks[0].slice(F+1)+".rels").replace(/^\\//,"");zr(e,b)||(b="xl/_rels/workbook."+O+".rels");var R=Ra(Pr(e,b,!0),b.replace(/_rels.*/,"s5s"));(n.metadata||[]).length>=1&&(t.xlmeta=g2(tr(e,Hr(n.metadata[0])),n.metadata[0],t)),(n.people||[]).length>=1&&(t.people=ed(tr(e,Hr(n.people[0])),t)),R&&(R=Pg(R,l.Sheets));var V=tr(e,"xl/worksheets/sheet.xml",!0)?1:0;e:for(m=0;m!=h.Worksheets;++m){var X="sheet";if(R&&R[m]?(T="xl/"+R[m][1].replace(/[\\/]?xl\\//,""),zr(e,T)||(T=R[m][1]),zr(e,T)||(T=b.replace(/_rels\\/.*$/,"")+R[m][1]),X=R[m][2]):(T="xl/worksheets/sheet"+(m+1-V)+"."+O,T=T.replace(/sheet0\\./,"sheet.")),g=T.replace(/^(.*)(\\/)([^\\/]*)$/,"$1/_rels/$3.rels"),t&&t.sheets!=null)switch(typeof t.sheets){case"number":if(m!=t.sheets)continue e;break;case"string":if(h.SheetNames[m].toLowerCase()!=t.sheets.toLowerCase())continue e;break;default:if(Array.isArray&&Array.isArray(t.sheets)){for(var P=!1,ee=0;ee!=t.sheets.length;++ee)typeof t.sheets[ee]=="number"&&t.sheets[ee]==m&&(P=1),typeof t.sheets[ee]=="string"&&t.sheets[ee].toLowerCase()==h.SheetNames[m].toLowerCase()&&(P=1);if(!P)continue e}}Lg(e,T,g,h.SheetNames[m],m,w,s,X,t,l,c,o)}return v={Directory:n,Workbook:l,Props:h,Custprops:d,Deps:u,Sheets:s,SheetNames:h.SheetNames,Strings:ba,Styles:o,Themes:c,SSF:Ue(me)},t&&t.bookFiles&&(e.files?(v.keys=a,v.files=e.files):(v.keys=[],v.files={},e.FullPaths.forEach(function(le,re){le=le.replace(/^Root Entry[\\/]/,""),v.keys.push(le),v.files[le]=e.FileIndex[re]}))),t&&t.bookVBA&&(n.vba.length>0?v.vbaraw=tr(e,Hr(n.vba[0]),!0):n.defaults&&n.defaults.bin===cd&&(v.vbaraw=tr(e,"xl/vbaProject.bin",!0))),v}function Bg(e,t){var r=t||{},a="Workbook",n=ve.find(e,a);try{if(a="/!DataSpaces/Version",n=ve.find(e,a),!n||!n.content)throw new Error("ECMA-376 Encrypted file missing "+a);if(_1(n.content),a="/!DataSpaces/DataSpaceMap",n=ve.find(e,a),!n||!n.content)throw new Error("ECMA-376 Encrypted file missing "+a);var i=k1(n.content);if(i.length!==1||i[0].comps.length!==1||i[0].comps[0].t!==0||i[0].name!=="StrongEncryptionDataSpace"||i[0].comps[0].v!=="EncryptedPackage")throw new Error("ECMA-376 Encrypted file bad "+a);if(a="/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace",n=ve.find(e,a),!n||!n.content)throw new Error("ECMA-376 Encrypted file missing "+a);var s=T1(n.content);if(s.length!=1||s[0]!="StrongEncryptionTransform")throw new Error("ECMA-376 Encrypted file bad "+a);if(a="/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary",n=ve.find(e,a),!n||!n.content)throw new Error("ECMA-376 Encrypted file missing "+a);S1(n.content)}catch{}if(a="/EncryptionInfo",n=ve.find(e,a),!n||!n.content)throw new Error("ECMA-376 Encrypted file missing "+a);var f=F1(n.content);if(a="/EncryptedPackage",n=ve.find(e,a),!n||!n.content)throw new Error("ECMA-376 Encrypted file missing "+a);if(f[0]==4&&typeof decrypt_agile!="undefined")return decrypt_agile(f[1],n.content,r.password||"",r);if(f[0]==2&&typeof decrypt_std76!="undefined")return decrypt_std76(f[1],n.content,r.password||"",r);throw new Error("File is password-protected")}function Mg(e,t){return t.bookType=="ods"?Ic(e,t):t.bookType=="numbers"?Rg(e,t):t.bookType=="xlsb"?Ug(e,t):Rc(e,t)}function Ug(e,t){oa=1024,e&&!e.SSF&&(e.SSF=Ue(me)),e&&e.SSF&&(pa(),Qa(e.SSF),t.revssf=Mn(e.SSF),t.revssf[e.SSF[65535]]=0,t.ssf=e.SSF),t.rels={},t.wbrels={},t.Strings=[],t.Strings.Count=0,t.Strings.Unique=0,Pa?t.revStrings=new Map:(t.revStrings={},t.revStrings.foo=[],delete t.revStrings.foo);var r=t.bookType=="xlsb"?"bin":"xml",a=ec.indexOf(t.bookType)>-1,n=z0();fi(t=t||{});var i=A0(),s="",f=0;if(t.cellXfs=[],Lt(t.cellXfs,{},{revssf:{General:0}}),e.Props||(e.Props={}),s="docProps/core.xml",Te(i,s,mf(e.Props,t)),n.coreprops.push(s),Le(t.rels,2,s,Ee.CORE_PROPS),s="docProps/app.xml",!(e.Props&&e.Props.SheetNames))if(!e.Workbook||!e.Workbook.Sheets)e.Props.SheetNames=e.SheetNames;else{for(var c=[],o=0;o<e.SheetNames.length;++o)(e.Workbook.Sheets[o]||{}).Hidden!=2&&c.push(e.SheetNames[o]);e.Props.SheetNames=c}for(e.Props.Worksheets=e.Props.SheetNames.length,Te(i,s,_f(e.Props,t)),n.extprops.push(s),Le(t.rels,3,s,Ee.EXT_PROPS),e.Custprops!==e.Props&&Ye(e.Custprops||{}).length>0&&(s="docProps/custom.xml",Te(i,s,wf(e.Custprops,t)),n.custprops.push(s),Le(t.rels,4,s,Ee.CUST_PROPS)),f=1;f<=e.SheetNames.length;++f){var l={"!id":{}},h=e.Sheets[e.SheetNames[f-1]],x=(h||{})["!type"]||"sheet";switch(x){case"chart":default:s="xl/worksheets/sheet"+f+"."+r,Te(i,s,w2(f-1,s,t,e,l)),n.sheets.push(s),Le(t.wbrels,-1,"worksheets/sheet"+f+"."+r,Ee.WS[0])}if(h){var d=h["!comments"],v=!1,u="";d&&d.length>0&&(u="xl/comments"+f+"."+r,Te(i,u,E2(d,u,t)),n.comments.push(u),Le(l,-1,"../comments"+f+"."+r,Ee.CMNT),v=!0),h["!legacy"]&&v&&Te(i,"xl/drawings/vmlDrawing"+f+".vml",Zf(f,h["!comments"])),delete h["!comments"],delete h["!legacy"]}l["!id"].rId1&&Te(i,Ga(s),ua(l))}return t.Strings!=null&&t.Strings.length>0&&(s="xl/sharedStrings."+r,Te(i,s,T2(t.Strings,s,t)),n.strs.push(s),Le(t.wbrels,-1,"sharedStrings."+r,Ee.SST)),s="xl/workbook."+r,Te(i,s,_2(e,s,t)),n.workbooks.push(s),Le(t.rels,1,s,Ee.WB),s="xl/theme/theme1.xml",Te(i,s,q0(e.Themes,t)),n.themes.push(s),Le(t.wbrels,-1,"theme/theme1.xml",Ee.THEME),s="xl/styles."+r,Te(i,s,k2(e,s,t)),n.styles.push(s),Le(t.wbrels,-1,"styles."+r,Ee.STY),e.vbaraw&&a&&(s="xl/vbaProject.bin",Te(i,s,e.vbaraw),n.vba.push(s),Le(t.wbrels,-1,"vbaProject.bin",Ee.VBA)),s="xl/metadata."+r,Te(i,s,S2(s)),n.metadata.push(s),Le(t.wbrels,-1,"metadata."+r,Ee.XLMETA),Te(i,"[Content_Types].xml",xf(n,t)),Te(i,"_rels/.rels",ua(t.rels)),Te(i,"xl/_rels/workbook."+r+".rels",ua(t.wbrels)),delete t.revssf,delete t.ssf,i}function Rc(e,t){oa=1024,e&&!e.SSF&&(e.SSF=Ue(me)),e&&e.SSF&&(pa(),Qa(e.SSF),t.revssf=Mn(e.SSF),t.revssf[e.SSF[65535]]=0,t.ssf=e.SSF),t.rels={},t.wbrels={},t.Strings=[],t.Strings.Count=0,t.Strings.Unique=0,Pa?t.revStrings=new Map:(t.revStrings={},t.revStrings.foo=[],delete t.revStrings.foo);var r="xml",a=ec.indexOf(t.bookType)>-1,n=z0();fi(t=t||{});var i=A0(),s="",f=0;if(t.cellXfs=[],Lt(t.cellXfs,{},{revssf:{General:0}}),e.Props||(e.Props={}),s="docProps/core.xml",Te(i,s,mf(e.Props,t)),n.coreprops.push(s),Le(t.rels,2,s,Ee.CORE_PROPS),s="docProps/app.xml",!(e.Props&&e.Props.SheetNames))if(!e.Workbook||!e.Workbook.Sheets)e.Props.SheetNames=e.SheetNames;else{for(var c=[],o=0;o<e.SheetNames.length;++o)(e.Workbook.Sheets[o]||{}).Hidden!=2&&c.push(e.SheetNames[o]);e.Props.SheetNames=c}e.Props.Worksheets=e.Props.SheetNames.length,Te(i,s,_f(e.Props,t)),n.extprops.push(s),Le(t.rels,3,s,Ee.EXT_PROPS),e.Custprops!==e.Props&&Ye(e.Custprops||{}).length>0&&(s="docProps/custom.xml",Te(i,s,wf(e.Custprops,t)),n.custprops.push(s),Le(t.rels,4,s,Ee.CUST_PROPS));var l=["SheetJ5"];for(t.tcid=0,f=1;f<=e.SheetNames.length;++f){var h={"!id":{}},x=e.Sheets[e.SheetNames[f-1]],d=(x||{})["!type"]||"sheet";switch(d){case"chart":default:s="xl/worksheets/sheet"+f+"."+r,Te(i,s,uc(f-1,t,e,h)),n.sheets.push(s),Le(t.wbrels,-1,"worksheets/sheet"+f+"."+r,Ee.WS[0])}if(x){var v=x["!comments"],u=!1,m="";if(v&&v.length>0){var w=!1;v.forEach(function(T){T[1].forEach(function(g){g.T==!0&&(w=!0)})}),w&&(m="xl/threadedComments/threadedComment"+f+"."+r,Te(i,m,Qx(v,l,t)),n.threadedcomments.push(m),Le(h,-1,"../threadedComments/threadedComment"+f+"."+r,Ee.TCMNT)),m="xl/comments"+f+"."+r,Te(i,m,Qf(v,t)),n.comments.push(m),Le(h,-1,"../comments"+f+"."+r,Ee.CMNT),u=!0}x["!legacy"]&&u&&Te(i,"xl/drawings/vmlDrawing"+f+".vml",Zf(f,x["!comments"])),delete x["!comments"],delete x["!legacy"]}h["!id"].rId1&&Te(i,Ga(s),ua(h))}return t.Strings!=null&&t.Strings.length>0&&(s="xl/sharedStrings."+r,Te(i,s,Wf(t.Strings,t)),n.strs.push(s),Le(t.wbrels,-1,"sharedStrings."+r,Ee.SST)),s="xl/workbook."+r,Te(i,s,pc(e,t)),n.workbooks.push(s),Le(t.rels,1,s,Ee.WB),s="xl/theme/theme1.xml",Te(i,s,q0(e.Themes,t)),n.themes.push(s),Le(t.wbrels,-1,"theme/theme1.xml",Ee.THEME),s="xl/styles."+r,Te(i,s,Kf(e,t)),n.styles.push(s),Le(t.wbrels,-1,"styles."+r,Ee.STY),e.vbaraw&&a&&(s="xl/vbaProject.bin",Te(i,s,e.vbaraw),n.vba.push(s),Le(t.wbrels,-1,"vbaProject.bin",Ee.VBA)),s="xl/metadata."+r,Te(i,s,qf()),n.metadata.push(s),Le(t.wbrels,-1,"metadata."+r,Ee.XLMETA),l.length>1&&(s="xl/persons/person.xml",Te(i,s,rd(l,t)),n.people.push(s),Le(t.wbrels,-1,"persons/person.xml",Ee.PEOPLE)),Te(i,"[Content_Types].xml",xf(n,t)),Te(i,"_rels/.rels",ua(t.rels)),Te(i,"xl/_rels/workbook."+r+".rels",ua(t.wbrels)),delete t.revssf,delete t.ssf,i}function ci(e,t){var r="";switch((t||{}).type||"base64"){case"buffer":return[e[0],e[1],e[2],e[3],e[4],e[5],e[6],e[7]];case"base64":r=Br(e.slice(0,12));break;case"binary":r=e;break;case"array":return[e[0],e[1],e[2],e[3],e[4],e[5],e[6],e[7]];default:throw new Error("Unrecognized type "+(t&&t.type||"undefined"))}return[r.charCodeAt(0),r.charCodeAt(1),r.charCodeAt(2),r.charCodeAt(3),r.charCodeAt(4),r.charCodeAt(5),r.charCodeAt(6),r.charCodeAt(7)]}function Wg(e,t){return ve.find(e,"EncryptedPackage")?Bg(e,t):ni(e,t)}function Hg(e,t){var r,a=e,n=t||{};return n.type||(n.type=Se&&Buffer.isBuffer(e)?"buffer":"base64"),r=zs(a,n),Nc(r,n)}function bc(e,t){var r=0;e:for(;r<e.length;)switch(e.charCodeAt(r)){case 10:case 13:case 32:++r;break;case 60:return _0(e.slice(r),t);default:break e}return va.to_workbook(e,t)}function Vg(e,t){var r="",a=ci(e,t);switch(t.type){case"base64":r=Br(e);break;case"binary":r=e;break;case"buffer":r=e.toString("binary");break;case"array":r=$t(e);break;default:throw new Error("Unrecognized type "+t.type)}return a[0]==239&&a[1]==187&&a[2]==191&&(r=Me(r)),t.type="binary",bc(r,t)}function Xg(e,t){var r=e;return t.type=="base64"&&(r=Br(r)),r=Ie.utils.decode(1200,r.slice(2),"str"),t.type="binary",bc(r,t)}function Gg(e){return e.match(/[^\\x00-\\x7F]/)?ct(e):e}function o0(e,t,r,a){return a?(r.type="string",va.to_workbook(e,r)):va.to_workbook(t,r)}function Rn(e,t){Ln();var r=t||{};if(typeof ArrayBuffer!="undefined"&&e instanceof ArrayBuffer)return Rn(new Uint8Array(e),(r=Ue(r),r.type="array",r));typeof Uint8Array!="undefined"&&e instanceof Uint8Array&&!r.type&&(r.type=typeof Deno!="undefined"?"buffer":"array");var a=e,n=[0,0,0,0],i=!1;if(r.cellStyles&&(r.cellNF=!0,r.sheetStubs=!0),xa={},r.dateNF&&(xa.dateNF=r.dateNF),r.type||(r.type=Se&&Buffer.isBuffer(e)?"buffer":"base64"),r.type=="file"&&(r.type=Se?"buffer":"binary",a=$o(e),typeof Uint8Array!="undefined"&&!Se&&(r.type="array")),r.type=="string"&&(i=!0,r.type="binary",r.codepage=65001,a=Gg(e)),r.type=="array"&&typeof Uint8Array!="undefined"&&e instanceof Uint8Array&&typeof ArrayBuffer!="undefined"){var s=new ArrayBuffer(3),f=new Uint8Array(s);if(f.foo="bar",!f.foo)return r=Ue(r),r.type="array",Rn(E0(a),r)}switch((n=ci(a,r))[0]){case 208:if(n[1]===207&&n[2]===17&&n[3]===224&&n[4]===161&&n[5]===177&&n[6]===26&&n[7]===225)return Wg(ve.read(a,r),r);break;case 9:if(n[1]<=8)return ni(a,r);break;case 60:return _0(a,r);case 73:if(n[1]===73&&n[2]===42&&n[3]===0)throw new Error("TIFF Image File is not a spreadsheet");if(n[1]===68)return t1(a,r);break;case 84:if(n[1]===65&&n[2]===66&&n[3]===76)return Mf.to_workbook(a,r);break;case 80:return n[1]===75&&n[2]<9&&n[3]<9?Hg(a,r):o0(e,a,r,i);case 239:return n[3]===60?_0(a,r):o0(e,a,r,i);case 255:if(n[1]===254)return Xg(a,r);if(n[1]===0&&n[2]===2&&n[3]===0)return Vt.to_workbook(a,r);break;case 0:if(n[1]===0&&(n[2]>=2&&n[3]===0||n[2]===0&&(n[3]===8||n[3]===9)))return Vt.to_workbook(a,r);break;case 3:case 131:case 139:case 140:return g0.to_workbook(a,r);case 123:if(n[1]===92&&n[2]===114&&n[3]===116)return zf.to_workbook(a,r);break;case 10:case 13:case 32:return Vg(a,r);case 137:if(n[1]===80&&n[2]===78&&n[3]===71)throw new Error("PNG Image File is not a spreadsheet");break}return r1.indexOf(n[0])>-1&&n[2]<=12&&n[3]<=31?g0.to_workbook(a,r):o0(e,a,r,i)}function zg(e,t){var r=t||{};return r.type="file",Rn(e,r)}function Pc(e,t){switch(t.type){case"base64":case"binary":break;case"buffer":case"array":t.type="";break;case"file":return en(t.file,ve.write(e,{type:Se?"buffer":""}));case"string":throw new Error("'string' output type invalid for '"+t.bookType+"' files");default:throw new Error("Unrecognized type "+t.type)}return ve.write(e,t)}function $g(e,t){var r=Ue(t||{}),a=Mg(e,r);return Lc(a,r)}function jg(e,t){var r=Ue(t||{}),a=Rc(e,r);return Lc(a,r)}function Lc(e,t){var r={},a=Se?"nodebuffer":typeof Uint8Array!="undefined"?"array":"string";if(t.compression&&(r.compression="DEFLATE"),t.password)r.type=a;else switch(t.type){case"base64":r.type="base64";break;case"binary":r.type="string";break;case"string":throw new Error("'string' output type invalid for '"+t.bookType+"' files");case"buffer":case"file":r.type=a;break;default:throw new Error("Unrecognized type "+t.type)}var n=e.FullPaths?ve.write(e,{fileType:"zip",type:{nodebuffer:"buffer",string:"binary"}[r.type]||r.type,compression:!!t.compression}):e.generate(r);if(typeof Deno!="undefined"&&typeof n=="string"){if(t.type=="binary"||t.type=="base64")return n;n=new Uint8Array(Za(n))}return t.password&&typeof encrypt_agile!="undefined"?Pc(encrypt_agile(n,t.password),t):t.type==="file"?en(t.file,n):t.type=="string"?Me(n):n}function Kg(e,t){var r=t||{},a=J2(e,r);return Pc(a,r)}function ft(e,t,r){r||(r="");var a=r+e;switch(t.type){case"base64":return Ua(ct(a));case"binary":return ct(a);case"string":return e;case"file":return en(t.file,a,"utf8");case"buffer":return Se?_t(a,"utf8"):typeof TextEncoder!="undefined"?new TextEncoder().encode(a):ft(a,{type:"binary"}).split("").map(function(n){return n.charCodeAt(0)})}throw new Error("Unrecognized type "+t.type)}function Yg(e,t){switch(t.type){case"base64":return Ua(e);case"binary":return e;case"string":return e;case"file":return en(t.file,e,"binary");case"buffer":return Se?_t(e,"binary"):e.split("").map(function(r){return r.charCodeAt(0)})}throw new Error("Unrecognized type "+t.type)}function wn(e,t){switch(t.type){case"string":case"base64":case"binary":for(var r="",a=0;a<e.length;++a)r+=String.fromCharCode(e[a]);return t.type=="base64"?Ua(r):t.type=="string"?Me(r):r;case"file":return en(t.file,e);case"buffer":return e;default:throw new Error("Unrecognized type "+t.type)}}function oi(e,t){Ln(),mc(e);var r=Ue(t||{});if(r.cellStyles&&(r.cellNF=!0,r.sheetStubs=!0),r.type=="array"){r.type="binary";var a=oi(e,r);return r.type="array",Za(a)}return jg(e,r)}function zn(e,t){Ln(),mc(e);var r=Ue(t||{});if(r.cellStyles&&(r.cellNF=!0,r.sheetStubs=!0),r.type=="array"){r.type="binary";var a=zn(e,r);return r.type="array",Za(a)}var n=0;if(r.sheet&&(typeof r.sheet=="number"?n=r.sheet:n=e.SheetNames.indexOf(r.sheet),!e.SheetNames[n]))throw new Error("Sheet not found: "+r.sheet+" : "+typeof r.sheet);switch(r.bookType||"xlsb"){case"xml":case"xlml":return ft(X2(e,r),r);case"slk":case"sylk":return ft(Bf.from_sheet(e.Sheets[e.SheetNames[n]],r),r);case"htm":case"html":return ft(yc(e.Sheets[e.SheetNames[n]],r),r);case"txt":return Yg(Uc(e.Sheets[e.SheetNames[n]],r),r);case"csv":return ft(ui(e.Sheets[e.SheetNames[n]],r),r,"\\uFEFF");case"dif":return ft(Mf.from_sheet(e.Sheets[e.SheetNames[n]],r),r);case"dbf":return wn(g0.from_sheet(e.Sheets[e.SheetNames[n]],r),r);case"prn":return ft(va.from_sheet(e.Sheets[e.SheetNames[n]],r),r);case"rtf":return ft(zf.from_sheet(e.Sheets[e.SheetNames[n]],r),r);case"eth":return ft(Uf.from_sheet(e.Sheets[e.SheetNames[n]],r),r);case"fods":return ft(Ic(e,r),r);case"wk1":return wn(Vt.sheet_to_wk1(e.Sheets[e.SheetNames[n]],r),r);case"wk3":return wn(Vt.book_to_wk3(e,r),r);case"biff2":r.biff||(r.biff=2);case"biff3":r.biff||(r.biff=3);case"biff4":return r.biff||(r.biff=4),wn(kc(e,r),r);case"biff5":r.biff||(r.biff=5);case"biff8":case"xla":case"xls":return r.biff||(r.biff=8),Kg(e,r);case"xlsx":case"xlsm":case"xlam":case"xlsb":case"numbers":case"ods":return $g(e,r);default:throw new Error("Unrecognized bookType |"+r.bookType+"|")}}function li(e){if(!e.bookType){var t={xls:"biff8",htm:"html",slk:"sylk",socialcalc:"eth",Sh33tJS:"WTF"},r=e.file.slice(e.file.lastIndexOf(".")).toLowerCase();r.match(/^\\.[a-z]+$/)&&(e.bookType=r.slice(1)),e.bookType=t[e.bookType]||e.bookType}}function Jg(e,t,r){var a=r||{};return a.type="file",a.file=t,li(a),zn(e,a)}function qg(e,t,r){var a=r||{};return a.type="file",a.file=t,li(a),oi(e,a)}function Zg(e,t,r,a){var n=r||{};n.type="file",n.file=e,li(n),n.type="buffer";var i=a;return i instanceof Function||(i=r),Dt.writeFile(e,zn(t,n),i)}function Bc(e,t,r,a,n,i,s,f){var c=$e(r),o=f.defval,l=f.raw||!Object.prototype.hasOwnProperty.call(f,"raw"),h=!0,x=n===1?[]:{};if(n!==1)if(Object.defineProperty)try{Object.defineProperty(x,"__rowNum__",{value:r,enumerable:!1})}catch{x.__rowNum__=r}else x.__rowNum__=r;if(!s||e[r])for(var d=t.s.c;d<=t.e.c;++d){var v=s?e[r][d]:e[a[d]+c];if(v===void 0||v.t===void 0){if(o===void 0)continue;i[d]!=null&&(x[i[d]]=o);continue}var u=v.v;switch(v.t){case"z":if(u==null)break;continue;case"e":u=u==0?null:void 0;break;case"s":case"d":case"b":case"n":break;default:throw new Error("unrecognized type "+v.t)}if(i[d]!=null){if(u==null)if(v.t=="e"&&u===null)x[i[d]]=null;else if(o!==void 0)x[i[d]]=o;else if(l&&u===null)x[i[d]]=null;else continue;else x[i[d]]=l&&(v.t!=="n"||v.t==="n"&&f.rawNumbers!==!1)?u:lt(v,u,f);u!=null&&(h=!1)}}return{row:x,isempty:h}}function bn(e,t){if(e==null||e["!ref"]==null)return[];var r={t:"n",v:0},a=0,n=1,i=[],s=0,f="",c={s:{r:0,c:0},e:{r:0,c:0}},o=t||{},l=o.range!=null?o.range:e["!ref"];switch(o.header===1?a=1:o.header==="A"?a=2:Array.isArray(o.header)?a=3:o.header==null&&(a=0),typeof l){case"string":c=De(l);break;case"number":c=De(e["!ref"]),c.s.r=l;break;default:c=l}a>0&&(n=0);var h=$e(c.s.r),x=[],d=[],v=0,u=0,m=Array.isArray(e),w=c.s.r,T=0,g={};m&&!e[w]&&(e[w]=[]);var N=o.skipHidden&&e["!cols"]||[],L=o.skipHidden&&e["!rows"]||[];for(T=c.s.c;T<=c.e.c;++T)if(!(N[T]||{}).hidden)switch(x[T]=Ve(T),r=m?e[w][T]:e[x[T]+h],a){case 1:i[T]=T-c.s.c;break;case 2:i[T]=x[T];break;case 3:i[T]=o.header[T-c.s.c];break;default:if(r==null&&(r={w:"__EMPTY",t:"s"}),f=s=lt(r,null,o),u=g[s]||0,!u)g[s]=1;else{do f=s+"_"+u++;while(g[f]);g[s]=u,g[f]=1}i[T]=f}for(w=c.s.r+n;w<=c.e.r;++w)if(!(L[w]||{}).hidden){var O=Bc(e,c,w,x,a,i,m,o);(O.isempty===!1||(a===1?o.blankrows!==!1:o.blankrows))&&(d[v++]=O.row)}return d.length=v,d}var ys=/"/g;function Mc(e,t,r,a,n,i,s,f){for(var c=!0,o=[],l="",h=$e(r),x=t.s.c;x<=t.e.c;++x)if(a[x]){var d=f.dense?(e[r]||[])[x]:e[a[x]+h];if(d==null)l="";else if(d.v!=null){c=!1,l=""+(f.rawNumbers&&d.t=="n"?d.v:lt(d,null,f));for(var v=0,u=0;v!==l.length;++v)if((u=l.charCodeAt(v))===n||u===i||u===34||f.forceQuotes){l='"'+l.replace(ys,'""')+'"';break}l=="ID"&&(l='"ID"')}else d.f!=null&&!d.F?(c=!1,l="="+d.f,l.indexOf(",")>=0&&(l='"'+l.replace(ys,'""')+'"')):l="";o.push(l)}return f.blankrows===!1&&c?null:o.join(s)}function ui(e,t){var r=[],a=t==null?{}:t;if(e==null||e["!ref"]==null)return"";var n=De(e["!ref"]),i=a.FS!==void 0?a.FS:",",s=i.charCodeAt(0),f=a.RS!==void 0?a.RS:\`
\`,c=f.charCodeAt(0),o=new RegExp((i=="|"?"\\\\|":i)+"+$"),l="",h=[];a.dense=Array.isArray(e);for(var x=a.skipHidden&&e["!cols"]||[],d=a.skipHidden&&e["!rows"]||[],v=n.s.c;v<=n.e.c;++v)(x[v]||{}).hidden||(h[v]=Ve(v));for(var u=0,m=n.s.r;m<=n.e.r;++m)(d[m]||{}).hidden||(l=Mc(e,n,m,h,s,c,i,a),l!=null&&(a.strip&&(l=l.replace(o,"")),(l||a.blankrows!==!1)&&r.push((u++?f:"")+l)));return delete a.dense,r.join("")}function Uc(e,t){t||(t={}),t.FS="	",t.RS=\`
\`;var r=ui(e,t);if(typeof Ie=="undefined"||t.type=="string")return r;var a=Ie.utils.encode(1200,r,"str");return String.fromCharCode(255)+String.fromCharCode(254)+a}function Qg(e){var t="",r,a="";if(e==null||e["!ref"]==null)return[];var n=De(e["!ref"]),i="",s=[],f,c=[],o=Array.isArray(e);for(f=n.s.c;f<=n.e.c;++f)s[f]=Ve(f);for(var l=n.s.r;l<=n.e.r;++l)for(i=$e(l),f=n.s.c;f<=n.e.c;++f)if(t=s[f]+i,r=o?(e[l]||[])[f]:e[t],a="",r!==void 0){if(r.F!=null){if(t=r.F,!r.f)continue;a=r.f,t.indexOf(":")==-1&&(t=t+":"+t)}if(r.f!=null)a=r.f;else{if(r.t=="z")continue;if(r.t=="n"&&r.v!=null)a=""+r.v;else if(r.t=="b")a=r.v?"TRUE":"FALSE";else if(r.w!==void 0)a="'"+r.w;else{if(r.v===void 0)continue;r.t=="s"?a="'"+r.v:a=""+r.v}}c[c.length]=t+"="+a}return c}function Wc(e,t,r){var a=r||{},n=+!a.skipHeader,i=e||{},s=0,f=0;if(i&&a.origin!=null)if(typeof a.origin=="number")s=a.origin;else{var c=typeof a.origin=="string"?Ge(a.origin):a.origin;s=c.r,f=c.c}var o,l={s:{c:0,r:0},e:{c:f,r:s+t.length-1+n}};if(i["!ref"]){var h=De(i["!ref"]);l.e.c=Math.max(l.e.c,h.e.c),l.e.r=Math.max(l.e.r,h.e.r),s==-1&&(s=h.e.r+1,l.e.r=s+t.length-1+n)}else s==-1&&(s=0,l.e.r=t.length-1+n);var x=a.header||[],d=0;t.forEach(function(u,m){Ye(u).forEach(function(w){(d=x.indexOf(w))==-1&&(x[d=x.length]=w);var T=u[w],g="z",N="",L=pe({c:f+d,r:s+m+n});o=qa(i,L),T&&typeof T=="object"&&!(T instanceof Date)?i[L]=T:(typeof T=="number"?g="n":typeof T=="boolean"?g="b":typeof T=="string"?g="s":T instanceof Date?(g="d",a.cellDates||(g="n",T=sr(T)),N=a.dateNF||me[14]):T===null&&a.nullError&&(g="e",T=0),o?(o.t=g,o.v=T,delete o.w,delete o.R,N&&(o.z=N)):i[L]=o={t:g,v:T},N&&(o.z=N))})}),l.e.c=Math.max(l.e.c,f+x.length-1);var v=$e(s);if(n)for(d=0;d<x.length;++d)i[Ve(d+f)+v]={t:"s",v:x[d]};return i["!ref"]=ke(l),i}function e_(e,t){return Wc(null,e,t)}function qa(e,t,r){if(typeof t=="string"){if(Array.isArray(e)){var a=Ge(t);return e[a.r]||(e[a.r]=[]),e[a.r][a.c]||(e[a.r][a.c]={t:"z"})}return e[t]||(e[t]={t:"z"})}return typeof t!="number"?qa(e,pe(t)):qa(e,pe({r:t,c:r||0}))}function r_(e,t){if(typeof t=="number"){if(t>=0&&e.SheetNames.length>t)return t;throw new Error("Cannot find sheet # "+t)}else if(typeof t=="string"){var r=e.SheetNames.indexOf(t);if(r>-1)return r;throw new Error("Cannot find sheet name |"+t+"|")}else throw new Error("Cannot find sheet |"+t+"|")}function hi(){return{SheetNames:[],Sheets:{}}}function xi(e,t,r,a){var n=1;if(!r)for(;n<=65535&&e.SheetNames.indexOf(r="Sheet"+n)!=-1;++n,r=void 0);if(!r||e.SheetNames.length>=65535)throw new Error("Too many worksheets");if(a&&e.SheetNames.indexOf(r)>=0){var i=r.match(/(^.*?)(\\d+)$/);n=i&&+i[2]||0;var s=i&&i[1]||r;for(++n;n<=65535&&e.SheetNames.indexOf(r=s+n)!=-1;++n);}if(vc(r),e.SheetNames.indexOf(r)>=0)throw new Error("Worksheet with name |"+r+"| already exists!");return e.SheetNames.push(r),e.Sheets[r]=t,r}function t_(e,t,r){e.Workbook||(e.Workbook={}),e.Workbook.Sheets||(e.Workbook.Sheets=[]);var a=r_(e,t);switch(e.Workbook.Sheets[a]||(e.Workbook.Sheets[a]={}),r){case 0:case 1:case 2:break;default:throw new Error("Bad sheet visibility setting "+r)}e.Workbook.Sheets[a].Hidden=r}function a_(e,t){return e.z=t,e}function Hc(e,t,r){return t?(e.l={Target:t},r&&(e.l.Tooltip=r)):delete e.l,e}function n_(e,t,r){return Hc(e,"#"+t,r)}function i_(e,t,r){e.c||(e.c=[]),e.c.push({t,a:r||"SheetJS"})}function s_(e,t,r,a){for(var n=typeof t!="string"?t:De(t),i=typeof t=="string"?t:ke(t),s=n.s.r;s<=n.e.r;++s)for(var f=n.s.c;f<=n.e.c;++f){var c=qa(e,s,f);c.t="n",c.F=i,delete c.v,s==n.s.r&&f==n.s.c&&(c.f=r,a&&(c.D=!0))}return e}var f_={encode_col:Ve,encode_row:$e,encode_cell:pe,encode_range:ke,decode_col:U0,decode_row:M0,split_cell:El,decode_cell:Ge,decode_range:yr,format_cell:lt,sheet_add_aoa:sf,sheet_add_json:Wc,sheet_add_dom:Ac,aoa_to_sheet:_a,json_to_sheet:e_,table_to_sheet:Cc,table_to_book:dg,sheet_to_csv:ui,sheet_to_txt:Uc,sheet_to_json:bn,sheet_to_html:yc,sheet_to_formulae:Qg,sheet_to_row_object_array:bn,sheet_get_cell:qa,book_new:hi,book_append_sheet:xi,book_set_sheet_visibility:t_,cell_set_number_format:a_,cell_set_hyperlink:Hc,cell_set_internal_link:n_,cell_add_comment:i_,sheet_set_array_formula:s_,consts:{SHEET_VISIBLE:0,SHEET_HIDDEN:1,SHEET_VERY_HIDDEN:2}},$n;function c_(e){$n=e}function o_(e,t){var r=$n(),a=t==null?{}:t;if(e==null||e["!ref"]==null)return r.push(null),r;var n=De(e["!ref"]),i=a.FS!==void 0?a.FS:",",s=i.charCodeAt(0),f=a.RS!==void 0?a.RS:\`
\`,c=f.charCodeAt(0),o=new RegExp((i=="|"?"\\\\|":i)+"+$"),l="",h=[];a.dense=Array.isArray(e);for(var x=a.skipHidden&&e["!cols"]||[],d=a.skipHidden&&e["!rows"]||[],v=n.s.c;v<=n.e.c;++v)(x[v]||{}).hidden||(h[v]=Ve(v));var u=n.s.r,m=!1,w=0;return r._read=function(){if(!m)return m=!0,r.push("\\uFEFF");for(;u<=n.e.r;)if(++u,!(d[u-1]||{}).hidden&&(l=Mc(e,n,u-1,h,s,c,i,a),l!=null&&(a.strip&&(l=l.replace(o,"")),l||a.blankrows!==!1)))return r.push((w++?f:"")+l);return r.push(null)},r}function l_(e,t){var r=$n(),a=t||{},n=a.header!=null?a.header:Ec,i=a.footer!=null?a.footer:Sc;r.push(n);var s=yr(e["!ref"]);a.dense=Array.isArray(e),r.push(Fc(e,s,a));var f=s.s.r,c=!1;return r._read=function(){if(f>s.e.r)return c||(c=!0,r.push("</table>"+i)),r.push(null);for(;f<=s.e.r;){r.push(Tc(e,s,f,a)),++f;break}},r}function u_(e,t){var r=$n({objectMode:!0});if(e==null||e["!ref"]==null)return r.push(null),r;var a={t:"n",v:0},n=0,i=1,s=[],f=0,c="",o={s:{r:0,c:0},e:{r:0,c:0}},l=t||{},h=l.range!=null?l.range:e["!ref"];switch(l.header===1?n=1:l.header==="A"?n=2:Array.isArray(l.header)&&(n=3),typeof h){case"string":o=De(h);break;case"number":o=De(e["!ref"]),o.s.r=h;break;default:o=h}n>0&&(i=0);var x=$e(o.s.r),d=[],v=0,u=Array.isArray(e),m=o.s.r,w=0,T={};u&&!e[m]&&(e[m]=[]);var g=l.skipHidden&&e["!cols"]||[],N=l.skipHidden&&e["!rows"]||[];for(w=o.s.c;w<=o.e.c;++w)if(!(g[w]||{}).hidden)switch(d[w]=Ve(w),a=u?e[m][w]:e[d[w]+x],n){case 1:s[w]=w-o.s.c;break;case 2:s[w]=d[w];break;case 3:s[w]=l.header[w-o.s.c];break;default:if(a==null&&(a={w:"__EMPTY",t:"s"}),c=f=lt(a,null,l),v=T[f]||0,!v)T[f]=1;else{do c=f+"_"+v++;while(T[c]);T[f]=v,T[c]=1}s[w]=c}return m=o.s.r+i,r._read=function(){for(;m<=o.e.r;)if(!(N[m-1]||{}).hidden){var L=Bc(e,o,m,d,n,s,u,l);if(++m,L.isempty===!1||(n===1?l.blankrows!==!1:l.blankrows)){r.push(L.row);return}}return r.push(null)},r}var h_={to_json:u_,to_html:l_,to_csv:o_,set_readable:c_},x_=Ma.version;var d_=[["UpdatedAt","ts"],["UpdatedBy","text"]],tt=[["settings","Settings","CONFIG",["Key"],[["Key","text"],["Value","text"],["Note","text"]]],["users","Users","CONFIG",["Username"],[["Username","text"],["PasswordHash","text"],["Salt","text"],["FullName","text"],["Phone","text"],["Role","text"],["BlockScope","text"],["Active","bool"],["LastLogin","ts"]]],["permissions","Permissions","CONFIG",["Permission"],[["Permission","text"],["Label","text"],["ADMIN","bool"],["MANAGER","bool"],["ACCOUNTANT","bool"],["VIEWER","bool"]]],["blocks","Blocks","CONFIG",["BlockID"],[["BlockID","text"],["BlockName","text"],["Address","text"],["Contact1Name","text"],["Contact1Phone","text"],["Contact2Name","text"],["Contact2Phone","text"],["BankName","text"],["BankBin","text"],["BankAccountNo","text"],["BankAccountName","text"],["WaterMode","text"],["Note","text"],["Active","bool"],["DepositDefault","num"],["PayCycle","text"],["PayDay","int"],["ContractTemplate","text"],["OwnerProfile","text"],["DepositRefundDays","int"],["ExtraPersonFee","num"]]],["rooms","Rooms","CONFIG",["RoomID"],[["RoomID","text"],["BlockID","text"],["RoomNo","text"],["Floor","text"],["AreaM2","num"],["MaxPeople","int"],["BaseRent","num"],["DepositDefault","num"],["WifiSSID","text"],["WifiPassword","text"],["Amenities","text"],["Description","text"],["Status","text"],["CoverFileId","text"],["Active","bool"],["PayCycle","text"],["PayDay","int"],["ContractTemplate","text"]]],["fees","Fees","CONFIG",["FeeID"],[["FeeID","text"],["Scope","text"],["ScopeID","text"],["FeeName","text"],["CalcType","text"],["UnitPrice","num"],["Unit","text"],["EffectiveFrom","date"],["Active","bool"],["Free","bool"],["Order","num"]]],["lists","Lists","CONFIG",["ListName","Value"],[["ListName","text"],["Value","text"],["Label","text"],["Order","num"]]],["templates","Templates","CONFIG",["TemplateKey"],[["TemplateKey","text"],["DocId","text"],["Name","text"],["Note","text"]]],["tenants","Tenants","DATA",["TenantID"],[["TenantID","text"],["FullName","text"],["DOB","date"],["Gender","text"],["IdNo","text"],["IdIssueDate","date"],["IdIssuePlace","text"],["PermanentAddress","text"],["Phone","text"],["Zalo","text"],["Job","text"],["VehiclePlate","text"],["EmergencyContact","text"],["Note","text"]]],["contracts","Contracts","DATA",["ContractID"],[["ContractID","text"],["RoomID","text"],["BlockID","text"],["MainTenantID","text"],["DepositDate","date"],["DepositAmount","num"],["StartDate","date"],["EndDate","date"],["MoveOutDate","date"],["RentPrice","num"],["People","int"],["OptionalFees","json"],["Status","text"],["DepositRefund","num"],["DepositRefundDate","date"],["Note","text"],["DepositRefundDays","int"],["ExtraPersonFee","num"],["FeePrices","json"]]],["contract_versions","ContractVersions","DATA",["VersionID"],[["VersionID","text"],["ContractID","text"],["VersionNo","int"],["Type","text"],["SignDate","date"],["EffectiveFrom","date"],["StartDate","date"],["EndDate","date"],["RentPrice","num"],["DepositAmount","num"],["OptionalFees","json"],["FeePrices","json"],["ExtraPersonFee","num"],["DepositRefundDays","int"],["FeesSnapshot","json"],["Note","text"],["DocFileId","text"]]],["contract_members","ContractMembers","DATA",["ContractID","TenantID"],[["ContractID","text"],["TenantID","text"],["Relation","text"],["JoinDate","date"],["LeaveDate","date"]]],["residence","Residence","DATA",["ResID"],[["ResID","text"],["ContractID","text"],["TenantID","text"],["Type","text"],["Status","text"],["SubmitDate","date"],["ApproveDate","date"],["ExpiryDate","date"],["MissingDocs","text"],["Note","text"],["Done","bool"],["DoneBy","text"],["DoneAt","ts"]]],["handover","Handover","DATA",["HandoverID"],[["HandoverID","text"],["ContractID","text"],["Type","text"],["Date","date"],["ElecIndex","num"],["WaterIndex","num"],["Checklist","json"],["Damage","text"],["DeductAmount","num"],["Note","text"]]],["meters","Meters","DATA",["Period","RoomID"],[["Period","text"],["RoomID","text"],["ElecOld","num"],["ElecNew","num"],["WaterOld","num"],["WaterNew","num"],["ReadDate","date"],["Note","text"],["ElecMode","text"],["ElecAmount","num"],["ElecBillFileId","text"],["WaterAmount","num"],["WaterBillFileId","text"]]],["invoices","Invoices","DATA",["InvoiceID"],[["InvoiceID","text"],["Period","text"],["ContractID","text"],["RoomID","text"],["BlockID","text"],["IssueDate","date"],["DueDate","date"],["SubTotal","num"],["Discount","num"],["PrevDebt","num"],["Total","num"],["Paid","num"],["Balance","num"],["Status","text"],["PdfFileId","text"],["Note","text"]]],["invoice_lines","InvoiceLines","DATA",["InvoiceID","LineNo"],[["InvoiceID","text"],["LineNo","int"],["FeeID","text"],["CalcType","text"],["Description","text"],["Qty","num"],["UnitPrice","num"],["Amount","num"]]],["payments","Payments","DATA",["PaymentID"],[["PaymentID","text"],["InvoiceID","text"],["ContractID","text"],["PayDate","date"],["Amount","num"],["Method","text"],["RefNo","text"],["Note","text"]]],["expenses","Expenses","DATA",["ExpenseID"],[["ExpenseID","text"],["Period","text"],["BlockID","text"],["Category","text"],["Amount","num"],["PayDate","date"],["Note","text"]]],["files","Files","DATA",["FileID"],[["FileID","text"],["EntityType","text"],["EntityID","text"],["DocType","text"],["DriveFileId","text"],["FileName","text"],["MimeType","text"],["SizeKB","int"],["R2Key","text"],["ThumbKey","text"],["Width","int"],["Height","int"],["Sha256","text"],["Status","text"]]],["intake","Intake","DATA",["IntakeID"],[["IntakeID","text"],["Token","text"],["RoomID","text"],["BlockID","text"],["Label","text"],["Status","text"],["ExpiresAt","ts"],["CreatedBy","text"],["SubmittedAt","ts"],["FullName","text"],["Phone","text"],["Data","json"],["TenantID","text"],["ReviewedBy","text"],["ReviewedAt","ts"],["Note","text"]]],["audit_log","AuditLog","DATA",null,[["Time","ts"],["User","text"],["Action","text"],["Entity","text"],["EntityID","text"],["Detail","json"]]]].map(function([e,t,r,a,n]){let i=e==="audit_log"?n:n.concat(d_);return{table:e,sheet:t,book:r,pk:a,cols:i.map(([s,f])=>({name:s,type:f,col:v_(s)}))}});function v_(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g,"$1_$2").replace(/([a-z])([0-9])(?=[A-Z]|$)/g,"$1$2").toLowerCase()}var Vc={F:["files","FileID",6],T:["tenants","TenantID",5],HD:["contracts","ContractID",5],BG:["handover","HandoverID",5],TT:["residence","ResID",5],PT:["payments","PaymentID",5],CP:["expenses","ExpenseID",5],DK:["intake","IntakeID",5],FEE:["fees","FeeID",3],HDM:["templates","TemplateKey",2]},F_=Object.fromEntries(tt.map(e=>[e.table,e])),y_=Object.fromEntries(tt.map(e=>[e.sheet,e]));var Xc=void 0||Tt,m_=new Set(["Phone","Contact1Phone","Contact2Phone","Zalo"]),cn=(e,t=2)=>String(e).padStart(t,"0");function p_(e){let t=Xc.SSF.parse_date_code(e);return t?{y:t.y,m:t.m,d:t.d,H:t.H,M:t.M,S:Math.round(t.S)}:null}function g_(e){let t=e.match(/^(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})(?:[ T](\\d{1,2}):(\\d{2})(?::(\\d{2}))?)?$/);return t?{y:+t[3],m:+t[2],d:+t[1],H:+(t[4]||0),M:+(t[5]||0),S:+(t[6]||0)}:(t=e.match(/^(\\d{4})-(\\d{1,2})-(\\d{1,2})(?:[ T](\\d{1,2}):(\\d{2})(?::(\\d{2}))?)?/),t?{y:+t[1],m:+t[2],d:+t[3],H:+(t[4]||0),M:+(t[5]||0),S:+(t[6]||0)}:null)}function __(e){return e&&e.y>1900&&e.y<2200&&e.m>=1&&e.m<=12&&e.d>=1&&e.d<=31}function w_(e,t,r){if(t==null||t==="")return{value:e==="bool"?!1:null};switch(e){case"text":{let a=typeof t=="number"?String(t):String(t).trim();return m_.has(r)&&/^[1-9]\\d{8}$/.test(a)&&(a="0"+a),{value:a===""?null:a}}case"json":return{value:String(t)};case"bool":{if(typeof t=="boolean")return{value:t};let a=String(t).trim().toLowerCase();return{value:a==="true"||a==="1"||a==="x"||a==="c\\xF3"}}case"int":case"num":{let a;if(typeof t=="number")a=t;else{let n=String(t).trim().replace(/\\s|\u0111|\u20AB|vn\u0111/gi,""),i=/^-?\\d{1,3}([.,]\\d{3})+$/.test(n)?n.replace(/[.,]/g,""):n.replace(",",".");a=Number(i)}return isFinite(a)?{value:e==="int"?Math.round(a):a}:{value:null,warn:'kh\\xF4ng ph\\u1EA3i s\\u1ED1: "'+t+'"'}}case"date":case"ts":{let a=null;if(typeof t=="number"?a=p_(t):t instanceof Date?a={y:t.getFullYear(),m:t.getMonth()+1,d:t.getDate(),H:t.getHours(),M:t.getMinutes(),S:t.getSeconds()}:a=g_(String(t).trim()),!__(a))return{value:null,warn:'kh\\xF4ng ph\\u1EA3i ng\\xE0y: "'+t+'"'};let n=a.y+"-"+cn(a.m)+"-"+cn(a.d);return{value:e==="date"?n:n+" "+cn(a.H)+":"+cn(a.M)+":"+cn(a.S)+"+07"}}default:throw new Error("Ki\\u1EC3u kh\\xF4ng h\\u1ED7 tr\\u1EE3: "+e)}}function Gc(e){let t={},r=[];for(let n of tt){let i=e[n.book],s=i&&i.Sheets[n.sheet];if(t[n.table]=[],!s){r.push(\`[\${n.book}/\${n.sheet}] kh\\xF4ng c\\xF3 tab n\\xE0y, b\\u1ECF qua.\`);continue}let f=Xc.utils.sheet_to_json(s,{header:1,raw:!0,defval:""}),c=(f.shift()||[]).map(d=>String(d).trim()),o=new Set(n.cols.map(d=>d.name));c.filter(d=>d&&!o.has(d)).forEach(d=>r.push(\`[\${n.sheet}] c\\u1ED9t "\${d}" kh\\xF4ng c\\xF3 trong schema, b\\u1ECF qua.\`));let l=Object.fromEntries(c.map((d,v)=>[d,v])),h=n.cols[0].name,x=new Set;f.forEach((d,v)=>{let u=v+2;if(d[l[h]]===""||d[l[h]]===void 0)return;let m={};for(let w of n.cols){let T=l[w.name]===void 0?"":d[l[w.name]],{value:g,warn:N}=w_(w.type,T,w.name);N&&r.push(\`[\${n.sheet} d\\xF2ng \${u}] \${w.name}: \${N}\`),m[w.col]=g}if(n.pk){let w=n.pk.map(T=>m[n.cols.find(g=>g.name===T).col]).join("|");if(x.has(w)){r.push(\`[\${n.sheet} d\\xF2ng \${u}] tr\\xF9ng kho\\xE1 \${w}, b\\u1ECF d\\xF2ng n\\xE0y.\`);return}x.add(w)}t[n.table].push(m)})}let a=Object.fromEntries(Object.entries(t).map(([n,i])=>[n,i.length]));return{tables:t,warnings:r,counts:a}}function zc(e){let t=(a,n)=>a.reduce((i,s)=>i+(Number(s[n])||0),0),r=e.invoices||[];return{invoices_total:t(r,"total"),invoices_paid:t(r,"paid"),invoices_balance:t(r,"balance"),payments_amount:t(e.payments||[],"amount"),expenses_amount:t(e.expenses||[],"amount"),contracts_active:(e.contracts||[]).filter(a=>a.status==="DANG_THUE").length,rooms_active:(e.rooms||[]).filter(a=>a.active).length}}function $c(e,t){let r={};for(let[a,[n,i]]of Object.entries(t)){let f=tt.find(o=>o.table===n).cols.find(o=>o.name===i).col,c=new RegExp("^"+a+"(\\\\d+)$");r[a]=(e[n]||[]).reduce((o,l)=>{let h=String(l[f]||"").match(c);return h?Math.max(o,Number(h[1])):o},0)}return r}var k_=void 0||Tt,di=200,Ar=e=>document.getElementById(e),on=e=>Number(e||0).toLocaleString("vi-VN"),jn=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),qr=null;function jc(e){return e.arrayBuffer().then(t=>k_.read(new Uint8Array(t),{cellDates:!1}))}function Jr(e,t){Ar("msg").className="msg "+(t||""),Ar("msg").innerHTML=e}async function T_(){let e=Ar("f-config").files[0],t=Ar("f-data").files[0];if(!e||!t)return Jr("Ch\\u1ECDn \\u0111\\u1EE7 2 file: CONFIG v\\xE0 DATA.","err");Jr("\\u0110ang \\u0111\\u1ECDc file\\u2026");try{let[n,i]=await Promise.all([jc(e),jc(t)]);if(!n.Sheets.Users||!i.Sheets.Tenants)return Jr("File kh\\xF4ng \\u0111\\xFAng: file CONFIG ph\\u1EA3i c\\xF3 tab Users, file DATA ph\\u1EA3i c\\xF3 tab Tenants. C\\xF3 th\\u1EC3 b\\u1EA1n ch\\u1ECDn nh\\u1EA7m 2 file cho nhau.","err");qr=Gc({CONFIG:n,DATA:i})}catch(n){return Jr("Kh\\xF4ng \\u0111\\u1ECDc \\u0111\\u01B0\\u1EE3c file: "+jn(n.message),"err")}let r=zc(qr.tables),a="<h3>S\\u1ED1 d\\xF2ng s\\u1EBD n\\u1EA1p</h3><table><tr><th>B\\u1EA3ng</th><th>S\\u1ED1 d\\xF2ng</th><th>Trong Neon sau khi n\\u1EA1p</th></tr>"+tt.map(n=>\`<tr><td>\${n.sheet}</td><td>\${on(qr.counts[n.table])}</td><td id="n-\${n.table}">\\u2013</td></tr>\`).join("")+"</table>";a+="<h3>S\\u1ED1 \\u0111\\u1ED1i chi\\u1EBFu (so v\\u1EDBi m\\xE0n B\\xE1o c\\xE1o c\\u1EE7a app c\\u0169)</h3><table>"+[["T\\u1ED5ng ti\\u1EC1n ho\\xE1 \\u0111\\u01A1n",r.invoices_total],["\\u0110\\xE3 thu theo ho\\xE1 \\u0111\\u01A1n",r.invoices_paid],["C\\xF2n n\\u1EE3",r.invoices_balance],["T\\u1ED5ng phi\\u1EBFu thu",r.payments_amount],["T\\u1ED5ng chi ph\\xED",r.expenses_amount],["H\\u1EE3p \\u0111\\u1ED3ng \\u0111ang thu\\xEA",r.contracts_active],["Ph\\xF2ng \\u0111ang d\\xF9ng",r.rooms_active]].map(([n,i])=>\`<tr><td>\${n}</td><td>\${on(i)}</td></tr>\`).join("")+"</table>",qr.warnings.length&&(a+=\`<h3>C\\u1EA3nh b\\xE1o (\${qr.warnings.length})</h3><p class="hint">D\\xF2ng c\\xF3 c\\u1EA3nh b\\xE1o v\\u1EABn \\u0111\\u01B0\\u1EE3c n\\u1EA1p, \\xF4 l\\u1ED7i \\u0111\\u1EC3 tr\\u1ED1ng. N\\xEAn s\\u1EEDa tr\\xEAn Sheets r\\u1ED3i ch\\u1EA1y l\\u1EA1i.</p><ul class="warn">\`+qr.warnings.slice(0,300).map(n=>"<li>"+jn(n)+"</li>").join("")+"</ul>"),Ar("result").innerHTML=a,Ar("step2").hidden=!1,Jr("\\u0110\\xE3 \\u0111\\u1ECDc xong. Ki\\u1EC3m tra s\\u1ED1 li\\u1EC7u b\\xEAn d\\u01B0\\u1EDBi r\\u1ED3i b\\u1EA5m N\\u1EA1p v\\xE0o Neon.","ok")}async function vi(e){let t=await fetch("/admin/import",{method:"POST",headers:{"Content-Type":"application/json","X-Import-Secret":Ar("secret").value.trim()},body:JSON.stringify(e)}),r=await t.json().catch(()=>({ok:!1,error:"M\\xE1y ch\\u1EE7 tr\\u1EA3 l\\u1ED7i "+t.status}));if(!r.ok&&e.step!=="finish")throw new Error(r.error||"L\\u1ED7i "+t.status);return r}async function E_(){if(!qr)return;if(!Ar("secret").value.trim())return Jr("Nh\\u1EADp m\\xE3 nh\\u1EADp d\\u1EEF li\\u1EC7u (IMPORT_SECRET).","err");if(!Ar("agree").checked)return Jr("Tick \\xF4 x\\xE1c nh\\u1EADn tr\\u01B0\\u1EDBc khi n\\u1EA1p.","err");Ar("btn-apply").disabled=!0;let e=tt.reduce((a,n)=>a+qr.counts[n.table],0),t=0,r=Ar("bar");try{Jr("\\u0110ang t\\u1EA1o b\\u1EA3ng v\\xE0 xo\\xE1 d\\u1EEF li\\u1EC7u c\\u0169 trong Neon\\u2026"),await vi({step:"begin"});for(let n of tt){let i=qr.tables[n.table];for(let s=0;s<i.length;s+=di)await vi({step:"rows",table:n.table,rows:i.slice(s,s+di)}),t+=Math.min(di,i.length-s),r.style.width=Math.round(t/Math.max(e,1)*100)+"%",Jr(\`\\u0110ang n\\u1EA1p \${n.sheet}\\u2026 (\${on(t)}/\${on(e)} d\\xF2ng)\`)}let a=await vi({step:"finish",seq:$c(qr.tables,Vc),counts:qr.counts});for(let n of tt){let i=Ar("n-"+n.table),s=a.counts[n.table]===qr.counts[n.table];i.textContent=on(a.counts[n.table])+(s?" \\u2713":" \\u2717"),i.className=s?"good":"bad"}r.style.width="100%",a.ok?Jr("Xong. S\\u1ED1 d\\xF2ng trong Neon kh\\u1EDBp \\u1EDF c\\u1EA3 "+tt.length+" b\\u1EA3ng.","ok"):Jr("\\u0110\\xE3 n\\u1EA1p nh\\u01B0ng c\\xF3 b\\u1EA3ng l\\u1EC7ch s\\u1ED1 d\\xF2ng: "+jn(a.mismatch.join(", "))+". G\\u1EEDi \\u1EA3nh m\\xE0n h\\xECnh n\\xE0y cho Claude.","err")}catch(a){Jr("L\\u1ED7i: "+jn(a.message)+". D\\u1EEF li\\u1EC7u trong Neon c\\xF3 th\\u1EC3 ch\\u01B0a \\u0111\\u1EE7, h\\xE3y b\\u1EA5m N\\u1EA1p l\\u1EA1i.","err")}finally{Ar("btn-apply").disabled=!1}}Ar("btn-check").addEventListener("click",T_);Ar("btn-apply").addEventListener("click",E_);})();
<\/script></body></html>`;

// worker/src/importer.js
var MAX_ROWS = 500;
var q2 = /* @__PURE__ */ __name((s) => '"' + s + '"', "q");
function sameSecret(a2, b3) {
  a2 = String(a2 || "");
  b3 = String(b3 || "");
  if (!a2 || !b3 || a2.length !== b3.length)
    return false;
  let r = 0;
  for (let i = 0; i < a2.length; i++)
    r |= a2.charCodeAt(i) ^ b3.charCodeAt(i);
  return r === 0;
}
__name(sameSecret, "sameSecret");
function importPage(env) {
  if (!env.IMPORT_SECRET) {
    return new Response("Trang nh\u1EADp d\u1EEF li\u1EC7u \u0111ang t\u1EAFt (ch\u01B0a \u0111\u1EB7t IMPORT_SECRET).", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
  return new Response(IMPORT_PAGE, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Frame-Options": "DENY", "Referrer-Policy": "no-referrer" }
  });
}
__name(importPage, "importPage");
async function handleImport(q_, env, req) {
  if (!env.IMPORT_SECRET)
    return { status: 404, body: { ok: false, error: "Trang nh\u1EADp d\u1EEF li\u1EC7u \u0111ang t\u1EAFt." } };
  if (!sameSecret(req.headers.get("X-Import-Secret"), env.IMPORT_SECRET)) {
    return { status: 403, body: { ok: false, error: "M\xE3 nh\u1EADp d\u1EEF li\u1EC7u kh\xF4ng \u0111\xFAng." } };
  }
  const body = await req.json();
  switch (body.step) {
    case "begin": {
      for (const s of splitDdl(schemaSql()))
        await q_(s);
      await q_("TRUNCATE " + TABLES.map((t) => q2(t.table)).join(", ") + " RESTART IDENTITY");
      await q_('DELETE FROM "login_fails"');
      await q_('DELETE FROM "revoked_sessions"');
      return { status: 200, body: { ok: true } };
    }
    case "rows": {
      const t = byTable[body.table];
      if (!t)
        return { status: 400, body: { ok: false, error: "B\u1EA3ng kh\xF4ng h\u1EE3p l\u1EC7: " + body.table } };
      const rows = Array.isArray(body.rows) ? body.rows : [];
      if (rows.length > MAX_ROWS)
        return { status: 400, body: { ok: false, error: "T\u1ED1i \u0111a " + MAX_ROWS + " d\xF2ng m\u1ED7i l\xF4." } };
      if (!rows.length)
        return { status: 200, body: { ok: true, inserted: 0 } };
      const cols = t.cols.map((c) => c.col);
      const params = [];
      const tuples = rows.map((r) => "(" + t.cols.map((c) => {
        let v2 = r[c.col];
        if (v2 === void 0)
          v2 = c.type === "bool" ? false : null;
        params.push(v2);
        return "$" + params.length;
      }).join(", ") + ")");
      await q_(`INSERT INTO ${q2(t.table)} (${cols.map(q2).join(", ")}) VALUES ${tuples.join(", ")}`, params);
      return { status: 200, body: { ok: true, inserted: rows.length } };
    }
    case "finish": {
      for (const [prefix, n] of Object.entries(body.seq || {})) {
        await q_('UPDATE "id_seq" SET "last" = $1 WHERE "prefix" = $2', [Number(n) || 0, prefix]);
      }
      const counts = {};
      const cnt = (await q_("SELECT " + TABLES.map((t, i) => `(SELECT count(*)::int FROM ${q2(t.table)}) AS c${i}`).join(", ")))[0];
      TABLES.forEach((t, i) => {
        counts[t.table] = cnt["c" + i];
      });
      const sums = (await q_(`SELECT
          (SELECT coalesce(sum("total"), 0) FROM "invoices")::float8 AS invoices_total,
          (SELECT coalesce(sum("paid"), 0) FROM "invoices")::float8 AS invoices_paid,
          (SELECT coalesce(sum("balance"), 0) FROM "invoices")::float8 AS invoices_balance,
          (SELECT coalesce(sum("amount"), 0) FROM "payments")::float8 AS payments_amount,
          (SELECT coalesce(sum("amount"), 0) FROM "expenses")::float8 AS expenses_amount,
          (SELECT count(*) FROM "contracts" WHERE "status" = 'DANG_THUE')::int AS contracts_active,
          (SELECT count(*) FROM "rooms" WHERE "active")::int AS rooms_active`))[0];
      const expected = body.counts || {};
      const mismatch = Object.keys(expected).filter((k) => expected[k] !== counts[k]);
      return { status: 200, body: { ok: mismatch.length === 0, counts, sums, mismatch, error: mismatch.length ? "S\u1ED1 d\xF2ng kh\xF4ng kh\u1EDBp: " + mismatch.join(", ") : void 0 } };
    }
    default:
      return { status: 400, body: { ok: false, error: "B\u01B0\u1EDBc kh\xF4ng h\u1EE3p l\u1EC7." } };
  }
}
__name(handleImport, "handleImport");

// worker/src/index.js
async function boot(q3, env, user, withAlerts) {
  const b3 = await bootstrap(q3, env, user);
  if (withAlerts) {
    try {
      b3.alerts = await alerts(q3, user, {});
    } catch (e) {
      console.warn("alerts", e);
      b3.alerts = null;
    }
  }
  return b3;
}
__name(boot, "boot");
var ROUTES = {
  "auth.me": { fn: async (c) => ({ username: c.user.username, fullName: c.user.fullName, role: c.user.role, scope: c.user.scope, perms: c.user.perms }) },
  "auth.logout": { fn: async (c) => {
    await logout(c.q, c.user);
    return true;
  } },
  "auth.changePassword": { fn: (c, p) => changePassword(c.q, c.user, p) },
  "bootstrap": { fn: (c, p) => boot(c.q, c.env, c.user, p.withAlerts) },
  "dashboard.alerts": { fn: (c, p) => alerts(c.q, c.user, p) },
  // B2.1 cấu hình, dãy, phòng, bảng giá, người dùng
  "settings.save": { perm: "CONFIG_EDIT", fn: (c, p) => saveSettings(c.q, c.user, p) },
  "config.reload": { perm: "CONFIG_EDIT", fn: async (c) => {
    const g = await getConfig(c.q);
    return { blocks: g.Blocks.length, rooms: g.Rooms.length };
  } },
  "blocks.save": { perm: "CONFIG_EDIT", fn: (c, p) => saveBlock(c.q, c.user, p) },
  "rooms.save": { perm: "ROOM_EDIT", fn: (c, p) => saveRoom(c.q, c.user, p) },
  "fees.save": { perm: "CONFIG_EDIT", fn: (c, p) => saveFee(c.q, c.user, p) },
  "fees.delete": { perm: "CONFIG_EDIT", fn: (c, p) => deleteFee(c.q, c.user, p) },
  "users.list": { perm: "USER_EDIT", fn: (c) => listUsers(c.q) },
  "users.unlock": { perm: "USER_EDIT", fn: (c, p) => unlockUser(c.q, c.user, p) },
  "users.save": { perm: "USER_EDIT", fn: (c, p) => saveUser(c.q, c.user, p) },
  "perms.save": { perm: "USER_EDIT", fn: (c, p) => savePermissions(c.q, c.user, p) },
  "files.presign": { fn: (c, p) => presign(c.q, c.env, c.user, p) },
  "files.complete": { fn: (c, p) => complete(c.q, c.env, c.user, p) },
  "files.list": { fn: (c, p) => list(c.q, c.env, c.user, p) },
  "files.url": { fn: (c, p) => url(c.q, c.env, c.user, p) },
  "files.thumbs": { fn: (c, p) => thumbs(c.q, c.env, c.user, p) },
  "files.delete": { fn: (c, p) => remove(c.q, c.user, p) },
  // B2.2 khách thuê, hợp đồng, người ở cùng, tạm trú, gia hạn, đăng ký qua link
  "p2.data": { fn: (c) => phase2Data(c.q, c.user) },
  "templates.data": { fn: (c) => templatesData(c.q, c.env) },
  "tenants.save": { perm: "TENANT_EDIT", fn: (c, p) => saveTenant(c.q, c.user, p) },
  "contracts.create": { perm: "TENANT_EDIT", fn: (c, p) => createContract(c.q, c.user, p) },
  "contracts.update": { perm: "TENANT_EDIT", fn: (c, p) => updateContract(c.q, c.user, p) },
  "contracts.amend": { perm: "TENANT_EDIT", fn: (c, p) => amendContract(c.q, c.user, p) },
  "contracts.checkin": { perm: "TENANT_EDIT", fn: (c, p) => checkinContract(c.q, c.user, p) },
  "contracts.checkout": { perm: "TENANT_EDIT", fn: (c, p) => checkoutContract(c.q, c.user, p) },
  "contracts.cancel": { perm: "TENANT_EDIT", fn: (c, p) => cancelContract(c.q, c.user, p) },
  "members.add": { perm: "TENANT_EDIT", fn: (c, p) => addMember(c.q, c.user, p) },
  "members.leave": { perm: "TENANT_EDIT", fn: (c, p) => leaveMember(c.q, c.user, p) },
  "residence.save": { perm: "RESIDENCE_EDIT", fn: (c, p) => saveResidence(c.q, c.user, p) },
  "intake.list": { perm: "TENANT_EDIT", fn: async (c) => {
    await sweepIntake(c.q, c.user);
    return intakeList(c.q, c.user);
  } },
  "intake.create": { perm: "TENANT_EDIT", fn: (c, p) => createIntake(c.q, c.user, p) },
  "intake.lock": { perm: "TENANT_EDIT", fn: (c, p) => lockIntake(c.q, c.user, p) },
  "intake.reject": { perm: "TENANT_EDIT", fn: (c, p) => rejectIntake(c.q, c.user, p) },
  "intake.approve": { perm: "TENANT_EDIT", fn: (c, p) => approveIntake(c.q, c.user, p) },
  // B2.3 điện nước, hoá đơn, thu tiền
  "meters.sheet": { perm: "METER_EDIT", fn: (c, p) => meterSheet(c.q, c.user, p) },
  "meters.save": { perm: "METER_EDIT", fn: (c, p) => saveMeters(c.q, c.user, p) },
  "invoices.list": { perm: "INVOICE_EDIT", fn: (c, p) => invoiceList(c.q, c.user, p) },
  "invoices.generate": { perm: "INVOICE_EDIT", fn: (c, p) => generateInvoices(c.q, c.user, p) },
  "invoices.update": { perm: "INVOICE_EDIT", fn: (c, p) => updateInvoice(c.q, c.user, p) },
  "invoices.issue": { perm: "INVOICE_EDIT", fn: (c, p) => issueInvoices(c.q, c.user, p) },
  "invoices.deleteDraft": { perm: "INVOICE_EDIT", fn: (c, p) => deleteDraft(c.q, c.user, p) },
  "invoices.cancel": { perm: "INVOICE_EDIT", fn: (c, p) => cancelInvoice(c.q, c.user, p) },
  "payments.add": { perm: "INVOICE_EDIT", fn: (c, p) => addPayment(c.q, c.user, p) },
  "payments.delete": { perm: "INVOICE_EDIT", fn: (c, p) => deletePayment(c.q, c.user, p) },
  // B2.4 chi phí, báo cáo năm
  "expenses.list": { fn: (c, p) => expenseList(c.q, c.user, p) },
  "expenses.save": { perm: "EXPENSE_ADD", fn: (c, p) => saveExpense(c.q, c.user, p) },
  "expenses.delete": { perm: "EXPENSE_DELETE", fn: (c, p) => deleteExpense(c.q, c.user, p) },
  "reports.year": { perm: "REPORT_VIEW", fn: (c, p) => reportYear(c.q, c.user, p) },
  "reports.pdf": { perm: "REPORT_VIEW", fn: (c, p) => reportPdf(c.q, c.user, p) },
  "invoices.pdf": { perm: "INVOICE_EDIT", fn: (c, p) => invoicePdf(c.q, c.env, c.user, p, c.origin) },
  "invoice.demoPdf": { perm: "INVOICE_EDIT", fn: (c, p) => demoInvoicePdf(c.q, c.env, c.user, p) },
  // B2.6 in hợp đồng từ mẫu Word (.docx), mẫu hợp đồng
  "templates.save": { perm: "CONFIG_EDIT", fn: (c, p) => saveTemplate(c.q, c.env, c.user, p) },
  "templates.delete": { perm: "CONFIG_EDIT", fn: (c, p) => deleteTemplate(c.q, c.env, c.user, p) },
  "contracts.export": { perm: "TENANT_VIEW", fn: (c, p) => exportContract(c.q, c.env, c.user, p) },
  "contracts.photosPdf": { perm: "TENANT_VIEW", fn: (c, p) => handoverPhotosPdf(c.q, c.env, c.user, p) },
  "idDocs.preview": { perm: "CONFIG_EDIT", fn: async (c, p) => purgePreview(c.q, (await getConfig(c.q)).settings, p) }
};
function corsHeaders(env, req) {
  const allowed = String(env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  const origin = req.headers.get("Origin") || "";
  const h2 = { "Vary": "Origin" };
  if (origin && allowed.includes(origin)) {
    h2["Access-Control-Allow-Origin"] = origin;
    h2["Access-Control-Allow-Methods"] = "POST, GET, OPTIONS";
    h2["Access-Control-Allow-Headers"] = "Content-Type";
    h2["Access-Control-Max-Age"] = "86400";
  }
  return h2;
}
__name(corsHeaders, "corsHeaders");
var json = /* @__PURE__ */ __name((body, status, extra) => new Response(JSON.stringify(body), {
  status: status || 200,
  headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, extra)
}), "json");
async function handleApi(env, body, origin, q0) {
  const q3 = q0 || db(env);
  try {
    return await runApi(env, body, origin, q3);
  } finally {
    if (!q0)
      await q3.end();
  }
}
__name(handleApi, "handleApi");
async function runApi(env, body, origin, q3) {
  const action = String(body.action || "");
  const payload = body.payload || {};
  if (action === "auth.login") {
    const r = await login(q3, env, payload.username, payload.password);
    if (payload.withBoot) {
      try {
        r.boot = await boot(q3, env, await requireAuth(q3, env, r.token), true);
      } catch (e) {
      }
    }
    return Object.assign(r, { version: APP_VERSION });
  }
  const pub = PUBLIC_ROUTES[action];
  if (pub)
    return pub(q3, env, payload);
  const route = ROUTES[action];
  if (!route)
    throw new AppError("Kh\xF4ng r\xF5 thao t\xE1c: " + action);
  const user = await requireAuth(q3, env, body.token);
  if (route.perm && !user.perms[route.perm])
    throw new AppError("B\u1EA1n kh\xF4ng c\xF3 quy\u1EC1n th\u1EF1c hi\u1EC7n thao t\xE1c n\xE0y (" + route.perm + ").");
  return route.fn({ q: q3, env, user, origin: origin || "" }, payload);
}
__name(runApi, "runApi");
var src_default = {
  async fetch(req, env, ctx) {
    const wait = /* @__PURE__ */ __name((p) => ctx && ctx.waitUntil ? ctx.waitUntil(p) : p, "wait");
    const url2 = new URL(req.url);
    const cors = corsHeaders(env, req);
    if (req.method === "OPTIONS")
      return new Response(null, { status: 204, headers: cors });
    if (req.method === "GET" && url2.pathname === "/health") {
      const need = ["DATABASE_URL", "JWT_SECRET", "R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY"];
      const missing = need.filter((k) => !env[k]);
      let dbOk = false;
      const q3 = db(env);
      try {
        await q3("SELECT 1");
        dbOk = true;
      } catch (e) {
      } finally {
        wait(q3.end());
      }
      return json({ version: APP_VERSION, missingSecrets: missing, database: dbOk, bucket: !!env.FILES, importEnabled: !!env.IMPORT_SECRET }, 200, cors);
    }
    if (url2.pathname === "/admin/import") {
      if (req.method === "GET")
        return importPage(env);
      if (req.method === "POST") {
        try {
          const q3 = db(env);
          try {
            const r = await handleImport(q3, env, req);
            return json(r.body, r.status);
          } finally {
            wait(q3.end());
          }
        } catch (e) {
          console.error("import", e);
          return json({ ok: false, error: e.message }, 500);
        }
      }
    }
    const hd = /^\/hd\/([^/]+)\/([\w-]+)$/.exec(url2.pathname);
    if (req.method === "GET" && hd) {
      const q3 = db(env);
      try {
        return await publicInvoicePage(q3, env, decodeURIComponent(hd[1]), hd[2]);
      } finally {
        wait(q3.end());
      }
    }
    if (req.method === "POST" && url2.pathname === "/api") {
      let body;
      try {
        body = JSON.parse(await req.text());
      } catch (e) {
        return json({ ok: false, error: "D\u1EEF li\u1EC7u g\u1EEDi l\xEAn kh\xF4ng h\u1EE3p l\u1EC7." }, 400, cors);
      }
      try {
        const q3 = db(env);
        try {
          return json({ ok: true, data: await handleApi(env, body, url2.origin, q3) }, 200, cors);
        } finally {
          wait(q3.end());
        }
      } catch (e) {
        if (!(e instanceof AppError))
          console.error(body.action, e);
        return json({ ok: false, error: e instanceof AppError ? e.message : "L\u1ED7i h\u1EC7 th\u1ED1ng: " + e.message, code: e.code }, 200, cors);
      }
    }
    return json({ ok: false, error: "Kh\xF4ng t\xECm th\u1EA5y." }, 404, cors);
  },
  async scheduled(_event, env, ctx) {
    const q3 = db(env);
    ctx.waitUntil((async () => {
      try {
        await sweepIntake(q3, { username: "tu-dong" });
        const r = await cleanup(q3, env);
        const pr = await purgeIdDocs(q3, env, (await getConfig(q3)).settings);
        if (pr.ran)
          console.log("purge", JSON.stringify(pr));
        return r;
      } finally {
        await q3.end();
      }
    })());
  }
};
export {
  APP_VERSION,
  src_default as default,
  handleApi
};
/*! Bundled license information:

@neondatabase/serverless/index.mjs:
  (*! Bundled license information:
  
  ieee754/index.js:
    (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)
  
  buffer/index.js:
    (*!
     * The buffer module from node.js, for the browser.
     *
     * @author   Feross Aboukhadijeh <https://feross.org>
     * @license  MIT
     *)
  *)

aws4fetch/dist/aws4fetch.esm.mjs:
  (**
   * @license MIT <https://opensource.org/licenses/MIT>
   * @copyright Michael Hart 2024
   *)
*/
