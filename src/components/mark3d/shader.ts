export const vertexShader = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

// Ray-marches the R mark as a solid with rounded edges. The strokes match the paths in LogoMark.
export const fragmentShader = `
precision highp float;
uniform float uRes;
uniform vec2 uRot;
uniform vec3 uInk;
uniform vec3 uAccent;

const float HALF_STROKE = 0.2;
const float DEPTH = 0.3;
const float BEVEL = 0.05;
const float GROUND = -1.3;

mat3 rot;

float box(vec2 p, vec2 center, vec2 size) {
  vec2 d = abs(p - center) - size;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float letter(vec2 p) {
  float stem = box(p, vec2(-0.733, 0.1), vec2(HALF_STROKE, 1.1));

  // Both bars and the round end are one shape, so no seam shows where they meet.
  vec2 q = p - vec2(0.167, 0.433);
  float bowl = (q.x > 0.0 ? abs(length(q) - 0.567) : abs(abs(q.y) - 0.567)) - HALF_STROKE;
  bowl = max(bowl, -q.x - 1.1);

  vec2 a = vec2(0.133, -0.133);
  vec2 b = vec2(0.767, -1.0);
  vec2 u = normalize(b - a);
  vec2 m = p - (a + b) * 0.5;
  float leg = box(vec2(dot(m, u), dot(m, vec2(-u.y, u.x))), vec2(0.0), vec2(length(b - a) * 0.5, HALF_STROKE));
  return min(min(stem, bowl), leg);
}

float solid(vec3 p) {
  vec2 w = vec2(letter(p.xy) + BEVEL, abs(p.z) - DEPTH + BEVEL);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - BEVEL;
}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(0.002, -0.002);
  return normalize(e.xyy * solid(p + e.xyy) + e.yyx * solid(p + e.yyx) + e.yxy * solid(p + e.yxy) + e.xxx * solid(p + e.xxx));
}

// A studio: dim room, one large soft light above left, a narrow strip on the right.
float studio(vec3 r) {
  float room = mix(0.04, 0.45, smoothstep(-0.4, 1.0, r.y));
  float key = smoothstep(0.62, 1.0, dot(r, normalize(vec3(-0.5, 0.5, 0.75))));
  float strip = smoothstep(0.88, 0.94, dot(r, normalize(vec3(0.95, 0.12, 0.3))));
  return room + key * 3.2 + strip * 6.0;
}

vec3 shade(vec3 p, vec3 rd) {
  vec3 n = rot * normalAt(p);
  vec3 r = reflect(rd, n);
  float fresnel = 0.045 + 0.955 * pow(1.0 - max(dot(n, -rd), 0.0), 5.0);
  vec3 toObject = n * rot;
  float ao = clamp(0.35 + 0.65 * solid(p + toObject * 0.18) / 0.18, 0.0, 1.0);
  vec3 base = pow(uInk, vec3(2.2));
  vec3 accent = pow(uAccent, vec3(2.2));

  float key = max(dot(n, normalize(vec3(-0.5, 0.8, 0.6))), 0.0);
  float fill = max(dot(n, normalize(vec3(0.8, -0.35, 0.45))), 0.0);
  vec3 color = base * (0.22 + 0.85 * key) * ao;
  color += studio(r) * fresnel * mix(0.5, 1.0, ao);
  color += accent * fill * (0.25 * base + 1.6 * fresnel) * ao;
  return pow(color / (1.0 + 0.15 * color), vec3(1.0 / 2.2));
}

void main() {
  float cy = cos(uRot.y), sy = sin(uRot.y), cx = cos(uRot.x), sx = sin(uRot.x);
  rot = mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy) * mat3(1.0, 0.0, 0.0, 0.0, cx, sx, 0.0, -sx, cx);

  vec2 uv = (2.0 * gl_FragCoord.xy - uRes) / uRes;
  vec3 origin = vec3(0.0, 0.0, 6.0);
  vec3 dir = normalize(vec3(uv, -3.7));
  vec3 ro = origin * rot;
  vec3 rd = dir * rot;
  float pixel = 2.0 / (uRes * 3.7);

  // Nearest miss is kept so silhouettes can be blended over one pixel.
  float t = 4.2;
  float miss = 1.0;
  float tMiss = t;
  for (int i = 0; i < 72; i++) {
    float d = solid(ro + rd * t);
    float ratio = d / (pixel * t);
    if (ratio < miss) { miss = ratio; tMiss = t; }
    if (d < 0.0006) { miss = 0.0; break; }
    if (t > 7.8) break;
    t += d;
  }

  float cover = 1.0 - clamp(miss, 0.0, 1.0);
  vec3 color = cover > 0.0 ? shade(ro + rd * tMiss, dir) : vec3(0.0);

  float shadow = 0.0;
  if (dir.y < 0.0) {
    vec3 g = origin + dir * ((GROUND - origin.y) / dir.y);
    float near = max(solid((g + vec3(0.0, 0.22, 0.0)) * rot), 0.0);
    shadow = 0.3 * exp(-7.0 * near) * smoothstep(1.0, 0.75, length(uv));
  }

  // A touch of noise hides banding on the large dark faces.
  color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 128.0;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * cover, cover + shadow * (1.0 - cover));
}
`;
