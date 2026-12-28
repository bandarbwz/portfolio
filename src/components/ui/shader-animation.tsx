"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function ShaderAnimation({
  variant = "footer",
  className = "",
}: {
  variant?: "intro" | "footer";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    camera: THREE.Camera;
    scene: THREE.Scene;
    renderer: THREE.WebGLRenderer;
    uniforms: {
      time: { value: number };
      resolution: { value: THREE.Vector2 };
    };
    animationId: number;
  } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    const vertexShader = `
      void main() {
        gl_Position = vec4( position, 1.0 );
      }
    `;

    const introFragmentShader = `
      #define TWO_PI 6.2831853072
      #define PI 3.14159265359

      precision highp float;
      uniform vec2 resolution;
      uniform float time;

      void main(void) {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        float t = time*0.05;
        float lineWidth = 0.002;

        vec3 color = vec3(0.0);
        for(int j = 0; j < 3; j++){
          for(int i=0; i < 5; i++){
            color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*5.0 - length(uv) + mod(uv.x+uv.y, 0.2));
          }
        }

        gl_FragColor = vec4(color[0],color[1],color[2],1.0);
      }
    `;

    const footerFragmentShader = `
      #define TWO_PI 6.2831853072
      #define PI 3.14159265359

      precision highp float;
      uniform vec2 resolution;
      uniform float time;

      void main(void) {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / resolution.xy;
        uv.x *= resolution.x / max(resolution.y, 1.0) * 0.32;
        float t = time * 0.04;

        vec3 color = vec3(0.0);
        float r = length(uv);
        float wave = sin((uv.x + uv.y) * 5.0 - t * 2.5) * 0.08;

        for (int j = 0; j < 3; j++) {
          for (int i = 1; i <= 5; i++) {
            float phase = fract(t - 0.015 * float(j) + float(i) * 0.035) * 2.6;
            float dist = abs(phase - r + wave);
            float glow = 0.0045 * float(i) / (dist * dist + 0.0045);
            color[j] += glow * 0.18;
          }
        }

        float lum = dot(color, vec3(0.34, 0.34, 0.32));
        vec3 warm = mix(color, vec3(lum * 1.02, lum * 0.99, lum * 0.94), 0.72);
        float alpha = clamp(lum * 0.65, 0.0, 0.75);
        gl_FragColor = vec4(warm, alpha);
      }
    `;

    const camera = new THREE.Camera();
    camera.position.z = 1;

    const scene = new THREE.Scene();
    const geometry = new THREE.PlaneGeometry(2, 2);

    const uniforms = {
      time: { value: 1.0 },
      resolution: { value: new THREE.Vector2() },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader:
        variant === "intro" ? introFragmentShader : footerFragmentShader,
      transparent: variant !== "intro",
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: variant !== "intro",
      powerPreference: "low-power",
    });
    // Cap DPR so high-density mobile screens stay smooth without rendering excess pixels
    renderer.setPixelRatio(
      variant === "intro"
        ? Math.min(window.devicePixelRatio || 1, 1.5)
        : Math.min(window.devicePixelRatio || 1, 2)
    );
    if (variant !== "intro") {
      renderer.setClearColor(0x000000, 0);
    }

    container.appendChild(renderer.domElement);

    const onWindowResize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      renderer.setSize(width, height);
      uniforms.resolution.value.x = renderer.domElement.width;
      uniforms.resolution.value.y = renderer.domElement.height;
    };

    onWindowResize();
    window.addEventListener("resize", onWindowResize, false);

    // Pause WebGL rendering when off-screen (e.g., footer while viewing top of page)
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry?.isIntersecting ?? true;
        if (nextVisible && !isVisible) {
          isVisible = true;
          animate();
        } else {
          isVisible = nextVisible;
        }
      },
      { threshold: 0 }
    );
    observer.observe(container);

    const animate = () => {
      if (!isVisible) return;
      const animationId = requestAnimationFrame(animate);
      uniforms.time.value += 0.05;
      renderer.render(scene, camera);

      if (sceneRef.current) {
        sceneRef.current.animationId = animationId;
      }
    };

    sceneRef.current = {
      camera,
      scene,
      renderer,
      uniforms,
      animationId: 0,
    };

    animate();

    return () => {
      isVisible = false;
      observer.disconnect();
      window.removeEventListener("resize", onWindowResize);

      if (sceneRef.current) {
        cancelAnimationFrame(sceneRef.current.animationId);

        if (
          container &&
          sceneRef.current.renderer.domElement.parentNode === container
        ) {
          container.removeChild(sceneRef.current.renderer.domElement);
        }

        sceneRef.current.renderer.dispose();
        geometry.dispose();
        material.dispose();
      }
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      className={`h-full w-full overflow-hidden ${className}`}
      style={variant === "intro" ? { background: "#000" } : undefined}
    />
  );
}
