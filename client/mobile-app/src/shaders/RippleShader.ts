import { Skia } from "@shopify/react-native-skia";

const shaderSource = `
uniform float iTime;
uniform float iStrength;

half4 main(float2 fragCoord) {
    float2 uv = fragCoord.xy;

    float wave = sin(uv.x * 10.0 + iTime * 2.0) *
                 sin(uv.y * 10.0 + iTime * 2.0);

    wave *= iStrength;

    return half4(0.5 + wave, 0.7 + wave, 1.0, 1.0);
}
`;

export async function loadRippleShader() {
  return Skia.RuntimeEffect.Make(shaderSource);
}

