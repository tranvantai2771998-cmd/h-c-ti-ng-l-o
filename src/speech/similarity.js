/**
 * So hai đoạn tiếng nói 16 kHz ngay trong trình duyệt, không gửi âm thanh đi đâu.
 * - Âm: đặc trưng của mạng speech_embedding (Google, trọng số từ openWakeWord,
 *   giấy phép CC BY-NC-SA 4.0, xem public/speech-embedding.LICENSE.txt) + DTW.
 * - Ngữ điệu: đường cao độ tính theo nửa cung, căn theo MFCC + DTW.
 */
const MU=[-6.764,18.836,1.744,0.125,9.896,23.841,5.883,-3.881,8.861,12.097,-15.95,-1.317,8.073,-7.853,-1.166,7.252,3.302,-4.17,2.133,-7.913,3.29,16.914,-10.663,2.288,-6.886,8.639,-24.495,1.97,10.93,-2.594,-14.164,13.889,-22.179,-0.742,-11.653,7.742,25.249,21.887,-2.806,18.094,-3.06,2.108,50.505,-18.199,-5.704,-6.747,-12.76,4.415,16.225,2.063,-13.04,7.041,13.248,-3.463,-15.811,-16.158,-8.758,27.912,-15.493,-3.705,3.198,8.462,1.279,-2.079,20.003,13.404,3.271,-8.136,-4.27,-6.427,-5.686,18.894,6.404,-13.07,20.525,-7.388,-3.585,-8.614,-18.851,-33.244,10.477,15.705,16.367,-6.143,12.169,-0.056,4.356,-4.452,1.053,32.845,3.742,16.59,15.954,-26.003,1.086,21.447];
const SR=16000,N=512,W=400,H=160,NM=24,NC=12;
const hann=Float32Array.from({length:W},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/(W-1)));
const cos=[],sin=[];for(let i=0;i<N/2;i++){cos[i]=Math.cos(2*Math.PI*i/N);sin[i]=Math.sin(2*Math.PI*i/N)}
const mel=f=>2595*Math.log10(1+f/700),hz=m=>700*(10**(m/2595)-1);
function fft(re,im){
 for(let i=1,j=0;i<N;i++){let b=N>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let l=2;l<=N;l<<=1){const h=l>>1,st=N/l;for(let i=0;i<N;i+=l)for(let k=0;k<h;k++){const c=cos[k*st],s=-sin[k*st],a=i+k,b=a+h,tr=re[b]*c-im[b]*s,ti=re[b]*s+im[b]*c;re[b]=re[a]-tr;im[b]=im[a]-ti;re[a]+=tr;im[a]+=ti}}
}

