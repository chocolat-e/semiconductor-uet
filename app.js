{
/* ================= tiện ích ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const CH=window.CHAPTERS||[], FM=window.FORMULAS||[], QZ=window.QUIZ||{}, MT=window.MATS||{};
const qe=1.6e-19, hb=1.054e-34, m0=9.11e-31, KB=8.617e-5;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={
  get(k,d){try{const v=localStorage.getItem('hbd:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem('hbd:'+k,JSON.stringify(v))}catch(e){}}
};
const SUPM={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
const sup=n=>String(n).split('').map(c=>SUPM[c]||c).join('');
function fmt(x,d=3){
  if(x==null||!isFinite(x)) return '—';
  if(x===0) return '0';
  const a=Math.abs(x);
  if(a>=0.01&&a<1e4) return String(+x.toPrecision(d));
  let e=Math.floor(Math.log10(a)), m=x/10**e;
  m=+m.toFixed(d-1); if(Math.abs(m)>=10){m/=10;e++}
  return m+'×10'+sup(e);
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function tex(el,s,disp=true){
  if(window.katex){try{katex.render(s,el,{displayMode:disp,throwOnError:false});return}catch(e){}}
  el.textContent=s;
}
const subify=s=>String(s).replace(/([A-Za-zμτσφ])_(\{[^}]*\}|[A-Za-z0-9]+)/g,(m,x,y)=>x+'<sub>'+y.replace(/[{}]/g,'')+'</sub>').replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>');
const rich=s=>subify(esc(s));
const piX=t=>t===0?'0':(t<0?'−':'')+(Math.abs(t)===1?'':Math.abs(t))+'π';
const norm=s=>String(s).normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase();
const sub=(a,b,c='')=>`${a}<tspan dy="3" font-size="10">${b}</tspan><tspan dy="-3">${c}</tspan>`;
const probe=document.createElement('span');probe.style.display='none';document.body.appendChild(probe);
const cssColor=v=>{probe.style.color=`var(${v})`;return getComputedStyle(probe).color};
const nDots=n=>Math.max(0,Math.min(40,Math.round((Math.log10(Math.max(n,1))-4)*2.6)));
const ICON='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></svg>';

/* ================= đồ thị SVG ================= */
const COL={s1:'var(--e)',s2:'var(--h)',s3:'var(--f)',s4:'var(--mut)',s5:'var(--grn)',s6:'var(--pur)'};
function linT(a,b,n){const st0=(b-a)/n,p=10**Math.floor(Math.log10(st0)),m=st0/p,st=(m<1.5?1:m<3.5?2:m<7.5?5:10)*p,t=[];for(let v=Math.ceil(a/st-1e-9)*st;v<=b+st*1e-9;v+=st)t.push(Math.abs(v)<st*1e-9?0:+v.toPrecision(12));return t}
function logT(a,b,n){const lo=Math.ceil(Math.log10(a)-1e-9),hi=Math.floor(Math.log10(b)+1e-9),k=Math.max(1,Math.ceil((hi-lo+1)/n)),t=[];for(let e=lo;e<=hi;e++)if((e-lo)%k===0)t.push(10**e);return t}
const fmtT=t=>{const a=Math.abs(t);return a!==0&&(a>=1e4||a<1e-2)?fmt(t,2):String(+t.toFixed(6))};
function chart(svg,o){
  const W=svg.clientWidth,H=svg.clientHeight; if(!W||!H) return;
  const L=o.ml||58,Rm=o.mr||16,T=14,B=40,pw=W-L-Rm,ph=H-T-B;
  const lx=v=>o.xlog?Math.log10(v):v, ly=v=>o.ylog?Math.log10(v):v;
  const X0=lx(o.x[0]),X1=lx(o.x[1]),Y0=ly(o.y[0]),Y1=ly(o.y[1]);
  const X=v=>L+(lx(v)-X0)/(X1-X0)*pw, Y=v=>T+ph-(ly(v)-Y0)/(Y1-Y0)*ph;
  const cid=svg.id+'clip';
  let s=`<defs><clipPath id="${cid}"><rect x="${L}" y="${T}" width="${pw}" height="${ph}"/></clipPath></defs>`;
  const xt=o.xlog?logT(o.x[0],o.x[1],Math.max(2,Math.floor(pw/60))):linT(o.x[0],o.x[1],Math.max(2,Math.floor(pw/75)));
  const yt=o.ylog?logT(o.y[0],o.y[1],Math.max(2,Math.floor(ph/30))):linT(o.y[0],o.y[1],Math.max(2,Math.floor(ph/42)));
  for(const t of xt){const x=X(t).toFixed(1);s+=`<line class="gr" x1="${x}" x2="${x}" y1="${T}" y2="${T+ph}"/><text x="${x}" y="${T+ph+16}" text-anchor="middle">${o.xlog?'10'+sup(Math.round(Math.log10(t))):(o.xf?o.xf(t):fmtT(t))}</text>`}
  for(const t of yt){const y=Y(t).toFixed(1);s+=`<line class="gr" x1="${L}" x2="${L+pw}" y1="${y}" y2="${y}"/><text x="${L-6}" y="${+y+4}" text-anchor="end">${o.ylog?'10'+sup(Math.round(Math.log10(t))):(o.yf?o.yf(t):fmtT(t))}</text>`}
  s+=`<g clip-path="url(#${cid})">`;
  for(const [a,b,k] of (o.shade||[])) s+=`<rect class="band"${k?` style="fill:${COL[k]};opacity:.16"`:''} x="${X(a)}" y="${T}" width="${Math.max(0,X(b)-X(a))}" height="${ph}"/>`;
  for(const h of (o.hl||[])){const y=Y(h.y);if(isFinite(y))s+=`<line x1="${L}" x2="${L+pw}" y1="${y}" y2="${y}" style="stroke:${COL[h.c||'s4']};stroke-width:${h.w||1.4};stroke-dasharray:${h.dash||'5 4'}"/>`}
  for(const v of (o.vl||[])){const x=X(v.x);if(isFinite(x))s+=`<line x1="${x}" x2="${x}" y1="${T}" y2="${T+ph}" style="stroke:${COL[v.c||'s4']};stroke-width:${v.w||1.4};stroke-dasharray:${v.dash||'5 4'}"/>`}
  for(const se of o.series){
    let d='',pen=false;
    for(const [x,y] of se.d){
      const ok=isFinite(x)&&isFinite(y)&&(!o.ylog||y>0)&&(!o.xlog||x>0);
      if(!ok){pen=false;continue}
      const py=Math.max(-5e3,Math.min(5e3,Y(y)));
      d+=(pen?'L':'M')+X(x).toFixed(1)+' '+py.toFixed(1);pen=true;
    }
    s+=`<path class="${se.c}" d="${d}"${se.w?` style="stroke-width:${se.w}"`:''}/>`;
  }
  for(const p of (o.pts||[])){const x=X(p.x),y=Y(p.y);if(isFinite(x)&&isFinite(y))s+=`<circle class="dot" cx="${x}" cy="${y}" r="5.5"/>`}
  s+='</g>';
  if(o.extra)s+=o.extra(X,Y,{L,T,pw,ph});
  const lab=(px,py,txt,c,anc='end')=>{
    px=Math.max(L+4,Math.min(W-4,px)); py=Math.max(T+12,Math.min(T+ph-4,py));
    s+=`<text x="${px}" y="${py}" text-anchor="${anc}" class="lbl" style="fill:${COL[c]||c}">${txt}</text>`;
  };
  for(const se of o.series) if(se.label){
    const pts=se.d.filter(([x,y])=>isFinite(x)&&isFinite(y)&&(!o.ylog||y>0));
    const pt=se.lp||pts[pts.length-1]; if(!pt) continue;
    lab(X(pt[0])+(se.la==='start'?5:0),Y(pt[1])+(se.dy??-7),se.label,se.c,se.la||'end');
  }
  for(const h of (o.hl||[])) if(h.label) lab(L+pw-4,Y(h.y)-5,h.label,h.c||'s4');
  for(const v of (o.vl||[])) if(v.label) lab(X(v.x)+5,T+14,v.label,v.c||'s4','start');
  s+=`<rect class="ax" x="${L}" y="${T}" width="${pw}" height="${ph}" fill="none"/>`;
  if(o.xl) s+=`<text x="${L+pw/2}" y="${H-6}" text-anchor="middle" class="lbl">${o.xl}</text>`;
  if(o.yl) s+=`<text transform="translate(13 ${T+ph/2}) rotate(-90)" text-anchor="middle" class="lbl">${o.yl}</text>`;
  svg.innerHTML=s;
}
/* giản đồ dải năng lượng */
function bands(svg,o){
  const W=svg.clientWidth,H=svg.clientHeight; if(!W||!H) return;
  const Lm=12,Rm=Math.max(96,Math.min(150,W*0.34)),T=12,B=12,pw=W-Lm-Rm,ph=H-T-B;
  const lo=-0.17*o.Eg,hi=1.17*o.Eg;
  const Y=e=>T+ph-(Math.max(lo,Math.min(hi,e))-lo)/(hi-lo)*ph;
  let s=`<rect x="${Lm}" y="${T}" width="${pw}" height="${Y(o.Eg)-T}" style="fill:var(--e);opacity:.12"/>`
   +`<rect x="${Lm}" y="${Y(0)}" width="${pw}" height="${T+ph-Y(0)}" style="fill:var(--h);opacity:.12"/>`
   +`<text x="${Lm+8}" y="${T+16}" class="lbl" style="fill:var(--e)">Dải dẫn</text>`
   +`<text x="${Lm+8}" y="${T+ph-7}" class="lbl" style="fill:var(--h)">Dải hóa trị</text>`;
  /* hạt tải: vị trí cố định theo hạt giống, dao động nhiệt bằng CSS */
  let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const dots=(cnt,y0,y1,cls,up)=>{let d='';for(let i=0;i<44;i++){const x=Lm+10+rnd()*(pw-20),u=rnd()**1.8,y=up?y1-u*(y1-y0):y0+u*(y1-y0),dx=(rnd()-.5)*16,dy=(rnd()-.5)*7,t=1.2+rnd()*2,dl=-rnd()*3;if(i<cnt)d+=`<circle class="${cls}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.3" style="--dx:${dx.toFixed(1)}px;--dy:${dy.toFixed(1)}px;--t:${t.toFixed(2)}s;--d:${dl.toFixed(2)}s"/>`}return d};
  if(o.ne!=null)s+=dots(o.ne,T+24,Y(o.Eg)-5,'pe',true);
  if(o.nh!=null)s+=dots(o.nh,Y(0)+5,T+ph-22,'ph',false);
  const lv=o.lv.slice().sort((a,b)=>b.e-a.e);
  const ys=[];let last=-1e9;
  for(const l of lv){let y=Y(l.e);if(y<last+15)y=last+15;ys.push(y);last=y}
  const maxY=T+ph-2;
  for(let i=ys.length-1;i>=0;i--){const lim=i===ys.length-1?maxY:ys[i+1]-15;if(ys[i]>lim)ys[i]=lim}
  lv.forEach((l,i)=>{
    const y=Y(l.e),c=COL[l.c];
    s+=`<line x1="${Lm}" x2="${Lm+pw}" y1="${y}" y2="${y}" style="stroke:${c};stroke-width:${l.w||2};${l.dash?'stroke-dasharray:'+l.dash:''}"/>`;
    s+=`<path d="M${Lm+pw} ${y}L${Lm+pw+8} ${ys[i]}" style="stroke:${c};fill:none;opacity:.7"/>`;
    s+=`<text x="${Lm+pw+11}" y="${ys[i]+4}" class="lbl" style="fill:${c}">${l.t}</text>`;
  });
  if(o.extra) s+=o.extra(Y,Lm,pw);
  svg.innerHTML=s;
}

/* ================= bộ đăng ký demo ================= */
const DEMOS={}, LIVE={};
function seg(id,cb){
  const el=$(id); if(!el) return;
  el.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b)return;$$('button[data-v]',el).forEach(x=>x.classList.toggle('on',x===b));cb(b.dataset.v)});
}
const val=id=>+$(id).value;
const watch=(ids,fn)=>ids.forEach(i=>$(i)?.addEventListener('input',fn));
function observe(els,fn){const ro=new ResizeObserver(()=>fn());els.forEach(e=>e&&ro.observe(e));return ro}
const outBox=(el,rows)=>{el.innerHTML=rows.map(r=>`<div class="${r[2]?'hl':''}"><small>${subify(r[0])}</small><b>${r[1]}</b></div>`).join('')};

