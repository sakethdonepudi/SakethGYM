// Shared private measurement tracker. Both profiles use their own existing cloud state.
(()=>{
 const fields={weight:['Weight','kg',1,500],bmi:['Reported BMI','',1,150],fat:['Body fat','%',0,100],waist:['Waist','in',1,200],chest:['Chest','in',1,200]};
 const chartFields={weight:'Weight',average:'7-day average',auto:'Calculated BMI',bmi:'Reported BMI',fat:'Body fat',waist:'Waist',chest:'Chest'};
 const E=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
 const $=s=>document.querySelector(s),valid=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;
 const date=d=>new Date(d+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
 const offset=(d,n)=>new Date(Date.parse(d+'T12:00:00Z')+86400000*n).toISOString().slice(0,10);
 const num=x=>typeof x==='number'&&Number.isFinite(x)?x:null;
 const unit=k=>k==='average'?'kg':k==='auto'?'':fields[k]?.[1]||'';
 const show=(x,u='')=>x==null?'—':x.toFixed(1)+(u?' <small>'+u+'</small>':'');
 let api,metric='weight',period='90';
 const data=()=>api.state(),today=()=>api.today(),height=()=>num(data().bodySettings?.height)||num(data().profile?.height),target=()=>num(data().bodySettings?.targetWeight);
 const readings=()=>Object.entries(data().measures||{}).filter(([d])=>valid(d)&&d<=today()).sort(([a],[b])=>a.localeCompare(b));
 const series=k=>readings().map(([d,r])=>[d,num(r[k])]).filter(([,x])=>x!=null);
 const avg=d=>{const points=series('weight').filter(([x])=>x>=offset(d,-6)&&x<=d);return points.length?[points.reduce((a,[,v])=>a+v,0)/points.length,points.length]:[null,0]};
 const calc=w=>w>0&&height()>0?Math.round(w/((height()/100)**2)*10)/10:null;
 const curve=k=>k==='auto'?series('weight').map(([d,w])=>[d,calc(w)]).filter(([,x])=>x!=null):k==='average'?series('weight').map(([d])=>[d,avg(d)[0]]):series(k);
 const latest=k=>curve(k).at(-1);
 const button=(a,t,c='link')=>'<button type="button" data-body="'+a+'" class="'+c+'">'+t+'</button>';
 const field=(k,label,x,min,max,placeholder='Optional')=>'<label>'+label+'<input type="number" min="'+min+'" max="'+max+'" step="any" inputmode="decimal" name="'+k+'" value="'+E(x)+'" placeholder="'+placeholder+'"></label>';
 function summary(full=false){
  const w=latest('weight'),rep=latest('bmi'),a=avg(today());
  return '<section class="card bodySummary"><div class="row"><h2>'+(full?'Latest readings':'Body measurements')+'</h2><div class="bodyActions">'+(full?'':button('page','View history'))+button('log','+ Log reading','primary')+'</div></div><div class="bodyNumbers">'+stat('Weight',w?.[1],'kg',w?date(w[0]):'')+stat('7-day average',a[0],'kg',a[1]?a[1]+' / 7 days':'')+stat('BMI · reported',rep?.[1],'',rep?date(rep[0]):'')+stat('BMI · calculated',calc(w?.[1]),'',height()?height()+' cm':'Add height')+'</div></section>'
 }
 const stat=(label,value,u,sub='')=>'<div><small>'+label+'</small><strong>'+show(value,u)+'</strong><small>'+E(sub)+'</small></div>';
 function goal(){
  const weights=series('weight'),base=weights[0]?.[1],current=weights.at(-1)?.[1],goal=target();
  const progress=goal!=null&&base!=null&&base!==goal?Math.max(0,Math.min(100,(current-base)/(goal-base)*100)):goal!=null&&current===goal?100:0;
  return '<section class="card bodyGoal"><div class="row"><h2>Weight goal</h2>'+button('settings','Edit goal')+'</div>'+
  (goal!=null?'<div class="bodyNumbers">'+stat('Baseline',base,'kg',weights.length?date(weights[0][0]):'')+stat('Latest',current,'kg')+stat('Target',goal,'kg')+'</div><div class="bodyTrack" role="progressbar" aria-label="Weight goal progress" aria-valuenow="'+Math.round(progress)+'"><i style="width:'+progress+'%"></i></div><div class="row muted"><small>'+Math.round(progress)+'% progress</small><small>'+(current==null?'No reading':Math.abs(current-goal).toFixed(1)+' kg from target')+'</small></div>':'<p class="muted">Optional personal target.</p>'+button('settings','Set a goal','soft'))+'</section>'
 }
 function chart(){
  const cutoff=period==='all'?'0000':offset(today(),-Number(period)+1);
  const vals=curve(metric).filter(([d])=>d>=cutoff);
  return '<section class="card bodyTrend"><div class="row"><h2>Trends</h2><select id="bodyMetric" aria-label="Measurement">'+Object.entries(chartFields).map(([k,v])=>'<option value="'+k+'" '+(k===metric?'selected':'')+'>'+v+'</option>').join('')+'</select></div><div class="bodyPeriods">'+['30','90','all'].map(n=>button('period:'+n,n==='all'?'All time':n+' days',period===n?'soft bodySelected':'soft')).join('')+'</div>'+
  (vals.length?plot(vals):'<div class="empty">No readings in this period.</div>')+'</section>'
 }
 function plot(vals){
  const min=Math.min(...vals.map(v=>v[1])),max=Math.max(...vals.map(v=>v[1])),span=Math.max(max-min,.4),lo=min-(span-(max-min))/2,hi=lo+span;
  const duration=Date.parse(vals.at(-1)[0])-Date.parse(vals[0][0]),x=d=>duration?48+420*(Date.parse(d)-Date.parse(vals[0][0]))/duration:258,y=n=>119-94*(n-lo)/(hi-lo);
  const points=vals.map(([d,n])=>x(d)+','+y(n)).join(' ');
  return '<div class="bodyChartValue">'+show(vals.at(-1)[1],unit(metric))+'</div><svg class="chart bodyChart" viewBox="0 0 490 154" role="img" aria-label="'+chartFields[metric]+' over time">'+[lo,(lo+hi)/2,hi].map(n=>'<path d="M48 '+y(n)+'H468" stroke="#34343d"/><text x="40" y="'+(y(n)+4)+'" text-anchor="end" fill="#a3a4b0" font-size="11">'+n.toFixed(1)+'</text>').join('')+'<polyline points="'+points+'" stroke="var(--accent)" stroke-width="2.8" fill="none"/>'+vals.map(([d,n])=>'<circle cx="'+x(d)+'" cy="'+y(n)+'" r="3.8" fill="var(--accent)"><title>'+d+' · '+n.toFixed(1)+'</title></circle>').join('')+'<text x="48" y="145" font-size="11" fill="#a3a4b0">'+date(vals[0][0])+'</text>'+(vals.length>1?'<text x="468" y="145" text-anchor="end" font-size="11" fill="#a3a4b0">'+date(vals.at(-1)[0])+'</text>':'')+'</svg>'
 }
 function history(){
  return '<section class="card"><h2>Measurement history</h2>'+ (readings().filter(([,r])=>Object.keys(fields).some(k=>num(r[k])!=null)).reverse().map(([d,r])=>'<div class="bodyHistory"><div class="row"><b>'+E(d)+'</b>'+button('log:'+d,'Edit')+'</div><p>'+Object.entries(fields).filter(([k])=>num(r[k])!=null).map(([k,[label,u]])=>label+' '+r[k].toFixed(1)+(u?' '+u:'')).concat(calc(r.weight)!=null?['Calculated BMI '+calc(r.weight).toFixed(1)]:[]).join(' · ')+'</p></div>').join('')||'<p class="muted">No measurements logged.</p>')+'</section>'
 }
 const view=()=>'<div class="bodyPage"><div class="row"><h1>Body measurements</h1>'+button('settings','Height & goal','soft')+'</div>'+summary(true)+'<div class="bodyGrid"><div class="col" id="bodyGraph">'+chart()+'</div>'+goal()+'</div>'+history()+'</div>';
 function modal(title,content){const m=$('#modal');m.innerHTML='<div class="row"><h2>'+title+'</h2>'+button('close','×','icon')+'</div>'+content;m.showModal()}
 function inputs(d){const r=data().measures?.[d]||{};return Object.entries(fields).map(([k,[label,u,min,max]])=>field(k,label+(u?' ('+u+')':''),r[k],min,max)).join('')}
 function predicted(){const input=$('#bodyReading [name=weight]'),out=$('#bodyAuto');if(out)out.textContent=calc(Number(input.value))?.toFixed(1)??'—'}
 function log(d=today()){
  modal('Log measurements','<form id="bodyReading"><label>Date<input name="date" type="date" max="'+today()+'" required value="'+E(d)+'"></label><div class="fields" id="bodyInputs">'+inputs(d)+'</div><div class="row rule"><span>Calculated BMI'+(height()?' · '+height()+' cm':'')+'</span><b id="bodyAuto">—</b></div>'+(!height()?'<p class="muted">Set your height for automatic BMI.</p>':'')+'<button class="primary wide">Save reading</button></form>');predicted()
 }
 function settings(){
  modal('Height & weight goal','<form id="bodySettings"><div class="fields">'+field('height','Height (cm)',height(),100,250)+field('targetWeight','Optional target (kg)',target(),1,500)+'</div><button class="primary wide">Save settings</button></form>')
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-body]');if(!b||!api)return;
  const [a,v]=b.dataset.body.split(':');
  if(a==='page')api.page();
  else if(a==='log')log(v&&valid(v)?v:today());
  else if(a==='settings')settings();
  else if(a==='close')$('#modal').close();
  else if(a==='period'&&['30','90','all'].includes(v)){period=v;$('#bodyGraph').innerHTML=chart()}
 });
 document.addEventListener('change',e=>{
  if(!api)return;
  if(e.target.id==='bodyMetric'&&Object.hasOwn(chartFields,e.target.value)){metric=e.target.value;$('#bodyGraph').innerHTML=chart()}
  if(e.target.matches('#bodyReading [name=date]')&&valid(e.target.value)){$('#bodyInputs').innerHTML=inputs(e.target.value);predicted()}
 });
 document.addEventListener('input',e=>{if(e.target.matches('#bodyReading [name=weight]'))predicted()});
 document.addEventListener('submit',e=>{
  if(!api||!['bodyReading','bodySettings'].includes(e.target.id))return;
  e.preventDefault();const f=new FormData(e.target),d=data();
  if(e.target.id==='bodyReading'){
   const day=f.get('date');if(!valid(day)||day>today())return;
   const m=d.measures??={},r={...m[day]};
   for(const k of Object.keys(fields)){const v=f.get(k);if(v==='')delete r[k];else if(Number.isFinite(Number(v)))r[k]=Number(v)}
   if(Object.keys(r).length)m[day]=r;else delete m[day];
  }else{
   const s=d.bodySettings??={};
   for(const k of ['height','targetWeight']){const v=f.get(k);if(v==='')delete s[k];else s[k]=Number(v)}
  }
  $('#modal').close();api.save();api.render();
 });
 const gymCore=[
  ['Diaphragmatic breathing','6 slow breaths','Supine heel slides','4 / side'],
  ['Hollow tuck hold','15 s'],
  ['Half-kneeling Pallof press','8 / side'],
  ['Supine heel slides','6 / side'],
  ['Side plank from knees','20 s / side'],
  ['Bird dog with 2 s pause','6 / side','Supine heel taps','8 / side'],
  ['Reverse crunch','8 slow reps']
 ];
 const matCore=[
  ['Pilates rib breathing','6 breaths'],
  ['Single-leg stretch','6 / side'],
  ['Kneeling side bend','5 / side'],
  ['Pelvic tilts','8 slow reps'],
  ['Supine rib breathing','6 breaths'],
  ['Pilates heel slides','6 / side','Bent-knee openings','6 / side'],
  ['Half roll-back','6 slow reps']
 ];
 function core(d,mat,light,stage){
  if(!valid(d)||d<'2026-12-25'||d<data().programStart)return '';
  const rec=data().logs?.[d]||{};
  if(['pain','breath'].includes(rec.ready))return '';
  const dow=new Date(d+'T12:00Z').getUTCDay(),rest=!dow||mat&&dow===4;
  const easy=rest||light||rec.ready==='tired';
  const moves=(mat?matCore:gymCore)[dow];
  const done=data().dailyCore?.[d]||{};
  const rows=[];
  for(let i=0;i<moves.length;i+=2){
   const checked=!!done[i];
   const dose=easy&&!rest?moves[i+1].replace(/^\d+/,n=>Math.ceil(n/2)):moves[i+1];
   rows.push('<button type="button" class="row soft" style="width:100%;margin-top:10px;white-space:normal;height:auto;min-height:46px;text-align:left;justify-content:space-between" data-core="'+i+'" aria-pressed="'+checked+'" '+(d>today()?'disabled':'')+'><span>'+(checked?'✓ ':'○ ')+moves[i]+'</span><small style="flex-shrink:0">'+dose+'</small></button>');
  }
  const n=rows.filter((_,i)=>done[i*2]).length;
  return '<section class="card dailyCore" data-date="'+d+'" data-mode="'+[+mat,+light,stage].join(',')+'"><div class="row"><h2>Daily core</h2><span class="count" aria-live="polite">'+n+' / '+rows.length+'</span></div><small>'+date(d)+' · '+(rest?(mat?'Optional recovery':'Recovery core'):easy?'Easy round':stage===2?'2 rounds if comfortable':'1 round')+'</small>'+rows.join('')+'</section>';
 }
 document.addEventListener('click',event=>{
  const b=event.target.closest('button[data-core]');
  if(!b||b.disabled)return;
  const card=b.closest('.dailyCore'),d=card.dataset.date;
  if(!valid(d)||d>today())return;
  const log=((data().dailyCore??={})[d]??={});
  log[b.dataset.core]=!log[b.dataset.core];
  api.save();
  card.outerHTML=core(d,...card.dataset.mode.split(',').map(Number));
 });
 window.bodyTracker={core,connect:x=>{api=x},view,summary};
})();
