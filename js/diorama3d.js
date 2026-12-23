// Mesin render 2.5D Semi-3D Tilt-Shift Diorama berbasis WebGL murni (tanpa pustaka luar).
const Diorama3D = (() => {
  const MAX_LIGHTS = 12, TINGGI_BOS = 76;

  const ATMOS = {
    desa:      { sky: [0.68, 0.78, 0.85], amb: [0.56, 0.54, 0.50], sun: [1.08, 0.96, 0.76], sunDir: [0.48, 0.78, 0.38], fog: [0.85, 0.82, 0.70], fogD: 0.0010, rays: 0.24, night: 0.0 },
    hutan:     { sky: [0.18, 0.28, 0.38], amb: [0.30, 0.38, 0.44], sun: [0.52, 0.68, 0.78], sunDir: [-0.35, 0.82, 0.44], fog: [0.12, 0.20, 0.28], fogD: 0.0020, rays: 0.10, night: 0.45 },
    candi:     { sky: [0.10, 0.10, 0.18], amb: [0.24, 0.24, 0.34], sun: [0.35, 0.38, 0.52], sunDir: [0.20, 0.90, 0.35], fog: [0.09, 0.08, 0.16], fogD: 0.0022, rays: 0.0,  night: 0.65 },
    karang:    { sky: [0.62, 0.86, 0.96], amb: [0.60, 0.64, 0.66], sun: [1.10, 1.02, 0.88], sunDir: [0.52, 0.76, 0.38], fog: [0.76, 0.88, 0.92], fogD: 0.0009, rays: 0.26, night: 0.0 },
    bakau:     { sky: [0.18, 0.30, 0.36], amb: [0.30, 0.38, 0.42], sun: [0.48, 0.62, 0.66], sunDir: [0.30, 0.80, 0.50], fog: [0.14, 0.25, 0.30], fogD: 0.0026, rays: 0.06, night: 0.52 },
    kapal:     { sky: [0.10, 0.16, 0.24], amb: [0.25, 0.30, 0.38], sun: [0.42, 0.48, 0.58], sunDir: [0.25, 0.88, 0.40], fog: [0.08, 0.13, 0.20], fogD: 0.0022, rays: 0.0,  night: 0.60 },
    argasari:  { sky: [0.65, 0.82, 0.94], amb: [0.56, 0.60, 0.64], sun: [1.06, 0.98, 0.84], sunDir: [0.45, 0.80, 0.38], fog: [0.78, 0.84, 0.88], fogD: 0.0012, rays: 0.22, night: 0.0 },
    lereng:    { sky: [0.58, 0.72, 0.86], amb: [0.52, 0.56, 0.64], sun: [1.02, 0.94, 0.82], sunDir: [0.40, 0.82, 0.40], fog: [0.66, 0.74, 0.82], fogD: 0.0018, rays: 0.18, night: 0.08 },
    kawah:     { sky: [0.26, 0.10, 0.10], amb: [0.38, 0.22, 0.20], sun: [0.82, 0.42, 0.24], sunDir: [0.15, 0.86, 0.48], fog: [0.28, 0.11, 0.09], fogD: 0.0022, rays: 0.0,  night: 0.55 },
    kotaraja:  { sky: [0.72, 0.74, 0.82], amb: [0.56, 0.52, 0.52], sun: [1.08, 0.94, 0.76], sunDir: [0.48, 0.78, 0.38], fog: [0.82, 0.76, 0.70], fogD: 0.0010, rays: 0.22, night: 0.0 },
    pelataran: { sky: [0.18, 0.14, 0.32], amb: [0.30, 0.26, 0.42], sun: [0.54, 0.48, 0.76], sunDir: [-0.30, 0.85, 0.42], fog: [0.16, 0.12, 0.28], fogD: 0.0021, rays: 0.05, night: 0.55 },
    istana:    { sky: [0.18, 0.10, 0.24], amb: [0.32, 0.24, 0.34], sun: [0.55, 0.42, 0.58], sunDir: [0.20, 0.90, 0.38], fog: [0.16, 0.09, 0.22], fogD: 0.0020, rays: 0.0,  night: 0.58 },
    toba:        { sky: [0.56, 0.74, 0.84], amb: [0.52, 0.54, 0.56], sun: [0.98, 0.90, 0.74], sunDir: [0.46, 0.74, 0.42], fog: [0.72, 0.80, 0.84], fogD: 0.0014, rays: 0.18, night: 0.05 },
    hulu:        { sky: [0.38, 0.52, 0.62], amb: [0.40, 0.46, 0.50], sun: [0.76, 0.78, 0.72], sunDir: [0.32, 0.80, 0.44], fog: [0.36, 0.48, 0.54], fogD: 0.0019, rays: 0.12, night: 0.22 },
    dasar:       { sky: [0.08, 0.18, 0.28], amb: [0.24, 0.34, 0.42], sun: [0.36, 0.54, 0.66], sunDir: [0.18, 0.90, 0.38], fog: [0.08, 0.16, 0.24], fogD: 0.0022, rays: 0.0,  night: 0.58 },
    girah:       { sky: [0.54, 0.38, 0.56], amb: [0.46, 0.38, 0.44], sun: [0.92, 0.68, 0.54], sunDir: [0.44, 0.64, 0.44], fog: [0.50, 0.36, 0.50], fogD: 0.0016, rays: 0.14, night: 0.16 },
    setra:       { sky: [0.24, 0.14, 0.34], amb: [0.32, 0.24, 0.38], sun: [0.60, 0.40, 0.64], sunDir: [-0.30, 0.80, 0.42], fog: [0.22, 0.13, 0.30], fogD: 0.0022, rays: 0.06, night: 0.48 },
    pura:        { sky: [0.18, 0.10, 0.26], amb: [0.28, 0.20, 0.32], sun: [0.52, 0.36, 0.56], sunDir: [0.20, 0.88, 0.38], fog: [0.16, 0.09, 0.22], fogD: 0.0022, rays: 0.0,  night: 0.60 },
    sade:        { sky: [0.80, 0.58, 0.60], amb: [0.54, 0.46, 0.48], sun: [0.98, 0.78, 0.66], sunDir: [0.50, 0.58, 0.42], fog: [0.76, 0.62, 0.62], fogD: 0.0013, rays: 0.16, night: 0.10 },
    bukit:       { sky: [0.68, 0.48, 0.54], amb: [0.48, 0.42, 0.46], sun: [0.88, 0.68, 0.58], sunDir: [0.42, 0.66, 0.44], fog: [0.62, 0.48, 0.52], fogD: 0.0016, rays: 0.14, night: 0.20 },
    seger:       { sky: [0.22, 0.22, 0.36], amb: [0.30, 0.34, 0.44], sun: [0.64, 0.54, 0.68], sunDir: [0.22, 0.86, 0.40], fog: [0.18, 0.20, 0.32], fogD: 0.0020, rays: 0.04, night: 0.54 },
    gerhana:     { sky: [0.08, 0.08, 0.20], amb: [0.24, 0.22, 0.34], sun: [0.64, 0.50, 0.26], sunDir: [0.20, 0.86, 0.40], fog: [0.07, 0.07, 0.18], fogD: 0.0022, rays: 0.08, night: 0.62 },
    jalanlangit: { sky: [0.09, 0.10, 0.26], amb: [0.26, 0.26, 0.40], sun: [0.72, 0.58, 0.32], sunDir: [0.18, 0.88, 0.38], fog: [0.09, 0.10, 0.24], fogD: 0.0020, rays: 0.10, night: 0.56 },
    mulutkala:   { sky: [0.06, 0.06, 0.16], amb: [0.22, 0.20, 0.32], sun: [0.76, 0.58, 0.24], sunDir: [0.15, 0.90, 0.36], fog: [0.06, 0.05, 0.14], fogD: 0.0023, rays: 0.05, night: 0.65 },
  };

  // ---------- MATEMATIKA MATRIKS 4x4 (COLUMN-MAJOR) ----------
  function mul4(a, b) {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    return o;
  }
  function perspective(fov, aspect, near, far) {
    const f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }
  function lookAt(ex, ey, ez, tx, ty, tz) {
    let zx = ex - tx, zy = ey - ty, zz = ez - tz;
    let l = Math.hypot(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
    let xx = zz, xy = 0, xz = -zx; // cross((0,1,0), z)
    l = Math.hypot(xx, xy, xz) || 1; xx /= l; xy /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return {
      m: new Float32Array([
        xx, yx, zx, 0,
        xy, yy, zy, 0,
        xz, yz, zz, 0,
        -(xx * ex + xy * ey + xz * ez), -(yx * ex + yy * ey + yz * ez), -(zx * ex + zy * ey + zz * ez), 1,
      ]),
      right: [xx, xy, xz], up: [yx, yy, yz], fwd: [-zx, -zy, -zz], eye: [ex, ey, ez],
    };
  }

  // ---------- SHADER ----------
  const LIGHT_GLSL = `
    uniform vec3 uAmb;
    uniform vec3 uSun;
    uniform vec3 uSunDir;
    uniform vec3 uFogCol;
    uniform float uFogD;
    uniform vec3 uCamPos;
    uniform int uNumLights;
    uniform vec4 uLightPos[${MAX_LIGHTS}];
    uniform vec4 uLightCol[${MAX_LIGHTS}];

    vec3 hitungCahaya(vec3 baseCol, vec3 wp, vec3 n) {
      float ndl = max(dot(n, normalize(uSunDir)), 0.0);
      float hemi = n.y * 0.5 + 0.5;
      vec3 lit = uAmb * (0.72 + 0.34 * hemi) + uSun * (ndl * 0.78);
      for (int i = 0; i < ${MAX_LIGHTS}; i++) {
        if (i >= uNumLights) break;
        vec3 lp = uLightPos[i].xyz;
        float rad = uLightPos[i].w;
        vec3 d = lp - wp;
        float dist = length(d);
        if (dist < rad) {
          float att = 1.0 - dist / rad;
          att = att * att;
          float diff = max(dot(n, normalize(d)), 0.28);
          lit += uLightCol[i].rgb * (uLightCol[i].a * att * diff);
        }
      }
      vec3 col = baseCol * lit;
      float camDist = length(wp - uCamPos);
      float fogF = 1.0 - exp(-pow(max(0.0, camDist - 175.0) * uFogD, 1.35));
      return mix(col, uFogCol, clamp(fogF, 0.0, 0.78));
    }
  `;

  const MESH_VS = `
    attribute vec3 aPos;
    attribute vec3 aNorm;
    attribute vec3 aCol;
    attribute float aSway;
    uniform mat4 uVP;
    uniform float uTime;
    varying vec3 vWp;
    varying vec3 vN;
    varying vec3 vCol;
    void main() {
      vec3 p = aPos;
      if (aSway > 0.001) {
        p.x += sin(uTime * 2.1 + aPos.x * 0.05 + aPos.z * 0.04) * aSway * 1.15;
        p.z += cos(uTime * 1.7 + aPos.z * 0.06) * aSway * 0.65;
      }
      vWp = p; vN = aNorm; vCol = aCol;
      gl_Position = uVP * vec4(p, 1.0);
    }
  `;
  const MESH_FS = `
    precision mediump float;
    varying vec3 vWp;
    varying vec3 vN;
    varying vec3 vCol;
    ${LIGHT_GLSL}
    void main() {
      // Jendela / bara api yang sangat terang tetap menyala lembut saat malam
      float emi = smoothstep(0.82, 0.98, max(vCol.r, max(vCol.g, vCol.b))) * smoothstep(0.55, 0.9, vCol.r + vCol.g * 0.4);
      vec3 c = hitungCahaya(vCol, vWp, normalize(vN));
      c = mix(c, vCol * 1.25, emi * 0.65);
      gl_FragColor = vec4(c, 1.0);
    }
  `;

  const TEX_VS = `
    attribute vec3 aPos;
    attribute vec2 aUv;
    uniform mat4 uVP;
    varying vec3 vWp;
    varying vec2 vUv;
    void main() {
      vWp = aPos; vUv = aUv;
      gl_Position = uVP * vec4(aPos, 1.0);
    }
  `;
  const TEX_FS = `
    precision mediump float;
    varying vec3 vWp;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform vec3 uNormal;
    uniform float uAlpha;
    uniform float uUnlit;
    uniform vec3 uTint;
    uniform float uTime;
    uniform float uWaterFx;
    ${LIGHT_GLSL}
    void main() {
      vec4 t = texture2D(uTex, vUv);
      if (t.a < 0.08) discard;
      vec3 base = t.rgb * uTint;
      // Riak kilau & refleksi halus pada air, serta denyut bara pada lava Kawah
      if (uWaterFx > 0.5 && base.b > base.r * 1.15 && base.g > base.r * 1.08) {
        float w1 = sin(vWp.x * 0.22 + vWp.z * 0.14 + uTime * 2.6);
        float w2 = cos(vWp.x * 0.15 - vWp.z * 0.26 + uTime * 1.9);
        float glint = smoothstep(0.62, 0.98, (w1 + w2) * 0.5);
        base += vec3(0.18, 0.24, 0.22) * glint + vec3(0.03, 0.05, 0.06) * w1;
      } else if (uWaterFx > 0.5 && base.r > 0.65 && base.g < 0.52 && base.b < 0.24) {
        float lv = sin(vWp.x * 0.16 + uTime * 2.2) * cos(vWp.z * 0.14 - uTime * 1.6);
        base += vec3(0.18, 0.09, 0.02) * (lv * 0.5 + 0.5);
      }
      vec3 c = uUnlit > 0.5 ? base : hitungCahaya(base, vWp, normalize(uNormal));
      gl_FragColor = vec4(c, t.a * uAlpha);
    }
  `;

  const PART_VS = `
    attribute vec3 aPos;
    attribute vec4 aCol;
    attribute float aSize;
    uniform mat4 uVP;
    uniform float uScale;
    varying vec4 vCol;
    void main() {
      vCol = aCol;
      vec4 p = uVP * vec4(aPos, 1.0);
      gl_Position = p;
      gl_PointSize = clamp(aSize * uScale / max(1.0, p.w), 1.5, 42.0);
    }
  `;
  const PART_FS = `
    precision mediump float;
    varying vec4 vCol;
    void main() {
      vec2 d = gl_PointCoord - 0.5;
      float r = length(d) * 2.0;
      if (r > 1.0) discard;
      float soft = smoothstep(1.0, 0.2, r);
      gl_FragColor = vec4(vCol.rgb, vCol.a * soft);
    }
  `;

  // Post-processing: Tilt-Shift Depth-of-Field (miniatur diorama) + God Rays + Bloom hangat + Vignette
  const POST_VS = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
  `;
  const POST_FS = `
    precision mediump float;
    varying vec2 vUv;
    uniform sampler2D uScene;
    uniform vec2 uTexel;
    uniform float uRays;
    uniform float uTime;
    uniform float uNight;
    void main() {
      // Fokus tajam di pita tengah (tempat Jaka berada), buram halus di tepi atas & bawah (efek tilt-shift)
      float distFokus = max(0.0, abs(vUv.y - 0.50) - 0.17);
      float blur = clamp(distFokus * 4.2, 0.0, 1.0);
      vec2 rad = uTexel * (blur * 4.2);

      vec4 col = texture2D(uScene, vUv);
      if (blur > 0.02) {
        vec4 acc = col * 0.24;
        acc += texture2D(uScene, vUv + vec2( rad.x,  0.0  )) * 0.11;
        acc += texture2D(uScene, vUv + vec2(-rad.x,  0.0  )) * 0.11;
        acc += texture2D(uScene, vUv + vec2( 0.0,    rad.y)) * 0.11;
        acc += texture2D(uScene, vUv + vec2( 0.0,   -rad.y)) * 0.11;
        acc += texture2D(uScene, vUv + vec2( rad.x,  rad.y) * 0.72) * 0.08;
        acc += texture2D(uScene, vUv + vec2(-rad.x,  rad.y) * 0.72) * 0.08;
        acc += texture2D(uScene, vUv + vec2( rad.x, -rad.y) * 0.72) * 0.08;
        acc += texture2D(uScene, vUv + vec2(-rad.x, -rad.y) * 0.72) * 0.08;
        col = acc;
      }

      // Bloom lembut pada area bercahaya (api, jendela, obor, emas)
      vec3 bloom = vec3(0.0);
      vec2 br = uTexel * 5.0;
      for (int i = 0; i < 4; i++) {
        vec2 off = i == 0 ? vec2(br.x, br.y) : i == 1 ? vec2(-br.x, br.y) : i == 2 ? vec2(br.x, -br.y) : vec2(-br.x, -br.y);
        vec3 s = texture2D(uScene, vUv + off).rgb;
        float lum = dot(s, vec3(0.299, 0.587, 0.114));
        bloom += s * smoothstep(0.68, 1.0, lum) * 0.18;
      }
      col.rgb += bloom * (0.45 + uNight * 0.65);

      // Berkas sinar matahari miring (Volumetric God Rays)
      if (uRays > 0.01) {
        float diag = vUv.x * 0.75 + vUv.y * 0.55;
        float beam1 = pow(max(0.0, sin(diag * 11.0 + uTime * 0.18) * 0.5 + 0.5), 4.0);
        float beam2 = pow(max(0.0, sin(diag * 19.0 - uTime * 0.12 + 1.4) * 0.5 + 0.5), 5.0);
        float mask = smoothstep(0.15, 0.95, vUv.y) * smoothstep(0.0, 0.65, vUv.x);
        col.rgb += vec3(1.0, 0.90, 0.66) * (beam1 * 0.65 + beam2 * 0.45) * mask * uRays;
      }

      // Vignette sinematik lembut + sedikit kehangatan warna diorama
      vec2 vc = vUv - 0.5;
      float vig = 1.0 - dot(vc, vc) * (0.42 + uNight * 0.25);
      col.rgb *= clamp(vig, 0.58, 1.04);
      col.rgb = pow(max(col.rgb, 0.0), vec3(0.96));
      gl_FragColor = vec4(col.rgb, 1.0);
    }
  `;

  function buat(canvas) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: true, preserveDrawingBuffer: false })
      || canvas.getContext('experimental-webgl', { alpha: false, antialias: true });
    if (!gl) return null;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    function program(vs, fs) {
      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p)); return null; }
      return p;
    }

    const meshProg = program(MESH_VS, MESH_FS);
    const texProg = program(TEX_VS, TEX_FS);
    const partProg = program(PART_VS, PART_FS);
    const postProg = program(POST_VS, POST_FS);
    if (!meshProg || !texProg || !partProg || !postProg) return null;

    const loc = (p, names) => {
      const o = { p };
      for (const n of names) o[n] = n[0] === 'a' ? gl.getAttribLocation(p, n) : gl.getUniformLocation(p, n);
      return o;
    };
    const L_COMMON = ['uAmb', 'uSun', 'uSunDir', 'uFogCol', 'uFogD', 'uCamPos', 'uNumLights', 'uLightPos', 'uLightCol'];
    const lm = loc(meshProg, ['aPos', 'aNorm', 'aCol', 'aSway', 'uVP', 'uTime', ...L_COMMON]);
    const lt = loc(texProg, ['aPos', 'aUv', 'uVP', 'uTex', 'uNormal', 'uAlpha', 'uUnlit', 'uTint', 'uTime', 'uWaterFx', ...L_COMMON]);
    const lp = loc(partProg, ['aPos', 'aCol', 'aSize', 'uVP', 'uScale']);
    const lpost = loc(postProg, ['aPos', 'uScene', 'uTexel', 'uRays', 'uTime', 'uNight']);

    // Buffer reusable
    const dynMeshBuf = gl.createBuffer();
    const quadBuf = gl.createBuffer();
    const partBuf = gl.createBuffer();
    const fsBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, fsBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    // Offscreen FBO untuk Post-Processing Tilt-Shift DOF
    let fbo = null, fboTex = null, fboDepth = null, fboW = 0, fboH = 0;
    function pastikanFBO(w, h) {
      if (fbo && fboW === w && fboH === h) return;
      fboW = w; fboH = h;
      if (!fbo) { fbo = gl.createFramebuffer(); fboTex = gl.createTexture(); fboDepth = gl.createRenderbuffer(); }
      gl.bindTexture(gl.TEXTURE_2D, fboTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindRenderbuffer(gl.RENDERBUFFER, fboDepth);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fboTex, 0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, fboDepth);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }

    // Cache tekstur sprite & peta
    const texCache = new WeakMap();
    function getTex(img, nearest = true) {
      let t = texCache.get(img);
      if (t) return t;
      t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      // Lukisan besar yang tampil kecil dihaluskan bertingkat (mipmap) supaya tidak berbintik
      const kecil = !nearest && img instanceof HTMLImageElement && img.width >= 256 && img.width === img.height && (img.width & (img.width - 1)) === 0;
      if (kecil) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, nearest ? gl.NEAREST : kecil ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, nearest ? gl.NEAREST : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      texCache.set(img, t);
      return t;
    }

    // Tekstur bayangan elips halus di tanah
    const shC = document.createElement('canvas'); shC.width = 32; shC.height = 32;
    const shG = shC.getContext('2d');
    const grd = shG.createRadialGradient(16, 16, 2, 16, 16, 15);
    grd.addColorStop(0, 'rgba(18,12,20,0.48)'); grd.addColorStop(0.65, 'rgba(18,12,20,0.22)'); grd.addColorStop(1, 'rgba(18,12,20,0)');
    shG.fillStyle = grd; shG.fillRect(0, 0, 32, 32);
    const shadowTex = getTex(shC, false);

    // Kanvas dinamis untuk overlay lantai (teka-teki, ombak, hamparan, jejak kaki) & efek atas khusus peta
    const DYN_W = 416, DYN_H = 304;
    const dynFloorC = document.createElement('canvas'); dynFloorC.width = DYN_W; dynFloorC.height = DYN_H;
    const dynFloorG = dynFloorC.getContext('2d');
    const dynFloorTex = getTex(dynFloorC, true);

    const dynTopC = document.createElement('canvas'); dynTopC.width = DYN_W; dynTopC.height = DYN_H;
    const dynTopG = dynTopC.getContext('2d');
    const dynTopTex = getTex(dynTopC, true);

    // Kanvas khusus bos (160x140) agar animasi, api, jangkar, dan batu pamor bos tampil utuh tiap frame
    const BOSS_W = 160, BOSS_H = 140;
    const bossC = document.createElement('canvas'); bossC.width = BOSS_W; bossC.height = BOSS_H;
    const bossG = bossC.getContext('2d');
    const bossTex = getTex(bossC, true);

    // Cache mesh statis per peta (otomatis diperbarui saat tekstur HD selesai dimuat)
    const mapCache = new Map();
    function segarkanAset() { mapCache.clear(); }
    function getMapData(m) {
      if (mapCache.has(m.id)) return mapCache.get(m.id);
      const built = DioramaMesh.bangunPeta(m);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, built.statis, gl.STATIC_DRAW);
      const hdGround = typeof PetaHD !== 'undefined' ? PetaHD.bangunTanah(m) : null;
      const info = {
        buf, count: built.statis.length / 10,
        billboardStatis: built.billboardStatis,
        groundTex: getTex(hdGround || m.gambar, !hdGround),
        isHD: !!hdGround,
      };
      mapCache.set(m.id, info);
      return info;
    }

    // Status kamera terbaru untuk project() & raycastGround()
    const FOV = 34 * Math.PI / 180;
    let curVP = new Float32Array(16), curCam = null, curAspect = 16 / 9;
    let cssW = innerWidth, cssH = innerHeight;

    function resize() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cssW = innerWidth; cssH = innerHeight;
      const w = Math.max(2, Math.round(cssW * dpr)), h = Math.max(2, Math.round(cssH * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      curAspect = w / h;
      pastikanFBO(w, h);
    }

    function setLights(L, atmos, camEye, lightPosArr, lightColArr, numLights) {
      gl.uniform3fv(L.uAmb, atmos.amb);
      gl.uniform3fv(L.uSun, atmos.sun);
      gl.uniform3fv(L.uSunDir, atmos.sunDir);
      gl.uniform3fv(L.uFogCol, atmos.fog);
      gl.uniform1f(L.uFogD, atmos.fogD);
      gl.uniform3fv(L.uCamPos, camEye);
      gl.uniform1i(L.uNumLights, numLights);
      gl.uniform4fv(L.uLightPos, lightPosArr);
      gl.uniform4fv(L.uLightCol, lightColArr);
    }

    function drawMeshBuffer(buf, count, vp, time, atmos, camEye, lightPosArr, lightColArr, numLights) {
      if (!count) return;
      gl.useProgram(meshProg);
      gl.uniformMatrix4fv(lm.uVP, false, vp);
      gl.uniform1f(lm.uTime, time);
      setLights(lm, atmos, camEye, lightPosArr, lightColArr, numLights);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      const STRIDE = 40;
      gl.enableVertexAttribArray(lm.aPos); gl.vertexAttribPointer(lm.aPos, 3, gl.FLOAT, false, STRIDE, 0);
      gl.enableVertexAttribArray(lm.aNorm); gl.vertexAttribPointer(lm.aNorm, 3, gl.FLOAT, false, STRIDE, 12);
      gl.enableVertexAttribArray(lm.aCol); gl.vertexAttribPointer(lm.aCol, 3, gl.FLOAT, false, STRIDE, 24);
      gl.enableVertexAttribArray(lm.aSway); gl.vertexAttribPointer(lm.aSway, 1, gl.FLOAT, false, STRIDE, 36);
      gl.drawArrays(gl.TRIANGLES, 0, count);
    }

    function drawQuadTex(tex, verts, normal, alpha = 1, unlit = 0, tint = [1, 1, 1], waterFx = 0) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform3fv(lt.uNormal, normal);
      gl.uniform1f(lt.uAlpha, alpha);
      gl.uniform1f(lt.uUnlit, unlit);
      gl.uniform3fv(lt.uTint, tint);
      gl.uniform1f(lt.uWaterFx, waterFx);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, verts, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(lt.aPos); gl.vertexAttribPointer(lt.aPos, 3, gl.FLOAT, false, 20, 0);
      gl.enableVertexAttribArray(lt.aUv); gl.vertexAttribPointer(lt.aUv, 2, gl.FLOAT, false, 20, 12);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function billboardVerts(x, y, z, w, h, flipX = false, tilt = 0.28, swayX = 0) {
      const hw = w / 2, u0 = flipX ? 1 : 0, u1 = flipX ? 0 : 1;
      const dz = -h * tilt;
      return new Float32Array([
        x - hw,         y,     z,      u0, 1,
        x + hw,         y,     z,      u1, 1,
        x + hw + swayX, y + h, z + dz, u1, 0,
        x - hw,         y,     z,      u0, 1,
        x + hw + swayX, y + h, z + dz, u1, 0,
        x - hw + swayX, y + h, z + dz, u0, 0,
      ]);
    }

    function groundQuadVerts(x0, z0, x1, z1, y = 0) {
      return new Float32Array([
        x0, y, z1, 0, 1,
        x1, y, z1, 1, 1,
        x1, y, z0, 1, 0,
        x0, y, z1, 0, 1,
        x1, y, z0, 1, 0,
        x0, y, z0, 0, 0,
      ]);
    }

    function render(st) {
      resize();
      const { map, S, player, bos, bosAktif, enemies, items, fires, puffs, smoke, melayang, hamparan, jejakKaki, bayangGuling, mode, time, shake, adegan, umurAdegan, drawFloorHook, drawTopHook, drawBossCanvas } = st;
      const atmos = ATMOS[map.id] || ATMOS.desa;
      const mData = getMapData(map);

      // ---------- KAMERA 3D DIORAMA ----------
      const b = bosAktif ? 0.48 : 0;
      const cA = mode === 'cerita' && Pembuka.ADEGAN[adegan];
      const fx = cA ? cA.x + Math.min(1, umurAdegan / 12) * (cA.geser || 0) : mode === 'judul' ? 336 + Math.sin(time / 6) * 65 : player.x + (b && (bos.x - player.x) * b);
      const fz = cA ? cA.y : mode === 'judul' ? 260 : player.y + (b && Math.max(-(map.bos.jauh || 60), (bos.y - 16 - player.y) * b));
      const guncang = shake > 0 ? Math.sin(time * 90) * 2.5 : 0;

      // Jaga kamera agar tetap fokus di dalam batas peta + otomatis zoom-out & geser nyaman di layar Portrait HP/tablet
      const potrait = curAspect < 1.0;
      const potraitZoom = potrait ? Math.min(1.68, 1.0 + (1.0 - curAspect) * 1.18) : (curAspect < 1.35 ? 1.12 : 1.0);
      const potraitShiftZ = (potrait && mode === 'main' && !bosAktif) ? 20 : 0;
      const tx = Math.max(90, Math.min(map.PX - 90, fx)) + guncang;
      let tz = Math.max(70, Math.min(map.PY - 60, fz + potraitShiftZ));
      let zoom = (bosAktif ? 1.18 : mode === 'judul' ? 1.12 : 1.0) * potraitZoom;
      // Lawan bos: kepala bos harus tampak di bawah papan nyawa, dan pemain tetap di atas tepi bawah.
      // Di HP, pemain juga harus di atas kotak petunjuk.
      const batasPemain = potrait ? Math.min(-0.1, -1 + (cssW <= 600 ? 570 : 340) / cssH) : cssH <= 500 ? -0.4 : -0.58;
      if (bosAktif) for (; ; zoom += 0.01) {
        const jauh = 198 * zoom, miring = Math.atan2(jauh - 6, jauh), th = Math.tan(FOV / 2);
        const batas = (y, z, ny) => z - jauh + (jauh - y) / Math.tan(miring - Math.atan(ny * th));
        const atas = batas(TINGGI_BOS, bos.y, 0.68), bawah = batas(0, player.y, batasPemain);
        if (bawah <= atas || zoom >= 1.6 * potraitZoom) { tz = Math.min(atas, Math.max(bawah, tz)); break; }
      }
      const camH = 198 * zoom, camD = 198 * zoom;
      const eyeX = tx + (mode === 'judul' ? Math.sin(time * 0.22) * 26 : 0);
      const eyeY = camH;
      const eyeZ = tz + camD;

      const proj = perspective(FOV, curAspect, 20, 1400);
      const cam = lookAt(eyeX, eyeY, eyeZ, tx, 6, tz);
      curVP = mul4(proj, cam.m);
      curCam = cam;

      // ---------- KUMPULKAN LAMPU TITIK 3D DINAMIS ----------
      const lightCand = [];
      const addLight = (x, y, z, rad, r, g, b, inten) => {
        const d = Math.hypot(x - tx, z - tz);
        if (d < 340) lightCand.push({ d, x, y, z, rad, r, g, b, inten });
      };
      // Lentera / Kain Fajar / cahaya hangat di sekitar Jaka saat malam
      if (map.malam) addLight(player.x, 18, player.y, S.lentera || S.kain ? 120 : 88, 1.0, 0.84, 0.56, S.lentera || S.kain ? 1.05 : 0.72);
      // Tungku Empu Wira di Desa
      if (map.id === 'desa') addLight(212, 14, 240, 115, 1.0, 0.54, 0.18, 1.15 + Math.sin(time * 11) * 0.14);
      // Obor peta
      for (const o of map.objects) {
        if (o.name === 'obor' || o.nyala) {
          const ox = o.x + o.img.width / 2, oz = o.base;
          addLight(ox, 20, oz, 102, 1.0, 0.60, 0.22, 0.95 + Math.sin(time * 9 + ox) * 0.12);
        }
      }
      // Proyektil api & Banaspati
      for (const f of fires) if (!f.batu) addLight(f.x, 12, f.y, 68, f.air ? 0.35 : 1.0, f.air ? 0.86 : 0.52, f.air ? 0.98 : 0.16, 1.15);
      for (const e of enemies) if (e.type === 'banaspati') addLight(e.x, 16, e.y, 85, 1.0, 0.45, 0.15, 1.25);
      if (bosAktif) addLight(bos.x, 28, bos.y, 130, map.id === 'istana' ? 0.72 : map.id === 'dasar' ? 0.38 : 1.0, map.id === 'istana' ? 0.42 : map.id === 'dasar' ? 0.88 : 0.65, map.id === 'istana' ? 1.0 : map.id === 'dasar' ? 0.92 : 0.35, 0.95);

      lightCand.sort((a, b) => a.d - b.d);
      const numLights = Math.min(MAX_LIGHTS, lightCand.length);
      const lightPosArr = new Float32Array(MAX_LIGHTS * 4);
      const lightColArr = new Float32Array(MAX_LIGHTS * 4);
      for (let i = 0; i < numLights; i++) {
        const L = lightCand[i];
        lightPosArr[i * 4] = L.x; lightPosArr[i * 4 + 1] = L.y; lightPosArr[i * 4 + 2] = L.z; lightPosArr[i * 4 + 3] = L.rad;
        lightColArr[i * 4] = L.r; lightColArr[i * 4 + 1] = L.g; lightColArr[i * 4 + 2] = L.b; lightColArr[i * 4 + 3] = L.inten;
      }

      // ---------- PASS 1: RENDER DUNIA 3D KE FBO ----------
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, fboW, fboH);
      gl.clearColor(atmos.fog[0], atmos.fog[1], atmos.fog[2], 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      // 1) Tanah 3D bertekstur (peta lengkap HD) + riak air reflektif + overlay lantai dinamis
      gl.useProgram(texProg);
      gl.uniformMatrix4fv(lt.uVP, false, curVP);
      gl.uniform1f(lt.uTime, time);
      setLights(lt, atmos, cam.eye, lightPosArr, lightColArr, numLights);
      drawQuadTex(mData.groundTex, groundQuadVerts(0, 0, map.PX, map.PY, 0), [0, 1, 0], 1, 0, [1, 1, 1], 1);

      // Overlay lantai dinamis di sekitar kamera
      const dx0 = Math.round(tx - DYN_W / 2), dz0 = Math.round(tz - DYN_H / 2);
      dynFloorG.clearRect(0, 0, DYN_W, DYN_H);
      dynFloorG.save(); dynFloorG.translate(-dx0, -dz0);
      drawFloorHook(dynFloorG);
      dynFloorG.restore();
      gl.bindTexture(gl.TEXTURE_2D, dynFloorTex);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, dynFloorC);
      gl.depthMask(false);
      drawQuadTex(dynFloorTex, groundQuadVerts(dx0, dz0, dx0 + DYN_W, dz0 + DYN_H, 0.35), [0, 1, 0], 1, 0.35);
      gl.depthMask(true);

      // 2) Geometri 3D Statis (Joglo, Beringin, Pohon, Candi, Dinding Dungeon, Gapura, Kapal, dll.)
      drawMeshBuffer(mData.buf, mData.count, curVP, time, atmos, cam.eye, lightPosArr, lightColArr, numLights);

      // 3) Geometri 3D Dinamis (Pintu, Peti, Arca dorong, Lonceng)
      const dynM = DioramaMesh.bangunDinamis(map);
      if (dynM.verts.length) {
        gl.bindBuffer(gl.ARRAY_BUFFER, dynMeshBuf);
        gl.bufferData(gl.ARRAY_BUFFER, dynM.verts, gl.DYNAMIC_DRAW);
        drawMeshBuffer(dynMeshBuf, dynM.verts.length / 10, curVP, time, atmos, cam.eye, lightPosArr, lightColArr, numLights);
      }

      // 4) Bayangan kontak 3D di bawah tokoh, NPC, musuh, bos, item, dan bangunan/pohon HD
      gl.useProgram(texProg);
      gl.uniformMatrix4fv(lt.uVP, false, curVP);
      gl.uniform1f(lt.uTime, time);
      setLights(lt, atmos, cam.eye, lightPosArr, lightColArr, numLights);
      gl.depthMask(false);
      const drawSh = (x, z, r) => drawQuadTex(shadowTex, groundQuadVerts(x - r, z - r * 0.72, x + r, z + r * 0.72, 0.45), [0, 1, 0], 1, 1);
      if (typeof SpritesHD !== 'undefined') {
        for (const o of [...mData.billboardStatis, ...dynM.billboard]) {
          const uk = SpritesHD.UKURAN_OBJ[o.name];
          if (uk && uk.w >= 26) drawSh(o.x + o.img.width / 2 + (uk.xOff || 0), o.base + (uk.zOff || 0) - 2, uk.w * 0.44);
        }
      }
      if (mode !== 'cerita' || Pembuka.ADEGAN[adegan].tokoh) drawSh(player.x, player.y, 10);
      for (const n of map.npcs) drawSh(n.x, n.y, 10);
      for (const c of map.chickens) drawSh(c.x, c.y, 6);
      for (const i of items) drawSh(i.x, i.y, 5);
      for (const e of enemies) drawSh(e.x, e.y, e.type === 'kepiting' ? 12 : 9);
      if (bos) drawSh(bos.x, bos.y, bos.z > 10 ? 18 : 26);
      gl.depthMask(true);

      // 5) Billboard 3D (Aset hand-painted HD, Jaka, NPC, musuh, ayam, item, dan Bos!)
      const bills = [];
      const pushBill = (tex, x, y, z, w, h, flipX = false, alpha = 1, unlit = 0, tint = [1, 1, 1], swayX = 0, tilt = 0.28) => {
        bills.push({ z, tex, x, y, w, h, flipX, alpha, unlit, tint, swayX, tilt });
      };
      const hdAda = typeof SpritesHD !== 'undefined';

      // Bangunan, pohon, dan properti HD di seluruh peta
      const POHON_GOYANG = new Set(['beringin', 'pohonA', 'pohonB', 'pohonC', 'pohonD', 'kelapa', 'pinus', 'pinusToba', 'bakau', 'pohonPisang', 'semak', 'semakHutan', 'teh', 'penjor']);
      for (const o of [...mData.billboardStatis, ...dynM.billboard]) {
        if (Math.abs(o.x - tx) > 340 || Math.abs(o.base - tz) > 290) continue;
        const hd = hdAda ? SpritesHD.getObj(o.name) : null;
        if (hd) {
          const uk = SpritesHD.UKURAN_OBJ[o.name] || { w: o.img.width, h: o.img.height };
          const goy = POHON_GOYANG.has(o.name) ? Math.sin(time * 1.9 + o.x * 0.04 + o.base * 0.03) * (o.name === 'kelapa' ? 2.4 : 1.4) : 0;
          const cxO = o.x + o.img.width / 2 + (uk.xOff || 0);
          const czO = o.base + (uk.zOff || 0);
          pushBill(getTex(hd, false), cxO, 0, czO, uk.w, uk.h, false, 1, o.name === 'tungku' || o.name === 'kelir' ? 0.22 : 0.06, [1, 1, 1], goy, 0.22);
        } else {
          const img = o.kilau > 0 ? Sprites.warnai(o.img, '#ffe9a8') : o.img;
          pushBill(getTex(img, true), o.x + img.width / 2, 0, o.base, img.width, img.height, false, o.name === 'kabut' ? 0.85 : 1);
        }
      }

      // Keris melayang di atas altar Candi sebelum diambil
      if (map.id === 'candi' && S.quest < 7) {
        pushBill(getTex(Sprites.keris, true), 352, 18 + Math.sin(time * 2.5) * 2.5, 92, Sprites.keris.width, Sprites.keris.height, false, 1, 1);
      }

      // NPC (memakai karakter stylized 2.5D HD jika tersedia!)
      for (const n of map.npcs) {
        const hdC = hdAda ? SpritesHD.getChar(n.id, n.dir, 0) : null;
        if (hdC) {
          const nafas = Math.sin(time * 2.4 + n.x) * 0.6;
          pushBill(getTex(hdC, false), n.x, 0, n.y, 24, 29 + nafas, false, 1, 0.12);
        } else {
          const img = Sprites.chars[n.id][n.dir][0];
          pushBill(getTex(img, true), n.x, 0, n.y, img.width * 1.08, img.height * 1.08);
        }
      }
      // Ayam (HD halus)
      for (const c of map.chickens) {
        const f = c.vx ? Math.floor(time * 8) % 2 : Math.sin(time * 1.3 + c.hx) > 0.6 ? 1 : 0;
        if (hdAda && SpritesHD.ayam) {
          pushBill(getTex(SpritesHD.ayam[f], false), c.x, 0, c.y, 13, 13, c.left, 1, 0.12);
        } else {
          const img = Sprites.ayam[f];
          pushBill(getTex(img, true), c.x, 0, c.y, img.width, img.height, c.left);
        }
      }
      // Item jatuh
      for (const i of items) {
        if (i.t < 3 && Math.floor(time * 8) % 2) continue;
        const img = Sprites[i.type] || Sprites.barang[i.type];
        pushBill(getTex(img, true), i.x, i.z + (i.type === 'koin' ? 1 : 2 + Math.sin(time * 4)), i.y, img.width * 1.15, img.height * 1.15, false, 1, 0.5);
      }
      // Musuh (memakai sprite stylized 2.5D HD untuk seluruh 7 jenis musuh!)
      const partikelBos = [];
      for (const e of enemies) {
        if (typeof MusuhLukis !== 'undefined' && MusuhLukis.ada(e.type)) {
          const l = MusuhLukis.pose(e, time, partikelBos);
          pushBill(getTex(l.im, false), l.x, l.y, l.z, l.w, l.h, l.flip, 1, l.terang, l.tint, l.condong);
          continue;
        }
        const putih = e.kedip > 0;
        const f = e.gerak ? Math.floor((e.langkah || time * 6)) % 2 : 0;
        const hdE = hdAda ? SpritesHD.getEnemy(e.type, e.state, f, e.dir) : null;
        if (hdE) {
          const hOff = e.type === 'leak' ? 12 + Math.sin(time * 3 + e.a) * 3 : e.type === 'banaspati' ? 5 + Math.sin(time * 4 + e.a) * 2.5 : 0;
          const sz = { tuyul: [20, 23], leak: [28, 28], kepiting: [28, 22], awak: [25, 31], lutung: [26, 28], banaspati: [28, 28], arca: [26, 32], silumanIkan: [25, 29], celuluk: [24, 28], bajangLaut: [25, 29], bayangKala: [26, 29] }[e.type] || [24, 28];
          const flip = ['tuyul', 'leak', 'lutung', 'banaspati', 'silumanIkan', 'celuluk', 'bajangLaut', 'bayangKala'].includes(e.type) ? !!e.left : false;
          const tint = putih ? [2.6, 2.6, 2.6] : (e.state === 'siap' && Math.sin(time * 38) > 0 ? [1.35, 1.25, 1.1] : [1, 1, 1]);
          pushBill(getTex(hdE, false), e.x, hOff, e.y, sz[0], sz[1], flip, 1, e.type === 'banaspati' || e.type === 'leak' || putih ? 0.85 : 0.14, tint);
        } else {
          let img, flip = !!e.left, hOff = 0;
          if (e.type === 'kepiting') { img = Sprites.kepiting[Math.floor(e.langkah * 1.4) % 2]; flip = false; }
          else if (e.type === 'arca') { img = Sprites.chars.arca[e.dir][e.gerak ? Math.floor(e.langkah) % 4 : 0]; flip = false; }
          else if (e.type === 'lutung') { img = Sprites.lutung[e.state === 'siap' ? 1 : e.gerak ? Math.floor(e.langkah) % 2 : 0]; }
          else if (e.type === 'banaspati') { img = Sprites.banaspati[Math.floor(time * 9) % 2]; hOff = 5 + Math.sin(time * 4 + e.a) * 2.5; }
          else if (e.type === 'awak') { img = Sprites.chars.awak[e.dir][e.gerak ? Math.floor(e.langkah) % 4 : 0]; flip = false; }
          else if (e.type === 'tuyul') { img = Sprites.tuyul[e.gerak ? Math.floor(time * (e.state === 'santai' ? 6 : 12)) % 4 : 0]; }
          else { img = Sprites.leak[Math.floor(time * 7) % 2]; hOff = 12 + Math.sin(time * 3 + e.a) * 3; }
          const src = putih ? Sprites.warnai(img, '#ffffff') : img;
          pushBill(getTex(src, true), e.x, hOff, e.y, src.width * 1.1, src.height * 1.1, flip, 1, e.type === 'banaspati' || putih ? 1 : 0);
        }
      }

      // Bos (efek jurus/gelombang/jangkar + sosok bos Stylized 2.5D HD di atasnya!)
      if (bos && drawBossCanvas) {
        const bId = { candi: 'buto', kapal: 'nakhoda', kawah: 'penjaga', istana: 'durgasana', dasar: 'naga', pura: 'rangda', seger: 'ombak', mulutkala: 'kala' }[map.id];
        const lukis = typeof BosLukis !== 'undefined' && BosLukis.ada(bId) ? BosLukis.pose(bId, bos, player, time) : null;
        const hdB = !lukis && hdAda && bId ? SpritesHD.getBoss(bId, bos.state, Math.floor((bos.jalan || time) * 4) % 2) : null;
        if (!lukis) {
          bossG.clearRect(0, 0, BOSS_W, BOSS_H);
          bossG.save();
          bossG.translate(BOSS_W / 2 - bos.x, BOSS_H - 12 - bos.y);
          drawBossCanvas(bossG);
          bossG.restore();
          gl.bindTexture(gl.TEXTURE_2D, bossTex);
          gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, bossC);
          pushBill(bossTex, bos.x, 0, bos.y - 0.1, BOSS_W, BOSS_H, false, 1, 0.45);
        } else {
          partikelBos.push(...lukis.partikel);
          for (const l of lukis.bills) pushBill(getTex(l.im, false), l.x, l.y, l.z, l.w, l.h, l.flip, l.alpha, l.terang, l.tint, l.condong);
        }
        if (hdB) {
          const tintB = bos.kedip > 0 ? [2.6, 2.6, 2.6] : [1, 1, 1];
          const getar = ['ancang', 'semprot', 'raung', 'bidik', 'rapal', 'sembur', 'pusaran'].includes(bos.state) ? Math.sin(time * 60) * 1.8 : 0;
          pushBill(getTex(hdB, false), bos.x + getar, Math.max(0, bos.z || 0), bos.y + 0.1, TINGGI_BOS, TINGGI_BOS, false, 1, bos.kedip > 0 ? 1 : 0.25, tintB);
        }
      }

      // Pendamping saat melawan bos (Barong)
      const teman = bos && map.bos.modul.teman && map.bos.modul.teman(bos);
      if (teman && hdAda) pushBill(getTex(SpritesHD.getChar(teman.id, 'up', 0), false), teman.x, 0, teman.y, 32, 39 + Math.sin(time * 2.4) * 0.7, false, 1, 0.3);

      // Bayangan guling Jaka
      for (const bg of bayangGuling) {
        const img = Sprites.warnai(Sprites.chars.jaka[bg.dir][1], '#f2c55c');
        pushBill(getTex(img, true), bg.x, 2, bg.y - 0.1, img.width * 1.08, img.height * 1.08, false, bg.t * 2.4, 1);
      }

      // Jaka (memakai karakter stylized 2.5D HD yang halus!)
      if (mode !== 'cerita' || Pembuka.ADEGAN[adegan].tokoh) {
        const kedip = player.guling <= 0 && player.kebal > 0 && Math.floor(time * 16) % 2;
        if (!kedip) {
          const f = player.tebas > 0 ? 1 : player.moving ? Math.floor(player.walk) % 4 : 0;
          const hdJ = hdAda ? SpritesHD.getChar('jaka', player.dir, f) : null;
          if (hdJ) {
            const tintJ = player.guling > 0 ? [1.25, 1.15, 0.85] : [1, 1, 1];
            const nafas = player.moving ? 0 : Math.sin(time * 3) * 0.5;
            pushBill(getTex(hdJ, false), player.x, player.guling > 0 ? 4 : 0, player.y, 24, 29 + nafas, false, 1, player.guling > 0 ? 0.65 : 0.14, tintJ);
          } else {
            const img = Sprites.chars.jaka[player.dir][f];
            const src = player.guling > 0 ? Sprites.warnai(img, '#ffe9a8') : img;
            pushBill(getTex(src, true), player.x, player.guling > 0 ? 4 : 0, player.y, src.width * 1.08, src.height * 1.08, false, 1, player.guling > 0 ? 0.6 : 0);
          }
        }
      }

      bills.sort((a, b) => a.z - b.z);
      for (const bl of bills) {
        drawQuadTex(bl.tex, billboardVerts(bl.x, bl.y, bl.z, bl.w, bl.h, bl.flipX, bl.tilt, bl.swayX), [0, 0.55, 0.85], bl.alpha, bl.unlit, bl.tint);
      }

      // 6) Efek atas khusus peta (sinar cermin Kawah, semburan api, bayangan Jaka Istana, air mata Pelataran, petir & bola Durgasana, angin Lereng, cerita pembuka)
      dynTopG.clearRect(0, 0, DYN_W, DYN_H);
      dynTopG.save(); dynTopG.translate(-dx0, -dz0);
      const adaTop = drawTopHook(dynTopG);
      dynTopG.restore();
      if (adaTop) {
        gl.bindTexture(gl.TEXTURE_2D, dynTopTex);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, dynTopC);
        gl.depthMask(false);
        drawQuadTex(dynTopTex, groundQuadVerts(dx0, dz0, dx0 + DYN_W, dz0 + DYN_H, 10), [0, 1, 0], 1, 1);
        gl.depthMask(true);
      }

      // 7) Partikel 3D bercahaya (api obor, bola api, asap tungku, debu, kunang-kunang, daun, percikan tebasan)
      const pData = [];
      const addP = (x, y, z, r, g, b, a, sz) => pData.push(x, y, z, r, g, b, a, sz);
      for (const o of map.objects) {
        if (o.name === 'obor' || o.nyala) {
          const ox = o.x + o.img.width / 2, oz = o.base - 2;
          const fl = Math.sin(time * 13 + ox) * 1.5;
          addP(ox, 19.5 + fl * 0.5, oz, 1.0, 0.48, 0.14, 0.92, 11 + fl);
          addP(ox, 20.5 + fl * 0.3, oz, 1.0, 0.90, 0.45, 0.95, 6);
        }
      }
      for (const f of fires) {
        if (f.batu) addP(f.x, 12, f.y, 0.65, 0.68, 0.70, 1, 12);
        else if (f.air) { addP(f.x, 12, f.y, 0.25, 0.82, 0.94, 0.95, 16); addP(f.x, 12.5, f.y, 0.88, 1.0, 1.0, 1, 8); }
        else { addP(f.x, 12, f.y, 1.0, 0.42, 0.12, 0.95, 16); addP(f.x, 12.5, f.y, 1.0, 0.92, 0.55, 1, 8); }
      }
      for (const p of puffs) {
        const c = p.warna && p.warna[0] === '#' ? [parseInt(p.warna.slice(1, 3), 16) / 255, parseInt(p.warna.slice(3, 5), 16) / 255, parseInt(p.warna.slice(5, 7), 16) / 255] : [1, 0.9, 0.7];
        addP(p.x, 9 + (0.6 - p.t) * 16, p.y, c[0], c[1], c[2], Math.min(1, p.t * 2.5), 7.5);
      }
      for (const q of partikelBos) addP(...q);
      if (map.id === 'desa') for (const s of smoke) addP(s.x, 38 + s.a * 14, 232 - s.a * 3, 0.92, 0.88, 0.84, 0.38 * (1 - s.a / 2.6), 11 + s.a * 7);
      for (const l of melayang) {
        const mx = tx - 210 + (((l.x - (tx - 210)) % 420) + 420) % 420;
        const mz = tz - 160 + (((l.y - (tz - 160)) % 320) + 320) % 320;
        if (map.id === 'kawah') addP(mx, 14 + ((time * 18 + l.s * 12) % 48), mz, 1.0, 0.55, 0.18, 0.85, 5.5);
        else if (map.malam) { const a = Math.sin(time * 2 + l.s * 4); if (a > 0) addP(mx, 14 + Math.sin(time + l.s) * 8, mz, 0.92, 0.98, 0.58, a * 0.9, 6.5); }
        else addP(mx, 28 + Math.sin(time * 1.4 + l.s) * 10, mz, l.s > 3 ? 0.92 : 0.72, l.s > 3 ? 0.74 : 0.82, 0.34, 0.78, 4.5);
      }

      if (pData.length) {
        gl.useProgram(partProg);
        gl.uniformMatrix4fv(lp.uVP, false, curVP);
        gl.uniform1f(lp.uScale, fboH * 0.85);
        gl.depthMask(false);
        gl.bindBuffer(gl.ARRAY_BUFFER, partBuf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pData), gl.DYNAMIC_DRAW);
        gl.enableVertexAttribArray(lp.aPos); gl.vertexAttribPointer(lp.aPos, 3, gl.FLOAT, false, 32, 0);
        gl.enableVertexAttribArray(lp.aCol); gl.vertexAttribPointer(lp.aCol, 4, gl.FLOAT, false, 32, 12);
        gl.enableVertexAttribArray(lp.aSize); gl.vertexAttribPointer(lp.aSize, 1, gl.FLOAT, false, 32, 28);
        gl.drawArrays(gl.POINTS, 0, pData.length / 8);
        gl.depthMask(true);
      }

      // ---------- PASS 2: POST-PROCESSING TILT-SHIFT DOF + GOD RAYS + BLOOM ----------
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
      gl.useProgram(postProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fboTex);
      gl.uniform1i(lpost.uScene, 0);
      gl.uniform2f(lpost.uTexel, 1 / fboW, 1 / fboH);
      gl.uniform1f(lpost.uRays, atmos.rays);
      gl.uniform1f(lpost.uTime, time);
      gl.uniform1f(lpost.uNight, atmos.night);
      gl.bindBuffer(gl.ARRAY_BUFFER, fsBuf);
      gl.enableVertexAttribArray(lpost.aPos); gl.vertexAttribPointer(lpost.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // Proyeksi titik dunia 3D (wx, wy, wz) -> koordinat CSS layar (untuk HUD/penanda tajam)
    function project(wx, wy, wz) {
      const m = curVP;
      const cx = m[0] * wx + m[4] * wy + m[8] * wz + m[12];
      const cy = m[1] * wx + m[5] * wy + m[9] * wz + m[13];
      const cw = m[3] * wx + m[7] * wy + m[11] * wz + m[15];
      if (cw <= 0.01) return null;
      return { x: (cx / cw * 0.5 + 0.5) * cssW, y: (0.5 - cy / cw * 0.5) * cssH };
    }

    // Raycast klik mouse/sentuh ke bidang tanah Y=0 -> koordinat peta 2D (x, y)
    function raycastGround(clientX, clientY) {
      if (!curCam) return null;
      const r = canvas.getBoundingClientRect();
      const nx = ((clientX - r.left) / r.width) * 2 - 1;
      const ny = 1 - ((clientY - r.top) / r.height) * 2;
      const th = Math.tan(FOV / 2);
      const { right, up, fwd, eye } = curCam;
      const dx = fwd[0] + right[0] * (nx * curAspect * th) + up[0] * (ny * th);
      const dy = fwd[1] + right[1] * (nx * curAspect * th) + up[1] * (ny * th);
      const dz = fwd[2] + right[2] * (nx * curAspect * th) + up[2] * (ny * th);
      if (Math.abs(dy) < 0.0001) return null;
      const t = -eye[1] / dy;
      if (t <= 0) return null;
      return { x: eye[0] + dx * t, y: eye[2] + dz * t };
    }

    return { render, resize, project, raycastGround, segarkanAset };
  }

  return { buat };
})();