/* ---------- Ch1: ô cơ sở 3D ---------- */
DEMOS['d-cell']=()=>{
  const cv=$('#cellCv'),ctx=cv.getContext('2d');
  let type='sc',yaw=0.75,pitch=0.42,spin=!reduce,drag=null,raf=0;
  const C=[];for(const x of[0,1])for(const y of[0,1])for(const z of[0,1])C.push([x,y,z,'c']);
  const Fc=[[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]].map(p=>[...p,'f']);
  const In=[[.25,.25,.25],[.75,.75,.25],[.75,.25,.75],[.25,.75,.75]].map(p=>[...p,'i']);
  const SET={sc:C,bcc:[...C,[.5,.5,.5,'b']],fcc:[...C,...Fc],dia:[...C,...Fc,...In]};
  const r3=Math.sqrt(3),r2=Math.SQRT2;
  const INFO={
    sc:{n:'8 × ⅛ = 1',N:1,nn:'a',k:1,pf:Math.PI/6},
    bcc:{n:'8 × ⅛ + 1 = 2',N:2,nn:'a√3/2',k:r3/2,pf:Math.PI*r3/8},
    fcc:{n:'8 × ⅛ + 6 × ½ = 4',N:4,nn:'a√2/2',k:r2/2,pf:Math.PI*r2/6},
    dia:{n:'8 × ⅛ + 6 × ½ + 4 = 8',N:8,nn:'a√3/4',k:r3/4,pf:Math.PI*r3/16}};
  const COLS={c:['#eef0f3','#8a919c'],f:['#f6d7ae','#a35a00'],b:['#dcd3fb','#5b3fb8'],i:['#c9d8ff','#1f4fd6']};
  const E=[];for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const a=C[i],b=C[j];if(Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])===1)E.push([a,b])}
  const P=(p,W,H)=>{
    const S=Math.min(W,H)*0.5,x=p[0]-.5,y=p[1]-.5,z=p[2]-.5,c=Math.cos(yaw),s=Math.sin(yaw);
    const x1=x*c-y*s,y1=x*s+y*c,cp=Math.cos(pitch),sp=Math.sin(pitch);
    const d=y1*cp-z*sp,z2=y1*sp+z*cp,k=3/(3+d);
    return [W/2+x1*S*k,H/2-z2*S*k,d,k];
  };
  const hklv=()=>[$('#mh'),$('#mk'),$('#ml')].map(e=>Math.max(-4,Math.min(4,Math.round(+e.value||0))));
  const cr=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],sb=(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]];
  function plane(h){
    if(!h[0]&&!h[1]&&!h[2]) return null;
    const o=h.map(v=>v<0?1:0),f=p=>h[0]*(p[0]-o[0])+h[1]*(p[1]-o[1])+h[2]*(p[2]-o[2])-1,pts=[];
    for(const [a,b] of E){const fa=f(a),fb=f(b);if(Math.abs(fa)<1e-9)pts.push(a.slice(0,3));if(Math.abs(fb)<1e-9)pts.push(b.slice(0,3));if(fa*fb<0){const t=fa/(fa-fb);pts.push([0,1,2].map(i=>a[i]+t*(b[i]-a[i])))}}
    const u=[];for(const p of pts)if(!u.some(q=>Math.hypot(...sb(p,q))<1e-6))u.push(p);
    if(u.length<3) return {f,poly:[]};
    const c=[0,1,2].map(i=>u.reduce((s,p)=>s+p[i],0)/u.length);
    const e1=cr(h,Math.abs(h[0])<0.9*Math.hypot(...h)?[1,0,0]:[0,1,0]),e2=cr(h,e1);
    const ang=p=>Math.atan2(dot(sb(p,c),e2),dot(sb(p,c),e1));
    u.sort((p,q)=>ang(p)-ang(q));
    return {f,poly:u};
  }
  function draw(){
    const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
    const dpr=window.devicePixelRatio||1;
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    const ink=getComputedStyle(cv).color,hc=cssColor('--head'),atoms=SET[type],pl=$('#mshow').checked?plane(hklv()):null;
    ctx.lineWidth=1.6;ctx.strokeStyle=ink;ctx.globalAlpha=.6;
    for(const [a,b] of E){const p=P(a,W,H),q=P(b,W,H);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
    ctx.globalAlpha=1;ctx.font='600 13px "Source Sans 3",sans-serif';ctx.fillStyle=ink;
    for(const [t,p] of [['x',[1.16,0,0]],['y',[0,1.16,0]],['z',[0,0,1.13]],['O',[-0.07,-0.07,-0.05]]]){const q=P(p,W,H);ctx.fillText(t,q[0]-4,q[1]+4)}
    if(pl&&pl.poly.length>2){
      ctx.beginPath();pl.poly.forEach((p,i)=>{const r=P(p,W,H);i?ctx.lineTo(r[0],r[1]):ctx.moveTo(r[0],r[1])});ctx.closePath();
      ctx.fillStyle='rgba(120,126,140,.26)';ctx.fill();ctx.strokeStyle=hc;ctx.lineWidth=1.8;ctx.stroke();
    }
    if(type==='dia'){
      ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.globalAlpha=.55;
      for(const i of In)for(const a of atoms)if(a[3]!=='i'&&Math.abs(Math.hypot(a[0]-i[0],a[1]-i[1],a[2]-i[2])-r3/4)<1e-6){const p=P(i,W,H),q=P(a,W,H);ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
      ctx.globalAlpha=1;
    }
    const base=Math.min(W,H)*(type==='dia'?0.042:type==='fcc'?0.052:0.064);
    for(const {a,p} of atoms.map(a=>({a,p:P(a,W,H)})).sort((u,v)=>v.p[2]-u.p[2])){
      const r=base*p[3],[l,dk]=COLS[a[3]],g=ctx.createRadialGradient(p[0]-r*.35,p[1]-r*.35,r*.1,p[0],p[1],r);
      g.addColorStop(0,'#ffffff');g.addColorStop(.35,l);g.addColorStop(1,dk);
      ctx.beginPath();ctx.arc(p[0],p[1],r,0,7);ctx.fillStyle=g;ctx.fill();
      if(pl&&Math.abs(pl.f(a))<1e-6){ctx.lineWidth=3;ctx.strokeStyle=hc;ctx.stroke()}
    }
  }
  const bar=v=>v<0?Math.abs(v)+'̄':String(v);
  const frac=v=>{const s=v<0?'−':'';const a=Math.abs(v);return a===1?s+'1':s+'1/'+a};
  function out(){
    const a=Math.max(0.1,+$('#cellA').value||5.43),I=INFO[type],h=hklv();
    const rows=[['Nguyên tử / ô',I.n,1],['Mật độ khối N = n/a³',fmt(I.N/(a*1e-8)**3)+' cm⁻³',1],['Lân cận gần nhất',I.nn+' = '+fmt(I.k*a)+' Å'],['Hệ số lấp đầy',I.pf.toFixed(2)]];
    let msg;
    if(!h.some(Boolean)){msg='Chỉ số (0 0 0) không xác định mặt nào — hãy nhập ít nhất một chỉ số khác 0.'}
    else{
      const pl=plane(h),cnt=SET[type].filter(p=>Math.abs(pl.f(p))<1e-6).length,ints=h.map(v=>v?frac(v):'∞');
      rows.push(['d₍ₕₖₗ₎ = a/√(h²+k²+l²)',fmt(a/Math.hypot(...h))+' Å']);
      msg=`Mặt (${h.map(bar).join(' ')}): giao điểm với các trục x, y, z tại ${ints.join(', ')} (đơn vị a${h.some(v=>v<0)?'; gốc được dời sang góc đối diện theo trục có chỉ số âm':''}) → nghịch đảo → (${h.map(bar).join(' ')}). ${cnt} nguyên tử của ô nằm trên mặt (viền đậm).`;
    }
    outBox($('#cellOut'),rows);$('#cellMsg').textContent=msg;
  }
  const loop=()=>{if(!spin||!cv.offsetParent){raf=0;return}yaw+=0.005;draw();raf=requestAnimationFrame(loop)};
  seg('#cellType',v=>{type=v;draw();out()});
  watch(['#cellA','#mh','#mk','#ml'],()=>{draw();out()});
  $('#mshow').addEventListener('change',()=>{draw();out()});
  cv.addEventListener('pointerdown',e=>{spin=false;drag={x:e.clientX,y:e.clientY,yaw,pitch};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
  cv.addEventListener('pointermove',e=>{if(!drag)return;yaw=drag.yaw+(e.clientX-drag.x)*0.01;pitch=Math.max(-1.45,Math.min(1.45,drag.pitch+(e.clientY-drag.y)*0.01));draw()});
  const up=()=>{drag=null;cv.style.cursor=''};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  LIVE.cellRO=observe([cv],draw);
  return {draw(){draw();out();if(spin&&!raf)raf=requestAnimationFrame(loop)}};
};

/* ---------- Ch2: giếng thế vô hạn ---------- */
DEMOS['d-well']=()=>{
  let view='psi',nSel=1,play=false,raf=0,tt=0;const svg=$('#wP'),pb=$('#wPlay');
  function draw(){
    const a=val('#wA'),m=val('#wM');$('#wAo').textContent=a+' Å';$('#wMo').textContent=m.toFixed(2);
    const E1=(Math.PI**2*hb**2)/(2*m*m0*(a*1e-10)**2)/qe,En=n=>n*n*E1,A=1.2*E1,series=[],hl=[];
    for(let n=1;n<=4;n++){
      const ph=Math.cos(1.3*n*n*tt),d=[];
      for(let i=0;i<=160;i++){const x=a*i/160,ps=Math.sin(n*Math.PI*x/a);d.push([x,En(n)+A*(view==='psi'?ps*ph:ps*ps)])}
      series.push({d,c:n===nSel?'s3':'s1',w:n===nSel?3.2:1.6,label:'n='+n,lp:[a,En(n)],la:'start',dy:4});
      hl.push({y:En(n),c:n===nSel?'s3':'s4',dash:'3 4',w:1});
    }
    chart(svg,{x:[-0.06*a,a*1.06],y:[0,En(4)+2.2*E1],series,hl,vl:[{x:0,c:'s4',w:4,dash:'none'},{x:a,c:'s4',w:4,dash:'none'}],mr:46,xl:'x (Å)',yl:'Năng lượng (eV)'});
    if(!play||!raf)outBox($('#wOut'),[[`E${'₁₂₃₄'[nSel-1]} (mức chọn)`,fmt(En(nSel))+' eV',1],['E₁',fmt(E1)+' eV'],[`E${'₂₃₄₅'[nSel-1]} − E${'₁₂₃₄'[nSel-1]}`,fmt(En(nSel+1)-En(nSel))+' eV'],['λ = 2a/n',fmt(2*a/nSel)+' Å'],['ωₙ/ω₁ = n²',String(nSel*nSel)]]);
  }
  let last=0;
  const loop=ts=>{if(!play||!svg.clientWidth){raf=0;return}tt+=Math.min(.05,(ts-(last||ts))/1000);last=ts;draw();raf=requestAnimationFrame(loop)};
  const start=()=>{if(play&&!raf&&!reduce){last=0;raf=requestAnimationFrame(loop)}};
  pb.addEventListener('click',()=>{play=!play;pb.classList.toggle('on',play);pb.textContent=play?'Dừng':'Chạy';if(play)start();else{tt=0;draw()}});
  if(reduce)pb.hidden=true;
  seg('#wV',v=>{view=v;draw()});seg('#wN',v=>{nSel=+v;draw()});watch(['#wA','#wM'],draw);
  LIVE.wellRO=observe([svg],draw);return {draw(){draw();start()}};
};

/* ---------- Ch2: xuyên hầm ---------- */
DEMOS['d-tun']=()=>{
  const svg=$('#tP');
  function draw(){
    const V=val('#tV');let E=val('#tE');if(E>V-0.05)E=V-0.05;const a=val('#tA');
    $('#tVo').textContent=V+' eV';$('#tEo').textContent=fmt(E)+' eV'+(E<val('#tE')?' (giới hạn < V₀)':'');$('#tAo').textContent=a+' Å';
    const k2=Math.sqrt(2*m0*(V-E)*qe)/hb;
    const Tx=x=>{const s=Math.sinh(k2*x*1e-10);return 1/(1+V*V*s*s/(4*E*(V-E)))};
    const Ta=x=>16*(E/V)*(1-E/V)*Math.exp(-2*k2*x*1e-10);
    const d1=[],d2=[];for(let i=0;i<=200;i++){const x=0.5+19.5*i/200;d1.push([x,Tx(x)]);d2.push([x,Ta(x)])}
    const ymin=Math.max(1e-40,10**Math.floor(Math.log10(Math.max(1e-300,Tx(20))))),ymax=10**Math.ceil(Math.log10(Math.max(1,Ta(0.5))));
    chart(svg,{x:[0.5,20],y:[ymin,ymax],ylog:1,series:[{d:d2,c:'s4',label:'gần đúng',lp:[4,Ta(4)],dy:-8,la:'start'},{d:d1,c:'s1',label:'chính xác',lp:[19.5,Tx(19.5)],dy:-8}],pts:[{x:a,y:Tx(a)}],xl:'Bề rộng rào a (Å)',yl:'Hệ số truyền qua T'});
    outBox($('#tOut'),[['T chính xác',fmt(Tx(a)),1],['T gần đúng',fmt(Ta(a))],['k₂',fmt(k2*1e-10)+' Å⁻¹'],['Độ xuyên sâu 1/k₂',fmt(1/(k2*1e-10))+' Å'],['k₂a',fmt(k2*a*1e-10)]]);
  }
  watch(['#tE','#tV','#tA'],draw);LIVE.tunRO=observe([svg],draw);return {draw};
};

/* ---------- Ch3: Kronig–Penney ---------- */
DEMOS['d-kp']=()=>{
  const s1=$('#kpF'),s2=$('#kpE');
  function draw(){
    const P=val('#kpP');$('#kpPo').textContent=P.toFixed(1);
    const N=1600,xm=4*Math.PI,f=x=>P*Math.sin(x)/x+Math.cos(x),df=[],bandsL=[];let cur=null;
    for(let i=1;i<=N;i++){
      const x=xm*i/N,v=f(x);df.push([x/Math.PI,v]);
      if(Math.abs(v)<=1){if(!cur){cur=[];bandsL.push(cur)}cur.push([x,v])}else cur=null;
    }
    const shade=bandsL.map(b=>[b[0][0]/Math.PI,b[b.length-1][0]/Math.PI]);
    chart(s1,{x:[0,4],y:[-3,5],series:[{d:df,c:'s1',w:2.2}],hl:[{y:1,c:'s3',label:'+1'},{y:-1,c:'s3',label:'−1'}],shade,xl:'αa (đơn vị π)',yl:'f(αa)',xf:piX});
    const ser=[];
    bandsL.forEach((b,i)=>{const c=i%2?'s2':'s1';ser.push({d:b.map(([x,v])=>[Math.acos(Math.max(-1,Math.min(1,v)))/Math.PI,(x/Math.PI)**2]),c});ser.push({d:b.map(([x,v])=>[-Math.acos(Math.max(-1,Math.min(1,v)))/Math.PI,(x/Math.PI)**2]),c})});
    chart(s2,{x:[-1,1],y:[0,16],series:ser,xl:'ka (đơn vị π)',yl:'E / (π²ħ²/2ma²)',xf:piX});
    const rows=[['Số dải trong khung',String(bandsL.length),1]];
    bandsL.slice(0,3).forEach((b,i)=>{const e0=(b[0][0]/Math.PI)**2,e1=(b[b.length-1][0]/Math.PI)**2;rows.push([`Dải ${i+1}: E từ – đến`,fmt(e0,3)+' – '+fmt(e1,3)])});
    for(let i=0;i<Math.min(2,bandsL.length-1);i++){const t=(bandsL[i][bandsL[i].length-1][0]/Math.PI)**2,b=(bandsL[i+1][0][0]/Math.PI)**2;rows.push([`Dải cấm ${i+1}`,fmt(b-t,3)])}
    outBox($('#kpOut'),rows);
  }
  watch(['#kpP'],draw);LIVE.kpRO=observe([s1,s2],draw);return {draw};
};

/* ---------- Ch3: Fermi–Dirac ---------- */
DEMOS['d-fd']=()=>{
  const svg=$('#fP');
  function draw(){
    const T=val('#fT'),e=val('#fE'),kT=KB*T;
    $('#fTo').textContent=T+' K';$('#fEo').textContent=(e>=0?'+':'')+e.toFixed(3)+' eV';
    const f=E=>T===0?(E<0?1:E>0?0:.5):1/(1+Math.exp(E/kT)),b=E=>T===0?NaN:Math.exp(-E/kT);
    const d1=[],d2=[],d3=[];for(let i=0;i<=300;i++){const E=-0.3+0.6*i/300;d1.push([E,f(E)]);d2.push([E,1-f(E)]);d3.push([E,b(E)])}
    chart(svg,{x:[-0.3,0.3],y:[0,1.15],series:[{d:d3,c:'s4',label:'Boltzmann',lp:[-0.03,1.1],dy:0},{d:d2,c:'s2',label:'1 − f',lp:[0.27,1-f(0.27)],dy:-8},{d:d1,c:'s1',w:2.8,label:sub('f','F','(E)'),lp:[-0.12,f(-0.12)],dy:-8}],vl:[{x:0,c:'s3',label:sub('E','F')}],pts:[{x:e,y:f(e)}],xl:'E − '+sub('E','F',' (eV)'),yl:'Xác suất'});
    const fv=f(e),bv=b(e);
    outBox($('#fOut'),[['kT',T?fmt(kT,3)+' eV':'0'],['(E − E_F)/kT',T?fmt(e/kT,3):'∞'],['f_F(E)',fmt(fv,3),1],['1 − f_F(E)',fmt(1-fv,3)],['Boltzmann exp[−(E−E_F)/kT]',T?fmt(bv,3):'—'],['Sai số của Boltzmann',T&&fv>0?fmt((bv-fv)/fv*100,3)+' %':'—']]);
  }
  watch(['#fT','#fE'],draw);LIVE.fdRO=observe([svg],draw);return {draw};
};

/* ---------- Ch4: nᵢ(T) ---------- */
const niT=(mat,T)=>MT[mat].ni*(T/300)**1.5*Math.exp(-MT[mat].Eg/(2*KB)*(1/T-1/300));
DEMOS['d-ni']=()=>{
  const svg=$('#nP');
  function draw(){
    const T=val('#nT');$('#nTo').textContent=T+' K';
    const mats=[['Si','s1'],['GaAs','s2'],['Ge','s5']];
    const series=mats.map(([m,c])=>{const d=[];for(let t=200;t<=700;t+=5)d.push([t,niT(m,t)]);return {d,c,label:m,lp:[690,niT(m,690)],dy:-8}});
    chart(svg,{x:[200,700],y:[1,1e20],ylog:1,series,pts:mats.map(([m])=>({x:T,y:niT(m,T)})),vl:[{x:300,c:'s4',label:'300 K'}],xl:'Nhiệt độ T (K)',yl:'nᵢ (cm⁻³)'});
    outBox($('#nOut'),[['kT',fmt(KB*T,3)+' eV'],['nᵢ Si',fmt(niT('Si',T))+' cm⁻³',1],['nᵢ GaAs',fmt(niT('GaAs',T))+' cm⁻³'],['nᵢ Ge',fmt(niT('Ge',T))+' cm⁻³'],['nᵢ(T)/nᵢ(300 K) của Si',fmt(niT('Si',T)/MT.Si.ni)+' lần']]);
  }
  watch(['#nT'],draw);LIVE.niRO=observe([svg],draw);return {draw};
};

/* ---------- Ch5: máy tính nồng độ hạt tải ---------- */
function solveEq(mat,T,Nd,Na,inc){
  const m=MT[mat],kT=KB*T,ni=niT(mat,T),Nc=m.Nc*(T/300)**1.5,Nv=m.Nv*(T/300)**1.5;
  const lni=Math.log(ni),lc=Math.log(Nc/ni),lv=Math.log(Nv/ni);
  const ndp=x=>Nd>0?Nd/(1+Math.exp(Math.LN2+x-lc+m.dd/kT)):0;
  const nam=x=>Na>0?Na/(1+Math.exp(Math.log(4)-lv+m.da/kT-x)):0;
  let x;
  if(!inc){const D=(Nd-Na)/2;x=D>=0?Math.log((D+Math.sqrt(D*D+ni*ni))/ni):-Math.log((-D+Math.sqrt(D*D+ni*ni))/ni)}
  else{
    const g=x=>Math.exp(lni-x)+ndp(x)-Math.exp(lni+x)-nam(x);
    let lo=-600,hi=600;for(let i=0;i<220;i++){const mid=(lo+hi)/2;if(g(mid)>0)lo=mid;else hi=mid}x=(lo+hi)/2;
  }
  const n0=Math.exp(lni+x),p0=Math.exp(lni-x),EcFi=kT*lc;
  return {kT,ni,Nc,Nv,n0,p0,x,EFmFi:x*kT,EcEF:EcFi-x*kT,EFEv:m.Eg-(EcFi-x*kT),EFi:m.Eg-EcFi,Ndp:inc?ndp(x):Nd,Nam:inc?nam(x):Na};
}
DEMOS['d-car']=()=>{
  let mat='Si';const sP=$('#cP'),sB=$('#cB');
  const dop=id=>{const v=val(id);return v<=11.001?0:10**v};
  function draw(){
    const T=val('#cT'),Nd=dop('#cNd'),Na=dop('#cNa'),inc=$('#cInc').checked,m=MT[mat];
    $('#cTo').textContent=T+' K';$('#cNdo').textContent=Nd?fmt(Nd,2)+' cm⁻³':'0';$('#cNao').textContent=Na?fmt(Na,2)+' cm⁻³':'0';
    const r=solveEq(mat,T,Nd,Na,inc);
    const dn=[],dp=[],di=[];
    for(let t=30;t<=700;t+=5){const q=solveEq(mat,t,Nd,Na,inc);dn.push([t,q.n0]);dp.push([t,q.p0]);di.push([t,q.ni])}
    const net=Math.abs(Nd-Na),top=10**Math.ceil(Math.log10(Math.max(Nd,Na,niT(mat,700),1e10))+0.6);
    chart(sP,{x:[30,700],y:[1e4,top],ylog:1,series:[{d:di,c:'s4',label:'nᵢ',lp:[660,niT(mat,660)],dy:14},{d:dp,c:'s2',w:2.2,label:'p₀',lp:[120,dp[18][1]],dy:-8,la:'start'},{d:dn,c:'s1',w:2.8,label:'n₀',lp:[120,dn[18][1]],dy:-8,la:'start'}],hl:net?[{y:net,c:'s3',label:'|N<tspan dy="3" font-size="10">d</tspan><tspan dy="-3"> − N</tspan><tspan dy="3" font-size="10">a</tspan><tspan dy="-3">|</tspan>'}]:[],vl:[{x:T,c:'s4'}],pts:[{x:T,y:r.n0},{x:T,y:r.p0}],xl:'Nhiệt độ T (K)',yl:'Nồng độ (cm⁻³)'});
    const lv=[{e:m.Eg,t:sub('E','c'),c:'s1',w:3},{e:0,t:sub('E','v'),c:'s2',w:3},{e:r.EFi,t:sub('E','Fi'),c:'s4',dash:'2 4',w:1.6},{e:r.EFEv,t:sub('E','F'),c:'s3',dash:'9 5',w:2.6}];
    if(Nd)lv.push({e:m.Eg-m.dd,t:sub('E','d'),c:'s6',dash:'4 6',w:2});
    if(Na)lv.push({e:m.da,t:sub('E','a'),c:'s6',dash:'4 6',w:2});
    bands(sB,{Eg:m.Eg,lv,ne:nDots(r.n0),nh:nDots(r.p0)});
    const type=r.n0>r.p0*1.01?'loại n':r.p0>r.n0*1.01?'loại p':'≈ thuần';
    const rows=[['nᵢ',fmt(r.ni)+' cm⁻³'],['n₀',fmt(r.n0)+' cm⁻³',1],['p₀',fmt(r.p0)+' cm⁻³',1],['Loại',type],['E_F − E_Fi',fmt(r.EFmFi,3)+' eV'],['E_c − E_F',fmt(r.EcEF,3)+' eV'],['E_F − E_v',fmt(r.EFEv,3)+' eV'],['kT',fmt(r.kT,3)+' eV']];
    if(Nd)rows.push(['Donor bị ion hóa',fmt(r.Ndp/Nd*100,3)+' %']);
    if(Na)rows.push(['Acceptor bị ion hóa',fmt(r.Nam/Na*100,3)+' %']);
    outBox($('#cOut'),rows);
    const msgs=[];
    if(r.EcEF<3*r.kT||r.EFEv<3*r.kT)msgs.push('E_F cách mép dải chưa tới 3kT: bán dẫn gần suy biến / suy biến — các công thức Boltzmann (và kết quả này) không còn chính xác, cần tích phân Fermi–Dirac.');
    if(inc&&Nd>Na&&r.Ndp/Nd<0.9)msgs.push('Dưới 90% donor bị ion hóa: đang ở vùng đóng băng một phần (freeze-out).');
    if(inc&&Na>Nd&&r.Nam/Na<0.9)msgs.push('Dưới 90% acceptor bị ion hóa: đang ở vùng đóng băng một phần (freeze-out).');
    if(net&&r.ni>0.1*net)msgs.push('nᵢ đã so được với |N_d − N_a|: bán dẫn đang tiến vào vùng thuần.');
    if(!net&&Nd)msgs.push('N_d = N_a: bù trừ hoàn toàn, bán dẫn hành xử như thuần.');
    const box=$('#cMsg');box.innerHTML=subify(msgs.join(' ')||'Bán dẫn không suy biến, ion hóa gần hoàn toàn: dùng được n₀ ≈ |N_d − N_a| và n₀p₀ = nᵢ².');box.classList.toggle('w',msgs.length>0);
  }
  seg('#cMat',v=>{mat=v;draw()});watch(['#cT','#cNd','#cNa'],draw);$('#cInc').addEventListener('change',draw);
  LIVE.carRO=observe([sP,sB],draw);return {draw};
};

/* ---------- Ch6: độ linh động & điện trở suất ---------- */
const CT={n:[92,1360,1.3e17,0.91],p:[54.3,461.2,2.35e17,0.88]};
const muN=(t,N)=>{const [a,b,r,al]=CT[t];return a+(b-a)/(1+(N/r)**al)};
DEMOS['d-mob']=()=>{
  let tp='n',view='rho';const svg=$('#mP');
  function draw(){
    const N=10**val('#mN');$('#mNo').textContent=fmt(N,2)+' cm⁻³';
    const f=(t,x)=>view==='rho'?1/(qe*muN(t,x)*x):muN(t,x);
    const ser=['p','n'].map(t=>{const d=[];for(let e=13;e<=20.001;e+=0.05)d.push([10**e,f(t,10**e)]);return {d,c:t==='n'?'s1':'s2',w:t===tp?3:1.6,label:t==='n'?'electron (loại n)':'lỗ trống (loại p)',lp:view==='rho'?[2e13,f(t,2e13)]:[2e13,f(t,2e13)],la:'start',dy:t==='n'?-8:16}});
    chart(svg,view==='rho'?{x:[1e13,1e20],y:[1e-4,1e4],xlog:1,ylog:1,series:ser,pts:[{x:N,y:f(tp,N)}],xl:'Nồng độ pha tạp N (cm⁻³)',yl:'ρ (Ω·cm)'}:{x:[1e13,1e20],y:[0,1500],xlog:1,series:ser,pts:[{x:N,y:f(tp,N)}],xl:'Nồng độ pha tạp N (cm⁻³)',yl:'μ (cm²/V·s)'});
    const mu=muN(tp,N),sig=qe*mu*N;
    outBox($('#mOut'),[[tp==='n'?'μₙ':'μₚ',fmt(mu)+' cm²/V·s',1],[tp==='n'?'Dₙ = μₙkT/e':'Dₚ = μₚkT/e',fmt(mu*0.0259)+' cm²/s'],['σ ≈ eμN',fmt(sig)+' (Ω·cm)⁻¹'],['ρ = 1/σ',fmt(1/sig)+' Ω·cm',1],['μ so với pha tạp thấp',fmt(mu/CT[tp][1]*100)+' %']]);
  }
  seg('#mT',v=>{tp=v;draw()});seg('#mV',v=>{view=v;draw()});watch(['#mN'],draw);
  LIVE.mobRO=observe([svg],draw);return {draw};
};

/* ---------- Ch6: bão hòa vận tốc ---------- */
DEMOS['d-vs']=()=>{
  let beta=2,vdNow=0,raf=0,last=0,cols={},fr=0;const svg=$('#vP'),cv=$('#vsCv'),cx=cv.getContext('2d');
  const P=Array.from({length:28},()=>({x:Math.random(),y:.22+Math.random()*.56,a:Math.random()*6.28}));
  function strip(ts){
    const W=cv.clientWidth,H=cv.clientHeight;if(!W){raf=0;return}
    const dpr=window.devicePixelRatio||1;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
    if(fr++%30===0)cols={e:cssColor('--e'),m:cssColor('--mut'),l:cssColor('--line2'),h:cssColor('--head')};
    const dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;
    const drift=Math.min(.45,.32*vdNow/1e7),th=.16;
    cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
    cx.strokeStyle=cols.l;cx.lineWidth=1;cx.strokeRect(8.5,14.5,W-17,H-29);
    cx.fillStyle=cols.m;cx.font='600 12px "Source Sans 3",sans-serif';
    cx.fillText('𝓔 →',W-44,11);cx.fillText('← trôi của electron · va chạm = đổi hướng ngẫu nhiên',12,H-3);
    for(const p of P){
      if(Math.random()<dt/0.18)p.a=Math.random()*6.28;
      const ox=p.x,oy=p.y;
      p.x+=(th*Math.cos(p.a)-drift)*dt;p.y+=th*Math.sin(p.a)*dt*(W/H)*0.35;
      if(p.y<.2||p.y>.8){p.a=-p.a;p.y=Math.max(.2,Math.min(.8,p.y))}
      if(p.x<0)p.x+=1;if(p.x>1)p.x-=1;
      const X=12+p.x*(W-24),Y=16+p.y*(H-32);
      if(Math.abs(p.x-ox)<.5){cx.strokeStyle=cols.e;cx.globalAlpha=.35;cx.lineWidth=2;cx.beginPath();cx.moveTo(12+ox*(W-24),16+oy*(H-32));cx.lineTo(X,Y);cx.stroke();cx.globalAlpha=1}
      cx.fillStyle=cols.e;cx.beginPath();cx.arc(X,Y,3.6,0,7);cx.fill();
    }
    if(!reduce)raf=requestAnimationFrame(strip);else raf=0;
  }
  function draw(){
    const mu=val('#vM'),vs=10**val('#vS'),E=10**val('#vE');
    $('#vMo').textContent=mu;$('#vSo').textContent=fmt(vs,2)+' cm/s';$('#vEo').textContent=fmt(E,2)+' V/cm';
    const vd=x=>mu*x/Math.pow(1+Math.pow(mu*x/vs,beta),1/beta),d1=[],d2=[];
    for(let e=1;e<=6.001;e+=0.025){const x=10**e;d1.push([x,vd(x)]);d2.push([x,mu*x])}
    chart(svg,{x:[10,1e6],y:[1e3,1e8],xlog:1,ylog:1,series:[{d:d2,c:'s4',label:'Ohm: μ₀𝓔',lp:[vs/mu/6,mu*vs/mu/6],dy:-8},{d:d1,c:'s1',w:2.8,label:sub('v','d'),lp:[9e5,vd(9e5)],dy:16}],hl:[{y:vs,c:'s3',label:sub('v','sat')}],pts:[{x:E,y:vd(E)}],xl:'Điện trường 𝓔 (V/cm)',yl:'Vận tốc trôi (cm/s)'});
    const v=vd(E);vdNow=v;
    outBox($('#vOut'),[['v_d',fmt(v)+' cm/s',1],['v_d / v_sat',fmt(v/vs*100)+' %'],['μ_eff = v_d/𝓔',fmt(v/E)+' cm²/V·s'],['𝓔 tới hạn = v_sat/μ₀',fmt(vs/mu)+' V/cm']]);
    if(!raf){last=0;raf=requestAnimationFrame(strip)}
  }
  seg('#vB',v=>{beta=+v;draw()});watch(['#vM','#vS','#vE'],draw);LIVE.vsRO=observe([svg],draw);return {draw};
};

/* ---------- Ch6: Hall ---------- */
DEMOS['d-hall']=()=>{
  const sv=$('#hS');
  function scheme(sign){
    const W=sv.clientWidth,H=sv.clientHeight;if(!W)return;
    const x0=W*.17,x1=W*.83,y0=46,y1=H-44,ym=(y0+y1)/2,pos=sign>=0,c=pos?'var(--h)':'var(--e)';
    let s=`<defs><marker id="hA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--head)"/></marker></defs>`;
    s+=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="6" style="fill:var(--sub);stroke:var(--line2)"/>`;
    s+=`<path d="M${W*.03} ${ym}H${x0-6}" style="stroke:var(--head);stroke-width:2" marker-end="url(#hA)"/><path d="M${x1+6} ${ym}H${W*.97}" style="stroke:var(--head);stroke-width:2" marker-end="url(#hA)"/>`;
    s+=`<text x="${W*.03}" y="${ym-8}" class="lbl">Iₓ</text>`;
    for(let i=0;i<4;i++){const cx=x0+(x1-x0)*(i+.5)/4;s+=`<circle cx="${cx}" cy="${y0+14}" r="7" style="fill:none;stroke:var(--mut)"/><circle cx="${cx}" cy="${y0+14}" r="1.8" style="fill:var(--mut)"/>`}
    s+=`<text x="${x1+8}" y="${y0+18}" class="lbl">B<tspan dy="3" font-size="10">z</tspan><tspan dy="-3"> ⊙</tspan></text>`;
    if(sign){
      const n=9,L=(x1-x0)*.8;
      for(let i=0;i<n;i++){const cx=x0+(x1-x0)*(i+.5)/n;s+=`<text x="${cx}" y="${y1-6}" text-anchor="middle" style="fill:${c};font-weight:700;font-size:15px">${pos?'+':'−'}</text><text x="${cx}" y="${y0+34}" text-anchor="middle" style="fill:var(--mut);font-size:13px">${pos?'−':'+'}</text>`}
      for(let i=0;i<7;i++){const st=pos?x0+12:x1-12,dl=-(i/7)*3;s+=`<circle cx="${st}" cy="${ym+6+((i*7)%11)-5}" r="3.4" class="${pos?'ph':'pe'}" style="animation:run${pos?'R':'L'} 3s linear infinite;animation-delay:${dl}s;--L:${L}px"/>`}
      s+=`<text x="${W/2}" y="${H-10}" text-anchor="middle" class="lbl" style="fill:${c}">${pos?'lỗ trống (+) dồn xuống mặt dưới → V<tspan dy="3" font-size="10">H</tspan><tspan dy="-3"> &gt; 0</tspan>':'electron (−) dồn xuống mặt dưới → V<tspan dy="3" font-size="10">H</tspan><tspan dy="-3"> &lt; 0</tspan>'}</text>`;
    }
    s+=`<text x="${W/2}" y="20" text-anchor="middle" class="lbl">F = q (v × B)</text>`;
    sv.innerHTML=s;
  }
  LIVE.hallRO=observe([sv],()=>draw());
  function draw(){
    const I=val('#hI')*1e-3,B=val('#hB')*1e-4,VH=val('#hVH')*1e-3,Vx=val('#hVx'),d=val('#hd'),W=val('#hW'),L=val('#hL');
    scheme(Math.sign(VH*I*B)||0);
    if(!(I&&B&&d&&W&&L&&Vx)){outBox($('#hOut'),[['Thông báo','Các đại lượng I, B, Vₓ, d, W, L phải khác 0']]);return}
    const RH=VH*d/(I*B),rho=Vx*W*d/(I*L),sig=1/rho;
    if(!VH){outBox($('#hOut'),[['R_H','0'],['ρ',fmt(rho)+' Ω·cm'],['Kết luận','V<sub>H</sub> = 0: không xác định được loại hạt tải']]);return}
    const c=1/(qe*Math.abs(RH)),mu=Math.abs(RH)*sig,p=RH>0;
    outBox($('#hOut'),[['R_H = V_H·d/(IₓB_z)',fmt(RH)+' cm³/C'],['Loại hạt tải',p?'loại p (V<sub>H</sub> &gt; 0)':'loại n (V<sub>H</sub> &lt; 0)',1],[p?'p = 1/(eR_H)':'n = 1/(e|R_H|)',fmt(c)+' cm⁻³',1],['ρ = VₓWd/(IₓL)',fmt(rho)+' Ω·cm'],['σ = 1/ρ',fmt(sig)+' (Ω·cm)⁻¹'],[p?'μₚ = |R_H|σ':'μₙ = |R_H|σ',fmt(mu)+' cm²/V·s',1]]);
  }
  watch(['#hI','#hB','#hVH','#hVx','#hd','#hW','#hL'],draw);return {draw};
};

/* ---------- Ch7: bật – tắt ánh sáng ---------- */
DEMOS['d-tr']=()=>{
  const svg=$('#trP');
  function draw(){
    const g=10**val('#trG'),tau=val('#trT'),ton=val('#trOn'),Na=10**val('#trNa'),ni=1.5e10;
    $('#trGo').textContent=fmt(g,2)+' cm⁻³s⁻¹';$('#trTo').textContent=tau+' μs';$('#trOno').textContent=ton+' μs';$('#trNao').textContent=fmt(Na,2)+' cm⁻³';
    const ss=g*tau*1e-6,at=ss*(1-Math.exp(-ton/tau)),f=t=>t<=ton?ss*(1-Math.exp(-t/tau)):at*Math.exp(-(t-ton)/tau);
    const tm=ton+5*tau,d=[];for(let i=0;i<=300;i++){const t=tm*i/300;d.push([t,f(t)])}
    chart(svg,{x:[0,tm],y:[0,ss*1.15],series:[{d,c:'s1',w:2.8,label:'δn(t)',lp:[ton*0.5,f(ton*0.5)],dy:-9}],hl:[{y:ss,c:'s3',label:'g′τ'}],vl:[{x:ton,c:'s2',label:'ngắt sáng'}],xl:'Thời gian t (μs)',yl:'δn (cm⁻³)',yf:t=>fmt(t,2),ml:66});
    const p0=Na/2+Math.sqrt(Na*Na/4+ni*ni),llI=ss/p0;
    outBox($('#trOut'),[['δn dừng = g′τ',fmt(ss)+' cm⁻³',1],['δn tại lúc ngắt',fmt(at)+' cm⁻³'],['δn/p₀ (kiểm tra LLI)',fmt(llI*100)+' %'+(llI<0.1?' — đúng LLI':' — vi phạm LLI')],['n₀ = nᵢ²/p₀',fmt(ni*ni/p0)+' cm⁻³'],['Còn 10% sau',fmt(tau*Math.LN10)+' μs']]);
  }
  watch(['#trG','#trT','#trOn','#trNa'],draw);LIVE.trRO=observe([svg],draw);return {draw};
};

/* ---------- Ch7: tái hợp bề mặt ---------- */
DEMOS['d-sf']=()=>{
  const svg=$('#sP');
  function draw(){
    const s=10**val('#sS'),D=val('#sD'),tau=val('#sT')*1e-6,g=1e20,Lp=Math.sqrt(D*tau),bulk=g*tau,k=s*Lp/(D+s*Lp);
    $('#sSo').textContent=fmt(s,2)+' cm/s';$('#sDo').textContent=D;$('#sTo').textContent=val('#sT')+' μs';
    const Lu=Lp*1e4,f=x=>bulk*(1-k*Math.exp(-x/Lu)),d=[];for(let i=0;i<=200;i++){const x=5*Lu*i/200;d.push([x,f(x)])}
    chart(svg,{x:[0,5*Lu],y:[0,bulk*1.12],series:[{d,c:'s1',w:2.8,label:'δp(x)',lp:[2.5*Lu,f(2.5*Lu)],dy:22}],hl:[{y:bulk,c:'s3',label:'g′τ (trong khối)'}],vl:[{x:Lu,c:'s4',label:'Lₚ'}],pts:[{x:0,y:f(0)}],xl:'Khoảng cách từ bề mặt x (μm)',yl:'δp (cm⁻³)',yf:t=>fmt(t,2),ml:66});
    outBox($('#sOut'),[['Lₚ = √(Dₚτₚ₀)',fmt(Lu)+' μm'],['δp trong khối',fmt(bulk)+' cm⁻³'],['δp(0) tại bề mặt',fmt(f(0))+' cm⁻³',1],['δp(0)/δp khối',fmt((1-k)*100)+' %',1],['Dₚ/Lₚ',fmt(D/Lp)+' cm/s']]);
  }
  watch(['#sS','#sD','#sT'],draw);LIVE.sfRO=observe([svg],draw);return {draw};
};

/* ---------- Ch7: chuẩn mức Fermi ---------- */
DEMOS['d-qf']=()=>{
  const svg=$('#qB');
  function draw(){
    const Nd=10**val('#qNd'),dl=10**val('#qD'),ni=1.5e10,kT=0.0259,Eg=1.12,EFi=Eg-kT*Math.log(2.8e19/ni);
    $('#qNdo').textContent=fmt(Nd,2)+' cm⁻³';$('#qDo').textContent=fmt(dl,2)+' cm⁻³';
    const n0=Nd/2+Math.sqrt(Nd*Nd/4+ni*ni),p0=ni*ni/n0,n=n0+dl,p=p0+dl;
    const EF=kT*Math.log(n0/ni),Fn=kT*Math.log(n/ni),Fp=-kT*Math.log(p/ni);
    bands(svg,{Eg,lv:[{e:Eg,t:sub('E','c'),c:'s1',w:3},{e:0,t:sub('E','v'),c:'s2',w:3},{e:EFi,t:sub('E','Fi'),c:'s4',dash:'2 4',w:1.4},{e:EFi+EF,t:sub('E','F',' cân bằng'),c:'s4',dash:'6 4',w:1.6},{e:EFi+Fn,t:sub('E','Fn'),c:'s1',dash:'9 5',w:2.6},{e:EFi+Fp,t:sub('E','Fp'),c:'s2',dash:'9 5',w:2.6}],ne:nDots(n),nh:nDots(p)});
    outBox($('#qOut'),[['E_Fn − E_Fi',fmt(Fn,4)+' eV'],['E_F − E_Fi (cân bằng)',fmt(EF,4)+' eV'],['E_Fi − E_Fp',fmt(-Fp,4)+' eV'],['E_Fn − E_Fp',fmt(Fn-Fp,4)+' eV',1],['np / nᵢ²',fmt(n*p/(ni*ni))],['δ / n₀ (LLI)',fmt(dl/n0*100)+' %'+(dl/n0<0.1?' — đúng':' — vi phạm')]]);
  }
  watch(['#qNd','#qD'],draw);LIVE.qfRO=observe([svg],draw);return {draw};
};

/* mô phỏng chương 7–10 nằm ở demos-linhkien.js */
Object.assign(DEMOS,window.EXTRA_DEMOS?.({$,fmt,sub,chart,seg,val,watch,observe,outBox,subify,MT,COL,niT,reduce,keep:o=>{(LIVE.extra??=[]).push(o)}})||{});
const INST={};
function showDemos(page){
  for(const d of $$('.demo',$('#p-'+page))){
    if(!DEMOS[d.id])continue;
    try{if(!INST[d.id])INST[d.id]=DEMOS[d.id]();INST[d.id].draw()}catch(e){console.error(d.id,e)}
  }
}

/* ================= trắc nghiệm & cuối chương ================= */
function renderQuiz(box){
  const id=box.dataset.q,qs=QZ[id]||[];
  box.innerHTML=`<h2>Kiểm tra cuối chương</h2><p>Chọn đáp án rồi bấm “Kiểm tra”. Mỗi câu có giải thích.</p>`+qs.map((q,i)=>`<div class="q" data-i="${i}"><h4><small>Câu ${i+1}</small>${rich(q.q)}</h4>${q.o.map((o,j)=>`<label><input type="radio" name="${id}q${i}" id="${id}q${i}o${j}" value="${j}"><span>${rich(o)}</span></label>`).join('')}<div class="row"><button class="btn pri" type="button">Kiểm tra</button><span class="res"></span></div><div class="why">${rich(q.w)}</div></div>`).join('')+`<p class="vi" id="score-${id}"></p>`;
  const done=new Map();
  box.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const qd=b.closest('.q'),i=+qd.dataset.i,q=qs[i],ch=$('input:checked',qd),res=$('.res',qd);
    if(!ch){res.textContent='Hãy chọn một đáp án.';res.className='res';return}
    const pick=+ch.value;
    $$('label',qd).forEach((l,j)=>{l.classList.toggle('ok',j===q.a);l.classList.toggle('bad',j===pick&&pick!==q.a)});
    qd.classList.add('done');res.textContent=pick===q.a?'Chính xác!':'Chưa đúng — xem giải thích bên dưới.';res.className='res '+(pick===q.a?'ok':'bad');
    if(!done.has(i))done.set(i,pick===q.a);
    const ok=[...done.values()].filter(Boolean).length;
    $('#score-'+id).textContent=`Đã làm ${done.size}/${qs.length} câu — đúng ngay lần đầu: ${ok}.`;
  });
  box.addEventListener('change',e=>{const qd=e.target.closest('.q');if(!qd)return;qd.classList.remove('done');$$('label',qd).forEach(l=>l.classList.remove('ok','bad'));$('.res',qd).textContent=''});
}
function renderEnd(box){
  const id=box.dataset.end,n=+id.slice(2),list=FM.filter(f=>f.c===n&&f.m);
  box.innerHTML=`<h3>Công thức phải nhớ của chương</h3><div class="mini">${list.map((f,i)=>`<div class="f"><small>${rich(f.n)}</small><div data-t="${i}"></div></div>`).join('')}</div><p style="margin:12px 0 0"><a href="#cong-thuc" data-fch="${n}">Xem tất cả công thức chương ${n}, kể cả phần nhớ thêm →</a></p><label class="donebtn"><input type="checkbox" id="done-${id}">Tôi đã học xong chương này</label>`;
  list.forEach((f,i)=>tex($(`[data-t="${i}"]`,box),f.t));
  const cb=$('#done-'+id);cb.checked=store.get('done',[]).includes(id);
  cb.addEventListener('change',()=>{let d=store.get('done',[]).filter(x=>x!==id);if(cb.checked)d.push(id);store.set('done',d);renderSide(cur);renderHome()});
}

/* ================= bảng công thức ================= */
const SHORT=['Tinh thể','Lượng tử','Chất rắn','Cân bằng','Ngoại lai','Vận chuyển','Mất cân bằng','Chuyển tiếp pn','Điốt pn','Schottky & dị thể'];
const FS={ch:'all',lv:'all',q:''};
function buildFormulas(){
  const list=$('#fList');
  list.innerHTML=CH.map(c=>`<section data-sec="${c.n}"><h2 class="fsec">Chương ${c.n} · ${esc(c.t)}</h2><div class="fgrid">${FM.map((f,i)=>f.c===c.n?`<article class="fc ${f.m?'must':'extra'}" data-i="${i}"><div class="hd"><span class="tag">${f.m?'Phải nhớ':'Nhớ thêm'}</span><span>Chương ${f.c} · ${SHORT[f.c-1]}</span></div><h4>${rich(f.n)}</h4><div class="tex"><div></div><button class="cover" type="button">Bấm để xem công thức</button></div><div class="nt">${rich(f.d)}</div><div class="ac"><button type="button" data-copy>Chép LaTeX</button></div></article>`:'').join('')}</div></section>`).join('')+'<div class="empty" id="fEmpty" hidden>Không có công thức nào khớp bộ lọc.</div>';
  $$('.fc',list).forEach(el=>tex($('.tex>div',el),FM[+el.dataset.i].t));
  $('#fCh').innerHTML=`<button data-v="all" class="on">Tất cả chương</button>`+CH.map(c=>`<button data-v="${c.n}">C${c.n} · ${SHORT[c.n-1]}</button>`).join('');
  seg('#fCh',v=>{FS.ch=v;filterF()});seg('#fLv',v=>{FS.lv=v;filterF()});
  $('#fq').addEventListener('input',e=>{FS.q=e.target.value;filterF()});
  $('#fHide').addEventListener('click',e=>{const on=list.classList.toggle('hide');e.target.setAttribute('aria-pressed',on);e.target.textContent=on?'Hiện lại tất cả công thức':'Che công thức để tự kiểm tra';$$('.fc.peek',list).forEach(x=>x.classList.remove('peek'))});
  list.addEventListener('click',e=>{
    const cov=e.target.closest('.cover');if(cov){cov.closest('.fc').classList.add('peek');return}
    const cp=e.target.closest('[data-copy]');if(cp){const t=FM[+cp.closest('.fc').dataset.i].t;try{navigator.clipboard.writeText(t).then(()=>{cp.textContent='Đã chép';setTimeout(()=>cp.textContent='Chép LaTeX',1400)},()=>{cp.textContent='Không chép được'})}catch(err){cp.textContent='Không chép được'}}
  });
  filterF();
}
function filterF(){
  const q=norm(FS.q.trim());let shown=0,must=0;
  for(const el of $$('#fList .fc')){
    const f=FM[+el.dataset.i];
    const ok=(FS.ch==='all'||f.c===+FS.ch)&&(FS.lv==='all'||f.m===+FS.lv)&&(!q||norm(f.n+' '+f.d).includes(q));
    el.hidden=!ok;if(ok){shown++;if(f.m)must++}
  }
  for(const s of $$('#fList section'))s.hidden=!$$('.fc',s).some(x=>!x.hidden);
  $('#fEmpty').hidden=shown>0;
  $('#fCnt').textContent=`${shown}/${FM.length} công thức · ${must} phải nhớ`;
}
function setFormulaChapter(n){
  FS.ch=String(n);$$('#fCh button').forEach(b=>b.classList.toggle('on',b.dataset.v===String(n)));filterF();
}

/* ================= hằng số ================= */
function buildConsts(){
  $('#tConst tbody').innerHTML=(window.CONSTS||[]).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('');
  const k=['Si','GaAs','Ge'],row=(n,f)=>`<tr><td>${n}</td>${k.map(m=>`<td class="n">${f(MT[m],m)}</td>`).join('')}</tr>`;
  $('#tMat tbody').innerHTML=[
    row('Cấu trúc',(x,m)=>m==='GaAs'?'zincblende':'kim cương'),
    row('Loại vùng cấm',(x,m)=>m==='GaAs'?'thẳng':'xiên'),
    row('E_g (eV)',x=>x.Eg),row('Hằng số mạng a (Å)',x=>x.a),row('Mật độ nguyên tử (cm⁻³)',x=>fmt(x.N)),
    row('Hằng số điện môi εᵣ',x=>x.er),row('Ái lực điện tử χ (eV)',x=>x.chi),
    row('N_c (cm⁻³)',x=>fmt(x.Nc)),row('N_v (cm⁻³)',x=>fmt(x.Nv)),row('nᵢ (cm⁻³)',x=>fmt(x.ni)),
    row('mₙ*/m₀ — mật độ trạng thái',x=>x.mn),row('mₚ*/m₀ — mật độ trạng thái',x=>x.mp),
    row('mₙ*/m₀ — độ dẫn',x=>x.mcn),row('mₚ*/m₀ — độ dẫn',x=>x.mcp),
    row('μₙ (cm²/V·s)',x=>x.un),row('μₚ (cm²/V·s)',x=>x.up),
    row('Dₙ = μₙkT/e (cm²/s)',x=>fmt(x.un*0.0259)),row('Dₚ = μₚkT/e (cm²/s)',x=>fmt(x.up*0.0259)),
    row('Năng lượng ion hóa donor (eV)',(x,m)=>m==='GaAs'?'0.0058 (Si)':m==='Si'?'0.045 (P)':'0.012 (P)'),
    row('Năng lượng ion hóa acceptor (eV)',(x,m)=>m==='GaAs'?'0.028 (Be)':m==='Si'?'0.045 (B)':'0.0104 (B)')
  ].join('');
}

/* ================= trang chủ ================= */
function renderHome(){
  const done=store.get('done',[]);
  $('#homeCards').innerHTML=CH.map(c=>{const nm=FM.filter(f=>f.c===c.n&&f.m).length,nd=$$('.demo',$('#p-'+c.id)).length,d=done.includes(c.id);
    return `<a class="card ${d?'done':''}" href="#${c.id}"><div class="k"><b>${d?'✓':c.n}</b>${esc(c.b)}</div><h3>${esc(c.t)}</h3><div class="fx" data-fx="${c.n-1}"></div><div class="ft">${nm} công thức · ${nd} demo · ${(QZ[c.id]||[]).length} câu</div></a>`}).join('');
  $$('#homeCards .fx').forEach(el=>tex(el,CH[+el.dataset.fx].fx||''));
  reveal($('#homeCards'));
  const k=done.filter(x=>CH.some(c=>c.id===x)).length;
  $('#progBar').style.width=(k/CH.length*100)+'%';
  $('#progTxt').textContent=k?`Đã hoàn thành ${k}/${CH.length} chương`:'Chưa hoàn thành chương nào';
  const next=CH.find(c=>!done.includes(c.id));
  const sb=$('#startBtn');if(next){sb.href='#'+next.id;sb.textContent=(k?'Học tiếp: ':'Bắt đầu học: ')+'Chương '+next.n}else{sb.href='#cong-thuc';sb.textContent='Ôn tập bảng công thức'}
}

/* ================= công thức dài: tự xuống dòng =================
   Tràn khung thì tách ở \quad, \qquad (ngoài mọi ngoặc); vẫn tràn thì thu nhỏ, tối đa còn 72%. */
function splitTeX(s){
  const out=[];let d=0,last=0;
  for(let i=0;i<s.length;i++){
    const r=s.slice(i);let m;
    if(m=/^\\(begin|left(?![a-z])|\{)/.exec(r)){d++;i+=m[0].length-1}
    else if(m=/^\\(end|right(?![a-z])|\})/.exec(r)){d--;i+=m[0].length-1}
    else if(s[i]==='{')d++;else if(s[i]==='}')d--;
    else if(!d&&(m=/^(\\qquad|\\quad)(?![a-z])/.exec(r))){out.push(s.slice(last,i));i+=m[0].length-1;last=i+1}
  }
  out.push(s.slice(last));
  return out.map(x=>x.trim().replace(/^(\\[ ,;]|\s)+|(\\[ ,;]|\s)+$/g,'')).filter(Boolean);
}
function fitMath(root,force){
  if(!window.katex||!root)return;
  const draw=(k,t)=>{const x=document.createElement('span');try{katex.render(t,x,{displayMode:true,throwOnError:false});k.innerHTML=x.firstChild.innerHTML}catch(e){}};
  let L=$$('.katex-display',root).map(k=>({k,w:k.clientWidth})).filter(o=>o.w&&(force||o.k._w!==o.w));
  for(const {k,w} of L){k._t??=$('annotation',k)?.textContent;k._w=w;if(k._m){draw(k,k._t);k.style.fontSize='';k._m=0}}
  L=L.filter(o=>o.k._t).map(o=>({...o,s:o.k.scrollWidth})).filter(o=>o.s>o.w+1);
  for(const {k} of L){const p=splitTeX(k._t);k._m=1;if(p.length>1)draw(k,'\\begin{gathered}'+p.join('\\\\[5pt]')+'\\end{gathered}')}
  for(const {k,w,s} of L.map(o=>({...o,s:o.k.scrollWidth})))if(s>w+1)k.style.fontSize=Math.max(.72,w/s*.985)+'em';
}
let fitT=0;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>fitMath($('.page.on')),150)});
document.addEventListener('toggle',e=>{if(e.target.open)fitMath(e.target)},true);

/* ================= điều hướng ================= */
const PAGES=['home',...CH.map(c=>c.id),'cong-thuc','hang-so'];
const TITLES={home:'Giới thiệu','cong-thuc':'Bảng công thức','hang-so':'Hằng số & số liệu'};CH.forEach(c=>TITLES[c.id]=`Chương ${c.n} · ${c.t}`);
let cur='home',pend=null;
const heads=p=>$$('h2,h3',$('#p-'+p)).filter(h=>!h.closest('.demo,.endbox,.q,.hero'));
function renderSide(p){
  const done=store.get('done',[]);
  let s=`<h4>Khóa học</h4><a href="#home" class="${p==='home'?'on':''}"><span class="num">i</span><span>Giới thiệu</span></a>`;
  for(const c of CH){
    const d=done.includes(c.id);
    s+=`<a href="#${c.id}" class="${p===c.id?'on':''} ${d?'done':''}"><span class="num">${d?'✓':c.n}</span><span>${esc(c.t)}<br><small class="vi">${esc(c.b)}</small></span></a>`;
    if(p===c.id)s+=`<div class="subs">${heads(c.id).filter(h=>h.tagName==='H2').map(h=>`<a href="#${c.id}" data-go="${h.id}">${esc(h.textContent)}</a>`).join('')}</div>`;
  }
  s+=`<hr><h4>Ôn tập</h4><a href="#cong-thuc" class="${p==='cong-thuc'?'on':''}"><span class="num">∑</span><span>Bảng công thức</span></a><a href="#hang-so" class="${p==='hang-so'?'on':''}"><span class="num">#</span><span>Hằng số & số liệu</span></a>`;
  $('#side').innerHTML=s;
}
function renderToc(p){
  const hs=heads(p);
  $('#toc').innerHTML=hs.length>1?`<h4>Trên trang này</h4>`+hs.map(h=>`<a href="#${p}" data-go="${h.id}" class="${h.tagName==='H3'?'h3':''}">${esc(h.textContent)}</a>`).join(''):'';
  spy();
}
function renderPager(p){
  const i=PAGES.indexOf(p),pv=PAGES[i-1],nx=PAGES[i+1];
  $('#pager').innerHTML=(pv?`<a href="#${pv}"><small>← Trước</small><b>${esc(TITLES[pv])}</b></a>`:'<span></span>')+(nx?`<a class="nx" href="#${nx}"><small>Tiếp →</small><b>${esc(TITLES[nx])}</b></a>`:'');
}
function spy(){
  const hs=heads(cur);let act=hs[0];
  for(const h of hs){if(h.getBoundingClientRect().top<110)act=h;else break}
  $$('#toc a').forEach(a=>a.classList.toggle('on',act&&a.dataset.go===act.id));
}
let tick=0;addEventListener('scroll',()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;spy()})},{passive:true});
function route(){
  let h=location.hash.slice(1);if(!PAGES.includes(h))h='home';cur=h;
  $$('.page').forEach(p=>p.classList.toggle('on',p.id==='p-'+h));
  $$('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.nav===h||(a.dataset.nav==='home'&&/^ch/.test(h))));
  renderSide(h);renderToc(h);renderPager(h);
  $('#side').classList.remove('open');
  if(pend){const el=document.getElementById(pend);pend=null;requestAnimationFrame(()=>el?.scrollIntoView({block:'start'}))}else window.scrollTo(0,0);
  requestAnimationFrame(()=>{showDemos(h);if(h==='home')HERO.start();fitMath($('#p-'+h));document.fonts?.ready.then(()=>fitMath($('#p-'+h),true))});
}
function go(page,elId){if(cur===page){document.getElementById(elId)?.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'})}else{pend=elId;location.hash=page}}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-go]');
  if(a){e.preventDefault();$('#side').classList.remove('open');go(a.getAttribute('href').slice(1),a.dataset.go);return}
  const f=e.target.closest('[data-fch]');if(f)setFormulaChapter(+f.dataset.fch);
  if(!e.target.closest('#side,#menuBtn'))$('#side').classList.remove('open');
});
$('#menuBtn').addEventListener('click',()=>$('#side').classList.toggle('open'));

/* ================= tìm kiếm ================= */
let IDX=[];
function buildIndex(){
  IDX=[];
  for(const c of CH){
    IDX.push({t:`Chương ${c.n}: ${c.t}`,s:c.b+' · '+c.nm,k:norm(c.t+' '+c.p),go:()=>{location.hash=c.id}});
    for(const h of heads(c.id))IDX.push({t:h.textContent,s:`Chương ${c.n} · ${c.t}`,k:norm(h.textContent),go:()=>go(c.id,h.id)});
  }
  FM.forEach(f=>IDX.push({t:f.n,s:`Công thức · Chương ${f.c} · ${f.m?'Phải nhớ':'Nhớ thêm'}`,k:norm(f.n+' '+f.d),go:()=>{$('#fq').value=f.n;FS.q=f.n;setFormulaChapter('all');FS.ch='all';filterF();location.hash='cong-thuc'}}));
  IDX.push({t:'Hằng số & số liệu vật liệu',s:'Tra cứu',k:norm('hang so vat ly vat lieu si gaas ge nc nv ni mobility'),go:()=>{location.hash='hang-so'}});
}
const qin=$('#q'),qres=$('#qres');let hits=[],sel=0;
function showRes(){
  const q=norm(qin.value.trim());
  if(!q){qres.classList.remove('on');return}
  const words=q.split(/\s+/);
  hits=IDX.filter(x=>words.every(w=>x.k.includes(w)||norm(x.t).includes(w))).slice(0,12);sel=0;
  qres.innerHTML=hits.length?hits.map((x,i)=>`<button type="button" role="option" data-i="${i}" class="${i?'':'sel'}">${rich(x.t)}<small>${esc(x.s)}</small></button>`).join(''):'<div class="empty" style="padding:14px">Không tìm thấy</div>';
  qres.classList.add('on');
}
const pick=i=>{const x=hits[i];if(!x)return;qres.classList.remove('on');qin.blur();x.go()};
qin.addEventListener('input',showRes);qin.addEventListener('focus',showRes);
qin.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+hits.length)%Math.max(1,hits.length);$$('button',qres).forEach((b,i)=>b.classList.toggle('sel',i===sel))}
  else if(e.key==='Enter'){e.preventDefault();pick(sel)}else if(e.key==='Escape'){qres.classList.remove('on');qin.blur()}
});
qres.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.search'))qres.classList.remove('on')});
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();qin.focus()}});

