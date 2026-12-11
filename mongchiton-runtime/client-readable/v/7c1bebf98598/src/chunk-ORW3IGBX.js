var y = 33.333333333333336,
  z = 0.15,
  Y = 0.02,
  q = 0.5,
  $ = 2,
  H = 0.5,
  k = 1.5,
  W = 0.4,
  K =
    "#version 300 es\nprecision highp float;\nlayout(location=0) in vec2  a_xy;\nlayout(location=1) in vec2  a_uv;\nlayout(location=2) in vec4  a_color;\nlayout(location=3) in float a_tex;\nuniform vec2 u_scale;\nflat out int  v_texIdx;\nflat out int  v_sharp;\nout      vec2 v_uv;\nout      vec4 v_color;\nvoid main() {\ngl_Position = vec4(a_xy.x * u_scale.x - 1.0, 1.0 - a_xy.y * u_scale.y, 0.0, 1.0);\nv_uv    = a_uv;\nint t = int(a_tex + 0.5);\nv_texIdx = t >= 32 ? t - 32 : t;\nv_sharp  = t >= 32 ? 0 : 1;\nv_color = a_color;\n}\n";
function Q(c) {
  let d = "",
    f = "";
  for (let g = 0; g < c; g++) {
    let h = g === 0 ? "    if" : "    else if";
    ((d += h + " (v_texIdx == " + g + ") s = texture(u_tex[" + g + "], uv);\n"),
      (f += "    " + h + " (v_texIdx == " + g + ") sz = textureSize(u_tex[" + g + "], 0);\n"));
  }
  return (
    "#version 300 es\nprecision highp float;\nuniform sampler2D u_tex[" +
    c +
    "];\nflat in int  v_texIdx;\nflat in int  v_sharp;\nin      vec2 v_uv;\nin      vec4 v_color;\nout vec4 fragColor;\nvoid main() {\nvec2 uv = v_uv;\nvec2 duv = fwidth(v_uv);\nif (v_sharp == 1) {\nivec2 sz = ivec2(1);\n" +
    f +
    "        vec2 size = vec2(sz);\nvec2 texel = uv * size;\nvec2 k = 1.0 / max(duv * size, vec2(1e-6));\nvec2 r = max(vec2(0.5) - 0.5 / k, vec2(0.0));\nvec2 base = floor(texel);\nvec2 c = texel - base - 0.5;\nuv = (base + (c - clamp(c, -r, r)) * k + 0.5) / size;\n}\nvec4 s = vec4(0.0);\n" +
    d +
    "\nfragColor = vec4(s.rgb * v_color.rgb, s.a * v_color.a);\n}\n"
  );
}
function O(c, d, f) {
  let g = c.createShader(d);
  if ((c.shaderSource(g, f), c.compileShader(g), !c.getShaderParameter(g, c.COMPILE_STATUS))) {
    let h = c.getShaderInfoLog(g);
    throw (c.deleteShader(g), new Error("Shader compile lỗi: " + h));
  }
  return g;
}
function j(c, d, f) {
  let g = c.createProgram();
  if (
    (c.attachShader(g, d),
    c.attachShader(g, f),
    c.linkProgram(g),
    c.deleteShader(d),
    c.deleteShader(f),
    !c.getProgramParameter(g, c.LINK_STATUS))
  ) {
    let h = c.getProgramInfoLog(g);
    throw (c.deleteProgram(g), new Error("Shader link lỗi: " + h));
  }
  return g;
}
var G = class {
  constructor(c) {
    this._canvas = c;
    let d = c.getContext("webgl2", {
      alpha: !1,
      antialias: !1,
      depth: !1,
      stencil: !1,
      premultipliedAlpha: !0,
      powerPreference: "high-performance",
    });
    if (!d) throw new Error("Trình duyệt không hỗ trợ WebGL2");
    ((this._gl = d),
      (this.width = 0),
      (this.height = 0),
      (this.dpr = 1),
      (this.zoom = 1),
      (this.pixelFit = !1),
      (this.legacyScale = !1),
      (this.maxDpr = 2),
      (this.touchNative = !1),
      (this.bgDpr = 1 / 0),
      (this.viewScale = 1),
      (this.touchScale = 1),
      (this._sized = null),
      (this.minFrameMs = 0),
      (this.autoFrameMs = 0),
      (this.stats = { drawCalls: 0, sprites: 0, textures: 0, textureBytes: 0 }),
      (this._camX = 0),
      (this._camY = 0));
    let f = Math.min(d.getParameter(d.MAX_TEXTURE_IMAGE_UNITS), 16);
    ((this._maxSlots = f),
      (this._numSamplers = f),
      (this._prog = null),
      (this._uScale = null),
      this._buildProgram(),
      (this._vertBuf = new ArrayBuffer(32768 * 24)),
      (this._vert32 = new Float32Array(this._vertBuf)),
      (this._vert8 = new Uint8Array(this._vertBuf)),
      (this._quadCount = 0),
      (this._curBlend = 0),
      (this._texSlots = []),
      (this._gen = 0),
      this._initBuffers(),
      (this._lostCbs = []),
      (this._restoredCbs = []),
      c.addEventListener("webglcontextlost", (g) => {
        g.preventDefault();
        for (let h of this._lostCbs)
          try {
            h();
          } catch {}
      }),
      c.addEventListener("webglcontextrestored", () => {
        (this._gen++,
          (this.stats.textures = 0),
          (this.stats.textureBytes = 0),
          (this._quadCount = 0),
          (this._texSlots.length = 0),
          this._buildProgram(),
          this._initBuffers(),
          d.viewport(0, 0, c.width, c.height));
        for (let g of this._restoredCbs)
          try {
            g();
          } catch {}
      }));
  }
  ["_initBuffers"]() {
    let c = this._gl,
      d = new Uint16Array(49152);
    for (let f = 0; f < 8192; f++) {
      let g = f * 4,
        h = f * 6;
      ((d[h] = g),
        (d[h + 1] = g + 1),
        (d[h + 2] = g + 2),
        (d[h + 3] = g),
        (d[h + 4] = g + 2),
        (d[h + 5] = g + 3));
    }
    ((this._vao = c.createVertexArray()),
      (this._vbo = c.createBuffer()),
      (this._ibo = c.createBuffer()),
      c.bindVertexArray(this._vao),
      c.bindBuffer(c.ARRAY_BUFFER, this._vbo),
      c.bufferData(c.ARRAY_BUFFER, this._vertBuf, c.DYNAMIC_DRAW),
      c.vertexAttribPointer(0, 2, c.FLOAT, !1, 24, 0),
      c.enableVertexAttribArray(0),
      c.vertexAttribPointer(1, 2, c.FLOAT, !1, 24, 8),
      c.enableVertexAttribArray(1),
      c.vertexAttribPointer(2, 4, c.UNSIGNED_BYTE, !0, 24, 16),
      c.enableVertexAttribArray(2),
      c.vertexAttribPointer(3, 1, c.FLOAT, !1, 24, 20),
      c.enableVertexAttribArray(3),
      c.bindBuffer(c.ELEMENT_ARRAY_BUFFER, this._ibo),
      c.bufferData(c.ELEMENT_ARRAY_BUFFER, d, c.STATIC_DRAW),
      c.bindVertexArray(null),
      (this._whiteTex = this.createTexture(
        { width: 1, height: 1, data: new Uint8Array([255, 255, 255, 255]) },
        { sharp: !1 },
      )));
  }
  ["_buildProgram"]() {
    let c = this._gl;
    this._prog && c.deleteProgram(this._prog);
    let d = this._numSamplers,
      f = O(c, c.VERTEX_SHADER, K),
      g = O(c, c.FRAGMENT_SHADER, Q(d));
    ((this._prog = j(c, f, g)), c.useProgram(this._prog));
    let h = c.getUniformLocation(this._prog, "u_tex[0]");
    if (h !== null) {
      let i = new Int32Array(d);
      for (let l = 0; l < d; l++) i[l] = l;
      c.uniform1iv(h, i);
    }
    this._uScale = c.getUniformLocation(this._prog, "u_scale");
  }
  ["useSoftware"]() {
    ((this._numSamplers = 1),
      (this._maxSlots = 1),
      this._buildProgram(),
      this.minFrameMs === this.autoFrameMs && (this.minFrameMs = y),
      (this.autoFrameMs = y));
  }
  ["resize"](c, d, g, h = 0, i = 0) {
    let m = Math.min(g, this.touchNative && this.maxDpr >= 2 ? 1 / 0 : this.maxDpr, this.bgDpr),
      o = Math.round(c * m),
      p = Math.round(d * m);
    m === g &&
      h > 0 &&
      i > 0 &&
      Math.abs(h - c * g) <= 2 &&
      Math.abs(i - d * g) <= 2 &&
      ((o = h), (p = i));
    let v = m;
    if (this.pixelFit) {
      let x = Math.round(m);
      x >= 1 && Math.abs(x / m - 1) <= z && (v = x);
    }
    let w = Math.max(W, this.viewScale * this.touchScale);
    if (w !== 1) {
      v *= w;
      let A = Math.round(v);
      this.pixelFit && A >= 1 && Math.abs(A / v - 1) <= Y && (v = A);
    }
    ((this._sized = [c, d, g, h, i]),
      (o = Math.max(1, o)),
      (p = Math.max(1, p)),
      (this._canvas.width = o),
      (this._canvas.height = p),
      (this.width = o / v),
      (this.height = p / v),
      (this.dpr = v),
      (this.zoom = v / m),
      this._gl.viewport(0, 0, o, p));
  }
  ["setViewScale"](c) {
    let d = Number.isFinite(c) ? Math.max(q, Math.min($, c)) : 1;
    return Math.abs(d - this.viewScale) < 0.000001
      ? !1
      : ((this.viewScale = d), this._sized !== null && this.resize(...this._sized), !0);
  }
  ["setTouchScale"](c) {
    let d = Number.isFinite(c) ? Math.max(H, Math.min(k, c)) : 1;
    return Math.abs(d - this.touchScale) < 0.000001
      ? !1
      : ((this.touchScale = d), this._sized !== null && this.resize(...this._sized), !0);
  }
  ["setCamera"](c, d) {
    ((this._camX = c), (this._camY = d));
  }
  ["begin"](c = 0, d = 0, f = 0) {
    let g = this._gl;
    ((this.stats.drawCalls = 0),
      (this.stats.sprites = 0),
      (this._quadCount = 0),
      (this._curBlend = 0),
      (this._texSlots.length = 0),
      g.clearColor(c, d, f, 1),
      g.clear(g.COLOR_BUFFER_BIT),
      g.useProgram(this._prog));
    let h = this._canvas.width,
      i = this._canvas.height;
    (g.uniform2f(this._uScale, 2 / (h / this.dpr), 2 / (i / this.dpr)),
      g.enable(g.BLEND),
      this._setBlend(0),
      g.bindVertexArray(this._vao));
  }
  ["_setBlend"](c) {
    let d = this._gl;
    (c === 1 ? d.blendFunc(d.ONE, d.ONE) : d.blendFunc(d.ONE, d.ONE_MINUS_SRC_ALPHA),
      (this._curBlend = c));
  }
  ["end"]() {
    (this._flush(), this._gl.bindVertexArray(null));
  }
  ["draw"](E, J, Z, a0, a1, a2, a3, a4, a5, a6 = 1, a7 = !1, a8 = 0, a9 = 16777215) {
    let aa = a2 - this._camX,
      ab = a3 - this._camY;
    if (E.snap === !0) {
      let ay = this.dpr;
      ((aa = Math.round(aa * ay) / ay), (ab = Math.round(ab * ay) / ay));
    } else ((aa = Math.round(aa)), (ab = Math.round(ab)));
    if (aa + a4 <= 0 || ab + a5 <= 0 || aa >= this.width || ab >= this.height) return;
    a8 !== this._curBlend && (this._flush(), this._setBlend(a8));
    let ac = -1;
    for (let az = 0; az < this._texSlots.length; az++)
      if (this._texSlots[az] === E._glTex) {
        ac = az;
        break;
      }
    (ac < 0 &&
      (this._texSlots.length >= this._maxSlots && this._flush(),
      (ac = this._texSlots.length),
      this._texSlots.push(E._glTex),
      this._gl.activeTexture(this._gl.TEXTURE0 + ac),
      this._gl.bindTexture(this._gl.TEXTURE_2D, E._glTex)),
      this._quadCount >= 8192 && this._flush());
    let ad = E.sharp === !0 ? ac : ac + 32,
      ae = (a6 * 255 + 0.5) | 0,
      af = (a9 >>> 16) & 255,
      ag = (a9 >>> 8) & 255,
      ah = a9 & 255,
      ai = (af * a6 + 0.5) | 0,
      aj = (ag * a6 + 0.5) | 0,
      ak = (ah * a6 + 0.5) | 0,
      al = E.width,
      am = E.height,
      an = J / al,
      ao = (J + a0) / al,
      ap = Z / am,
      aq = (Z + a1) / am;
    if (a7) {
      let aA = an;
      ((an = ao), (ao = aA));
    }
    let ar = this._quadCount * 4,
      as = this._vert32,
      at = this._vert8,
      au = ar;
    ((as[au * 6 + 0] = aa),
      (as[au * 6 + 1] = ab),
      (as[au * 6 + 2] = an),
      (as[au * 6 + 3] = ap),
      (as[au * 6 + 5] = ad),
      (at[au * 24 + 16] = ai),
      (at[au * 24 + 17] = aj),
      (at[au * 24 + 18] = ak),
      (at[au * 24 + 19] = ae));
    let av = ar + 1;
    ((as[av * 6 + 0] = aa + a4),
      (as[av * 6 + 1] = ab),
      (as[av * 6 + 2] = ao),
      (as[av * 6 + 3] = ap),
      (as[av * 6 + 5] = ad),
      (at[av * 24 + 16] = ai),
      (at[av * 24 + 17] = aj),
      (at[av * 24 + 18] = ak),
      (at[av * 24 + 19] = ae));
    let aw = ar + 2;
    ((as[aw * 6 + 0] = aa + a4),
      (as[aw * 6 + 1] = ab + a5),
      (as[aw * 6 + 2] = ao),
      (as[aw * 6 + 3] = aq),
      (as[aw * 6 + 5] = ad),
      (at[aw * 24 + 16] = ai),
      (at[aw * 24 + 17] = aj),
      (at[aw * 24 + 18] = ak),
      (at[aw * 24 + 19] = ae));
    let ax = ar + 3;
    ((as[ax * 6 + 0] = aa),
      (as[ax * 6 + 1] = ab + a5),
      (as[ax * 6 + 2] = an),
      (as[ax * 6 + 3] = aq),
      (as[ax * 6 + 5] = ad),
      (at[ax * 24 + 16] = ai),
      (at[ax * 24 + 17] = aj),
      (at[ax * 24 + 18] = ak),
      (at[ax * 24 + 19] = ae),
      this._quadCount++,
      this.stats.sprites++);
  }
  ["fillRect"](c, d, f, g, h, i = 1) {
    this.draw(this._whiteTex, 0, 0, 1, 1, c, d, f, g, i, !1, 0, h);
  }
  ["drawRotated"](g, E, F, J, Z, a0, a1, a2, a3, a4, a5 = 1, a6 = 0, a7 = 16777215) {
    let a8 = a0 - this._camX,
      a9 = a1 - this._camY,
      aa = Math.max(a2, J - a2) + Math.max(a3, Z - a3);
    if (a8 + aa <= 0 || a9 + aa <= 0 || a8 - aa >= this.width || a9 - aa >= this.height) return;
    a6 !== this._curBlend && (this._flush(), this._setBlend(a6));
    let ab = -1;
    for (let au = 0; au < this._texSlots.length; au++)
      if (this._texSlots[au] === g._glTex) {
        ab = au;
        break;
      }
    (ab < 0 &&
      (this._texSlots.length >= this._maxSlots && this._flush(),
      (ab = this._texSlots.length),
      this._texSlots.push(g._glTex),
      this._gl.activeTexture(this._gl.TEXTURE0 + ab),
      this._gl.bindTexture(this._gl.TEXTURE_2D, g._glTex)),
      this._quadCount >= 8192 && this._flush());
    let ac = g.sharp === !0 ? ab : ab + 32,
      ad = (a5 * 255 + 0.5) | 0,
      ae = (((a7 >>> 16) & 255) * a5 + 0.5) | 0,
      af = (((a7 >>> 8) & 255) * a5 + 0.5) | 0,
      ag = ((a7 & 255) * a5 + 0.5) | 0,
      ah = E / g.width,
      ai = (E + J) / g.width,
      aj = F / g.height,
      ak = (F + Z) / g.height,
      al = Math.cos(a4),
      am = Math.sin(a4),
      an = -a2,
      ao = -a3,
      ap = J - a2,
      aq = Z - a3,
      ar = this._vert32,
      as = this._vert8,
      at = this._quadCount * 4;
    ((ar[at * 6 + 0] = a8 + an * al - ao * am),
      (ar[at * 6 + 1] = a9 + an * am + ao * al),
      (ar[at * 6 + 2] = ah),
      (ar[at * 6 + 3] = aj),
      (ar[at * 6 + 5] = ac),
      (as[at * 24 + 16] = ae),
      (as[at * 24 + 17] = af),
      (as[at * 24 + 18] = ag),
      (as[at * 24 + 19] = ad),
      at++,
      (ar[at * 6 + 0] = a8 + ap * al - ao * am),
      (ar[at * 6 + 1] = a9 + ap * am + ao * al),
      (ar[at * 6 + 2] = ai),
      (ar[at * 6 + 3] = aj),
      (ar[at * 6 + 5] = ac),
      (as[at * 24 + 16] = ae),
      (as[at * 24 + 17] = af),
      (as[at * 24 + 18] = ag),
      (as[at * 24 + 19] = ad),
      at++,
      (ar[at * 6 + 0] = a8 + ap * al - aq * am),
      (ar[at * 6 + 1] = a9 + ap * am + aq * al),
      (ar[at * 6 + 2] = ai),
      (ar[at * 6 + 3] = ak),
      (ar[at * 6 + 5] = ac),
      (as[at * 24 + 16] = ae),
      (as[at * 24 + 17] = af),
      (as[at * 24 + 18] = ag),
      (as[at * 24 + 19] = ad),
      at++,
      (ar[at * 6 + 0] = a8 + an * al - aq * am),
      (ar[at * 6 + 1] = a9 + an * am + aq * al),
      (ar[at * 6 + 2] = ah),
      (ar[at * 6 + 3] = ak),
      (ar[at * 6 + 5] = ac),
      (as[at * 24 + 16] = ae),
      (as[at * 24 + 17] = af),
      (as[at * 24 + 18] = ag),
      (as[at * 24 + 19] = ad),
      this._quadCount++,
      this.stats.sprites++);
  }
  ["_flush"]() {
    if (this._quadCount === 0) return;
    let c = this._gl,
      d = this._quadCount * 4 * 24;
    (c.bindBuffer(c.ARRAY_BUFFER, this._vbo),
      c.bufferSubData(c.ARRAY_BUFFER, 0, new Uint8Array(this._vertBuf, 0, d)),
      c.drawElements(c.TRIANGLES, this._quadCount * 6, c.UNSIGNED_SHORT, 0),
      this.stats.drawCalls++,
      (this._quadCount = 0),
      (this._texSlots.length = 0));
  }
  ["_beforeTextureUpload"]() {
    (this._flush(), (this._texSlots.length = 0));
  }
  ["createTexture"](c, d = {}) {
    let g = this._gl,
      { premultiplied: h = !0, smooth: i = !0, sharp: m = !0 } = d;
    this._beforeTextureUpload();
    let o = g.createTexture();
    (g.bindTexture(g.TEXTURE_2D, o),
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE),
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE),
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, i ? g.LINEAR : g.NEAREST),
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, i ? g.LINEAR : g.NEAREST));
    let p, w;
    (c && c.data instanceof Uint8Array
      ? ((p = c.width),
        (w = c.height),
        g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, p, w, 0, g.RGBA, g.UNSIGNED_BYTE, c.data))
      : ((p = c.width),
        (w = c.height),
        h
          ? g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1)
          : g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0),
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c)),
      g.bindTexture(g.TEXTURE_2D, null));
    let x = p * w * 4;
    (this.stats.textures++, (this.stats.textureBytes += x));
    let A = this.stats,
      B = this,
      C = this._gen;
    return {
      _glTex: o,
      width: p,
      height: w,
      bytes: x,
      snap: !1,
      sharp: i && m && !this.legacyScale,
      destroy() {
        C === B._gen && (g.deleteTexture(o), A.textures--, (A.textureBytes -= x));
      },
    };
  }
  ["updateTexture"](c, d, f, g) {
    let h = this._gl;
    (this._beforeTextureUpload(),
      h.bindTexture(h.TEXTURE_2D, c._glTex),
      h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
      d && d.data instanceof Uint8Array
        ? h.texSubImage2D(h.TEXTURE_2D, 0, f, g, d.width, d.height, h.RGBA, h.UNSIGNED_BYTE, d.data)
        : h.texSubImage2D(h.TEXTURE_2D, 0, f, g, h.RGBA, h.UNSIGNED_BYTE, d),
      h.bindTexture(h.TEXTURE_2D, null));
  }
  ["onLost"](c) {
    this._lostCbs.push(c);
  }
  ["onRestored"](c) {
    this._restoredCbs.push(c);
  }
};
export { G as a };