const LAY=[["c",24,1,3,3,1],["c",24,24,1,3,1],["c",24,24,3,1,0],["p",2,2,2,2],["c",48,24,1,3,1],["c",48,48,3,1,0],["c",48,48,1,3,1],["c",48,48,3,1,0],["p",1,2,1,2],["c",72,48,1,3,1],["c",72,72,3,1,0],["c",72,72,1,3,1],["c",72,72,3,1,0],["p",2,2,2,2],["c",96,72,1,3,1],["c",96,96,3,1,0],["c",96,96,1,3,1],["c",96,96,3,1,0],["p",1,2,1,2],["c",96,96,1,3,1],["c",96,96,3,1,0],["c",96,96,1,3,1],["c",96,96,3,1,0],["p",2,2,2,2],["c",96,96,3,1,0]];
let Wt=null;
const weights=()=>Wt;
function melnet(x){
 const w=weights(),T=Math.floor((x.length-512)/160)+1,o=new Float32Array(T*32),re=new Float32Array(N),im=new Float32Array(N);let mx=-1e9;
 for(let t=0;t<T;t++){for(let i=0;i<N;i++){re[i]=x[t*160+i]*w[i];im[i]=0}fft(re,im);
  for(let b=0;b<32;b++){let s=0;for(let k=0;k<=256;k++){const c=w[512+k*32+b];if(c)s+=c*(re[k]*re[k]+im[k]*im[k])}const v=10*Math.log10(Math.max(s,1e-10));o[t*32+b]=v;if(v>mx)mx=v}}
 for(let i=0;i<o.length;i++)o[i]=Math.max(o[i],mx-80)/10+2;return{o,T};
}
function run(o,H0){ // [kênh][thời gian][tần số], chạy một lượt cho cả đoạn
 const w=weights();let p=512+257*32,C=1,Hh=H0,Ww=32,a=o;
 LAY.forEach((l,li)=>{
  if(l[0]==='c'){const[,O,I2,kh,kw,pad]=l,H2=Hh-kh+1,W2=Ww+2*pad-kw+1,r=new Float32Array(O*H2*W2),last=li===LAY.length-1,bo=p+O*I2*kh*kw;
   for(let c=0;c<O;c++){const R=c*H2*W2;r.fill(w[bo+c],R,R+H2*W2);
    for(let i=0;i<I2;i++)for(let y=0;y<kh;y++)for(let z=0;z<kw;z++){const q=w[p+((c*I2+i)*kh+y)*kw+z],d=z-pad,A=Math.max(0,-d),B=Math.min(W2,Ww-d);
     for(let h=0;h<H2;h++){const s=(i*Hh+h+y)*Ww+d,t=R+h*W2;for(let k=A;k<B;k++)r[t+k]+=q*a[s+k]}}}
   if(!last)for(let i=0;i<r.length;i++){const v=r[i];r[i]=v>0?v:Math.max(.2*v,-.4)}
   p=bo+O;a=r;C=O;Hh=H2;Ww=W2;
  }else{const[,kh,kw,sh,sw]=l,H2=Math.floor((Hh-kh)/sh)+1,W2=Math.floor((Ww-kw)/sw)+1,r=new Float32Array(C*H2*W2);
   for(let c=0;c<C;c++)for(let h=0;h<H2;h++)for(let k=0;k<W2;k++){let m=-1e9;for(let y=0;y<kh;y++)for(let z=0;z<kw;z++){const v=a[(c*Hh+h*sh+y)*Ww+k*sw+z];if(v>m)m=v}r[(c*H2+h)*W2+k]=m}
   a=r;Hh=H2;Ww=W2}
 });
 return Array.from({length:Hh},(_,h)=>Float32Array.from({length:C},(_,c)=>a[c*Hh+h]));
}
function embed(y){
 const pk=Float32Array.from(y,Math.abs).sort(),g=6000/(pk[pk.length-Math.min(200,pk.length)]||1),c=45*160,x=new Float32Array(y.length+2*c);let s=1;
 for(let i=0;i<x.length;i++){s=(s*16807)%2147483647;const j=i-c;x[i]=j>=0&&j<y.length?y[j]*g:(s/2147483647-.5)*28}
 const{o,T}=melnet(x),A=run(o,T),B=run(o.subarray(4*32),T-4),e=[];for(let i=0;i<A.length;i++){e.push(A[i]);if(B[i])e.push(B[i])}
 return e;
}
const unit=(e,mu)=>e.map(v=>{let s=0;const r=v.map((x,i)=>x-mu[i]);for(const x of r)s+=x*x;s=Math.sqrt(s)||1;return r.map(x=>x/s)});
function far(a,b){ // khoảng cách cos + DTW
 const n=a.length,m=b.length;let P=new Float32Array(m+1).fill(1e9);P[0]=0;
 for(let i=0;i<n;i++){const Q=new Float32Array(m+1).fill(1e9);for(let j=0;j<m;j++){let c=1;for(let k=0;k<96;k++)c-=a[i][k]*b[j][k];Q[j+1]=Math.min(P[j]+2*c,P[j+1]+c,Q[j]+c)}P=Q}
 return P[m]/(n+m);
}
function power(x,o){
 const re=new Float32Array(N),im=new Float32Array(N);
 for(let i=0;i<W;i++)re[i]=((x[o+i]||0)-.97*(x[o+i-1]||0))*hann[i];
 fft(re,im);
 const p=new Float32Array(N/2+1);for(let i=0;i<=N/2;i++)p[i]=re[i]*re[i]+im[i]*im[i];return p;
}
// cắt phần im lặng ở hai đầu
function trim(x){
 const e=[];for(let o=0;o+H<=x.length;o+=H){let s=1e-9;for(let i=0;i<H;i++)s+=x[o+i]*x[o+i];e.push(10*Math.log10(s/H))}
 if(e.length<12)return null;
 const q=[...e].sort((a,b)=>a-b),lo=q[Math.floor(q.length*.1)],hi=q[Math.floor(q.length*.97)];
 if(hi-lo<9)return null;
 const th=Math.max(lo+6,hi-28);let runs=[],st=-1;
 for(let i=0;i<=e.length;i++){const on=i<e.length&&e[i]>th;if(on&&st<0)st=i;if(!on&&st>=0){if(i-st>=4)runs.push([st,i]);st=-1}}
 if(!runs.length)return null;
 // giữ cụm chứa chỗ to nhất, gộp các cụm cách nhau dưới 0,9 giây (người học hay ngắt giữa câu)
 let g=[runs[0].slice()],all=[g[0]];for(const r of runs.slice(1)){const l=all[all.length-1];if(r[0]-l[1]<90)l[1]=r[1];else all.push(r.slice())}
 const en=r=>{let s=0;for(let i=r[0];i<r[1];i++)s+=10**(e[i]/10);return s};
 const b=all.reduce((a,c)=>en(c)>en(a)?c:a),A=Math.max(0,b[0]-3),B=Math.min(e.length,b[1]+3);
 if(b[1]-b[0]<10)return null;
 return x.slice(A*H,B*H);
}
function mfcc(P,warp){
 const lo=mel(100),hi=mel(6800),c=[];for(let i=0;i<NM+2;i++)c.push(hz(lo+(hi-lo)*i/(NM+1))*warp*N/SR);
 const out=P.map(p=>{const m=[];for(let b=0;b<NM;b++){let s=1e-10;for(let k=Math.ceil(c[b]);k<=c[b+2]&&k<=N/2;k++)s+=p[k]*(k<c[b+1]?(k-c[b])/(c[b+1]-c[b]):(c[b+2]-k)/(c[b+2]-c[b+1]));m.push(Math.log(s))}
  const v=[];for(let n=1;n<=NC;n++){let s=0;for(let b=0;b<NM;b++)s+=m[b]*Math.cos(Math.PI*n*(b+.5)/NM);v.push(s)}return v});
 const T=out.length;for(let n=0;n<NC;n++){let a=0,s=0;for(const v of out)a+=v[n];a/=T;for(const v of out)s+=(v[n]-a)**2;s=Math.sqrt(s/T)||1;for(const v of out)v[n]=(v[n]-a)/s}
 return out.map((v,i)=>{const a=out[Math.max(0,i-2)],b=out[Math.min(T-1,i+2)];return v.concat(v.map((_,n)=>(b[n]-a[n])*.5))});
}
function pitch(x,T){
 const L=640,f=[];
 for(let t=0;t<T;t++){
  const o=Math.max(0,t*H+200-L/2);let e0=1e-9;for(let i=0;i<L;i++)e0+=(x[o+i]||0)**2;
  const r=[];let best=0;
  for(let g=36;g<=230;g++){let s=0,e=1e-9;for(let i=0;i<L;i+=2){const a=x[o+i]||0,b=x[o+i+g]||0;s+=a*b;e+=b*b}r[g]=2*s/Math.sqrt(e0*2*e)/1;if(r[g]>best)best=r[g]}
  let p=0;if(best>.62)for(let g=37;g<230;g++)if(r[g]>.88*best&&r[g]>=r[g-1]&&r[g]>=r[g+1]){p=g;break}
  f.push(p?12*Math.log2(SR/p):null);
 }
 const m=f.map((v,i)=>{if(v==null)return null;const w=f.slice(Math.max(0,i-2),i+3).filter(z=>z!=null).sort((a,b)=>a-b);return w.length<3?null:w[w.length>>1]});
 const z=m.filter(v=>v!=null).sort((a,b)=>a-b);if(z.length<6)return m.map(()=>null);
 const md=z[z.length>>1];return m.map(v=>v==null||Math.abs(v-md)>10?null:v-md);
}
function analyse(x){
 const y=trim(x);if(!y)return null;const T=Math.floor((y.length-W)/H)+1;if(T<8)return null;
 const P=[];for(let t=0;t<T;t++)P.push(power(y,t*H));return{P,f0:pitch(y,T),T,e:embed(y)};
}
function dtw(a,b){
 const n=a.length,m=b.length,D=new Float32Array((n+1)*(m+1)).fill(1e9),B=new Uint8Array((n+1)*(m+1)),w=m+1;D[0]=0;
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){let s=0;const u=a[i-1],v=b[j-1];for(let k=0;k<u.length;k++)s+=(u[k]-v[k])**2;s=Math.sqrt(s/u.length);
  const d=D[(i-1)*w+j-1]+2*s,l=D[(i-1)*w+j]+s*1.15,r=D[i*w+j-1]+s*1.15;if(d<=l&&d<=r){D[i*w+j]=d;B[i*w+j]=0}else if(l<=r){D[i*w+j]=l;B[i*w+j]=1}else{D[i*w+j]=r;B[i*w+j]=2}}
 const path=[];let i=n,j=m;while(i&&j){path.push([i-1,j-1]);const k=B[i*w+j];if(k!==2)i--;if(k!==1)j--}
 return{d:D[n*w+m]/(n+m),path:path.reverse()};
}
function compare(ref,me){
 const R=mfcc(ref.P,1);let best=null;for(const a of[.86,.93,1,1.08,1.16]){const r=dtw(R,mfcc(me.P,a));if(!best||r.d<best.d)best=r}
 const u=[],v=[];for(const[i,j]of best.path)if(ref.f0[i]!=null&&me.f0[j]!=null){u.push(ref.f0[i]);v.push(me.f0[j])}
 let rm=null,off=0;if(u.length>=10){off=u.reduce((s,x,i)=>s+x-v[i],0)/u.length;rm=Math.sqrt(u.reduce((s,x,i)=>s+(x-v[i]-off)**2,0)/u.length)}
 return{d:far(unit(ref.e,MU),unit(me.e,MU)),rm,off,u:best.path.map(([i])=>ref.f0[i]),v:best.path.map(([,j])=>me.f0[j]),ratio:me.T/ref.T};
}

/** Nạp trọng số mạng, lưu dạng số thực 16 bit. */
export function loadWeights(buffer){
 const h=new Uint16Array(buffer),f=new Float32Array(h.length);
 for(let i=0;i<h.length;i++){const s=h[i]>>15?-1:1,e=h[i]>>10&31,m=h[i]&1023;f[i]=s*(e?2**(e-15)*(1+m/1024):2**-14*m/1024)}
 Wt=f;
}
export{analyse,compare};
