// Reads weight numbers off plates and dumbbells, on this device. PP-OCRv3 models, run with ONNX Runtime Web.
importScripts('ort.wasm.min.js');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('./',self.location.href).href;
const CH={"26":"0","93":"1","25":"2","94":"3","632":"4","631":"5","933":"6","29":"7","27":"8","1109":"9","466":".","3506":"L","3588":"B","1217":"S","2710":"L","3463":"B","1033":"S","5193":"K","5128":"G","4849":"K","4548":"G"};let det,rec;
const ready=(async()=>{const o={executionProviders:['wasm']};det=await ort.InferenceSession.create('det.onnx',o);rec=await ort.InferenceSession.create('rec.onnx',o)})();
const N=640,cv=new OffscreenCanvas(N,N),g=cv.getContext('2d',{willReadFrequently:true}),cr=new OffscreenCanvas(160,48),h=cr.getContext('2d',{willReadFrequently:true});
function tensor(d,w,hh,m,s){const n=w*hh,f=new Float32Array(3*n);for(let i=0;i<n;i++)for(let c=0;c<3;c++)f[c*n+i]=(d[i*4+2-c]/255-m[c])/s[c];return new ort.Tensor('float32',f,[1,3,hh,w])}
// connected blobs of "text here" in the detector's map
function boxes(p){const seen=new Uint8Array(N*N),out=[],st=[];for(let i=0;i<N*N;i++){if(seen[i]||p[i]<.3)continue;let x0=N,x1=0,y0=N,y1=0,n=0,sum=0;st.push(i);seen[i]=1;while(st.length){const k=st.pop(),x=k%N,y=(k-x)/N;n++;sum+=p[k];x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,q=Y*N+X;if(X>=0&&Y>=0&&X<N&&Y<N&&!seen[q]&&p[q]>=.3){seen[q]=1;st.push(q)}}}
 const w=x1-x0+1,hh=y1-y0+1;if(n<24||sum/n<.45||hh<6||w/hh>5||w/hh<.45)continue;const e=Math.min(w,hh)*.55;out.push({x:x0-e,y:y0-e*.8,w:w+2*e,h:hh+1.6*e,s:sum/n})}return out.sort((a,b)=>b.s*b.w-a.s*a.w).slice(0,8)}
async function read(bmp,ang){await ready;g.setTransform(1,0,0,1,0,0);g.fillStyle='#555';g.fillRect(0,0,N,N);g.translate(N/2,N/2);g.rotate(ang);g.drawImage(bmp,-N/2,-N/2,N,N);bmp.close();
 const t=tensor(g.getImageData(0,0,N,N).data,N,N,[.485,.456,.406],[.229,.224,.225]),r=await det.run({[det.inputNames[0]]:t}),out=[];
 for(const b of boxes(r[det.outputNames[0]].data)){const w=Math.max(32,Math.min(160,Math.round(48*b.w/b.h)));h.fillStyle='#777';h.fillRect(0,0,160,48);h.drawImage(cv,b.x,b.y,b.w,b.h,0,0,w,48);
  const q=await rec.run({[rec.inputNames[0]]:tensor(h.getImageData(0,0,w,48).data,w,48,[.5,.5,.5],[.5,.5,.5])}),o=q[rec.outputNames[0]],[,T,C]=o.dims,d=o.data;let s='',last=0,c=0,n=0;
  for(let i=0;i<T;i++){let m=0,v=0;for(let j=0;j<C;j++){const x=d[i*C+j];if(x>v){v=x;m=j}}if(m&&m!==last){s+=CH[m]||'?';c+=v;n++}last=m}
  if(n)out.push({t:s,c:c/n})}
 return out}
onmessage=async e=>{try{postMessage({id:e.data.id,r:e.data.bmp?await read(e.data.bmp,e.data.ang):(await ready,[])})}catch(x){postMessage({id:e.data.id,r:[],err:String(x)})}};
