/* Mô phỏng cho Chương 7 (Haynes–Shockley), 8, 9, 10. app.js gọi EXTRA_DEMOS(kit) và ghép vào bộ demo chung.
   kT dùng 0.0259·T/300 để khớp số trong bài giảng. */
window.EXTRA_DEMOS=kit=>{
const {$,fmt,sub,chart,seg,val,watch,observe,outBox,subify,MT,COL,niT,keep,reduce}=kit;
const q=1.6e-19,e0=8.85e-14,hbar=1.054e-34,m0=9.11e-31,{log,exp,sqrt,abs,min,max,PI,log10}=Math;
const vt=(T=300)=>0.0259*T/300, eps=m=>MT[m].er*e0, cm3=v=>fmt(v)+' cm⁻³';
const msg=(id,t,w)=>{const b=$(id);b.innerHTML=subify(t);b.classList.toggle('w',!!w)};
const ecrit=N=>4e5/(1-log10(N/1e16)/3); /* Sze, Si */
const dbl=(x1,y1,x2,y2,c='var(--head)')=>{const a=Math.atan2(y2-y1,x2-x1),h=(x,y,s)=>`M${x} ${y}L${x-7*s*Math.cos(a-.45)} ${y-7*s*Math.sin(a-.45)}M${x} ${y}L${x-7*s*Math.cos(a+.45)} ${y-7*s*Math.sin(a+.45)}`;return abs(y2-y1)+abs(x2-x1)<9?'':`<path d="M${x1} ${y1}L${x2} ${y2}${h(x2,y2,1)}${h(x1,y1,-1)}" style="stroke:${c};fill:none;stroke-width:1.5"/>`};
const note=(x,y,t,c='var(--head)',a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="lbl" style="fill:${c}">${t}</text>`;
const D={};

/* ---------- Ch7: Haynes–Shockley ---------- */
D['d-hs']=()=>{
  let mat='Ge',play=false,raf=0,last=0;const s1=$('#hsP'),s2=$('#hsQ'),pb=$('#hsPlay'),d=0.4;
  function draw(){
    const mu=MT[mat].up,Dp=mu*vt(),E=val('#hsE'),tau=val('#hsL')*1e-6,t=val('#hsT')*1e-6;
    $('#hsEo').textContent=E+' V/cm';$('#hsLo').textContent=val('#hsL')+' μs';$('#hsTo').textContent=fmt(val('#hsT'),3)+' μs';
    const f=(x,t)=>exp(-t/tau)/sqrt(4*PI*Dp*t)*exp(-((x-mu*E*t)**2)/(4*Dp*t)),pk=1/sqrt(4*PI*Dp*2e-6);
    const line=t=>{const a=[];for(let i=0;i<=260;i++){const x=-0.15+0.75*i/260;a.push([x,f(x,t)/pk])}return a};
    const ghosts=[2,6,12,20].filter(g=>g*1e-6<t).map(g=>({d:line(g*1e-6),c:'s4',w:1.2}));
    chart(s1,{x:[-0.15,0.6],y:[0,1.1],series:[...ghosts,{d:line(t),c:'s2',w:2.8}],vl:[{x:0,c:'s4',label:'A: bơm'},{x:d,c:'s3',label:'B: đo'}],xl:'x (cm)',yl:'δp(x, t), chuẩn hóa'});
    const v=mu*E,t0i=v?d/v:0,rows=[['v_d = μₚ𝓔₀',fmt(v)+' cm/s'],['Dₚ thật',fmt(Dp)+' cm²/s'],['Bề rộng σ = √(2Dₚt)',fmt(sqrt(2*Dp*t)*10)+' mm'],['Còn lại sau tái hợp',fmt(exp(-t/tau)*100)+' %']];
    if(E>=1){
      const tm=t0i*2,g=[];let pi=0;for(let i=1;i<=600;i++){const tt=tm*i/600;g.push([tt*1e6,f(d,tt)]);if(g[i-1][1]>g[pi][1])pi=i-1}
      const P=g[pi][1],T0=g[pi][0],hi=P/Math.E;let a=pi,b=pi;while(a>0&&g[a][1]>hi)a--;while(b<g.length-1&&g[b][1]>hi)b++;
      const dt=(g[b][0]-g[a][0])*1e-6,muM=d/(E*T0*1e-6),DM=(muM*E)**2*dt*dt/(16*T0*1e-6);
      chart(s2,{x:[0,tm*1e6],y:[0,1.15],series:[{d:g.map(p=>[p[0],p[1]/P]),c:'s2',w:2.6}],hl:[{y:1/Math.E,c:'s4',label:'1/e đỉnh'}],vl:[{x:T0,c:'s3',label:'t₀'},{x:g[a][0],c:'s4'},{x:g[b][0],c:'s4'}],pts:[{x:min(t*1e6,tm*1e6),y:f(d,t)/P}],xl:'Thời gian (μs)',yl:'Tín hiệu tại B'});
      rows.push(['Đọc được t₀',fmt(T0)+' μs'],['Đọc được Δt',fmt(dt*1e6)+' μs'],['μₚ = d/(𝓔₀t₀)',fmt(muM)+' (thật '+mu+')',1],['Dₚ = (μₚ𝓔₀Δt)²/16t₀',fmt(DM)+' (thật '+fmt(Dp)+')',1]);
    }else{chart(s2,{x:[0,40],y:[0,1.15],series:[{d:[[0,0],[40,0]],c:'s4'}],xl:'Thời gian (μs)',yl:'Tín hiệu tại B'});rows.push(['Tại B','không có trường: gói không trôi tới'])}
    outBox($('#hsOut'),rows);
  }
  const loop=ts=>{if(!play||!s1.clientWidth){raf=0;return}const T=$('#hsT');let v=+T.value+min(.05,(ts-(last||ts))/1000)*9;last=ts;if(v>40)v=.5;T.value=v;draw();raf=requestAnimationFrame(loop)};
  pb.addEventListener('click',()=>{play=!play;pb.classList.toggle('on',play);pb.textContent=play?'Dừng':'Chạy';if(play&&!raf){last=0;raf=requestAnimationFrame(loop)}});
  if(reduce)pb.hidden=true;
  seg('#hsM',v=>{mat=v;draw()});watch(['#hsE','#hsL','#hsT'],draw);keep(observe([s1,s2],draw));return {draw};
};

/* ---------- Ch8: chuyển tiếp pn ---------- */
function pn(m,Na,Nd,VR){const n=MT[m].ni,e=eps(m),Vb=vt()*log(Na*Nd/n/n),V=max(0.02,Vb+VR),W=sqrt(2*e*V/q*(Na+Nd)/(Na*Nd));return {e,Vb,V,W,xn:W*Na/(Na+Nd),xp:W*Nd/(Na+Nd),E:2*V/W,C:e/W}}
D['d-pn']=()=>{
  let mat='Si',g='E';const sS=$('#pnS'),sP=$('#pnP'),sB=$('#pnB');
  function strip(r,Na,Nd){
    const W=sS.clientWidth,H=sS.clientHeight;if(!W)return;
    const r10=pn(mat,Na,Nd,10),pad=.12*r10.W,L=-(r10.xp*1.1+pad),R=r10.xn*1.1+pad,X=x=>10+(x-L)/(R-L)*(W-20),y0=26,h=62,x0=X(0),a=X(-r.xp),b=X(r.xn);
    let s=`<rect x="10" y="${y0}" width="${x0-10}" height="${h}" style="fill:var(--h);opacity:.1"/><rect x="${x0}" y="${y0}" width="${W-10-x0}" height="${h}" style="fill:var(--e);opacity:.1"/><rect x="${a}" y="${y0}" width="${b-a}" height="${h}" style="fill:var(--f);opacity:.2"/><rect x="10" y="${y0}" width="${W-20}" height="${h}" style="fill:none;stroke:var(--line2)"/>`;
    const sg=(x,y,p)=>`<path d="M${x-3.5} ${y}h7${p?`M${x} ${y-3.5}v7`:''}" style="stroke:var(${p?'--h':'--e'});stroke-width:1.6;opacity:.75"/>`;
    let sd=5;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
    for(let i=0;i<Math.floor((W-24)/17);i++)for(let j=0;j<3;j++){const x=20+i*17,y=y0+12+j*19;if(abs(x-x0)>5)s+=sg(x,y,x>x0);const u=x+8.5,k=rnd(),t=1.2+rnd()*1.6;if((u<a-5||u>b+5)&&u<W-14)s+=`<circle class="${u<x0?'ph':'pe'}" cx="${u}" cy="${y+(k-.5)*8}" r="3" style="--dx:${((k-.5)*9).toFixed(1)}px;--dy:${((rnd()-.5)*7).toFixed(1)}px;--t:${t.toFixed(2)}s;--d:-${(k*2).toFixed(2)}s"/>`}
    s+=`<line x1="${x0}" x2="${x0}" y1="${y0-5}" y2="${y0+h+5}" style="stroke:var(--head);stroke-width:1.6"/>`+note(14,17,'p','var(--h)')+note(W-14,17,'n','var(--e)','end')+dbl(a,y0+h+12,b,y0+h+12,'var(--f)');
    const lx=max(80,min(W-80,(a+b)/2));
    sS.innerHTML=s+note(lx,y0+h+31,'W = '+fmt(r.W*1e4)+' μm','var(--f)','middle')+note((a+b)/2,17,'← 𝓔','var(--head)','middle');
  }
  function draw(){
    const Na=10**val('#pnNa'),Nd=10**val('#pnNd'),Vb=pn(mat,Na,Nd,0).Vb,raw=val('#pnV'),VR=max(raw,-(Vb-.06)),r=pn(mat,Na,Nd,VR),k=1e4;
    $('#pnNao').textContent=fmt(Na,2)+' cm⁻³';$('#pnNdo').textContent=fmt(Nd,2)+' cm⁻³';
    $('#pnVo').textContent=abs(VR)<.024?'cân bằng (0 V)':VR>0?'ngược V_R = '.replace('V_R','Vᴿ')+fmt(VR)+' V':'thuận Vₐ = '+fmt(-VR)+' V'+(raw<VR-1e-9?' (chặn dưới Vbi)':'');
    strip(r,Na,Nd);
    const x1=-(r.xp+.35*r.W),x2=r.xn+.35*r.W,N=240,xs=Array.from({length:N+1},(_,i)=>x1+(x2-x1)*i/N);
    const E=x=>x<=-r.xp||x>=r.xn?0:x<0?-q*Na*(x+r.xp)/r.e:-q*Nd*(r.xn-x)/r.e;
    const ph=x=>x<=-r.xp?0:x<0?q*Na/(2*r.e)*(x+r.xp)**2:x<r.xn?q*Nd/r.e*(r.xn*x-x*x/2)+q*Na/(2*r.e)*r.xp**2:r.V;
    const vl=[{x:-r.xp*k,c:'s3',label:'−xₚ'},{x:r.xn*k,c:'s3',label:'xₙ'},{x:0,c:'s4',w:1}],bx=[x1*k,x2*k];
    if(g==='E')chart(sP,{x:bx,y:[-r.E*1.15,r.E*.12],series:[{d:[...xs,0,-r.xp,r.xn].sort((a,b)=>a-b).map(x=>[x*k,E(x)]),c:'s1',w:2.8}],vl,xl:'x (μm)',yl:'𝓔 (V/cm)',ml:66});
    else if(g==='r'){const m=max(Na,Nd)*q;chart(sP,{x:bx,y:[-m*1.15,m*1.15],series:[{d:[[x1*k,0],[-r.xp*k,0],[-r.xp*k,-q*Na],[0,-q*Na],[0,q*Nd],[r.xn*k,q*Nd],[r.xn*k,0],[x2*k,0]],c:'s1',w:2.8}],hl:[{y:0,c:'s4',w:1}],vl,xl:'x (μm)',yl:'ρ (C/cm³)',ml:66})}
    else chart(sP,{x:bx,y:[-.06*r.V,r.V*1.18],series:[{d:xs.map(x=>[x*k,ph(x)]),c:'s1',w:2.8}],hl:[{y:r.V,c:'s4',label:'V_bi + V_R'.replace('V_bi + V_R',sub('V','bi',' + V'))}],vl,xl:'x (μm)',yl:'φ (V)'});
    const M=MT[mat],Eg=M.Eg,Fp=vt()*log(M.Nv/Na),Fn=Fp-VR,sp=[Math.min(-r.V-.15,-.2),Eg+.25];
    chart(sB,{x:bx,y:sp,series:[{d:xs.map(x=>[x*k,Eg-ph(x)]),c:'s1',w:2.6,label:sub('E','c'),lp:[x1*k,Eg],la:'start',dy:-6},{d:xs.map(x=>[x*k,-ph(x)]),c:'s2',w:2.6,label:sub('E','v'),lp:[x1*k,0],la:'start',dy:16},{d:[[x1*k,Fp],[-r.xp*k,Fp]],c:'s3',w:2,label:abs(VR)<.024?sub('E','F'):sub('E','Fp'),lp:[x1*k,Fp],la:'start',dy:-6},{d:[[r.xn*k,Fn],[x2*k,Fn]],c:'s3',w:2,label:abs(VR)<.024?'':sub('E','Fn'),lp:[x2*k,Fn],dy:16},...(abs(VR)<.024?[{d:[[-r.xp*k,Fp],[r.xn*k,Fp]],c:'s3',w:2}]:[])],vl:[{x:-r.xp*k,c:'s4',w:1},{x:r.xn*k,c:'s4',w:1}],xl:'x (μm)',yl:'Năng lượng electron (eV)'});
    outBox($('#pnOut'),[['V_bi',fmt(r.Vb)+' V',1],['Rào hiện tại',fmt(r.V)+' V'],['W',fmt(r.W*k)+' μm',1],['xₙ',fmt(r.xn*k)+' μm'],['xₚ',fmt(r.xp*k)+' μm'],['|𝓔| cực đại',fmt(r.E)+' V/cm',1],['C′ = ε/W',fmt(r.C)+' F/cm²']]);
    const lo=min(Na,Nd),t=[];
    if(max(Na,Nd)/lo>=10)t.push(`Chuyển tiếp một phía (${Na>Nd?'p⁺n':'n⁺p'}): ${fmt(max(r.xn,r.xp)/r.W*100)}% vùng nghèo nằm ở bên pha loãng.`);
    const br=mat==='Si'&&r.E>ecrit(lo);
    if(br)t.push('Trường đã vượt ngưỡng đánh thủng của Si, trên thực tế dòng ngược đã tăng vọt.');
    if(VR<-.024)t.push('Phân cực thuận: rào thấp đi, hạt đa số tràn qua. Dòng tính ở Chương 9.');
    msg('#pnMsg',t.join(' ')||'Kiểm tra: Nₐ·xₚ = N_d·xₙ = '+fmt(Na*r.xp)+' cm⁻². Hai bên lộ ra cùng một lượng điện tích.',br);
  }
  seg('#pnMat',v=>{mat=v;draw()});seg('#pnG',v=>{g=v;draw()});watch(['#pnNa','#pnNd','#pnV'],draw);
  keep(observe([sS,sP,sB],draw));return {draw};
};

/* ---------- Ch8: C–V ---------- */
D['d-cv']=()=>{
  const SM=[[.725,1.963e15],[.78,1e16],[.665,4.2e15],[.84,2.6e16]],NZ=[.9,-1.1,.6,1.2,-.8,-.4,1,-.7,.3];let k=0;const svg=$('#cvP'),e=eps('Si');
  function draw(){
    const V=val('#cvV'),N=10**val('#cvN'),[V0,N0]=SM[k],y=(v,V,N)=>2*(V+v)/(q*e*N);
    $('#cvVo').textContent=V.toFixed(3)+' V';$('#cvNo').textContent=cm3(N);
    const pts=NZ.map((z,i)=>({x:i,y:y(i,V0,N0)*(1+z/100)})),top=y(8.4,V0,N0)*1.12;
    chart(svg,{x:[-1.3,8.5],y:[0,top],series:[{d:[[-V,0],[8.5,y(8.5,V,N)]],c:'s1',w:2.4}],pts,vl:[{x:0,c:'s4',w:1},{x:-V,c:'s3',label:'−'+sub('V','bi')}],xl:'Điện áp ngược (V)',yl:'(1/C′)² (cm⁴/F²)',yf:t=>fmt(t,2),ml:70});
    const er=sqrt(pts.reduce((s,p)=>s+((y(p.x,V,N)-p.y)/p.y)**2,0)/pts.length),ok=er<.02;
    const Na=MT.Si.ni**2/N*exp(V/vt());
    outBox($('#cvOut'),[['Độ dốc = 2/(eεN_d)',fmt(2/(q*e*N))],['Sai lệch trung bình',fmt(er*100,2)+' %',1],['Suy ra Nₐ (phía p⁺)',cm3(Na)]]);
    msg('#cvMsg',ok?`Khớp rồi. Mẫu này có V_bi ≈ ${fmt(V)} V, N_d ≈ ${cm3(N)}. ${Na>10*N?'Nₐ ≫ N_d nên giả thiết một phía hợp lý.':'Nₐ chưa lớn hơn N_d nhiều: thử tinh chỉnh V_bi.'}`:'Gợi ý: độ dốc chỉ phụ thuộc N_d, nên chỉnh N_d trước cho song song, rồi dịch bằng V_bi.');
  }
  $('#cvNew').addEventListener('click',()=>{k=(k+1)%SM.length;draw()});
  $('#cvAns').addEventListener('click',()=>{$('#cvV').value=SM[k][0];$('#cvN').value=log10(SM[k][1]);draw()});
  watch(['#cvV','#cvN'],draw);keep(observe([svg],draw));return {draw};
};

/* ---------- Ch8: đánh thủng ---------- */
D['d-bd']=()=>{
  const svg=$('#bdP'),e=eps('Si'),VB=N=>e*ecrit(N)**2/(2*q*N);
  function draw(){
    const N=10**val('#bdN'),d=[];$('#bdNo').textContent=cm3(N);for(let x=14;x<=18.001;x+=.04)d.push([10**x,VB(10**x)]);
    chart(svg,{x:[1e14,1e18],y:[1,3000],xlog:1,ylog:1,series:[{d,c:'s1',w:2.8}],shade:[[5e17,1e18,'s3']],vl:[{x:5e17,c:'s3'}],pts:[{x:N,y:VB(N)}],xl:'Pha tạp bên loãng (cm⁻³)',yl:'V_B (V)'.replace('V_B',sub('V','B')),extra:(X,Y,b)=>note(X(4.4e17),b.T+16,'thác lũ','var(--mut)','end')+note(X(5.6e17),b.T+16,'Zener','var(--f)')});
    const v=VB(N);outBox($('#bdOut'),[['𝓔 tới hạn',fmt(ecrit(N))+' V/cm'],['V_B = ε𝓔²/(2eN_B)',fmt(v)+' V',1],['W lúc đánh thủng',fmt(sqrt(2*e*v/(q*N))*1e4)+' μm'],['Pha loãng đi 10 lần',N>1e15?fmt(VB(N/10))+' V':'ngoài thang']]);
  }
  watch(['#bdN'],draw);keep(observe([svg],draw));return {draw};
};

/* ---------- Ch8: varactor ---------- */
D['d-var']=()=>{
  const a=$('#vaC'),b=$('#vaF');
  function draw(){
    const m=val('#vaM'),V=val('#vaV'),p=1/(m+2),C=v=>v**-p,F=v=>v**(p/2),mk=f=>Array.from({length:91},(_,i)=>[1+i*.1,f(1+i*.1)]);
    $('#vaMo').textContent=m.toFixed(2)+(m===0?' (đều)':m===1?' (tuyến tính)':m<0?' (siêu nhọn)':'');$('#vaVo').textContent=V+' V';
    chart(a,{x:[1,10],y:[0,1.08],series:[{d:mk(C),c:'s1',w:2.6}],pts:[{x:V,y:C(V)}],xl:'V (V)',yl:'C / C(1 V)'});
    chart(b,{x:[1,10],y:[0,10.5],series:[{d:mk(v=>v),c:'s4',label:'tuyến tính',lp:[8.6,8.6],dy:-8},{d:mk(F),c:'s3',w:2.6}],pts:[{x:V,y:F(V)}],xl:'V (V)',yl:'f / f(1 V)'});
    outBox($('#vaOut'),[['Số mũ của C',`V<sup>−${fmt(p,3)}</sup>`],['C giảm còn',fmt(C(V)*100)+' %',1],['Tần số tăng',fmt(F(V))+' lần',1],['Dải dò 1 → 10 V',fmt(F(10))+' lần']]);
  }
  watch(['#vaM','#vaV'],draw);keep(observe([a,b],draw));return {draw};
};

/* ---------- Ch9: hạt thiểu số ---------- */
D['d-mc']=()=>{
  let sc='lin';const a=$('#mcP'),b=$('#mcJ'),Dn=25,Dp=10,ni=1.5e10;
  function draw(){
    const V=val('#mcV'),Na=10**val('#mcA'),Nd=10**val('#mcD'),tau=10**val('#mcT'),Vt=vt(),Ln=sqrt(Dn*tau),Lp=sqrt(Dp*tau),n0=ni*ni/Na,p0=ni*ni/Nd,A=exp(V/Vt)-1;
    $('#mcVo').textContent=V.toFixed(3)+' V';$('#mcAo').textContent=cm3(Na);$('#mcDo').textContent=cm3(Nd);$('#mcTo').textContent=fmt(tau*1e6)+' μs';
    const Jn0=q*Dn*n0/Ln*A,Jp0=q*Dp*p0/Lp*A,J=Jn0+Jp0,k=1e4,xl=-4*Ln,xr=4*Lp,N=140;
    const L=Array.from({length:N+1},(_,i)=>xl*(1-i/N)),R=Array.from({length:N+1},(_,i)=>xr*i/N);
    const np=x=>n0*(1+A*exp(x/Ln)),pp=x=>p0*(1+A*exp(-x/Lp)),hi=max(np(0),pp(0),n0,p0),lo=max(1e-2,min(np(0),pp(0),n0,p0));
    chart(a,{x:[xl*k,xr*k],...(sc==='log'?{ylog:1,y:[10**(Math.floor(log10(lo))-1),10**Math.ceil(log10(hi)+.3)]}:{y:[0,hi*1.18]}),series:[{d:L.map(x=>[x*k,np(x)]),c:'s1',w:2.8,label:sub('n','p','(x)'),lp:[xl*.35*k,np(xl*.35)],dy:-12},{d:R.map(x=>[x*k,pp(x)]),c:'s2',w:2.8,label:sub('p','n','(x)'),lp:[xr*.35*k,pp(xr*.35)],dy:-12,la:'start'}],shade:[[-.008*(xr-xl)*k,.008*(xr-xl)*k,'s3']],pts:[{x:0,y:np(0)},{x:0,y:pp(0)}],xl:'x (μm)',yl:'cm⁻³',yf:t=>fmt(t,2),ml:66});
    const jn=x=>x<=0?Jn0*exp(x/Ln):J-Jp0*exp(-x/Lp),all=[...L,...R];
    chart(b,{x:[xl*k,xr*k],y:J>=0?[0,max(J*1.18,1e-30)]:[J*1.18,-J*.1],series:[{d:all.map(x=>[x*k,J]),c:'s3',w:2,label:'J tổng',lp:[xr*k,J],dy:-7},{d:all.map(x=>[x*k,jn(x)]),c:'s1',w:2.6,label:sub('J','n'),lp:[xr*.9*k,jn(xr*.9)],dy:18},{d:all.map(x=>[x*k,J-jn(x)]),c:'s2',w:2.6,label:sub('J','p'),lp:[xl*.9*k,J-jn(xl*.9)],dy:18,la:'start'}],vl:[{x:0,c:'s4',w:1}],xl:'x (μm)',yl:'J (A/cm²)',yf:t=>fmt(t,2),ml:66});
    outBox($('#mcOut'),[['nₚ tại −xₚ',cm3(np(0))],['pₙ tại xₙ',cm3(pp(0))],['Lₙ',fmt(Ln*k)+' μm'],['Lₚ',fmt(Lp*k)+' μm'],['J_s',fmt(q*Dn*n0/Ln+q*Dp*p0/Lp)+' A/cm²',1],['J',fmt(J)+' A/cm²',1],['Phần do electron',J?fmt(Jn0/J*100)+' %':'—']]);
    const w=max(np(0)/Na,pp(0)/Nd);
    msg('#mcMsg',w>.1?'Hạt phun vào đã vượt 10% hạt đa số ở bên pha loãng: bơm mức thấp không còn đúng, dòng thật sẽ nhỏ hơn con số này.':V<0?'Phân cực ngược: nồng độ ở mép tụt về gần 0, gradient đổi chiều nên dòng đổi dấu và chỉ còn cỡ −J_s.':`Bên pha loãng nhận nhiều hạt phun hơn: ${Na>Nd?'ở đây chủ yếu là lỗ trống phun sang n.':'ở đây chủ yếu là electron phun sang p.'}`,w>.1);
  }
  seg('#mcS',v=>{sc=v;draw()});watch(['#mcV','#mcA','#mcD','#mcT'],draw);keep(observe([a,b],draw));return {draw};
};

/* ---------- Ch9: I–V thật ---------- */
D['d-iv']=()=>{
  let sc='log';const svg=$('#ivP'),A=1e-3,N=1e16;
  function draw(){
    const V=val('#ivV'),T=val('#ivT'),tau=10**val('#ivL'),rs=val('#ivR'),Vt=vt(T),ni=niT('Si',T),Vb=Vt*log(N*N/ni/ni),e=eps('Si');
    $('#ivVo').textContent=V.toFixed(3)+' V';$('#ivTo').textContent=T+' K';$('#ivLo').textContent=fmt(tau*1e9)+' ns';$('#ivRo').textContent=rs+' Ω';
    const Is=A*q*ni*ni*(sqrt(25/tau)+sqrt(10/tau))/N,W=v=>sqrt(2*e*max(.08,Vb-v)/q*2/N),Ik=Is*(N/ni)**2;
    const dif=v=>Is*(exp(v/Vt)-1),rec=v=>A*q*ni*W(v)/(2*tau)*(exp(v/(2*Vt))-1),tot=v=>{const d=dif(v);return d/(1+sqrt(d/Ik))+rec(v)};
    const vj=V=>{let a=0,b=V;for(let i=0;i<60;i++){const m=(a+b)/2;if(m+tot(m)*rs<V)a=m;else b=m}return (a+b)/2};
    const d=[],d1=[],d2=[];for(let i=1;i<=240;i++){const v=i/200;d.push([v+tot(v)*rs,tot(v)]);d1.push([v,dif(v)]);d2.push([v,rec(v)])}
    const v=vj(V),I=tot(v),dv=.002,I2=tot(vj(V+dv)),n=dv/(Vt*log(I2/I)),lg=sc==='log',f=lg?1:1e3;
    const S=x=>x.map(p=>[p[0],p[1]*f]),yr=lg?[1e-13,1]:[0,30];
    chart(svg,{x:[0,1.05],y:yr,ylog:lg,series:[{d:S(d2),c:'s4',label:'tái hợp (n = 2)',lp:lg?[.32,rec(.32)]:[.9,2],dy:lg?-10:0,la:lg?'end':'end'},{d:S(d1),c:'s5',w:1.6,label:'khuếch tán (n = 1)',lp:lg?[.42,dif(.42)]:[.55,28],dy:lg?18:0,la:lg?'start':'end'},{d:S(d),c:'s1',w:3.2}],pts:[{x:V,y:I*f}],vl:[{x:V,c:'s4',w:1}],xl:'Điện áp đặt vào (V)',yl:lg?'I (A)':'I (mA)'});
    outBox($('#ivOut'),[['I tại Q',fmt(I)+' A',1],['Hệ số lý tưởng n tại Q',fmt(n,3),1],['I_s (khuếch tán)',fmt(Is)+' A'],['r_d tại mối nối',fmt((vj(V+dv)-v)/(I2-I))+' Ω'],['Sụt áp I·r_s',fmt(I*rs*1e3)+' mV'],['nᵢ',cm3(ni)]]);
    const D0=dif(v),R0=rec(v);
    msg('#ivMsg',I*rs>.06?'Điện áp rơi trên r_s đáng kể: đường cong bẻ ngang, gần như một điện trở.':D0>.3*Ik?'Bơm mức cao: hạt dư đã vượt pha tạp, dòng chỉ còn tăng theo e^(V/2Vₜ).':R0>D0?'Tái hợp trong vùng nghèo chiếm ưu thế: n gần 2, 120 mV mỗi bậc.':'Vùng khuếch tán lý tưởng: n gần 1, khoảng 60 mV mỗi bậc ở 300 K.');
  }
  seg('#ivS',v=>{sc=v;draw()});watch(['#ivV','#ivT','#ivL','#ivR'],draw);keep(observe([svg],draw));return {draw};
};

/* ---------- Ch9: tín hiệu nhỏ ---------- */
D['d-ss']=()=>{
  const a=$('#ssP'),b=$('#ssZ'),Is=1e-14,Vt=vt();
  function draw(){
    const I=10**val('#ssI')*1e-3,tau=10**val('#ssT'),f=10**val('#ssF'),V=Vt*log(I/Is),rd=Vt/I,Cd=I*tau/(2*Vt),fc=1/(2*PI*rd*Cd);
    const si=(v,u)=>{const e=Math.floor(log10(v)/3+1e-9)*3;return fmt(v/10**e)+' '+({'-15':'f','-12':'p','-9':'n','-6':'μ','-3':'m',0:'',3:'k',6:'M',9:'G'}[e]??'×10^'+e)+u};
    $('#ssIo').textContent=si(I,'A');$('#ssTo').textContent=si(tau,'s');$('#ssFo').textContent=si(f,'Hz');
    const d=[];for(let i=0;i<=120;i++){const v=V-.13+.2*i/120;d.push([v,Is*exp(v/Vt)*1e3])}
    chart(a,{x:[V-.1,V+.08],y:[0,I*4e3],series:[{d,c:'s1',w:2.8},{d:[[V-Vt,0],[V+3*Vt,I*4e3]],c:'s3',w:2.2,label:'dốc 1/'+sub('r','d'),lp:[V+.75*Vt,I*1.2e3],dy:0,la:'start'},{d:[[0,0],[V*1.2,I*1.2e3]],c:'s4',label:'V/I (một chiều)',lp:[V-.095,I*.9e3],la:'start',dy:-10}],pts:[{x:V,y:I*1e3}],xl:'V (V)',yl:'I (mA)'});
    const Z=f=>rd/sqrt(1+(f/fc)**2),Ze=f=>rd/(1+(2*PI*f*tau)**2)**.25,z=[],ze=[];for(let e=3;e<=10.001;e+=.05){z.push([10**e,Z(10**e)]);ze.push([10**e,Ze(10**e)])}
    const top=10**Math.ceil(log10(rd)+.2);
    chart(b,{x:[1e3,1e10],y:[top/1e5,top],xlog:1,ylog:1,series:[{d:z,c:'s4',label:'mạch '+sub('r','d',' ∥ C')+'<tspan dy="3" font-size="10">d</tspan>',lp:[fc*220,Z(fc*220)],dy:4},{d:ze,c:'s2',w:2.8,label:'chính xác',lp:[fc*12,Ze(fc*12)],dy:-9,la:'start'}],vl:[{x:fc,c:'s3',label:'1/(πτ)'}],pts:[{x:f,y:Ze(f)}],xl:'Tần số (Hz)',yl:'|Z| (Ω)'});
    outBox($('#ssOut'),[['r_d = Vₜ/I_DQ',si(rd,'Ω'),1],['C_d = I_DQ·τ/(2Vₜ)',si(Cd,'F'),1],['V tại Q',fmt(V)+' V'],['V/I (một chiều)',si(V/I,'Ω')],['Tần số cắt = 1/(πτ)',si(fc,'Hz')],['|Z| tại f',si(Ze(f),'Ω')]]);
  }
  watch(['#ssI','#ssT','#ssF'],draw);keep(observe([a,b],draw));return {draw};
};

/* ---------- Ch10: Schottky ---------- */
const METAL=[['Ag','bạc',4.26],['Al','nhôm',4.28],['Ti','titan',4.33],['Cr','crôm',4.5],['W','vonfram',4.55],['Mo','molypđen',4.6],['Au','vàng',5.1],['Pd','palađi',5.12],['Ni','niken',5.15],['Pt','platin',5.65]];
D['d-sk']=()=>{
  let mat='Si';const svg=$('#skP'),se=$('#skM');
  se.innerHTML=METAL.map(m=>`<option value="${m[0]}"${m[0]==='W'?' selected':''}>${m[0]} (${m[1]}): φₘ = ${m[2]} V</option>`).join('');
  function draw(){
    const M=MT[mat],m=METAL.find(x=>x[0]===se.value)||METAL[4],Nd=10**val('#skN'),e=eps(mat),pB=m[2]-M.chi,pn=vt()*log(M.Nc/Nd),Vb=pB-pn,rect=Vb>.02,raw=val('#skV'),VR=rect?max(raw,-(Vb-.03)):raw;
    $('#skNo').textContent=cm3(Nd);$('#skVo').textContent=abs(VR)<.011?'0 V':VR>0?'ngược '+fmt(VR)+' V':'thuận '+fmt(-VR)+' V'+(raw<VR-1e-9?' (gần Vbi)':'');
    const kk=1e7,rows=[['φ_B0 = φₘ − χ',fmt(pB)+' V',1],['φₙ',fmt(pn)+' V'],['φ_s = χ + φₙ',fmt(M.chi+pn)+' V'],['V_bi = φ_B0 − φₙ',fmt(Vb)+' V',1]];
    if(rect){
      const Vt=Vb+VR,W=sqrt(2*e*Vt/(q*Nd)),E=q*Nd*W/e,Eb=pB-Vt,sp=1.55*W,ec=x=>x>=W?Eb:Eb+q*Nd/(2*e)*(W-x)**2,xs=Array.from({length:161},(_,i)=>sp*i/160);
      chart(svg,{x:[-.32*sp*kk,sp*kk],y:[Eb-M.Eg-.15,pB+.32],shade:[[-.32*sp*kk,0,'s4']],series:[{d:[[-.32*sp*kk,0],[0,0]],c:'s3',w:2.8,label:sub('E','F',' kim loại'),lp:[-.31*sp*kk,0],la:'start',dy:18},{d:xs.map(x=>[x*kk,ec(x)]),c:'s1',w:2.8,label:sub('E','c'),lp:[sp*kk,Eb],dy:-8},{d:xs.map(x=>[x*kk,ec(x)-M.Eg]),c:'s2',w:2.8,label:sub('E','v'),lp:[sp*kk,Eb-M.Eg],dy:-8},{d:[[abs(VR)<.011?0:W*.6*kk,Eb-pn],[sp*kk,Eb-pn]],c:'s3',w:2,label:sub('E','F'),lp:[sp*kk,Eb-pn],dy:17}],vl:[{x:0,c:'s4',w:2,dash:'none'},{x:W*kk,c:'s4',label:'W'}],xl:'x (nm)',yl:'Năng lượng electron (eV)',
        extra:(X,Y,b)=>dbl(X(-.07*sp*kk),Y(0),X(-.07*sp*kk),Y(pB))+note(X(-.07*sp*kk)-7,(Y(0)+Y(pB))/2+4,sub('φ','B0'),'var(--head)','end')+dbl(X(1.2*W*kk),Y(Eb),X(1.2*W*kk),Y(pB))+`<line x1="${X(-.1*sp*kk)}" x2="${X(1.3*W*kk)}" y1="${Y(pB)}" y2="${Y(pB)}" style="stroke:var(--mut);stroke-dasharray:3 4"/>`+(Vt>.12?(r=>note(X(1.2*W*kk)+(r?7:-7),(Y(Eb)+Y(pB))/2+4,'rào '+fmt(Vt)+' V','var(--head)',r?'start':'end'))(X(1.2*W*kk)+88<b.L+b.pw):'')});
      rows.push(['W',fmt(W*1e4)+' μm'],['|𝓔| tại mặt tiếp giáp',fmt(E)+' V/cm'],['Hạ rào do lực ảnh Δφ',fmt(sqrt(q*E/(4*PI*e))*1e3)+' mV'],['C′',fmt(e/W)+' F/cm²']);
      msg('#skMsg',`φₘ > φ_s: tiếp xúc chỉnh lưu (Schottky). `+(VR<-.011?'Thuận: rào phía bán dẫn thấp đi, electron tràn sang kim loại.':VR>.011?'Ngược: rào phía bán dẫn cao lên, còn φ_B0 không đổi.':'Kéo điện áp để thấy chỉ có rào bên phải thay đổi.'));
    }else{
      const L=30,ec=x=>pn+(pB-pn)*exp(-x/L),xs=Array.from({length:121},(_,i)=>i*1.5);
      chart(svg,{x:[-60,180],y:[pn-M.Eg-.25,.75],shade:[[-60,0,'s4']],series:[{d:[[-60,0],[180,0]],c:'s3',w:2.4,label:sub('E','F'),lp:[180,0],dy:16},{d:xs.map(x=>[x,ec(x)]),c:'s1',w:2.8,label:sub('E','c'),lp:[180,pn],dy:-8},{d:xs.map(x=>[x,ec(x)-M.Eg]),c:'s2',w:2.8,label:sub('E','v'),lp:[180,pn-M.Eg],dy:-8}],vl:[{x:0,c:'s4',w:2,dash:'none'}],xl:'x (nm), vẽ định tính',yl:'Năng lượng electron (eV)'});
      msg('#skMsg','φₘ ≤ φ_s: không có rào. Electron tích tụ ở mặt bán dẫn, tiếp xúc Ohm lý tưởng. Điện áp rơi trên khối bán dẫn, không rơi ở mối nối.');
    }
    outBox($('#skOut'),rows);
  }
  seg('#skS',v=>{mat=v;draw()});se.addEventListener('change',draw);watch(['#skN','#skV'],draw);keep(observe([svg],draw));return {draw};
};
D['d-sp']=()=>{
  const svg=$('#spP');
  function draw(){
    const p=val('#spB'),T=val('#spT'),J=val('#spJ'),Vt=vt(T),a=114*T*T*exp(-p/Vt),b=3.66e-11*(niT('Si',T)/MT.Si.ni)**2,V=(j,s)=>Vt*log(j/s+1),mk=s=>{const d=[];for(let j=0;j<=32;j+=.2)d.push([V(j,s),j]);return d};
    $('#spBo').textContent=p.toFixed(2)+' V';$('#spTo').textContent=T+' K';$('#spJo').textContent=J+' A/cm²';
    const va=V(J,a),vb=V(J,b);
    chart(svg,{x:[0,.95],y:[0,32],series:[{d:[[0,0],...mk(b)],c:'s2',w:2.8,label:'pn',lp:[V(29,b),29],la:'start',dy:4},{d:[[0,0],...mk(a)],c:'s1',w:2.8,label:'Schottky',lp:[V(29,a),29],la:'end',dy:4}],hl:[{y:J,c:'s4'}],pts:[{x:va,y:J},{x:vb,y:J}],xl:'Điện áp thuận (V)',yl:'J (A/cm²)',extra:(X,Y)=>dbl(X(va)+8,Y(J)+14,X(vb)-8,Y(J)+14)+(abs(vb-va)>.12?note((X(va)+X(vb))/2,Y(J)+31,fmt(vb-va)+' V','var(--head)','middle'):'')});
    outBox($('#spOut'),[['J_sT (Schottky)',fmt(a)+' A/cm²'],['J_s (pn)',fmt(b)+' A/cm²'],['V Schottky',fmt(va)+' V',1],['V pn',fmt(vb)+' V',1],['Tỉ số dòng bão hòa',fmt(a/b)+' lần'],['Tổn hao dẫn bớt được',fmt((1-va/vb)*100)+' %']]);
  }
  watch(['#spB','#spT','#spJ'],draw);keep(observe([svg],draw));return {draw};
};
D['d-rc']=()=>{
  const svg=$('#rcP'),Vt=vt(),e=11.7*8.85e-12,mt=.26*m0,E00=N=>hbar/2*sqrt(N*1e6/(e*mt)),Rc=(p,N)=>{const u=E00(N),E0=u/Math.tanh(u/Vt);return Vt/(114*9e4)*exp(p/E0)};
  function draw(){
    const p=val('#rcB'),N=10**val('#rcN'),mk=p=>{const d=[];for(let x=16;x<=20.701;x+=.05)d.push([10**x,Rc(p,10**x)]);return d};
    $('#rcBo').textContent=p.toFixed(2)+' V';$('#rcNo').textContent=cm3(N);
    chart(svg,{x:[1e16,5e20],y:[1e-9,1e7],xlog:1,ylog:1,series:[...[.4,.85].filter(v=>abs(v-p)>.03).map(v=>({d:mk(v),c:'s4',label:v+' V',lp:[1.5e16,Rc(v,1.5e16)],la:'start',dy:-6})),{d:mk(p),c:'s1',w:2.8,label:p.toFixed(2)+' V',lp:[1.5e16,Rc(p,1.5e16)],la:'start',dy:-6}],shade:[[1e19,5e20]],hl:[{y:1e-6,c:'s3'}],pts:[{x:N,y:Rc(p,N)}],xl:sub('N','d',' (cm⁻³)'),yl:sub('R','c',' (Ω·cm²)'),extra:(X,Y,b)=>note(X(1.3e19),b.T+16,'xuyên hầm','var(--grn)')+note(X(1.4e16),Y(1e-6)+16,'mức tốt cho linh kiện','var(--f)')});
    const r=Rc(p,N),u=E00(N)/Vt;
    outBox($('#rcOut'),[['R_c',fmt(r)+' Ω·cm²',1],['Tiếp xúc 1 μm × 1 μm',fmt(r/1e-8)+' Ω'],['Bề dày rào W',fmt(sqrt(2*e*p/(q*N*1e6))*1e9)+' nm',1],['E_oo / kT',fmt(u)],['Cơ chế chính',u<.5?'phát xạ nhiệt':u<3?'nhiệt + xuyên hầm':'xuyên hầm']]);
  }
  watch(['#rcB','#rcN'],draw);keep(observe([svg],draw));return {draw};
};

/* ---------- Ch10: dị thể ---------- */
const SC=[['Ge','Ge',4.13,.66,16,1.04e19,6e18],['Si','Si',4.01,1.12,11.7,2.8e19,1.04e19],['GaAs','GaAs',4.07,1.42,13.1,4.7e17,7e18],['AlGaAs','Al₀.₃Ga₀.₇As',3.74,1.8,12,6.5e17,1.1e19],['AlAs','AlAs',3.5,2.16,10.1,1.5e19,1.7e19],['InP','InP',4.38,1.34,12.5,5.7e17,1.1e19],['InAs','InAs',4.9,.354,15.2,8.7e16,6.6e18],['GaSb','GaSb',4.06,.73,15.7,2.1e17,1.8e19]];
D['d-het']=()=>{
  let after=0;const svg=$('#heP'),A=$('#heA'),B=$('#heB'),op=s=>SC.map(m=>`<option value="${m[0]}"${m[0]===s?' selected':''}>${m[1]}: χ = ${m[2]} V, vùng cấm ${m[3]} eV</option>`).join('');
  A.innerHTML=op('Ge');B.innerHTML=op('GaAs');
  function draw(){
    const a=SC.find(m=>m[0]===A.value),b=SC.find(m=>m[0]===B.value),N=1e16,Vt=vt(),dEc=a[2]-b[2],dEv=(b[3]-a[3])-dEc;
    const cA=-a[2],vA=cA-a[3],cB=-b[2],vB=cB-b[3];
    const ty=vA>cB||vB>cA?'Đứt gãy (broken gap)':(cA>=cB&&vA<=vB)||(cB>=cA&&vB<=vA)?'Bao trùm (straddling)':'So le (staggered)';
    const pn=Vt*log(a[5]/N),pp=Vt*log(b[6]/N),Vb=b[2]+b[3]-pp-a[2]-pn,rows=[['ΔE_c = e(χ₁ − χ₂)',fmt(dEc)+' eV',1],['ΔE_v = ΔE_g − ΔE_c',fmt(dEv)+' eV',1],['ΔE_g',fmt(b[3]-a[3])+' eV'],['Kiểu xếp dải',ty,1]];
    if(!after){
      chart(svg,{x:[0,2],y:[min(vA,vB)-.45,max(cA,cB)+.45],shade:[[.12,.88,'s4'],[1.12,1.88,'s4']],series:[{d:[[.12,cA],[.88,cA]],c:'s1',w:3,label:sub('E','c'),lp:[.14,cA],la:'start'},{d:[[.12,vA],[.88,vA]],c:'s2',w:3,label:sub('E','v'),lp:[.14,vA],la:'start',dy:17},{d:[[1.12,cB],[1.88,cB]],c:'s1',w:3,label:sub('E','c'),lp:[1.86,cB]},{d:[[1.12,vB],[1.88,vB]],c:'s2',w:3,label:sub('E','v'),lp:[1.86,vB],dy:17}],xl:a[1]+' (trái)  |  '+b[1]+' (phải)',yl:'E so với chân không (eV)',xf:()=>'',
        extra:(X,Y,z)=>`<line x1="${X(.88)}" x2="${X(1.12)}" y1="${Y(cA)}" y2="${Y(cA)}" style="stroke:var(--mut);stroke-dasharray:3 4"/><line x1="${X(.88)}" x2="${X(1.12)}" y1="${Y(vA)}" y2="${Y(vA)}" style="stroke:var(--mut);stroke-dasharray:3 4"/>`+dbl(X(1),Y(cA),X(1),Y(cB))+dbl(X(1),Y(vA),X(1),Y(vB))+note(X(.5),(Y(cA)+Y(vA))/2+4,fmt(a[3])+' eV','var(--mut)','middle')+note(X(1.5),(Y(cB)+Y(vB))/2+4,fmt(b[3])+' eV','var(--mut)','middle')});
      msg('#heMsg',ty.startsWith('Bao')?`Vùng cấm hẹp nằm gọn trong vùng cấm rộng: cả electron lẫn lỗ trống đều muốn ở trong ${a[3]<b[3]?a[1]:b[1]}.`:ty.startsWith('So')?'Electron và lỗ trống muốn ở hai bên khác nhau: tốt để tách hạt, kém để phát sáng.':'Dải dẫn bên này thấp hơn cả dải hóa trị bên kia: electron tự chảy sang mà không cần kích thích.');
    }else if(Vb<.05){
      chart(svg,{x:[0,2],y:[-2.5,1],series:[{d:[[0,0],[2,0]],c:'s3'}],xl:'',yl:'E (eV)',xf:()=>''});msg('#heMsg','Với hai vật liệu này, công thoát phía p không lớn hơn phía n nên không có vùng nghèo kiểu nP. Hãy thử đổi vị trí hai bên.',1);
    }else{
      const e1=a[4]*e0,e2=b[4]*e0,xn=sqrt(2*e1*e2*N*Vb/(q*N*(e1*N+e2*N))),xp=xn,V1=q*N*xn*xn/(2*e1),V2=Vb-V1,k=1e4,w=1.5*xn,L=x=>x<=-xn?pn:pn+q*N/(2*e1)*(x+xn)**2,R=x=>x>=xp?pn+Vb+dEc:pn+V1+dEc+V2-q*N/(2*e2)*(xp-x)**2;
      const xl=Array.from({length:101},(_,i)=>-w+w*i/100),xr=Array.from({length:101},(_,i)=>w*i/100),ys=[pn,pn-a[3],pn+Vb+dEc,pn+Vb+dEc-b[3],L(0),R(0),L(0)-a[3],R(0)-b[3]];
      chart(svg,{x:[-w*k,w*k],y:[min(...ys)-.25,max(...ys)+.3],series:[{d:xl.map(x=>[x*k,L(x)]),c:'s1',w:2.8,label:sub('E','c'),lp:[-w*k,pn],la:'start'},{d:xl.map(x=>[x*k,L(x)-a[3]]),c:'s2',w:2.8,label:sub('E','v'),lp:[-w*k,pn-a[3]],la:'start',dy:17},{d:xr.map(x=>[x*k,R(x)]),c:'s1',w:2.8,label:sub('E','c'),lp:[w*k,R(w)]},{d:xr.map(x=>[x*k,R(x)-b[3]]),c:'s2',w:2.8,label:sub('E','v'),lp:[w*k,R(w)-b[3]],dy:17},{d:[[-w*k,0],[w*k,0]],c:'s3',w:2,label:sub('E','F'),lp:[-w*.42*k,0],dy:-6}],vl:[{x:-xn*k,c:'s4',w:1},{x:xp*k,c:'s4',w:1}],xl:'x (μm): n-'+a[1]+'  |  P-'+b[1],yl:'E − '+sub('E','F',' (eV)'),
        extra:(X,Y)=>`<line x1="${X(0)}" x2="${X(0)}" y1="${Y(L(0))}" y2="${Y(R(0))}" style="stroke:var(--e);stroke-width:2.8"/><line x1="${X(0)}" x2="${X(0)}" y1="${Y(L(0)-a[3])}" y2="${Y(R(0)-b[3])}" style="stroke:var(--h);stroke-width:2.8"/>`});
      rows.push(['V_bi = φ_sP − φ_sn',fmt(Vb)+' V',1],['xₙ = x_P',fmt(xn*k)+' μm']);
      const be=Vb+dEc,bh=Vb-dEv;
      rows.push(['Rào cho electron',fmt(max(0,be))+' eV'],['Rào cho lỗ trống',fmt(max(0,bh))+' eV']);
      msg('#heMsg',`Rào cho electron và lỗ trống không bằng nhau: ${be>bh?'lỗ trống dễ qua hơn, dòng chủ yếu do lỗ trống.':'electron dễ qua hơn, dòng chủ yếu do electron.'}`);
    }
    outBox($('#heOut'),rows);
  }
  seg('#heS',v=>{after=+v;draw()});A.addEventListener('change',draw);B.addEventListener('change',draw);keep(observe([svg],draw));return {draw};
};
return D;
};
