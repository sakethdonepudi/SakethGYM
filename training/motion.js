// A projected 3D trefoil. Each rib lies in the normal plane of the space curve.
(()=>{
 const {sin,cos,PI,hypot}=Math, tau=2*PI;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let stopped=false;
 try{stopped=localStorage.getItem('kinetic.motion')==='off'}catch{}
 const still=()=>stopped||reduced.matches;
 let host,canvas,ctx,button,frame,visible=false,last=0,phase=0,spin=0,impulse=0,tiltX=0,tiltY=0,x=0,y=0,drag,accent,w,h,scale;
 const mesh=Array.from({length:288},(_,i)=>{
  const t=i*tau/288,r=1.61+.68*cos(3*t);
  return [r*cos(2*t),r*sin(2*t),.86*sin(3*t),t]
 });
 const stars=Array.from({length:65},(_,i)=>[sin(i*351.1)*.5,cos(i*221.8)*.5,.5+.5*cos(i*55)]);
 const active=()=>host&&host.isConnected&&visible&&!document.hidden;
 function resize(){
  if(!host)return;
  const dpr=Math.min(devicePixelRatio||1,2);
  w=canvas.width=Math.round(canvas.clientWidth*dpr);h=canvas.height=Math.round(canvas.clientHeight*dpr);
  scale=Math.min(w,h)*.16;draw();
 }
 function draw(){
  if(!ctx||!w||!h)return;
  const c=ctx,a=.32*sin(phase*.54)+y+.18,b=.43*cos(phase*.45)+x+spin,d=phase*.18-.26;
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cd=cos(d),sd=sin(d);
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);
  c.translate(w/2,h/2);c.fillStyle='#fff';
  stars.forEach(([u,v,l],i)=>{
   c.globalAlpha=.13+.48*l*(.6+.4*sin(phase*1.3+i));
   const s=scale*(.01+.02*l);
   c.fillRect(u*w+sin(phase*.35+i)*6,v*h+cos(phase*.48+i)*8,s,s);
  });
  c.scale(scale,scale);c.lineWidth=.011;
  for(let i=0;i<2;i++){
   c.save();c.rotate(-.62+.36*i+.1*sin(phase*.5));c.scale(3.58+i*.21,1.46+i*.42);
   c.beginPath();c.arc(0,0,1,0,tau);c.strokeStyle=accent;c.globalAlpha=.22;c.lineWidth=.004;c.stroke();
   const t=phase*(i?-.6:.66)+i*PI;
   c.translate(cos(t),sin(t));c.scale(1/3.6,1/1.7);
   c.globalAlpha=.9;c.beginPath();c.arc(0,0,.04,0,tau);c.fill();c.restore();
  }
  const points=mesh.map(([xx,yy,zz,t])=>{
   const py=yy*ca-zz*sa,pz=yy*sa+zz*ca,px=xx*cb+pz*sb,z=pz*cb-xx*sb;
   const k=11/(11-z);
   return [(px*cd-py*sd)*k,(px*sd+py*cd)*k,z*k,k,t]
  });
  const ribs=points.map(([u,v,z,k,t],i)=>{
   const prev=points[(i+287)%288],next=points[(i+1)%288],dx=next[0]-prev[0],dy=next[1]-prev[1],dz=next[2]-prev[2];
   return {u,v,z,t,k,angle:Math.atan2(dy,dx),ratio:Math.abs(dz)/hypot(dx,dy,dz)}
  }).sort((m,n)=>m.z-n.z);
  const metal=c.createLinearGradient(.3,-1,-.3,1);
  ['#fff',accent,'#711cff','#20164d','#080921','#2a3070','#99ccff','#fff',accent,'#411992','#161537'].forEach((v,i)=>metal.addColorStop(i/10,v));
  c.globalAlpha=1;c.lineWidth=.035;
  for(const {u,v,z,t,k,angle,ratio} of ribs){
   const r=k*(.54+.065*sin(6*t+phase*1.3));
   c.save();c.translate(u,v);c.rotate(angle);c.scale(r,r);
   c.beginPath();c.ellipse(0,0,ratio+.035,1,0,0,tau);
   c.fillStyle='#0c0924';c.fill();
   const light=Math.max(0,Math.min(1,.56+.19*z+.23*sin(t*7+phase*1.3)));
   c.globalAlpha=.21+light*.74;c.fillStyle=metal;c.fill();c.globalAlpha=.42+.58*light;c.strokeStyle=metal;c.stroke();
   c.restore()
  }
 }
 function loop(now){
  frame=0;if(!active()||still())return;
  const elapsed=now-last;
  if(elapsed>=31){
   last=now;const dt=Math.min(.06,elapsed*.001);
   phase+=dt*.78;spin+=impulse*dt;impulse*=.925;x+=(tiltX-x)*.14;y+=(tiltY-y)*.14;
   draw()
  }
  frame=requestAnimationFrame(loop)
 }
 function refresh(){
  document.documentElement.classList.toggle('noMotion',still());
  if(!host)return;
  button.hidden=reduced.matches;
  button.setAttribute('aria-label',stopped?'Play motion':'Pause motion');
  button.innerHTML='<svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="'+(stopped?'M5 3L17 10 5 17Z':'M5 4h3v12H5zm7 0h3v12h-3z')+'"/></svg>';
  if(still()||!active()){cancelAnimationFrame(frame);frame=0}
  else if(!frame)frame=requestAnimationFrame(loop)
 }
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.target===host){visible=e.isIntersecting;refresh()}});
 const ro=new ResizeObserver(resize);
 function mount(){
  const next=document.querySelector('body.locked #login .runner,body:not(.locked) #app .hero .runner');
  if(next===host)return;
  io.disconnect();ro.disconnect();visible=false;cancelAnimationFrame(frame);frame=0;
  host=next;drag=null;
  if(!host)return;
  accent=getComputedStyle(host).getPropertyValue('--accent').trim();
  host.innerHTML='<canvas aria-hidden="true"></canvas><button class="motionControl" type="button"></button>';
  canvas=host.firstChild;button=host.lastChild;ctx=canvas.getContext('2d');
  button.onclick=()=>{stopped=!stopped;try{localStorage.setItem('kinetic.motion',stopped?'off':'on')}catch{}refresh()};
  canvas.onpointerdown=e=>{
   if(still())return;
   canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,start:spin}
  };
  canvas.onpointermove=e=>{
   if(still())return;
   if(drag){spin=drag.start+(e.clientX-drag.x)*.017;impulse=0}
   tiltX=(e.offsetX/canvas.clientWidth-.5)*.95;tiltY=(.5-e.offsetY/canvas.clientHeight)*.8;
  };
  canvas.onpointerup=e=>{if(drag){impulse=Math.abs(drag.x-e.clientX)<5?7:2;drag=null}};
  canvas.onpointercancel=()=>drag=null;
  canvas.onpointerleave=()=>{tiltX=tiltY=0};
  resize();io.observe(host);ro.observe(host);refresh()
 }
 const observer=new MutationObserver(mount);
 observer.observe(document.body,{attributes:true,attributeFilter:['class']});
 observer.observe(document.getElementById('app'),{childList:true});
 document.addEventListener('visibilitychange',refresh);reduced.addEventListener('change',refresh);mount();
 // Keep click feedback local to the selected control, even when its row is replaced.
 document.addEventListener('click',ev=>{
  const el=ev.target.closest('button[data-go]');if(!el||still()||el.disabled)return;
  const action=el.dataset.go.split(':')[0];
  if(!['tick','check','finish','medDone','begin','start'].includes(action)||el.getAttribute('aria-pressed')==='true'||el.closest('.checked'))return;
  const rect=el.getBoundingClientRect();
  for(let i=0;i<12;i++){
   const p=document.createElement('i');p.className='motionSpark';p.style.left=rect.left+rect.width/2+'px';p.style.top=rect.top+rect.height/2+'px';
   document.body.append(p);
   const angle=i*tau/12,r=25+(i%3)*9;
   p.animate([{opacity:1,transform:'scale(.5)'},{opacity:.95,offset:.3},{opacity:0,transform:'translate('+cos(angle)*r+'px,'+sin(angle)*r+'px) scale(.2)'}],{duration:420+i*13,easing:'ease-out'}).onfinish=()=>p.remove();
  }
 },true);
})();
