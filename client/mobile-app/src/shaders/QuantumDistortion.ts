import { Skia, Shader } from "@shopify/react-native-skia";

export async function loadDistortionShader() {
  const frag = `
    uniform float iTime;
    uniform float iIntensity;

    half4 main(float2 fragCoord) {
      float2 uv = fragCoord.xy;

      float shake = sin(iTime * 20.0) * iIntensity;

      uv.x += shake * 0.01;
      uv.y += shake * 0.01;

      return half4(uv.x, uv.y, 0.5 + shake, 1.0);
    }
  `;

  return Skia.RuntimeEffect.Make(frag);
}
