import { Skia } from "@shopify/react-native-skia";

const shaderSource = `
uniform float iTime;
uniform float iFocus;

half4 main(float2 fragCoord) {
    float2 uv = fragCoord.xy;

    float warp = sin(uv.x * 15.0 + iTime * 3.0) *
                 cos(uv.y * 15.0 + iTime * 3.0);

    warp *= iFocus;

    return half4(0.3 + warp, 0.6 + warp, 0.9, 1.0);
}
`;

export async function loadFieldShader() {
  return Skia.RuntimeEffect.Make(shaderSource);
}
