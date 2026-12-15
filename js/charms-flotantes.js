/* Love Stories v2 · Charms flotando
   Módulo aislado. three.js (planos instanciados con atlas) + física de resorte propia.
   Escrito desde cero para este sitio.

   Uso:
     import { crear } from './charms-flotantes.min.js';
     const h = crear(contenedor, { atlas, datos, liviano, alElegir });
     h.orden(0..1)   // 0 = sueltos, 1 = pulsera cerrada
     h.pausa(true|false)
     h.destruir()
*/
import {
  WebGLRenderer, Scene, OrthographicCamera, PlaneGeometry, InstancedMesh, ShaderMaterial, Mesh,
  InstancedBufferAttribute, TextureLoader, LinearFilter, LinearMipmapLinearFilter, NoColorSpace,
  Object3D, Vector2, Vector3, DoubleSide, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, DynamicDrawUsage
} from 'three';

const N_ONDAS = 8;

import { repartir, pulsera, hayWebGL } from './charms-base.js';
export { repartir, pulsera, hayWebGL };

const VERT_CHARM = /* glsl */`
  attribute vec4 aUv;      // x,y = esquina de la celda; z,w = tamaño de la celda (0..1 del atlas)
  attribute float aLuz;
  varying vec2 vUv; varying float vLuz;
  uniform float uSombra;   // 1 = pasada de sombra
  uniform vec2 uCorr;
  void main(){
    vUv = aUv.xy + uv * aUv.zw; vLuz = aLuz;
    vec4 p = instanceMatrix * vec4(position, 1.0);
    p.xy += uCorr * uSombra;
    gl_Position = projectionMatrix * modelViewMatrix * p;
  }`;
const FRAG_CHARM = /* glsl */`
  precision highp float;
  uniform sampler2D uAtlas; uniform float uSombra; uniform vec2 uTexel; uniform float uOpacidad;
  varying vec2 vUv; varying float vLuz;
  void main(){
    if (uSombra > 0.5) {
      // sombra corta: 5 lecturas del alfa, sin texturas extra
      float a = texture2D(uAtlas, vUv).a * 0.32;
      a += texture2D(uAtlas, vUv + uTexel * vec2( 14.0, 0.0)).a * 0.17;
      a += texture2D(uAtlas, vUv + uTexel * vec2(-14.0, 0.0)).a * 0.17;
      a += texture2D(uAtlas, vUv + uTexel * vec2(0.0,  14.0)).a * 0.17;
      a += texture2D(uAtlas, vUv + uTexel * vec2(0.0, -14.0)).a * 0.17;
      a *= 0.2 * uOpacidad;
      gl_FragColor = vec4(vec3(0.24, 0.04, 0.14) * a, a);
    } else {
      vec4 c = texture2D(uAtlas, vUv);          // el atlas ya viene premultiplicado
      c.rgb *= vLuz;                              // brillo leve al inclinarse, nunca desenfoque
      gl_FragColor = c * uOpacidad;
    }
  }`;
const VERT_LIQ = /* glsl */`
  varying vec2 vP; uniform vec2 uTam;
  void main(){ vP = uv * uTam; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }`;
const FRAG_LIQ = /* glsl */`
  precision highp float;
  varying vec2 vP; uniform vec2 uTam; uniform float uT; uniform vec3 uOndas[${N_ONDAS}];
  uniform vec3 uBase; uniform vec3 uTinte;
  float alto(vec2 p){
    float h = 0.0;
    // oleaje lento
    h += sin(p.x * 0.0052 + uT * 0.34) * cos(p.y * 0.0061 - uT * 0.27) * 0.55;
    h += sin((p.x + p.y) * 0.0034 - uT * 0.21) * 0.45;
    // anillos que nacen en el cursor y se apagan
    for (int i = 0; i < ${N_ONDAS}; i++) {
      float e = uT - uOndas[i].z;
      if (e > 0.0 && e < 2.2) {
        float d = distance(p, uOndas[i].xy);
        float fr = e * 210.0;
        float an = exp(-pow((d - fr) / 34.0, 2.0));
        h += sin((d - fr) * 0.085) * an * (1.0 - e / 2.2) * 1.5;
      }
    }
    return h;
  }
  void main(){
    float e = 2.0;
    float h = alto(vP);
    vec2 n = vec2(alto(vP + vec2(e, 0.0)) - h, alto(vP + vec2(0.0, e)) - h) / e;
    float luz = dot(n, vec2(-0.7, 0.7));
    vec3 c = uBase + uTinte * clamp(luz * 9.0, -1.0, 1.0);
    // borde inferior un punto más tibio, para que el blanco no sea plano
    c -= vec3(0.012, 0.02, 0.016) * smoothstep(0.35, 1.0, 1.0 - vP.y / uTam.y);
    gl_FragColor = vec4(c, 1.0);
  }`;

