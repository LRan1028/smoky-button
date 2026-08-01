import FragmentCanvas from "https://esm.sh/fragment-canvas@1.0.7";

const canvas = document.querySelector(".smoke-canvas");

const fragmentShader = `
    precision mediump float;

    uniform vec2 iResolution;
    uniform float iTime;

    float random(vec2 position) {
        return fract(sin(dot(position, vec2(12.9898, 78.233))) * 43758.5453);
    }

    float noise(vec2 position) {
        vec2 cell = floor(position);
        vec2 offset = fract(position);
        float a = random(cell);
        float b = random(cell + vec2(1.0, 0.0));
        float c = random(cell + vec2(0.0, 1.0));
        float d = random(cell + vec2(1.0, 1.0));
        vec2 blend = offset * offset * (3.0 - 2.0 * offset);
        return mix(a, b, blend.x)
            + (c - a) * blend.y * (1.0 - blend.x)
            + (d - b) * blend.x * blend.y;
    }

    float fbm(vec2 position) {
        float value = 0.0;
        float amplitude = 0.5;
        mat2 rotation = mat2(0.8776, 0.4794, -0.4794, 0.8776);

        for (int i = 0; i < 7; i++) {
            value += amplitude * noise(position);
            position = rotation * position * 2.04 + vec2(13.7, 9.2);
            amplitude *= 0.5;
        }

        return value;
    }

    void main(void) {
        vec2 uv = gl_FragCoord.xy / iResolution.xy;
        vec2 position = (gl_FragCoord.xy - 0.5 * iResolution.xy) / iResolution.y;
        float time = iTime * 0.58;

        vec2 silkPosition = position;
        silkPosition.y += 0.20 * sin(position.x * 1.55 - time * 1.8)
            + 0.11 * sin(position.x * 3.2 + time * 1.35);
        silkPosition.x += 0.06 * sin(position.y * 4.2 - time * 1.1);
        vec2 warp = vec2(
            fbm(silkPosition * 1.15 + vec2(time * 0.28, -time * 0.17)),
            fbm(silkPosition * 1.05 + vec2(4.8, 1.3) - vec2(time * 0.18, time * 0.22))
        );
        vec2 current = silkPosition + (warp - 0.5) * 0.82;
        float body = fbm(current * 1.35 + vec2(-time * 0.24, time * 0.14));
        float detail = fbm(current * 2.7 + vec2(time * 0.31, -time * 0.27));
        float bluePlume = fbm(current * 1.20 + vec2(-time * 0.38, time * 0.18));
        float brownPlume = fbm(
            current * 1.10 + vec2(time * 0.26, -time * 0.32) + vec2(7.2, 3.6)
        );
        float blackPlume = fbm(
            current * 1.45 + vec2(-time * 0.18, time * 0.42) + vec2(2.4, 8.1)
        );
        float bottomPlume = fbm(
            vec2(current.x * 0.92 - time * 0.34, current.y * 0.76 + time * 0.16)
                + vec2(6.4, 2.3)
        );

        vec3 black = vec3(0.012, 0.012, 0.016);
        vec3 brown = vec3(0.36, 0.20, 0.12);
        vec3 kleinBlue = vec3(0.0, 0.184, 0.655);

        float sharedFlow = current.y * 6.8 + current.x * 1.35 + (warp.x - warp.y) * 5.2;
        float crossFlow = current.y * 5.4 - current.x * 2.1 + (warp.x + warp.y) * 3.5;
        float blueRibbon = 0.5 + 0.5 * sin(sharedFlow - time * 2.75);
        float brownRibbon = 0.5 + 0.5 * sin(crossFlow + time * 2.35 + 2.1);
        float blackRibbon = 0.5 + 0.5 * sin(
            sharedFlow * 0.78 - crossFlow * 0.22 - time * 3.25 + 4.2
        );
        blueRibbon = smoothstep(0.08, 0.92, blueRibbon);
        brownRibbon = smoothstep(0.08, 0.92, brownRibbon);
        blackRibbon = smoothstep(0.12, 0.88, blackRibbon);

        float blueWeight = smoothstep(0.27, 0.76, bluePlume + 0.24 * body)
            * (0.20 + 1.08 * blueRibbon);
        float brownWeight = smoothstep(0.26, 0.74, brownPlume + 0.22 * body)
            * (0.22 + 1.04 * brownRibbon + 0.12 * detail);
        float blackWeight = 0.16 + smoothstep(0.32, 0.80, blackPlume + 0.14 * body)
            * (0.22 + 0.86 * blackRibbon);
        float totalWeight = max(blueWeight + brownWeight + blackWeight, 0.001);
        vec3 color = (
            kleinBlue * blueWeight
            + brown * brownWeight
            + black * blackWeight
        ) / totalWeight;

        float depth = smoothstep(0.15, 0.88, body * 0.78 + detail * 0.30);
        color *= 0.65 + depth * 0.62;
        float shadowVein = smoothstep(
            0.46,
            0.80,
            blackPlume + 0.10 * body + 0.16 * blackRibbon
        );
        color = mix(color, black, shadowVein * (0.12 + 0.42 * blackRibbon));
        float sheenWave = 0.5 + 0.5 * sin(sharedFlow * 1.22 - time * 3.2 + detail * 2.0);
        float sheen = pow(sheenWave, 6.0);
        vec3 sheenColor = mix(brown, kleinBlue, blueRibbon);
        color += sheenColor * sheen * (0.10 + 0.16 * depth);

        float bottomRidge = 0.26 + 0.24 * bottomPlume
            + 0.08 * sin(current.x * 2.35 - time * 2.6 + warp.x * 3.0);
        float bottomEnvelope = 1.0 - smoothstep(bottomRidge, bottomRidge + 0.24, uv.y);
        float bottomCloud = smoothstep(0.18, 0.72, bottomPlume + 0.22 * detail);
        float bottomMask = bottomEnvelope * (0.48 + 0.52 * bottomCloud);
        float bottomFlow = 0.5 + 0.5 * sin(
            current.x * 2.1 - time * 2.4 + warp.y * 4.0
        );
        vec3 bottomColor = mix(kleinBlue, brown, smoothstep(0.12, 0.88, bottomFlow));
        float bottomShadow = smoothstep(0.48, 0.78, blackPlume + 0.18 * bottomPlume);
        bottomColor = mix(bottomColor, black, bottomShadow * 0.72);
        float bottomSheen = pow(0.5 + 0.5 * sin(bottomFlow * 5.0 + time * 2.2), 5.0);
        bottomColor += mix(brown, kleinBlue, bottomFlow) * bottomSheen * 0.12;
        color = mix(color, bottomColor, bottomMask * 0.72);

        float feather = uv.x
            + 0.12 * (body - 0.5)
            + 0.08 * (bottomPlume - 0.5)
            + 0.04 * sin(current.y * 3.0 - time * 1.4);
        float integratedAlpha = smoothstep(0.24, 0.72, feather);

        gl_FragColor = vec4(clamp(color, 0.0, 1.0), integratedAlpha);
    }
`;

if (canvas) {
    new FragmentCanvas(canvas, { fragmentShader });

    const resizeCanvas = () => {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas.parentElement);
    resizeCanvas();
}
