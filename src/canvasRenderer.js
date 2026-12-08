const VERTEX_SHADER = `#version 300 es
in vec2 a_pos;
out vec2 v_screenUv;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
  v_screenUv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
}
`;

// 16-tap Catmull-Rom bicubic resampling + gentle Contrast-Adaptive Sharpening (CAS)
// Produces crisp HiDPI/4K edges on hair, eyes, and typography without amplifying flat-area noise.
const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform sampler2D u_tex;
uniform vec2 u_texSize;
uniform vec2 u_uvOffset;
uniform vec2 u_uvScale;
uniform float u_sharpness;

in vec2 v_screenUv;
out vec4 outColor;

vec4 catmullRomWeights(float t) {
  float t2 = t * t;
  float t3 = t2 * t;
  return vec4(
    -0.5 * t + t2 - 0.5 * t3,
     1.0 - 2.5 * t2 + 1.5 * t3,
     0.5 * t + 2.0 * t2 - 1.5 * t3,
    -0.5 * t2 + 0.5 * t3
  );
}

vec3 sampleBicubic(vec2 uv) {
  vec2 texCoord = uv * u_texSize - 0.5;
  vec2 f = fract(texCoord);
  vec2 base = floor(texCoord);

  vec4 wx = catmullRomWeights(f.x);
  vec4 wy = catmullRomWeights(f.y);
  vec2 invSize = 1.0 / u_texSize;

  vec3 color = vec3(0.0);
  for (int j = -1; j <= 2; j++) {
    vec3 row = vec3(0.0);
    float py = clamp((base.y + float(j) + 0.5) * invSize.y, 0.0, 1.0);
    for (int i = -1; i <= 2; i++) {
      float px = clamp((base.x + float(i) + 0.5) * invSize.x, 0.0, 1.0);
      row += texture(u_tex, vec2(px, py)).rgb * wx[i + 1];
    }
    color += row * wy[j + 1];
  }
  return clamp(color, 0.0, 1.0);
}

void main() {
  vec2 uv = u_uvOffset + v_screenUv * u_uvScale;
  vec2 invSize = 1.0 / u_texSize;

  vec3 center = sampleBicubic(uv);
  vec3 top    = texture(u_tex, uv + vec2(0.0, -invSize.y)).rgb;
  vec3 bottom = texture(u_tex, uv + vec2(0.0,  invSize.y)).rgb;
  vec3 left   = texture(u_tex, uv + vec2(-invSize.x, 0.0)).rgb;
  vec3 right  = texture(u_tex, uv + vec2( invSize.x, 0.0)).rgb;

  vec3 minRgb = min(center, min(min(top, bottom), min(left, right)));
  vec3 maxRgb = max(center, max(max(top, bottom), max(left, right)));

  // Adaptive weight attenuates sharpening in very dark/flat or already high-contrast zones
  vec3 amp = clamp(min(minRgb, 1.0 - maxRgb) / max(maxRgb, vec3(0.001)), 0.0, 1.0);
  amp = sqrt(amp);

  // Subtle threshold to avoid sharpening minor JPEG compression blocks in dark shadows
  float luma = dot(center, vec3(0.299, 0.587, 0.114));
  float shadowGate = smoothstep(0.04, 0.16, luma);

  vec3 weight = amp * (-u_sharpness * 0.18 * shadowGate);
  vec3 sharpened = (center + (top + bottom + left + right) * weight) / (1.0 + 4.0 * weight);

  outColor = vec4(clamp(sharpened, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function createCanvasRenderer(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
  });

  if (gl) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);

    if (vs && fs) {
      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);

      if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const quadBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
          gl.STATIC_DRAW
        );

        const posLoc = gl.getAttribLocation(program, 'a_pos');
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);

        const uTexSize = gl.getUniformLocation(program, 'u_texSize');
        const uUvOffset = gl.getUniformLocation(program, 'u_uvOffset');
        const uUvScale = gl.getUniformLocation(program, 'u_uvScale');
        const uSharpness = gl.getUniformLocation(program, 'u_sharpness');

        let uploadedIndex = -1;
        let texW = 0;
        let texH = 0;

        return {
          mode: 'webgl2',
          clearGround(vw, vh, dpr) {
            gl.viewport(0, 0, Math.round(vw * dpr), Math.round(vh * dpr));
            // #140c06 -> (20/255, 12/255, 6/255)
            gl.clearColor(20 / 255, 12 / 255, 6 / 255, 1);
            gl.clear(gl.COLOR_BUFFER_BIT);
          },
          draw(drawable, frameIndex, { offsetX, offsetY, drawW, drawH, vw, vh, dpr }) {
            const imgW = drawable.width || drawable.naturalWidth;
            const imgH = drawable.height || drawable.naturalHeight;
            if (!imgW || !imgH) return;

            gl.viewport(0, 0, Math.round(vw * dpr), Math.round(vh * dpr));
            gl.useProgram(program);
            gl.bindVertexArray(vao);
            gl.bindTexture(gl.TEXTURE_2D, tex);

            if (frameIndex !== uploadedIndex) {
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, drawable);
              uploadedIndex = frameIndex;
              texW = imgW;
              texH = imgH;
            }

            gl.uniform2f(uTexSize, texW, texH);
            gl.uniform2f(uUvOffset, -offsetX / drawW, -offsetY / drawH);
            gl.uniform2f(uUvScale, vw / drawW, vh / drawH);
            gl.uniform1f(uSharpness, 0.55);

            gl.drawArrays(gl.TRIANGLES, 0, 6);
          },
          destroy() {
            gl.deleteTexture(tex);
            gl.deleteBuffer(quadBuf);
            gl.deleteVertexArray(vao);
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
          },
        };
      }
      gl.deleteProgram(program);
    }
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
  }

  // Fallback: Canvas 2D high-quality resampling
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return null;

  return {
    mode: '2d',
    clearGround(vw, vh, dpr) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.fillStyle = '#140c06';
      ctx.fillRect(0, 0, vw, vh);
    },
    draw(drawable, _frameIndex, { offsetX, offsetY, drawW, drawH, dpr }) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(drawable, offsetX, offsetY, drawW, drawH);
    },
    destroy() {},
  };
}

