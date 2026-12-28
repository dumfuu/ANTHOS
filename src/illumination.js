// A single additive pass for projected glows, depth tested against the bouquet.
// Lanterns additionally contribute real distance-attenuated light in the surface shader.
function flicker(mode,t){
 return mode==='Flicker'?.89+.062*sin(t*5)+.042*sin(t*9.41):mode==='Pulse'?.69+.31*cos(t*2.7):mode==='Twinkle'?.67+.29*sin(t*5.3):1;
}
function haloPass(g,program){
 const p=g.createProgram();
 for(const [type,src] of [[g.VERTEX_SHADER,`
 attribute vec4 spot; attribute vec4 rgb;
 varying vec4 tint;
 void main(){gl_Position=vec4(spot.xyz,1.0);gl_PointSize=spot.w;tint=rgb;}`],[g.FRAGMENT_SHADER,`
 precision mediump float;varying vec4 tint;
 void main(){float r=2.*length(gl_PointCoord-vec2(.5));float k=max(0.,1.-r);gl_FragColor=vec4(tint.rgb*k*k*k*tint.a,0.);}`]]){
  const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);g.attachShader(p,s);g.deleteShader(s);
 }
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error('Glow pass unavailable.');
 const spot=g.getAttribLocation(p,'spot'),rgb=g.getAttribLocation(p,'rgb'),buf=g.createBuffer();
 const packed=new Float32Array(8*256);
 return (lights,yaw,pitch,center,factor,sy,sz,w,h,bloom,now)=>{
  if(!lights?.length||!bloom)return;
  let n=0;
  for(const {p:[x,y,z],size,c,power,mode} of lights){
   if(n>=256)break;
   const a=x*cos(yaw)+z*sin(yaw),b=z*cos(yaw)-x*sin(yaw),v=y-center;
   packed.set([a*factor/w,(v*cos(pitch)-b*sin(pitch)-sy)*factor/h,-(v*sin(pitch)+b*cos(pitch)+size*.294)*sz*.64,
    max(4,factor*size*1.91),...c,power*bloom*.764*flicker(mode,now+n)],n++*8);
  }
  g.useProgram(p);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.depthMask(false);
  g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,packed.subarray(0,8*n),g.STREAM_DRAW);
  for(const [i,k] of [[spot,0],[rgb,16]]){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,32,k)}
  g.drawArrays(g.POINTS,0,n);g.disable(g.BLEND);g.depthMask(true);g.useProgram(program);
 };
}
