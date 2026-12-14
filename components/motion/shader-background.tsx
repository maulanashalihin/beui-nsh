import { Shader, View, type JSX } from "nsh";
import { cn } from "../../lib/utils";

export type ShaderBackgroundVariant = "aurora" | "waves" | "grid";

export interface ShaderBackgroundProps {
  variant?: ShaderBackgroundVariant;
  /** Content over the shader. */
  children?: JSX.Element;
  /** Frame height. Default: 220 */
  height?: number;
  className?: string;
}

const SOURCES: Record<ShaderBackgroundVariant, string> = {
  aurora: `
fn shade(uv: vec2f) -> vec4f {
  let t = nsh.time * 0.35;
  let w1 = sin(uv.x * 5.0 + t) * 0.5 + 0.5;
  let w2 = sin(uv.y * 4.0 - t * 0.8 + uv.x * 2.0) * 0.5 + 0.5;
  let c1 = vec3f(0.09, 0.66, 0.76);
  let c2 = vec3f(0.18, 0.68, 0.43);
  let c3 = vec3f(0.05, 0.22, 0.28);
  let col = mix(c3, c1, w1 * 0.6 + 0.12);
  col = mix(col, c2, w2 * 0.35);
  return vec4f(col, 1.0);
}`,
  waves: `
fn shade(uv: vec2f) -> vec4f {
  let t = nsh.time * 0.5;
  let wave = sin((uv.x * 9.0 + uv.y * 5.0) + t) * 0.5 + 0.5;
  let col = mix(vec3f(0.08, 0.42, 0.52), vec3f(0.35, 0.85, 0.9), wave);
  return vec4f(col, 1.0);
}`,
  grid: `
fn shade(uv: vec2f) -> vec4f {
  let g = abs(fract(uv * vec2f(24.0, 12.0) + vec2f(nsh.time * 0.015, 0.0)) - 0.5);
  let line = smoothstep(0.46, 0.5, max(g.x, g.y));
  let col = mix(vec3f(0.08, 0.5, 0.6), vec3f(0.04, 0.14, 0.17), line);
  return vec4f(col, 1.0);
}`,
};

/**
 * be-ui's ShaderBackground on NSH: a WGSL shader field (aurora / waves /
 * grid) animated by nsh.time on the GPU, with a calm tinted fallback
 * behind it on platforms without shader views.
 */
export function ShaderBackground(props: ShaderBackgroundProps) {
  const source = SOURCES[props.variant ?? "aurora"];
  return (
    <View
      style={{ height: props.height ?? 220 }}
      class={cn("relative w-full overflow-hidden rounded-3xl bg-accent/20", props.className)}
    >
      <Shader source={source} class="absolute inset-0" />
      <View class="absolute inset-0 items-center justify-center p-6">{props.children}</View>
    </View>
  );
}
