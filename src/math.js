// Stable integer state and local coordinate frames. Y is vertical, +Z faces the viewer.
function hash(s){let x=2166136261;for(let i=0;i<s.length;i++)x=Math.imul(x^s.charCodeAt(i),16777619);return x>>>0}
function random(seed){return (a=0,b=1)=>{
 let x=seed=(seed+0x6D2B79F5)|0;
 x=Math.imul(x^(x>>>15),x|1);x^=x+Math.imul(x^(x>>>7),x|61);
 return a+(b-a)*(((x^(x>>>14))>>>0)/4294967296);
}}
const PI=Math.PI,T=2*PI,gold=PI*(3-Math.sqrt(5)),{sin,cos,sqrt,abs,min,max,pow}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const O=[0,0,0],Y=[0,1,0],X=[1,0,0],Z=[0,0,1],ivory=[255,246,215];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],
 mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],plus=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],
 mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],
 cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],unit=a=>mul(a,1/(sqrt(dot(a,a))||1)),
 ring=(a,r=1,h=0)=>[cos(a)*r,h,sin(a)*r],
 quad=(a,b,c,t)=>mix(mix(a,b,t),mix(b,c,t),t),
 col=h=>{const n=parseInt(h,16);return [n>>16,(n>>8)&255,n&255]},
 ink=k=>col(inks[k][1]);
function frame(p,axis=Y,s=1,spin=0){
 const y=unit(axis),x=unit(cross(y,abs(y[2])>.94?X:Z)),z=cross(x,y);
 const r=add(mul(x,cos(spin)),mul(z,sin(spin))),f=cross(r,y);
 const d=(a,b,c)=>plus(plus(mul(r,a),y,b),f,c);
 const at=(a,b,c)=>plus(p,d(a,b,c),s);
 const rad=(a,l=1,h=0,w=0)=>at(l*cos(a)-w*sin(a),h,l*sin(a)+w*cos(a));
 return {p,y,x:r,z:f,d,at,rad,s};
}
function sample(n,fn){return Array.from({length:n+1},(_,i)=>fn(i/n,i))}
