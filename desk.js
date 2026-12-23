// Biscayne Bay behind the window, drawn in 2px dots. Narrow screens get a smaller scene under the window.
const B=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const LOOK={bay:{sky:['#a8a8a8','#ffffff'],sea:['#ffffff','#8f8f8f'],sun:'#e4002b',ink:'#000000'}};
let seed;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function palm(c,x,y,h,lean,s){const tx=x+lean,ty=y-h,cx=x+lean*.15,cy=y-h*.55,q=t=>[(1-t)**2*x+2*t*(1-t)*cx+t*t*tx,(1-t)**2*y+2*t*(1-t)*cy+t*t*ty];
 for(let i=0;i<=h;i++){const t=i/h,[a,b]=q(t),w=(3.6-1.9*t+(t<.06?(0.06-t)*45:0)+(i%6<2?.7:0))*s;c.fillRect(a-w,b,w*2,1.6)}
 for(const [ang,len,drop]of[[-168,58,.42],[-146,60,.22],[-118,50,.05],[-84,40,.02],[-56,52,.08],[-32,60,.24],[-10,56,.46],[16,40,.75],[-198,42,.75]]){const r=ang*Math.PI/180,L=len*s,ex=tx+Math.cos(r)*L,ey=ty+Math.sin(r)*L*.7+L*drop,mx=tx+Math.cos(r)*L*.5,my=ty+Math.sin(r)*L*.8-L*.16,N=Math.round(L*.9);
  let px=tx,py=ty;for(let k=1;k<=N;k++){const t=k/N,a=(1-t)**2*tx+2*t*(1-t)*mx+t*t*ex,b=(1-t)**2*ty+2*t*(1-t)*my+t*t*ey;c.lineWidth=1.8-t*.8;c.beginPath();c.moveTo(px,py);c.lineTo(a,b);c.stroke();
   if(t>.16&&k%3==0){const l=(2+10.5*Math.sin(Math.PI*(.12+.8*t)))*s,n=Math.hypot(a-px,b-py)||1,ux=(a-px)/n,uy=(b-py)/n;c.lineWidth=1;for(const sd of[1,-1]){const vx=ux*.8-sd*uy*.7,vy=uy*.8+sd*ux*.7+.25,m=Math.hypot(vx,vy);c.beginPath();c.moveTo(a,b);c.lineTo(a+vx/m*l,b+vy/m*l);c.stroke()}}px=a;py=b}}
 for(const[a,b]of[[-3,4],[3,5],[0,7]]){c.beginPath();c.arc(tx+a*s,ty+b*s,2.6*s,0,7);c.fill()}}
function draw(){const L=LOOK.bay,P=2,W=Math.ceil(innerWidth/P),H=Math.ceil(innerHeight/P),cv=desk,box=document.querySelector('.w').getBoundingClientRect();const slim=box.left<130;cv.hidden=slim&&!document.querySelector("main.w");if(cv.hidden)return;cv.width=W;cv.height=H;const g=cv.getContext('2d'),im=g.createImageData(W,H),D=im.data;
 const l=box.left/P,rr=box.right/P,hz=Math.round(H*(slim?.87:.7)),sky=L.sky.map(hex),sea=L.sea.map(hex),sun=hex(L.sun),sr=slim?W*.12:Math.min(52,Math.max(24,l*.34)),sx=slim?W*.72:rr+(W-rr)*.42,sy=hz-sr*.55;seed=7;
 const ramp=(R,t,b)=>{const v=Math.max(0,Math.min(.9999,t))*(R.length-1),i=Math.floor(v);return R[i+(v-i>b?1:0)]};
 for(let y=0;y<H;y++){let run=0,on=0;for(let x=0;x<W;x++){const b=(B[(y&7)*8+(x&7)]+.5)/64;let c;
  if(y<hz){c=ramp(sky,y/hz,b);if(Math.hypot(x-sx,y-sy)<sr)c=sun}
  else{const d=(y-hz)/(H-hz);c=ramp(sea,d*.9+.05,b);if(run--<=0){on=rnd()<.16+.1*d&&(y-hz)%(2+Math.floor(d*4))==0;run=(on?4+rnd()*16*(0.4+d):6+rnd()*30)|0}
   if(on)c=[90,90,90];const half=sr*(.95-.55*d);if(Math.abs(x-sx)<half*(.55+.45*Math.sin(y*1.7)**2)&&(y-hz)%3!=2&&d<.8)c=sun;if(y==hz)c=hex(L.ink)}
  const k=(y*W+x)*4;D[k]=c[0];D[k+1]=c[1];D[k+2]=c[2];D[k+3]=255}}
 g.putImageData(im,0,0);
 const o=document.createElement('canvas');o.width=W;o.height=H;const c=o.getContext('2d',{willReadFrequently:true});c.fillStyle=c.strokeStyle='#000';c.lineCap='round';const z=Math.min(1.15,Math.max(.6,H/450));
 if(slim){c.beginPath();c.moveTo(0,H);c.lineTo(0,H-12);c.quadraticCurveTo(W*.4,H-14,W*.75,H);c.fill();palm(c,W*.13,H-9,H*.2,W*.05,.62);palm(c,W*.31,H-8,H*.14,W*.04,.5)}
 else if(l>60){c.beginPath();c.moveTo(0,H);c.lineTo(0,H-26);c.quadraticCurveTo(l*.7,H-30,l*1.5,H);c.fill();palm(c,l*.22,H-20,H*.66,l*.26,z*1.12);palm(c,l*.44,H-18,H*.4,l*.2,z*.85);c.beginPath();c.moveTo(W,H);c.lineTo(W,H-16);c.quadraticCurveTo(W-l*.4,H-18,W-l*.8,H);c.fill();palm(c,W-l*.14,H-12,H*.5,-l*.1,z*.9)}
 const a=c.getImageData(0,0,W,H).data;g.fillStyle=L.ink;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(a[(y*W+x)*4+3]>120)g.fillRect(x,y,1,1)}
const desk=document.createElement('canvas');desk.id='desk';desk.setAttribute('aria-hidden','true');document.body.append(desk);draw();let wait;addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(draw,80)});