/* ================= hình mở đầu: giản đồ dải chuyển động ================= */
const HERO=(()=>{
  const cv=$('#heroCv');if(!cv)return {start(){}};
  const cx=cv.getContext('2d');let raf=0,last=0,fr=0,C={},W=0,H=0,tNext=1.2,kind=0;
  const E=[],Hs=[],EV=[];
  const yc=()=>H*.36,yv=()=>H*.68,rand=(a,b)=>a+Math.random()*(b-a);
  const mk=(arr,n,top)=>{for(let i=0;i<n;i++)arr.push({x:rand(.06,.86),y:top?rand(.12,.33):rand(.71,.9),a:rand(0,6.28)})};
  mk(E,11,1);mk(Hs,7,0);
  const lab=(t,s,x,y,c)=>{cx.fillStyle=c;cx.font='600 15px "Source Sans 3",sans-serif';cx.fillText(t,x,y);if(s){const w=cx.measureText(t).width;cx.font='600 11px "Source Sans 3",sans-serif';cx.fillText(s,x+w+1,y+4)}};
  function frame(ts){
    W=cv.clientWidth;H=cv.clientHeight;if(!W||!cv.offsetParent){raf=0;return}
    const dpr=window.devicePixelRatio||1;if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
    if(fr++%30===0)C={e:cssColor('--e'),h:cssColor('--h'),f:cssColor('--f'),m:cssColor('--mut'),k:cssColor('--head'),s:cssColor('--sub'),l:cssColor('--line'),bg:cssColor('--bg')};
    const dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;
    cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
    const x0=W*.05,x1=W*.88,Ec=yc(),Ev=yv(),EF=H*.43,EFi=H*.52;
    /* dải */
    cx.globalAlpha=.09;cx.fillStyle=C.e;cx.fillRect(x0,H*.08,x1-x0,Ec-H*.08);cx.fillStyle=C.h;cx.fillRect(x0,Ev,x1-x0,H*.94-Ev);cx.globalAlpha=1;
    cx.lineWidth=2.5;cx.strokeStyle=C.e;cx.beginPath();cx.moveTo(x0,Ec);cx.lineTo(x1,Ec);cx.stroke();
    cx.strokeStyle=C.h;cx.beginPath();cx.moveTo(x0,Ev);cx.lineTo(x1,Ev);cx.stroke();
    cx.setLineDash([8,6]);cx.lineWidth=1.8;cx.strokeStyle=C.f;cx.beginPath();cx.moveTo(x0,EF);cx.lineTo(x1,EF);cx.stroke();
    cx.setLineDash([2,5]);cx.lineWidth=1.4;cx.strokeStyle=C.m;cx.beginPath();cx.moveTo(x0,EFi);cx.lineTo(x1,EFi);cx.stroke();cx.setLineDash([]);
    lab('E','c',x1+8,Ec+5,C.e);lab('E','F',x1+8,EF+5,C.f);lab('E','Fi',x1+8,EFi+5,C.m);lab('E','v',x1+8,Ev+5,C.h);
    cx.fillStyle=C.m;cx.font='600 13px "Source Sans 3",sans-serif';cx.fillText('dải dẫn',x0+8,H*.08+18);cx.fillText('dải hóa trị',x0+8,H*.94-8);
    cx.fillText('E',W*.015,H*.1);cx.beginPath();cx.moveTo(W*.025,H*.86);cx.lineTo(W*.025,H*.14);cx.strokeStyle=C.m;cx.lineWidth=1.2;cx.stroke();
    /* nhiệt: bước ngẫu nhiên */
    const step=(p,y0,y1)=>{if(Math.random()<dt/.35)p.a=rand(0,6.28);p.x+=Math.cos(p.a)*.05*dt;p.y+=Math.sin(p.a)*.04*dt;if(p.x<.06||p.x>.86){p.a=Math.PI-p.a;p.x=Math.max(.06,Math.min(.86,p.x))}if(p.y<y0||p.y>y1){p.a=-p.a;p.y=Math.max(y0,Math.min(y1,p.y))}};
    E.forEach(p=>step(p,.12,.33));Hs.forEach(p=>step(p,.71,.9));
    /* sự kiện: sinh cặp / tái hợp */
    tNext-=dt;
    if(tNext<=0){
      tNext=rand(1.4,2.4);
      if((kind++%2===0&&E.length<16)||!Hs.length||E.length<6)EV.push({t:0,g:1,x:rand(.15,.78)});
      else{const e=E.splice(Math.floor(Math.random()*E.length),1)[0],h=Hs[Math.floor(Math.random()*Hs.length)];if(e&&h)EV.push({t:0,g:0,e,h})}
    }
    for(let i=EV.length-1;i>=0;i--){
      const v=EV[i];v.t+=dt;
      if(v.g){
        const X=x0+v.x*(x1-x0);
        if(v.t<.8){/* photon tới */const k=v.t/.8,sx=W*.98,sy=H*.98,ex=X,ey=(Ec+Ev)/2,px=sx+(ex-sx)*k,py=sy+(ey-sy)*k,ang=Math.atan2(ey-sy,ex-sx);
          cx.save();cx.translate(px,py);cx.rotate(ang);cx.strokeStyle=C.f;cx.lineWidth=2;cx.beginPath();for(let j=0;j<=40;j++){const u=-j*1.2;cx.lineTo(u,Math.sin(u*.5)*4)}cx.stroke();cx.restore();
          cx.fillStyle=C.f;cx.font='600 14px "Source Sans 3",sans-serif';cx.fillText('hν',px+8,py-8);}
        else if(v.t<1.4){const k=(v.t-.8)/.6,y=Ev-(Ev-Ec+10)*k;cx.strokeStyle=C.e;cx.globalAlpha=.5;cx.lineWidth=2;cx.beginPath();cx.moveTo(X,Ev);cx.lineTo(X,y);cx.stroke();cx.globalAlpha=1;cx.fillStyle=C.e;cx.beginPath();cx.arc(X,y,5,0,7);cx.fill();
          cx.strokeStyle=C.h;cx.lineWidth=2;cx.beginPath();cx.arc(X,Ev+10,5,0,7);cx.stroke();}
        else{E.push({x:v.x,y:.31,a:-1.57});Hs.push({x:v.x,y:.73,a:1.57});EV.splice(i,1)}
      }else{
        const ex=x0+v.e.x*(x1-x0),ey=H*v.e.y,hx=x0+v.h.x*(x1-x0),hy=H*v.h.y;
        if(v.t<.9){const k=v.t/.9,x=ex+(hx-ex)*k,y=ey+(hy-ey)*k*k;cx.strokeStyle=C.e;cx.globalAlpha=.35;cx.lineWidth=2;cx.beginPath();cx.moveTo(ex,ey);cx.lineTo(x,y);cx.stroke();cx.globalAlpha=1;cx.fillStyle=C.e;cx.beginPath();cx.arc(x,y,5,0,7);cx.fill()}
        else if(v.t<1.4){const k=(v.t-.9)/.5;cx.strokeStyle=C.f;cx.globalAlpha=1-k;cx.lineWidth=2;cx.beginPath();cx.arc(hx,hy,6+22*k,0,7);cx.stroke();cx.globalAlpha=1;const j=Hs.indexOf(v.h);if(j>=0&&k>.05)Hs.splice(j,1)}
        else EV.splice(i,1);
      }
    }
    /* hạt */
    for(const p of E){cx.fillStyle=C.e;cx.beginPath();cx.arc(x0+p.x*(x1-x0),H*p.y,5,0,7);cx.fill()}
    for(const p of Hs){cx.fillStyle=C.bg;cx.strokeStyle=C.h;cx.lineWidth=2;cx.beginPath();cx.arc(x0+p.x*(x1-x0),H*p.y,5,0,7);cx.fill();cx.stroke()}
    /* chú giải nhỏ */
    cx.font='600 12.5px "Source Sans 3",sans-serif';cx.fillStyle=C.e;cx.beginPath();cx.arc(x0+10,H*.985-4,4.5,0,7);cx.fill();cx.fillStyle=C.m;cx.fillText('electron',x0+19,H*.985);
    cx.strokeStyle=C.h;cx.fillStyle=C.bg;cx.beginPath();cx.arc(x0+90,H*.985-4,4.5,0,7);cx.fill();cx.stroke();cx.fillStyle=C.m;cx.fillText('lỗ trống',x0+99,H*.985);
    if(!reduce)raf=requestAnimationFrame(frame);else raf=0;
  }
  return {start(){if(!raf){last=0;raf=requestAnimationFrame(frame)}}};
})();

/* ================= hiện dần khi cuộn ================= */
const RV=reduce?null:new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');RV.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
function reveal(root){if(!RV)return;$$('.eq,.defs,.demo,details.ex,table,.grid3,.flow,.key,.syms,.tip,.warn,.note,.q,.endbox,.card,.katex-display',root).forEach(el=>{if(el.closest('.rv')||el.classList.contains('rv'))return;el.classList.add('rv');RV.observe(el)})}

/* ================= khởi động ================= */
$$('.demo .ic').forEach(i=>i.innerHTML=ICON);
$$('.quiz').forEach(renderQuiz);
$$('.endbox').forEach(renderEnd);
if(window.renderMathInElement){try{renderMathInElement($('#main'),{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){console.error(e)}}
buildFormulas();buildConsts();renderHome();
$$('.page').forEach(p=>heads(p.id.slice(2)).forEach((h,i)=>{if(!h.id)h.id=p.id.slice(2)+'-'+(i+1)}));
buildIndex();reveal($('#main'));
addEventListener('hashchange',route);route();
}
