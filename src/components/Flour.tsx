"use client";

import { useEffect, useRef } from "react";

// A transparent WebGL point layer leaves the photograph intact without GPU support.
export default function Flour() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas || reduced.matches) return;
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false });
    if (!gl) return;
    const program = gl.createProgram();
    if (!program) return;
    function attach(type: number, code: string) {
      if (!gl || !program) return;
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, "#version 300 es\n" + code);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, `
      uniform float time;
      out float fade;
      float rand(float id) { return fract(sin(id * 91.31) * 1645.3); }
      void main(){
        float i = float(gl_VertexID);
        float y = fract(rand(i) + time * (.025 + .045 * rand(i+3.)));
        float x = rand(i+6.) + .04 * sin(time*.6+i+y*5.);
        fade = .55 * sin(y*3.14159);
        gl_Position = vec4(x*1.55-.55,1.-2.*y,0.,1.);
        gl_PointSize = 1. + 2.*rand(i+8.);
      }`);
    attach(gl.FRAGMENT_SHADER, `
      precision mediump float;
      in float fade;
      out vec4 color;
      void main(){
        float a = fade * (1.-smoothstep(.1,.5,length(gl_PointCoord-.5)));
        color = vec4(vec3(1.,.93,.8)*a,a);
      }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const time = gl.getUniformLocation(program, "time");
    let frame = 0;
    let visible = false;
    function draw(ms: number) {
      if (!gl) return;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time, ms / 1000);
      gl.drawArrays(gl.POINTS, 0, 240);
      frame = requestAnimationFrame(draw);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
      cancelAnimationFrame(frame);
      gl.deleteProgram(program);
    };
  }, []);
  return <canvas aria-hidden ref={ref} width={1440} height={900} className="pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden" />;
}