export function crear(cont, op) {
  const liviano = !!op.liviano;
  const datos = op.datos, cols = datos.cols, filas = datos.filas;
  const lista = liviano ? datos.charms.filter((c, i) => i % 2 === 0).slice(0, 18) : datos.charms;
  const n = lista.length;
  const dprMax = liviano ? 1.5 : 2;

  const rend = new WebGLRenderer({ antialias: false, alpha: liviano, powerPreference: 'high-performance', premultipliedAlpha: true });
  rend.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprMax));
  rend.setClearColor(0xfcfbf8, liviano ? 0 : 1);
  const lienzo = rend.domElement; lienzo.className = 'flot__lienzo'; lienzo.setAttribute('aria-hidden', 'true');
  cont.appendChild(lienzo);

  const escena = new Scene();
  const cam = new OrthographicCamera(0, 1, 0, 1, -1000, 1000);
  let W = 1, H = 1, casa = [], aro = [];

  /* --- líquido (solo en la versión completa) --- */
  let liq = null; const ondas = [];
  if (!liviano) {
    for (let i = 0; i < N_ONDAS; i++) ondas.push(new Vector3(0, 0, -10));
    liq = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({
      vertexShader: VERT_LIQ, fragmentShader: FRAG_LIQ, depthTest: false, depthWrite: false,
      uniforms: { uT: { value: 0 }, uTam: { value: new Vector2(1, 1) }, uOndas: { value: ondas },
        uBase: { value: new Vector3(0.988, 0.984, 0.973) }, uTinte: { value: new Vector3(0.020, 0.026, 0.024) } }
    }));
    liq.frustumCulled = false; liq.renderOrder = 0; escena.add(liq);
  }

  /* --- charms: una malla instanciada para la sombra y otra para el charm --- */
  const geo = new PlaneGeometry(1, 1);
  const uvs = new Float32Array(n * 4), luces = new Float32Array(n).fill(1);
  lista.forEach((c, i) => {
    const k = datos.charms.indexOf(c), cx = k % cols, cy = Math.floor(k / cols);
    // recorte exacto del charm dentro de su celda (flipY: la fila 0 del atlas queda arriba)
    const w = c.w / cols, h = c.h / filas;
    uvs[i * 4] = (cx + 0.5) / cols - w / 2; uvs[i * 4 + 1] = 1 - (cy + 0.5) / filas - h / 2; uvs[i * 4 + 2] = w; uvs[i * 4 + 3] = h;
  });
  geo.setAttribute('aUv', new InstancedBufferAttribute(uvs, 4));
  const aLuz = new InstancedBufferAttribute(luces, 1); aLuz.setUsage(DynamicDrawUsage); geo.setAttribute('aLuz', aLuz);
  const uni = () => ({ uAtlas: { value: null }, uSombra: { value: 0 }, uTexel: { value: new Vector2(1 / 4096, 1 / 2560) }, uCorr: { value: new Vector2(3, 5) }, uOpacidad: { value: 0 } });
  const mat = (sombra) => { const m = new ShaderMaterial({ vertexShader: VERT_CHARM, fragmentShader: FRAG_CHARM, uniforms: uni(), transparent: true, depthTest: false, depthWrite: false, side: DoubleSide,
    blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor });
    m.uniforms.uSombra.value = sombra ? 1 : 0; return m; };
  const mSombra = new InstancedMesh(geo, mat(true), n), mCharm = new InstancedMesh(geo, mat(false), n);
  mSombra.renderOrder = 1; mCharm.renderOrder = 2; mSombra.frustumCulled = mCharm.frustumCulled = false;
  mCharm.instanceMatrix.setUsage(DynamicDrawUsage); mSombra.instanceMatrix = mCharm.instanceMatrix;
  escena.add(mSombra, mCharm);

  /* --- estado físico de cada charm --- */
  const E = lista.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, vr: 0, ix: 0, iy: 0, s: 0, hover: 0 }));
  let listo = false, orden = 0, ordenMeta = 0, t0 = performance.now(), ult = t0, raf = 0, pausado = false, visible = true;
  const raton = { x: -9999, y: -9999, vx: 0, vy: 0, dentro: false, ux: 0, uy: 0, ut: 0, act: 0 };
  let iOnda = 0, encima = -1;

  function medir() {
    const r = cont.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    rend.setSize(W, H, false); lienzo.style.width = W + 'px'; lienzo.style.height = H + 'px';
    cam.left = 0; cam.right = W; cam.top = 0; cam.bottom = H; cam.updateProjectionMatrix();
    if (liq) liq.material.uniforms.uTam.value.set(W, H);
    const ev = op.evitar ? op.evitar() : null;
    casa = repartir(n, W, H, ev); aro = pulsera(n, W, H, op.aro ? op.aro(W, H) : null);
    E.forEach((e, i) => { if (!listo) { const d = op.desde && op.desde[i]; e.x = d ? d.x : casa[i].x; e.y = d ? d.y : casa[i].y; e.r = d ? d.r : casa[i].r; if (d) e.s = 1; } });
  }

  const o3 = new Object3D();
  function cuadro(ahora) {
    raf = 0; if (pausado || !visible) return;
    raf = requestAnimationFrame(cuadro);
    let dt = (ahora - ult) / 1000; ult = ahora; if (dt > 0.05) dt = 0.05;
    const t = (ahora - t0) / 1000;
    orden += (ordenMeta - orden) * Math.min(1, dt * 7);
    const K = 38, D = 7, RADIO = liviano ? 130 : 190;
    let cerca = -1, dMin = 1e9;
    // el empuje vive mientras el mouse se mueve; con el mouse quieto se apaga y los charms vuelven a su sitio (así se pueden elegir)
    if (ahora - raton.ut > 90) raton.act = Math.max(0, raton.act - dt * 7);
    for (let i = 0; i < n; i++) {
      const e = E[i], c = casa[i], a = aro[i], esCol = lista[i].col;
      // cada charm sale hacia la pulsera con un pequeño desfase, para que no se muevan en bloque
      const oi = Math.min(1, Math.max(0, orden * 1.35 - (i / n) * 0.35)), o = oi * oi * (3 - 2 * oi);
      const flota = 1 - o;
      const hx = c.x + (a.x - c.x) * o + Math.sin(t * 0.5 + c.fase) * 7 * flota;
      const hy = c.y + (a.y - c.y) * o + Math.cos(t * 0.43 + c.fase * 1.7) * 9 * flota;
      const tam = c.t + (a.t - c.t) * o;
      e.hx = hx; e.hy = hy;
      let fx = (hx - e.x) * K - e.vx * D, fy = (hy - e.y) * K - e.vy * D;
      if (raton.dentro) {
        const dx = e.x - raton.x, dy = e.y - raton.y, d = Math.hypot(dx, dy) || 1;
        if (d < RADIO && i !== encima) { // el que está bajo el cursor no se aparta
          const f = (1 - d / RADIO) * raton.act; // se aparta, y además lo arrastra un poco la estela del cursor
          fx += (dx / d) * f * f * 2600 * flota + raton.vx * f * 2.2;
          fy += (dy / d) * f * f * 2600 * flota + raton.vy * f * 2.2;
        }
        if (d < tam * 0.55 && d < dMin) { dMin = d; cerca = i; }
      }
      e.vx += fx * dt; e.vy += fy * dt; e.x += e.vx * dt; e.y += e.vy * dt;
      // giro: vuelve a su ángulo; los colgantes se balancean con la velocidad
      const rMeta = c.r * flota + (esCol ? 0 : a.r) * o + (esCol ? -e.vx * 0.0016 : e.vx * 0.0005);
      e.vr += ((rMeta - e.r) * (esCol ? 26 : 44) - e.vr * (esCol ? 3.2 : 7)) * dt; e.r += e.vr * dt;
      // inclinación 3D según la velocidad
      const ixM = Math.max(-0.5, Math.min(0.5, -e.vy * 0.0022)), iyM = Math.max(-0.5, Math.min(0.5, e.vx * 0.0022));
      e.ix += (ixM - e.ix) * Math.min(1, dt * 9); e.iy += (iyM - e.iy) * Math.min(1, dt * 9);
      e.hover += ((i === encima ? 1 : 0) - e.hover) * Math.min(1, dt * 12);
      e.s += (1 - e.s) * Math.min(1, dt * (5 + (i % 7)));          // entrada escalonada
      const esc = tam * (0.2 + 0.8 * e.s) * (1 + e.hover * 0.12);
      const an = lista[i].w, al = lista[i].h, m = Math.max(an, al);
      o3.position.set(e.x, e.y, 0); o3.rotation.set(e.ix, e.iy, -e.r);
      o3.scale.set(esc * an / m, -esc * al / m, 1);               // y invertida: la cámara mira con el origen arriba
      o3.updateMatrix(); mCharm.setMatrixAt(i, o3.matrix);
      luces[i] = 1 + Math.abs(e.iy) * 0.16 + e.hover * 0.05;
    }
    encima = cerca;
    lienzo.parentNode.classList.toggle('es-sobre', encima >= 0);
    mCharm.instanceMatrix.needsUpdate = true; aLuz.needsUpdate = true;
    const op01 = Math.min(1, (ahora - tListo) / 500);
    mCharm.material.uniforms.uOpacidad.value = op01; mSombra.material.uniforms.uOpacidad.value = op01;
    if (liq) liq.material.uniforms.uT.value = t;
    raton.vx *= 0.86; raton.vy *= 0.86;
    rend.render(escena, cam);
  }
  let tListo = 0;
  function andar() { if (!raf && listo && !pausado && visible) { ult = performance.now(); raf = requestAnimationFrame(cuadro); } }

  /* --- entrada: mouse y dedo --- */
  function mover(ev) {
    const r = cont.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, ah = performance.now();
    const dt = Math.max(8, ah - raton.ut);
    if (raton.dentro) { raton.vx = (x - raton.x) / dt * 16; raton.vy = (y - raton.y) / dt * 16; }
    raton.x = x; raton.y = y; raton.dentro = y > -40 && y < H + 40; raton.ut = ah; raton.act = 1;
    if (liq && Math.hypot(x - raton.ux, y - raton.uy) > 70) { onda(x, y); raton.ux = x; raton.uy = y; }
  }
  function onda(x, y) { if (!liq) return; ondas[iOnda].set(x, H - y, (performance.now() - t0) / 1000); iOnda = (iOnda + 1) % N_ONDAS; }
  function salir() { raton.dentro = false; encima = -1; }
  function tocar(ev) {
    if (ev.target.closest && ev.target.closest('a,button,.ficha')) return;
    const r = cont.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
    let k = -1, dm = 1e9;
    // cuenta donde está el charm y también su sitio (si el cursor lo acaba de apartar, el clic igual lo encuentra)
    for (let i = 0; i < n; i++) { const d = Math.min(Math.hypot(E[i].x - x, E[i].y - y), E[i].hx == null ? 1e9 : Math.hypot(E[i].hx - x, E[i].hy - y) + 6); if (d < Math.max(56, casa[i].t * 0.8) && d < dm) { dm = d; k = i; } }
    onda(x, y);
    if (k >= 0) { E[k].vr += 9; E[k].vy -= 220; if (op.alElegir) op.alElegir(lista[k], { x: E[k].x, y: E[k].y, t: casa[k].t }); }
    else if (op.alElegir) op.alElegir(null);
  }
  const zona = op.zona || cont;
  zona.addEventListener('pointermove', mover, { passive: true });
  zona.addEventListener('pointerleave', salir, { passive: true });
  zona.addEventListener('click', tocar);

  /* --- pausa fuera de pantalla y con la pestaña oculta --- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) andar(); }, { rootMargin: '80px' }) : null;
  if (io) io.observe(cont);
  const vis = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else andar(); };
  document.addEventListener('visibilitychange', vis);
  let rz = 0; const alMedir = () => { clearTimeout(rz); rz = setTimeout(() => { medir(); andar(); }, 120); };
  addEventListener('resize', alMedir);

  /* --- textura: una sola imagen --- */
  const listoP = new Promise((ok, mal) => {
    new TextureLoader().load(op.atlas, (tx) => {
      tx.colorSpace = NoColorSpace; tx.premultiplyAlpha = true; tx.generateMipmaps = true;
      tx.minFilter = LinearMipmapLinearFilter; tx.magFilter = LinearFilter;
      tx.anisotropy = Math.min(8, rend.capabilities.getMaxAnisotropy());
      [mCharm, mSombra].forEach((m) => { m.material.uniforms.uAtlas.value = tx; m.material.uniforms.uTexel.value.set(1 / tx.image.width, 1 / tx.image.height); });
      medir(); listo = true; tListo = performance.now(); cont.classList.add('es-vivo'); andar(); ok();
    }, undefined, mal);
  });
  lienzo.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; if (op.alFallar) op.alFallar(); });

  return {
    listo: listoP, n,
    orden(v) { ordenMeta = Math.max(0, Math.min(1, v)); },
    pausa(v) { pausado = !!v; if (pausado) { cancelAnimationFrame(raf); raf = 0; } else andar(); },
    medir() { medir(); },
    estado() { return { cuadros: rend.info.render.frame, visible, pausado, n, W, H }; },
    posiciones() { return E.map((e, i) => ({ x: e.x, y: e.y, n: lista[i].n })); },
    destruir() {
      cancelAnimationFrame(raf); if (io) io.disconnect(); document.removeEventListener('visibilitychange', vis); removeEventListener('resize', alMedir);
      zona.removeEventListener('pointermove', mover); zona.removeEventListener('pointerleave', salir); zona.removeEventListener('click', tocar);
      geo.dispose(); mCharm.material.dispose(); mSombra.material.dispose(); if (liq) { liq.geometry.dispose(); liq.material.dispose(); }
      rend.dispose(); lienzo.remove();
    }
  };
}
