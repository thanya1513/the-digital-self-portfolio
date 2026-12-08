import{r as i,j as r}from"./index-4t46RRMz.js";import{R as S,e as z,u as E,M as _,C as h,a as f,_ as w,S as B,V as I,b as V,c as k,d as O,A as D,F as G}from"./Float-DOKjcfBY.js";const T=()=>parseInt(S.replace(/\D+/g,"")),L=T();class N extends B{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${L>=154?"colorspace_fragment":"encodings_fragment"}>
        }
      `})}get time(){return this.uniforms.time.value}set time(t){this.uniforms.time.value=t}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(t){this.uniforms.pixelRatio.value=t}}const g=e=>e&&e.constructor===Float32Array,$=e=>[e.r,e.g,e.b],x=e=>e instanceof I||e instanceof V||e instanceof k,y=e=>Array.isArray(e)?e:x(e)?e.toArray():[e,e,e];function c(e,t,s){return i.useMemo(()=>{if(t!==void 0){if(g(t))return t;if(t instanceof h){const o=Array.from({length:e*3},()=>$(t)).flat();return Float32Array.from(o)}else if(x(t)||Array.isArray(t)){const o=Array.from({length:e*3},()=>y(t)).flat();return Float32Array.from(o)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},s)},[t])}const H=i.forwardRef(({noise:e=1,count:t=100,speed:s=1,opacity:o=1,scale:n=1,size:a,color:u,children:p,...v},b)=>{i.useMemo(()=>z({SparklesImplMaterial:N}),[]);const l=i.useRef(null),A=E(m=>m.viewport.dpr),d=y(n),j=i.useMemo(()=>Float32Array.from(Array.from({length:t},()=>d.map(_.randFloatSpread)).flat()),[t,...d]),F=c(t,a,Math.random),P=c(t,o),R=c(t,s),C=c(t*3,e),M=c(u===void 0?t*3:t,g(u)?u:new h(u),()=>1);return f(m=>{l.current&&l.current.material&&(l.current.material.time=m.clock.elapsedTime)}),i.useImperativeHandle(b,()=>l.current,[]),i.createElement("points",w({key:`particle-${t}-${JSON.stringify(n)}`},v,{ref:l}),i.createElement("bufferGeometry",null,i.createElement("bufferAttribute",{attach:"attributes-position",args:[j,3]}),i.createElement("bufferAttribute",{attach:"attributes-size",args:[F,1]}),i.createElement("bufferAttribute",{attach:"attributes-opacity",args:[P,1]}),i.createElement("bufferAttribute",{attach:"attributes-speed",args:[R,1]}),i.createElement("bufferAttribute",{attach:"attributes-color",args:[M,3]}),i.createElement("bufferAttribute",{attach:"attributes-noise",args:[C,3]})),p||i.createElement("sparklesImplMaterial",{transparent:!0,pixelRatio:A,depthWrite:!1}))});function U({reducedMotion:e}){const t=i.useRef(),s=i.useRef(),o=i.useRef();return f((n,a)=>{e||(t.current&&(t.current.rotation.z+=a*.14,t.current.rotation.x=Math.sin(n.clock.elapsedTime*.25)*.18),s.current&&(s.current.rotation.z-=a*.22,s.current.rotation.y=Math.cos(n.clock.elapsedTime*.3)*.22),o.current&&(o.current.rotation.y+=a*.18,o.current.rotation.x+=a*.08))}),r.jsxs("group",{position:[2.2,.2,-2.5],children:[r.jsxs("mesh",{ref:t,children:[r.jsx("torusGeometry",{args:[2.55,.025,16,96]}),r.jsx("meshStandardMaterial",{color:"#38BDF8",emissive:"#2563EB",emissiveIntensity:1.2,roughness:.25})]}),r.jsxs("mesh",{ref:s,rotation:[.45,.3,0],children:[r.jsx("torusGeometry",{args:[1.95,.02,16,80]}),r.jsx("meshStandardMaterial",{color:"#8B5CF6",emissive:"#8B5CF6",emissiveIntensity:1.1,roughness:.3})]}),r.jsx(G,{speed:e?0:1.5,floatIntensity:e?0:.45,children:r.jsxs("mesh",{ref:o,children:[r.jsx("icosahedronGeometry",{args:[1.05,1]}),r.jsx("meshStandardMaterial",{color:"#2563EB",emissive:"#38BDF8",emissiveIntensity:.55,wireframe:!0})]})})]})}function W({count:e,reducedMotion:t}){const s=i.useRef(),o=i.useMemo(()=>{const n=new Float32Array(e*3);for(let a=0;a<e;a++)n[a*3]=(Math.random()-.5)*24,n[a*3+1]=(Math.random()-.5)*16,n[a*3+2]=(Math.random()-.5)*14-2;return n},[e]);return f((n,a)=>{t||!s.current||(s.current.rotation.y+=a*.018)}),r.jsxs("points",{ref:s,children:[r.jsx("bufferGeometry",{children:r.jsx("bufferAttribute",{attach:"attributes-position",count:e,array:o,itemSize:3})}),r.jsx("pointsMaterial",{size:.045,color:"#38BDF8",transparent:!0,opacity:.62,sizeAttenuation:!0,depthWrite:!1,blending:D})]})}function K({isMobile:e,reducedMotion:t}){const s=e?120:320;return r.jsx("div",{className:"universe-canvas-wrap","aria-hidden":"true",children:r.jsxs(O,{dpr:[1,1.5],camera:{position:[0,0,7.5],fov:50},gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},children:[r.jsx("ambientLight",{intensity:.45}),r.jsx("pointLight",{position:[5,4,5],intensity:1.4,color:"#38BDF8"}),r.jsx("pointLight",{position:[-6,-3,3],intensity:1.1,color:"#8B5CF6"}),r.jsx(W,{count:s,reducedMotion:t}),!e&&r.jsx(H,{count:t?16:45,scale:[14,9,6],size:1.8,speed:t?0:.35,color:"#8B5CF6",opacity:.5}),r.jsx(U,{reducedMotion:t})]})})}export{K as default};
