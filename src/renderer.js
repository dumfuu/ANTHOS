// One WebGL context. A still light-space pass adds depth between petals.
// The shadow buffer uses RG color packing so WebGL 1 needs no optional extensions.
const vsSource=[
'attribute vec3 pos,origin; attribute vec4 normal,color; attribute float start;',
'uniform vec4 camera,scale; uniform vec3 scene; uniform float time,shadowPass;',
'varying vec4 paint; varying vec3 vLight;',
'vec3 lightSpace(vec3 p){p.y-=scene.x;return vec3(dot(p,vec3(.8,0.,.6)),dot(p,vec3(.51,.527,-.68)),dot(p,vec3(.316,-.85,-.421)))*scene.y;}',
'vec3 view(vec3 p){float z=p.z*camera.x-p.x*camera.y;return vec3(p.x*camera.x+p.z*camera.y,p.y*camera.z-z*camera.w,p.y*camera.w+z*camera.z);}',
'void main(){',
' float t=smoothstep(0.,1.,(time-start)/max(.01,normal.w));',
' vec3 p=mix(origin,pos,t); vLight=lightSpace(p);',
' if(shadowPass>.5){gl_Position=vec4(vLight,1.);paint=vec4(1.);return;}',
' vec3 n=view(normal.xyz);if(n.z<0.)n=-n;',
' vec3 v=view(p-vec3(0.,scene.x,0.));',
' gl_Position=vec4(v.x*scale.x,(v.y-scale.z)*scale.y,-v.z*scene.y*.64,1.);',
' float key=max(0.,dot(n,vec3(-.57,.75,.36))),cool=max(0.,dot(n,vec3(.83,.1,.54)));',
' float rim=pow(max(0.,1.-n.z),3.);',
' vec3 shade=vec3(.69,.66,.75)+key*vec3(.56,.55,.43)+cool*vec3(.13,.17,.24)+.085*n.y;',
' vec3 rgb=color.rgb*shade+rim*vec3(.093,.061,.121)+vec3(.016,.007,.012);',
' rgb+=vec3(.112,.076,.044)*pow(max(0.,dot(n,vec3(-.39,.63,.67))),9.)+color.rgb*.035; rgb=mix(vec3(dot(rgb,vec3(.24,.58,.18))),rgb,1.105); paint=vec4(rgb,color.a);',
'}'].join('\n');
const fsSource=[
'precision highp float; varying vec4 paint; varying vec3 vLight;',
'uniform sampler2D depth; uniform float shadowPass,soft,texel;',
'float readShadow(vec2 p,float z){vec2 v=texture2D(depth,p).rg;return smoothstep(.0027,.0091,z-v.x-v.y/255.);}',
'void main(){',
' if(shadowPass>.5){float d=gl_FragCoord.z;gl_FragColor=vec4(floor(d*255.)/255.,fract(d*255.),0.,1.);return;}',
' vec3 l=vLight*.5+.5;float a=0.;',
' if(soft>0.){vec2 e=vec2(texel*.58,0.);a=.25*(readShadow(l.xy+e.xy,l.z)+readShadow(l.xy-e.xy,l.z)+readShadow(l.xy+e.yx,l.z)+readShadow(l.xy-e.yx,l.z));}',
' vec3 c=paint.rgb*(1.-soft*a*vec3(.235,.27,.20));',
' gl_FragColor=vec4(c,paint.a);',
'}'].join('\n');
function renderer(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
 if(!gl)throw Error('WebGL is unavailable. Enable hardware acceleration and reopen ANTHOS.');
 const G=gl,program=G.createProgram();
 for(let [type,code] of [[G.VERTEX_SHADER,vsSource],[G.FRAGMENT_SHADER,fsSource]]){
  const shader=G.createShader(type);G.shaderSource(shader,code);G.compileShader(shader);
  if(!G.getShaderParameter(shader,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(shader));
  G.attachShader(program,shader);G.deleteShader(shader);
 }
 G.linkProgram(program);if(!G.getProgramParameter(program,G.LINK_STATUS))throw Error(G.getProgramInfoLog(program));
 G.useProgram(program);
 const u={};for(let name of 'shadowPass scale scene time camera depth soft texel'.split(' '))u[name]=G.getUniformLocation(program,name);
 const buf=G.createBuffer();G.bindBuffer(G.ARRAY_BUFFER,buf);
 for(let [key,n,t,offset] of [['pos',3,G.FLOAT,0],['origin',3,G.FLOAT,12],['start',1,G.FLOAT,24],['normal',4,G.BYTE,28],['color',4,G.UNSIGNED_BYTE,32]]){
  const loc=G.getAttribLocation(program,key);G.enableVertexAttribArray(loc);G.vertexAttribPointer(loc,n,t,t!==G.FLOAT,36,offset);
 }
 const size=min(1024,G.getParameter(G.MAX_TEXTURE_SIZE)),tex=G.createTexture(),fb=G.createFramebuffer(),rb=G.createRenderbuffer();
 G.bindTexture(G.TEXTURE_2D,tex);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,size,size,0,G.RGBA,G.UNSIGNED_BYTE,null);
 for(let k of [G.TEXTURE_MIN_FILTER,G.TEXTURE_MAG_FILTER])G.texParameteri(G.TEXTURE_2D,k,G.NEAREST);
 for(let k of [G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,k,G.CLAMP_TO_EDGE);
 G.bindFramebuffer(G.FRAMEBUFFER,fb);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,tex,0);
 G.bindRenderbuffer(G.RENDERBUFFER,rb);G.renderbufferStorage(G.RENDERBUFFER,G.DEPTH_COMPONENT16,size,size);
 G.framebufferRenderbuffer(G.FRAMEBUFFER,G.DEPTH_ATTACHMENT,G.RENDERBUFFER,rb);
 const shadows=G.checkFramebufferStatus(G.FRAMEBUFFER)===G.FRAMEBUFFER_COMPLETE;
 G.bindFramebuffer(G.FRAMEBUFFER,null);G.enable(G.DEPTH_TEST);G.uniform1f(u.texel,1/size);G.uniform1i(u.depth,0);
 let data;
 function upload(mesh){
  data={points:mesh.points,span:mesh.span,center:mesh.center,count:mesh.count,opaque:mesh.opaque,lo:mesh.lo,hi:mesh.hi};
  G.bufferData(G.ARRAY_BUFFER,mesh.bytes.subarray(0,mesh.count*36),G.STATIC_DRAW);
  G.uniform3f(u.scene,data.center,.98/Math.hypot(data.span,(data.hi-data.lo)*.5),0);
  if(shadows){
   G.bindTexture(G.TEXTURE_2D,null);G.bindFramebuffer(G.FRAMEBUFFER,fb);G.viewport(0,0,size,size);
   G.clearColor(1,1,1,1);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
   G.uniform1f(u.time,2);G.uniform1f(u.shadowPass,1);
   G.drawArrays(G.TRIANGLES,0,data.opaque);
   G.bindFramebuffer(G.FRAMEBUFFER,null);G.bindTexture(G.TEXTURE_2D,tex);
  }
 }
 function draw(yaw=0,pitch=.38,zoom=1,time=2,quality=1,fill=.925){
  if(!data)return;
  const w=canvas.width,h=canvas.height,a=cos(pitch),b=sin(pitch);
  let top=-Infinity,bot=Infinity;
  for(const [y,r] of data.points){const v=(y-data.center)*a,k=r*abs(b);top=max(top,v+k);bot=min(bot,v-k)}
  const factor=fill*zoom*min(w/data.span,2*h/(top-bot));
  G.viewport(0,0,w,h);G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
  G.uniform4f(u.camera,cos(yaw),sin(yaw),a,b);G.uniform4f(u.scale,factor/w,factor/h,(top+bot)/2+(top-bot)*.456*max(0,1-1/zoom)*a,0);
  G.uniform1f(u.time,time);G.uniform1f(u.shadowPass,0);G.uniform1f(u.soft,quality&&shadows?clamp((time-.48)*3):0);
  G.drawArrays(G.TRIANGLES,0,data.opaque);
  if(data.count>data.opaque){
   G.enable(G.BLEND);G.blendFuncSeparate(G.SRC_ALPHA,G.ONE_MINUS_SRC_ALPHA,G.ONE,G.ONE_MINUS_SRC_ALPHA);
   G.depthMask(false);G.drawArrays(G.TRIANGLES,data.opaque,data.count-data.opaque);G.depthMask(true);G.disable(G.BLEND);
  }
 }
 return {upload,draw,gl,get data(){return data}};
}
