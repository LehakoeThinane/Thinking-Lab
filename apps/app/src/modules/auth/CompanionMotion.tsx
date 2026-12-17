import { useEffect, useRef } from "react";

// Coordinates are fractions of the original illustration, measured from the top left.
// Each eye has its own anchor so a blink follows the tilt of the face.
const poses = {
  day: [[.343,.572], [.378,.553], [.582,.503], [.626,.517], [.326,.709], [.504,.58]],
  night: [[.343,.572], [.378,.553], [.582,.503], [.626,.517], [.326,.709], [.504,.58]],
  "phone-day": [[.198,.45], [.301,.432], [.48,.425], [.552,.439], [.294,.661], [.472,.523]],
  "phone-night": [[.149,.482], [.251,.464], [.486,.448], [.565,.463], [.256,.688], [.465,.546]],
};

const vertex = 'attribute vec2 point; varying vec2 uv; void main(){uv=vec2(point.x,-point.y)*.5+.5;gl_Position=vec4(point,0.,1.);}';
const fragment = `
precision highp float;
varying vec2 uv;
uniform sampler2D art;
uniform vec2 crop, eyes[4], hands[2];
uniform float phone, time;
float influence(vec2 p, vec2 center, vec2 radius) {
  return 1. - smoothstep(.2, 1., length((p-center)/radius));
}
float pulse(float center, float width) {
  return 1. - smoothstep(0.,width,abs(time-center));
}
void main(){
  vec2 p=(uv-.5)*crop+.5;
  for(int i=0;i<2;i++){
    vec2 face=(eyes[i*2]+eyes[i*2+1])*.5;
    float beat=i==0 ? pulse(.82,.82) : pulse(2.05,1.05);
    vec2 scale=mix(vec2(1.),vec2(1.6,1.18),phone);
    // A listening lean moves the upper torso and face together, tapering into the seated hips.
    p-=vec2(i==0?.004:-.004,-.005)*beat*influence(p,face+vec2(0.,.046),vec2(.14,.20)*scale);
    float wave=beat*sin(time*6.5);
    p-=vec2(.004,-.009)*wave*influence(p,hands[i],vec2(.058,.064)*scale);
    float blink=i==0 ? pulse(.66,.12) : pulse(2.12,.13);
    for(int j=0;j<2;j++){
      vec2 eye=eyes[i*2+j];
      vec2 radius=vec2(.018,.024)*scale;
      float lid=influence(p,eye,radius*1.6);
      // Compress the iris towards the lash line, drawing skin from above and below.
      float offset=p.y-eye.y;
      p.y+=clamp(offset*blink*10.,-radius.y*1.15,radius.y*1.15)*lid;
    }
  }
  gl_FragColor=texture2D(art,p);
}`;

export function CompanionMotion() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const scene = canvas.parentElement!;
    let frame = 0, generation = 0;
    let context: WebGLRenderingContext | null = null;
    let dispose = () => {};
    function stop() {
      ++generation;
      cancelAnimationFrame(frame);
      canvas.style.visibility = "hidden";
      dispose();
      dispose = () => {};
    }
    function start() {
      stop();
      const token = generation;
      const url = getComputedStyle(scene).backgroundImage.match(/^url\(["']?(.*?)["']?\)$/)?.[1];
      if (!url) return;
      const name = new URL(url, document.baseURI).pathname.split("/").pop()?.replace(".webp","") as keyof typeof poses;
      const anchors = poses[name];
      if (!anchors) return;
      const img = new Image();
      img.onload = () => {
        if (generation !== token || !canvas.getAnimations().length) return;
        const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
        if (!gl) return;
        context = gl;
        const program = gl.createProgram()!;
        const shaders = [vertex, fragment].map((source,i) => {
          const shader = gl.createShader(i===0 ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER)!;
          gl.shaderSource(shader,source); gl.compileShader(shader); gl.attachShader(program,shader);
          return shader;
        });
        gl.linkProgram(program);
        const buffer = gl.createBuffer(), texture = gl.createTexture();
        dispose = () => {
          gl.deleteBuffer(buffer); gl.deleteTexture(texture); gl.deleteProgram(program);
          shaders.forEach(shader => gl.deleteShader(shader));
        };
        if (!gl.getProgramParameter(program,gl.LINK_STATUS)) { stop(); return; }
        const {width,height} = scene.getBoundingClientRect();
        const density = Math.min(devicePixelRatio,2);
        canvas.width = Math.round(width*density); canvas.height = Math.round(height*density);
        gl.viewport(0,0,canvas.width,canvas.height);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
        const point = gl.getAttribLocation(program,"point");
        gl.enableVertexAttribArray(point); gl.vertexAttribPointer(point,2,gl.FLOAT,false,0,0);
        gl.bindTexture(gl.TEXTURE_2D,texture);
        for (const wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,wrap,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
        const cover = Math.max(width/img.width,height/img.height);
        const uniform = (key: string) => gl.getUniformLocation(program,key);
        gl.uniform2f(uniform("crop"),width/(img.width*cover),height/(img.height*cover));
        gl.uniform1f(uniform("phone"),name.startsWith("phone") ? 1 : 0);
        gl.uniform2fv(uniform("eyes[0]"),anchors.slice(0,4).flat());
        gl.uniform2fv(uniform("hands[0]"),anchors.slice(4).flat());
        const time = uniform("time");
        const begin = performance.now();
        function draw(now: number) {
          const elapsed = (now-begin)/1000;
          if (elapsed >= 3.2 || !canvas.getAnimations().length) { stop(); return; }
          gl!.uniform1f(time,elapsed);
          gl!.drawArrays(gl!.TRIANGLE_STRIP,0,4);
          canvas.style.visibility = "visible";
          frame = requestAnimationFrame(draw);
        }
        draw(begin);
      };
      img.src = url;
    }
    canvas.addEventListener("animationstart",start);
    canvas.addEventListener("animationcancel",stop);
    window.addEventListener("resize",stop);
    const theme = matchMedia("(prefers-color-scheme: dark)");
    theme.addEventListener("change",stop);
    const settings = new MutationObserver(stop);
    settings.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-motion", "data-calm"] });
    return () => {
      stop();
      canvas.removeEventListener("animationstart",start);
      canvas.removeEventListener("animationcancel",stop);
      window.removeEventListener("resize",stop);
      theme.removeEventListener("change",stop);
      settings.disconnect();
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);
  return <canvas ref={ref} className="yard-companions" aria-hidden="true" />;
}
