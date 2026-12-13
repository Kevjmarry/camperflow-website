/*
 * Flowing ribbon, drawn with WebGL on one viewport-sized canvas (see AnimatedRibbon).
 *
 * The ribbon follows the same path as the SVG fallback: it swings between x≈12 and x≈88
 * (in 0–100 units of the page width) twice down the page (0–1000 units of the page height).
 * The canvas stays fixed to the viewport; each frame it is told where the page is, so it
 * only draws the part of the ribbon that is on screen, however long the page is.
 *
 * Motion: the curve sways slowly, small waves travel down it, and a twist rolls along
 * its length, so the band narrows, flips to its lighter back side and widens again,
 * like a strip of silk. Colours: brand blue → cyan on the front, periwinkle on the back,
 * a moving sheen, a soft outer glow and a thin cyan strand beside it.
 */

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;    // canvas size, device px
uniform vec4 uPage;   // page box in canvas px: left, top (from the viewport top), width, height
uniform float uTime;  // seconds
uniform float uDpr;

const float PI = 3.14159265;

// Ribbon centre in 0–100 width units at page height y (0–1000 units).
float centre(float y, float t) {
  float sway = 0.16 * sin(t * 0.21) + 0.09 * sin(t * 0.13 + 1.7);
  float x = 50.0 + 38.0 * cos(PI * (y + 30.0) / 255.0 + sway);
  x += 2.0 * sin(y * 0.021 - t * 0.35) + 1.1 * sin(y * 0.047 + t * 0.27);
  return x;
}

// One strand, premultiplied colour. d = signed distance across the strand in px.
vec4 strand(float d, float halfW, float theta, float strength) {
  float c = cos(theta);
  float face = max(abs(c), 0.1);              // the band narrows as it turns edge-on
  float w = halfW * face;
  float edge = 1.0 - smoothstep(w - 1.5 * uDpr, w + 0.6 * uDpr, abs(d));
  float s = clamp(d / w, -1.0, 1.0);          // -1 … 1 across the visible face
  float u = s * 0.5 + 0.5;

  vec3 blue = vec3(0.145, 0.388, 0.922);
  vec3 cyan = vec3(0.0, 0.84, 0.957);
  vec3 peri = vec3(0.53, 0.64, 0.98);
  vec3 front = mix(blue, cyan, smoothstep(0.2, 1.0, u));
  vec3 back = mix(peri, blue, u * 0.7);
  vec3 col = (c > 0.0 ? front : back) * (0.7 + 0.3 * abs(c));

  float sheen = exp(-pow((s - 0.5 * sin(theta)) / 0.3, 2.0)) * (0.25 + 0.45 * abs(sin(theta)));
  col = mix(col, vec3(0.86, 0.92, 1.0), sheen * 0.55);

  float a = strength * edge * (0.72 + 0.28 * abs(c));
  return vec4(col * a, a);
}

void main() {
  float fx = gl_FragCoord.x - uPage.x;
  float fy = (uRes.y - gl_FragCoord.y) - uPage.y;
  float y = fy / uPage.w * 1000.0;            // page height units
  float x = fx / uPage.z * 100.0;             // page width units

  float fade = smoothstep(-30.0, 40.0, y) * (1.0 - smoothstep(930.0, 1000.0, y));
  if (fade <= 0.0) { gl_FragColor = vec4(0.0); return; }

  float t = uTime;
  float sx = uPage.z / 100.0;                 // px per width unit
  float sy = uPage.w / 1000.0;                // px per height unit
  float halfW = clamp(uPage.z * 0.03, 14.0 * uDpr, 56.0 * uDpr);

  // Main band: perpendicular distance to the curve, so it keeps its width on the slopes.
  float cx = centre(y, t);
  float slope = (centre(y + 0.5, t) - centre(y - 0.5, t)) * sx / sy;
  float d = (x - cx) * sx / sqrt(1.0 + slope * slope);
  if (abs(d) > halfW * 5.0) { gl_FragColor = vec4(0.0); return; }

  float theta = y * 0.017 - t * 0.42;
  vec4 band = strand(d, halfW, theta, 0.5);

  // Thin cyan strand running beside it, slightly out of step.
  float t2 = t * 1.12 + 3.0;
  float cx2 = centre(y, t2) + 3.2;
  float slope2 = (centre(y + 0.5, t2) - centre(y - 0.5, t2)) * sx / sy;
  float d2 = (x - cx2) * sx / sqrt(1.0 + slope2 * slope2);
  vec4 thin = strand(d2, halfW * 0.28, y * 0.021 - t * 0.5 + 1.3, 0.42);

  // Soft atmosphere around the band.
  float g = 0.11 * exp(-pow(d / (halfW * 2.6), 2.0));
  vec4 glow = vec4(vec3(0.055, 0.647, 0.914) * g, g);

  vec4 col = band + thin * (1.0 - band.a);
  col = col + glow * (1.0 - col.a);
  gl_FragColor = col * fade;
}
`;

export type Ribbon = {draw: (time: number) => void; dispose: () => void};

function compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('[ribbon] shader:', gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

/** Sets up the ribbon on a canvas, or returns null when WebGL isn't available. */
export function createRibbon(canvas: HTMLCanvasElement, page: HTMLElement): Ribbon | null {
  const gl = canvas.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false});
  if (!gl) return null;
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  // One triangle that covers the whole canvas.
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uPage = gl.getUniformLocation(prog, 'uPage');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uDpr = gl.getUniformLocation(prog, 'uDpr');

  return {
    draw(time) {
      // The ribbon is soft, so 1.25× is sharp enough and keeps the pixel count down.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const r = page.getBoundingClientRect();
      const c = canvas.getBoundingClientRect();
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      gl.uniform4f(uPage, (r.left - c.left) * dpr, (r.top - c.top) * dpr, Math.max(1, r.width * dpr), Math.max(1, r.height * dpr));
      gl.uniform1f(uTime, time);
      gl.uniform1f(uDpr, dpr);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}
