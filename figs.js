/* Hình minh họa tĩnh. Mỗi hình = một hoặc nhiều khung SVG nhỏ, tự xuống dòng trên điện thoại.
   Dùng: <figure data-fig="tên"></figure> trong index.html.
   Màu: e = electron (xanh), h = lỗ trống (đỏ), f = mức Fermi / ánh sáng (cam), g = cho phép, p = tạp chất. */
{
const C={e:'var(--e)',h:'var(--h)',f:'var(--f)',m:'var(--mut)',k:'var(--head)',g:'var(--grn)',p:'var(--pur)',l:'var(--line2)',s:'var(--sub)',s2:'var(--sub2)',bg:'var(--bg)'};
const c=x=>C[x]||x, n1=v=>+(+v).toFixed(1), esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* chữ: "E_c", "E_{Fi}", "N_d^+" → chỉ số dưới / trên */
function lbl(s){
  let out='',dy=0;
  for(const p of String(s).split(/([_^](?:\{[^}]*\}|.))/)){
    if(!p)continue;
    if(/^[_^]/.test(p)&&p.length>1){const t=p[1]==='{'?p.slice(2,-1):p.slice(1),to=p[0]==='_'?3.5:-5;out+=`<tspan dy="${to-dy}" font-size=".74em">${esc(t)}</tspan>`;dy=to}
    else{out+=dy?`<tspan dy="${-dy}">${esc(p)}</tspan>`:esc(p);dy=0}
  }
  return out;
}
const T=(x,y,s,o={})=>`<text x="${n1(x)}" y="${n1(y)}" text-anchor="${o.a||'start'}" fill="${c(o.c||'m')}" font-size="${o.z||13}" font-weight="${o.b?700:600}"${o.r?` transform="rotate(${o.r} ${x} ${y})"`:''}>${lbl(s)}</text>`;
const M=(x,y,s,o={})=>T(x,y,s,{...o,a:'middle'}), E=(x,y,s,o={})=>T(x,y,s,{...o,a:'end'});
const L=(x1,y1,x2,y2,k='k',w=1.6,d='')=>`<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${c(k)}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:''} stroke-linecap="round"/>`;
const P=(d,k='k',w=2,o={})=>`<path d="${d}" fill="${o.fill?c(o.fill):'none'}" fill-opacity="${o.fo??1}" stroke="${k?c(k):'none'}" stroke-width="${w}"${o.d?` stroke-dasharray="${o.d}"`:''} stroke-linejoin="round" stroke-linecap="round"/>`;
const R=(x,y,w,h,k='s2',o=1,st='',rx=0)=>`<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${rx}" fill="${c(k)}" fill-opacity="${o}"${st?` stroke="${c(st)}" stroke-width="1.3"`:''}/>`;
const el=(x,y,r=4)=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${C.e}"/>`;
const ho=(x,y,r=4)=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${C.bg}" stroke="${C.h}" stroke-width="1.8"/>`;
const at=(x,y,r=6,k='l')=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${c(k)}"/>`;
const ion=(x,y,s,r=7.5)=>{const k=s==='+'?'h':'e',a=r*.5;return `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${C.bg}" stroke="${C.m}" stroke-width="1.2"/>`+L(x-a,y,x+a,y,k,1.8)+(s==='+'?L(x,y-a,x,y+a,k,1.8):'')};
function A(x1,y1,x2,y2,k='k',w=1.8,d=''){
  const a=Math.atan2(y2-y1,x2-x1),s=5+w*1.4,bx=x2-s*Math.cos(a),by=y2-s*Math.sin(a),q=s*.48;
  return L(x1,y1,bx,by,k,w,d)+`<path d="M${n1(x2)} ${n1(y2)}L${n1(bx-q*Math.sin(a))} ${n1(by+q*Math.cos(a))}L${n1(bx+q*Math.sin(a))} ${n1(by-q*Math.cos(a))}Z" fill="${c(k)}"/>`;
}
const AA=(x1,y1,x2,y2,k='k',w=1.4)=>{const mx=(x1+x2)/2,my=(y1+y2)/2;return A(mx,my,x1,y1,k,w)+A(mx,my,x2,y2,k,w)};
const fx=(f,a,b,n=60)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?'L':'M')+n1(x)+' '+n1(f(x))}return d};
const area=(f,a,b,y,k,o=.12)=>P(fx(f,a,b)+`L${n1(b)} ${y}L${n1(a)} ${y}Z`,'',0,{fill:k,fo:o});
function wave(x1,y1,x2,y2,k='f',w=1.9){
  const D=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1),e=D-11;let d='';
  for(let i=0;i<=60;i++){const u=e*i/60,v=4.2*Math.sin(u*.62);d+=(i?'L':'M')+n1(x1+u*Math.cos(a)-v*Math.sin(a))+' '+n1(y1+u*Math.sin(a)+v*Math.cos(a))}
  return P(d,k,w)+A(x1+(e-1)*Math.cos(a),y1+(e-1)*Math.sin(a),x2,y2,k,w);
}
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const s01=u=>u<=0?0:u>=1?1:u<.5?2*u*u:1-2*(1-u)*(1-u);
const btw=(f,g,a,b,k,o)=>P(fx(f,a,b)+fx(x=>g(a+b-x),a,b).replace(/([ML])([\d.-]+)/g,(m,c,x)=>'L'+n1(a+b-x))+'Z','',0,{fill:k,fo:o});
const axes=(x0,y0,x1,y1,xl,yl)=>A(x0,y0,x1,y0,'m',1.3)+A(x0,y0,x0,y1,'m',1.3)+E(x1,y0+16,xl)+T(x0+7,y1+9,yl);

/* giản đồ dải: ec(x), ev(x) là hàm tọa độ y */
function bd(o){
  const {a,b,ec,ev,top,bot}=o;
  return area(ec,a,b,top,'e')+area(ev,a,b,bot,'h')+P(fx(ec,a,b),'e',2.4)+P(fx(ev,a,b),'h',2.4);
}
const flat=y=>()=>y;
const res=(x,y,w)=>{let d=`M${x} ${y}h${w*.18}`;const u=w*.64/6;for(let i=0;i<6;i++)d+=`l${n1(u/2)} ${i%2?9:-9}l${n1(u/2)} ${i%2?-9:9}`;return P(d+`h${w*.18}`,'k',1.8)};
const cap=(x,y,w)=>L(x,y,x+w/2-4,y,'k',1.8)+L(x+w/2-4,y-11,x+w/2-4,y+11,'k',2.2)+L(x+w/2+4,y-11,x+w/2+4,y+11,'k',2.2)+L(x+w/2+4,y,x+w,y,'k',1.8);

const F={}; /* tên → {w: bề rộng tối thiểu của khung, p: [[tên khung, W, H, svg]], t: chú thích} */

/* ================= Chương 1 ================= */
F.solids=()=>{
  const r=rng(11);let a='',b='',d='';
  for(let i=0;i<9;i++)for(let j=0;j<6;j++)a+=at(20+i*24+(r()-.5)*17,18+j*22+(r()-.5)*15,5);
  const S=[[55,40,.35],[165,30,-.25],[120,125,.75]];
  const near=(x,y)=>S.map(s=>Math.hypot(x-s[0],y-s[1])).map((v,i)=>[v,i]).sort((p,q)=>p[0]-q[0]);
  S.forEach(([cx,cy,t],k)=>{for(let i=-9;i<10;i++)for(let j=-9;j<10;j++){const x=cx+19*(i*Math.cos(t)-j*Math.sin(t)),y=cy+19*(i*Math.sin(t)+j*Math.cos(t));if(x<9||x>217||y<9||y>137)continue;const q=near(x,y);if(q[0][1]===k&&q[1][0]-q[0][0]>9)b+=at(x,y,5,['l','m','l'][k])}});
  /* biên hạt = trung trực giữa hai tâm */
  const bis=(p,q,w)=>{let dd='',on=false;const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,ux=-(q[1]-p[1]),uy=q[0]-p[0],l=Math.hypot(ux,uy);for(let t=-200;t<=200;t+=2){const x=mx+ux/l*t,y=my+uy/l*t,ok=x>2&&x<224&&y>2&&y<144&&Math.hypot(x-w[0],y-w[1])>=Math.hypot(x-p[0],y-p[1])-1;if(ok)dd+=(on?'L':'M')+n1(x)+' '+n1(y);on=ok}return P(dd,'h',2)};
  b+=bis(S[0],S[1],S[2])+bis(S[1],S[2],S[0])+bis(S[0],S[2],S[1]);
  for(let i=0;i<9;i++)for(let j=0;j<6;j++){const x=20+i*24,y=18+j*22;if(i<8)d+=L(x,y,x+24,y,'l',1);if(j<5)d+=L(x,y,x,y+22,'l',1);d+=at(x,y,5,'e')}
  return {w:165,p:[['Vô định hình',226,146,a],['Đa tinh thể',226,146,b],['Đơn tinh thể',226,146,d]],t:'Trật tự chỉ vài Å → trật tự trong từng hạt (đường đỏ là biên hạt) → trật tự toàn khối. Linh kiện cần loại thứ ba.'};
};
F.miller=()=>{
  const s=92,Q=(x,y,z)=>[84+y*s*.92-x*s*.42,122-z*s+x*s*.34],pt=p=>Q(...p).map(n1).join(' ');
  const cube=()=>{let o='';for(const[a,b,h]of[[[0,0,0],[1,0,0],1],[[0,0,0],[0,1,0],1],[[0,0,0],[0,0,1],1],[[1,0,0],[1,1,0]],[[1,1,0],[0,1,0]],[[1,0,0],[1,0,1]],[[1,1,0],[1,1,1]],[[0,1,0],[0,1,1]],[[0,0,1],[1,0,1]],[[1,0,1],[1,1,1]],[[1,1,1],[0,1,1]],[[0,1,1],[0,0,1]]]){const p=Q(...a),q=Q(...b);o+=L(...p,...q,h?'l':'m',h?1.2:1.6,h?'4 4':'')}const X=Q(1.32,0,0),Y=Q(0,1.24,0),Z=Q(0,0,1.22);return o+A(...Q(1,0,0),...X,'m',1.2)+A(...Q(0,1,0),...Y,'m',1.2)+A(...Q(0,0,1),...Z,'m',1.2)+E(X[0]-3,X[1]+4,'x')+T(Y[0]+2,Y[1]+5,'y')+T(Z[0]+7,Z[1]+7,'z')};
  const pl=v=>P('M'+v.map(pt).join('L')+'Z','f',2,{fill:'f',fo:.28});
  return {w:165,p:[['(100)',210,178,cube()+pl([[1,0,0],[1,1,0],[1,1,1],[1,0,1]])],['(110)',210,178,cube()+pl([[1,0,0],[0,1,0],[0,1,1],[1,0,1]])],['(111)',210,178,cube()+pl([[1,0,0],[0,1,0],[0,0,1]])]],t:'(100) chỉ cắt trục x; (110) cắt x và y, song song z; (111) cắt cả ba trục tại a.'};
};
F.defects=()=>{
  const g=(skip,extra='')=>{let o='';for(let i=0;i<5;i++)for(let j=0;j<4;j++){if(skip&&skip[0]===i&&skip[1]===j)continue;o+=at(22+i*31,20+j*30,7)}return o+extra};
  let dl='';for(let j=0;j<4;j++){const m=j<2?6:5;for(let i=0;i<m;i++){const x=m===6?16+i*(136/5)+0:22+i*31;dl+=at(x,20+j*30,6.5,m===6&&i===3&&0?'h':'l')}}
  return {w:128,p:[['Nút trống',168,132,g([2,1],`<circle cx="84" cy="50" r="8" fill="none" stroke="${C.h}" stroke-width="1.8" stroke-dasharray="3 3"/>`)],['Xen kẽ',168,132,g(null,at(68.5,65,6,'p'))],['Thay thế (pha tạp)',168,132,g([2,1],at(84,50,8,'p'))],['Lệch mạng',168,132,dl+L(100,8,100,58,'h',1.6,'4 4')+L(90,58,110,58,'h',2)]],t:'Ba khuyết tật điểm và một khuyết tật đường. Pha tạp chính là khuyết tật thay thế có chủ đích.'};
};
F.cz=()=>{
  let a=P('M70 120V205Q70 225 90 225H210Q230 225 230 205V120','k',3)+P('M74 158H226V204Q226 221 209 221H91Q74 221 74 204Z','',0,{fill:'f',fo:.35})
   +R(146,6,8,38,'m')+P('M147 44H153L186 78V158H114V78Z','m',1.6,{fill:'l',fo:.8})+P('M126 86V150','bg',3)
   +A(172,40,172,12,'k',2)+T(180,28,'kéo lên')+P('M128 20a22 7 0 0 0 44 0','k',1.6)+E(122,24,'quay')
   +E(108,72,'mầm tinh thể')+L(112,68,146,50,'m',1.1)+T(194,88,'thỏi đơn')+T(194,103,'tinh thể')+M(150,196,'Si nóng chảy',{c:'k'});
  for(let i=0;i<4;i++)a+=at(54,136+i*22,5,'h')+at(246,136+i*22,5,'h');
  a+=M(268,214,'lò nung',{r:-90});
  let b=R(16,48,96,44,'l',.8,'m',4)+M(64,38,'thỏi');for(let i=1;i<5;i++)b+=L(16+i*19,42,16+i*19,98,'h',1.4,'4 3');
  b+=M(64,114,'cưa lát')+A(120,70,146,70)+P('M176 96A34 34 0 1 1 214 96Z','m',1.6,{fill:'l',fo:.8})+M(195,28,'wafer')+M(195,114,'mài, đánh bóng')+A(238,70,262,70);
  b+=`<circle cx="298" cy="70" r="32" fill="${C.s2}" stroke="${C.m}" stroke-width="1.6"/>`;for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(i*i+j*j<7)b+=R(293.5+i*11,65.5+j*11,9,9,'e',.55);
  b+=M(298,28,'chip')+M(298,114,'quang khắc');
  return {w:260,p:[['Kéo tinh thể Czochralski',300,236,a],['Từ thỏi tới wafer',340,132,b]],t:'Mầm chạm vào silic lỏng rồi vừa quay vừa kéo lên: nguyên tử lỏng xếp tiếp theo đúng hướng của mầm.'};
};

/* ================= Chương 2 ================= */
F.photo=()=>{
  let a=R(20,128,300,50,'l',.7)+M(170,170,'kim loại, công thoát Φ',{c:'k'});for(let i=0;i<8;i++)a+=el(40+i*37,144,4);
  a+=wave(40,24,128,122)+wave(80,14,168,122)+T(34,56,'hν',{c:'f',z:15})+A(178,122,262,34,'e',2.2)+el(178,122,5)+el(262,34,5)+T(204,28,'e^−',{c:'e',z:15})+T(236,84,'T = hν − Φ',{c:'k'});
  const x0=40,y0=126;
  let b=axes(x0,y0,326,16,'ν','T_{max}')+L(112,y0,268,28,'e',2.6)+L(112,y0,x0,y0+45,'e',1.6,'5 4')+M(116,y0+18,'ν_0',{c:'k'})+T(x0+6,y0+50,'−Φ',{c:'k'})+T(206,96,'độ dốc = h',{c:'e'})+M(76,y0-8,'không có e^−',{z:12});
  return {w:260,p:[['Một photon bứt một electron',340,188,a],['Động năng tăng tuyến tính theo tần số',340,188,b]],t:'Dưới ngưỡng ν₀ thì sáng mạnh đến đâu cũng không có electron: năng lượng tới theo từng gói hν.'};
};
F.barrier=()=>{
  const y=100;
  let a=R(170,40,150,110,'l',.55)+P('M20 150H170V40H320','k',2)+T(230,34,'V_0',{c:'k'})+L(20,y,320,y,'f',1.4,'6 4')+T(24,y-34,'E',{c:'f'})+P(fx(x=>y-24*Math.cos((x-170)/11.5+.7),20,170,160),'e',2.4)+P(fx(x=>y-24*Math.cos(.7)*Math.exp(-(x-170)/30),170,320),'e',2.4)+T(214,138,'ψ ∝ e^{−k₂x}',{c:'e'})+M(95,172,'vùng I: phản xạ')+M(245,172,'vùng II: E < V_0');
  let b=R(140,40,60,110,'l',.55)+P('M20 150H140V40H200V150H320','k',2)+L(20,y,320,y,'f',1.4,'6 4')+M(170,34,'V_0',{c:'k'})+P(fx(x=>y-26*Math.cos((x-140)/11.5+.5),20,140,140),'e',2.4)+P(fx(x=>y-22.8*Math.exp(-(x-140)/52),140,200),'e',2.4)+P(fx(x=>y-7.2*Math.cos((x-200)/11.5),200,320,120),'e',2.4)+AA(140,162,200,162,'m')+M(170,178,'a')+M(80,172,'tới')+M(262,172,'truyền qua');
  return {w:260,p:[['Bậc thế: ψ xâm nhập rồi tắt dần',340,184,a],['Rào mỏng: ψ còn sót lại ở phía sau',340,184,b]],t:'ψ không về 0 ngay ở mặt rào. Nếu rào đủ mỏng, phần ψ còn lại ở phía bên kia chính là xác suất xuyên hầm.'};
};
F.hlevels=()=>{
  const Y=e=>196+e*-0-(13.6+e)*12.2,v=[[1,-13.6],[2,-3.4],[3,-1.51],[4,-.85]];
  let a=L(60,Y(0),250,Y(0),'m',1.2,'4 4')+T(256,Y(0)+1,'0 (tự do)',{z:12});
  v.forEach(([n,e])=>{a+=L(60,Y(e),250,Y(e),'e',n===1?3:2);if(n<4)a+=E(54,Y(e)+4,'n = '+n,{c:'k'})+T(256,Y(e)+(n===3?9:5),e+' eV',{z:12})});
  a+=A(120,Y(-3.4),120,Y(-13.6)+-3,'f',2)+T(128,130,'phát hν',{c:'f'})+A(196,Y(-13.6),196,Y(0)+2,'h',2)+T(204,150,'ion hóa',{c:'h'})+T(204,165,'13.6 eV',{c:'h'});
  let b='';const cx=170,cy=104;[[26,2],[54,8],[88,4]].forEach(([r,n],k)=>{b+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${k===2?C.e:C.l}" stroke-width="${k===2?2:1.4}"/>`;for(let i=0;i<n;i++){const t=2*Math.PI*i/n+(k===2?.785:.2);b+=k===2?el(cx+r*Math.cos(t),cy+r*Math.sin(t),5.5):at(cx+r*Math.cos(t),cy+r*Math.sin(t),4,'m')}});
  b+=at(cx,cy,11,'h')+M(cx,cy+4,'+14',{c:'bg',z:11})+T(266,40,'3s^2 3p^2',{c:'e'})+T(266,56,'4 e^− hóa trị',{z:12})+E(76,104,'n = 1: 2',{z:12})+E(76,120,'n = 2: 8',{z:12});
  return {w:260,p:[['Mức năng lượng của hydro',340,210,a],['Vỏ electron của Si',340,210,b]],t:'Bốn electron lớp ngoài của Si quyết định cả liên kết tinh thể lẫn tính dẫn điện.'};
};

/* ================= Chương 3 ================= */
F.bandform=()=>{
  let a='';const col=(x,w,n,y0,s,k)=>{let o='';for(let i=0;i<n;i++)o+=L(x,y0+(n>1?(i/(n-1)-.5)*s:0),x+w,y0+(n>1?(i/(n-1)-.5)*s:0),k,n>6?1.5:2.4);return o};
  a+=col(24,60,1,56,0,'e')+col(24,60,1,140,0,'h')+col(130,60,2,56,16,'e')+col(130,60,2,140,12,'h')+R(236,34,76,44,'e',.13)+R(236,122,76,36,'h',.13)+col(236,76,11,56,44,'e')+col(236,76,9,140,36,'h');
  a+=M(54,190,'1 nguyên tử')+M(160,190,'2 nguyên tử')+M(274,190,'N nguyên tử')+M(274,104,'dải cấm',{c:'k'})+A(92,100,120,100,'m')+A(198,100,226,100,'m');
  const x0=36;let b=axes(x0,176,330,14,'khoảng cách r','E');
  b+=P('M306 62Q240 56 200 46T92 18V78Q132 82 165 97H208Q250 68 306 62Z','e',1.8,{fill:'e',fo:.16})+P('M306 132Q240 138 200 148T92 170V116Q132 112 165 97H208Q250 126 306 132Z','h',1.8,{fill:'h',fo:.16});
  b+=L(92,16,92,176,'k',1.4,'4 4')+M(92,190,'r_0 (Si)',{c:'k'})+AA(80,76,80,115,'k')+E(76,100,'E_g',{c:'k'})+E(330,50,'3p: 6N chỗ',{c:'e',z:12})+E(330,152,'3s: 2N chỗ',{c:'h',z:12})+T(99,54,'4N trống',{c:'e',z:12})+T(99,146,'4N đầy',{c:'h',z:12});
  return {w:260,p:[['Mức tách ra thành dải',340,200,a],['Si: 3s và 3p nhập lại rồi tách đôi',340,200,b]],t:'Pauli buộc N mức trùng nhau phải tách ra, sít tới mức coi như liên tục. Ở Si, khi các nguyên tử lại gần, 3s và 3p trộn vào nhau rồi tách thành hai dải, mỗi dải 4N chỗ: dải dưới vừa đủ cho 4N electron hóa trị.'};
};
F.bandtypes=()=>{
  const fr=(cy,ch,vy,vh,s)=>R(22,cy,126,ch,'e',.12,'e')+R(22,vy,126,vh,'h',.28,'h')+s;
  return {w:128,p:[
    ['Cách điện',170,190,fr(16,40,138,40,M(85,40,'dải dẫn: trống',{c:'e',z:12})+M(85,163,'đầy',{c:'h',z:12})+AA(85,60,85,135,'m')+T(92,102,'3.5–6 eV',{z:12}))],
    ['Bán dẫn',170,190,fr(16,58,112,66,M(85,38,'gần như trống',{c:'e',z:12})+el(50,64)+el(110,64)+ho(50,122)+ho(110,122)+M(85,156,'gần đầy',{c:'h',z:12})+AA(85,78,85,109,'m')+T(92,98,'≈ 1 eV',{z:12}))],
    ['Kim loại: đầy một phần',170,190,R(22,16,126,70,'e',.12,'e')+R(22,52,126,34,'e',.45)+M(85,40,'còn chỗ trống',{c:'e',z:12})+L(16,52,154,52,'f',2,'6 4')+R(22,120,126,58,'h',.28,'h')+M(85,153,'đầy',{c:'h',z:12})],
    ['Kim loại: chồng lấn',170,190,R(22,20,126,88,'e',.14,'e')+R(22,80,126,92,'h',.26,'h')+L(16,94,154,94,'f',2,'6 4')+M(85,52,'dải dẫn',{c:'e',z:12})+M(85,146,'dải hóa trị',{c:'h',z:12})]],
  t:'Dẫn điện cần electron và chỗ trống ở ngay cạnh nhau. Bán dẫn chỉ có được điều đó nhờ nhiệt hoặc pha tạp.'};
};
F.direct=()=>{
  const ax=A(170,196,170,12,'m',1.2)+T(177,22,'E')+A(24,184,322,184,'m',1.2)+E(322,199,'k')+T(174,199,'0',{z:12});
  const vb=fx(x=>132+(x-170)**2/230,72,268),cb=(m,k)=>fx(x=>66-(x-m)**2/k,m-68,m+68);
  let a=ax+P(vb,'h',2.6)+P(cb(170,110),'e',2.6)+el(170,62,5)+ho(170,137,5)+A(170,70,170,129,'k',1.8)+wave(180,100,262,100)+T(266,104,'hν ≈ E_g',{c:'f'})+T(244,48,'dải dẫn',{c:'e'})+T(24,164,'dải hóa trị',{c:'h'});
  let b=ax+P(vb,'h',2.6)+P(cb(248,150)+'','e',2.6)+P('M136 22Q170 68 204 22','e',1.8,{d:'5 4'})+el(248,62,5)+ho(170,137,5)+A(244,70,176,131,'k',1.8)+P('M182 146Q200 160 216 148T248 146','p',1.8,{})+T(218,136,'phonon (Δk)',{c:'p'})+T(24,164,'dải hóa trị',{c:'h'});
  return {w:260,p:[['Thẳng — GaAs: rơi xuống là phát sáng',340,206,a],['Xiên — Si, Ge: phải có thêm phonon',340,206,b]],t:'Photon gần như không mang động lượng. Khi đáy và đỉnh dải lệch k, electron phải gặp đúng một phonon, nên Si phát quang rất kém.'};
};

/* ================= Chương 4 ================= */
F.gfn=()=>{
  const Ec=76,Ev=146,EF=108,kT=11,base=(s,xl)=>A(22,206,22,8,'m',1.2)+T(28,18,'E')+A(22,206,214,206,'m',1.2)+E(212,221,xl)+L(22,Ec,206,Ec,'e',1.4,'5 4')+L(22,Ev,206,Ev,'h',1.4,'5 4')+T(188,Ec-5,'E_c',{c:'e'})+T(188,Ev+15,'E_v',{c:'h'})+s;
  const gy=(s,sg,k)=>{let d=`M22 ${s}`;for(let i=1;i<=40;i++){const t=62*i/40;d+=`L${n1(22+Math.sqrt(t)*19)} ${n1(s+sg*t)}`}return P(d,k,2.6)};
  let f='';for(let i=0;i<=90;i++){const y=12+190*i/90;f+=(i?'L':'M')+n1(22+150/(1+Math.exp(-(y-EF)/kT*1)))+' '+n1(y)}
  const ny=(s,sg,k,A0)=>{let d=`M22 ${s}`;for(let i=1;i<=50;i++){const t=60*i/50;d+=`L${n1(22+A0*Math.sqrt(t/kT)*Math.exp(-t/kT)*2.33)} ${n1(s+sg*t)}`}return P(d+`L22 ${s+sg*60}Z`,k,2.2,{fill:k,fo:.25})};
  return {w:165,p:[
    ['g(E): số ghế',224,226,base(gy(Ec,-1,'e')+gy(Ev,1,'h'),'g')],
    ['f_F(E): xác suất ngồi'.replace('_F','ꜰ'),224,226,base(P(f,'f',2.6)+L(22,EF,206,EF,'f',1.2,'3 4')+E(206,EF-5,'E_F',{c:'f'})+L(97,196,97,206,'m')+M(97,221,'½',{z:12}),'f')],
    ['n = g · f: số hạt thật',224,226,base(ny(Ec,-1,'e',120)+ny(Ev,1,'h',44)+T(104,44,'diện tích = n_0',{c:'e'})+T(72,174,'diện tích = p_0',{c:'h'}),'n, p')]],
  t:'Nhân hai đồ thị đầu ra đồ thị thứ ba. Ở đây E_F nằm trên giữa dải cấm nên n₀ > p₀: bán dẫn loại n.'.replace('E_F','mức Fermi')};
};
F.dopebond=()=>{
  const X=i=>58+i*76,Y=j=>36+j*62;
  const lat=(ctr,miss)=>{let o='';for(let i=0;i<4;i++)for(let j=0;j<3;j++){if(i<3)for(const s of[-4,4]){const bad=miss&&i===1&&j===1&&s===4;o+=L(X(i)+13,Y(j)+s,X(i+1)-13,Y(j)+s,'l',1.4);if(!bad)o+=el(X(i)+38+s*1.6,Y(j)+s,2.8)}if(j<2)for(const s of[-4,4]){o+=L(X(i)+s,Y(j)+13,X(i)+s,Y(j+1)-13,'l',1.4)+el(X(i)+s,Y(j)+31+s*1.6,2.8)}}
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){const d=i===1&&j===1;o+=`<circle cx="${X(i)}" cy="${Y(j)}" r="13" fill="${d?C.p:C.s2}" stroke="${C.m}" stroke-width="1.2"/>`+M(X(i),Y(j)+4.5,d?ctr:'Si',{c:d?'bg':'k',z:12})}return o};
  return {w:260,p:[
    ['Donor P (nhóm V): thừa một electron',344,196,lat('P')+`<ellipse cx="134" cy="98" rx="33" ry="27" fill="none" stroke="${C.e}" stroke-width="1.4" stroke-dasharray="4 4"/>`+el(158,117,5.5)+A(163,122,192,146,'e',1.8)],
    ['Acceptor B (nhóm III): thiếu một electron',344,196,lat('B',true)+ho(178.4,102,5.5)+P('M216 92Q204 74 190 84','e',1.8)+A(196,81,185,93,'e',1.8)]],
  t:'Electron thứ năm của P chỉ dính lỏng (~45 meV) nên rời đi dễ dàng. Chỗ khuyết cạnh B thì hút electron của liên kết bên cạnh: đó là lỗ trống di chuyển.'};
};
F.dopeband=()=>{
  const b=(s)=>bd({a:20,b:270,ec:flat(48),ev:flat(150),top:12,bot:186})+T(278,53,'E_c',{c:'e'})+T(278,155,'E_v',{c:'h'})+s;
  let d='',a='';for(let i=0;i<5;i++){const x=44+i*48;d+=L(x-12,66,x+12,66,'p',2.4)+T(x-4,82,'+',{c:'h',z:15})+A(x+4,62,x+4,38,'e',1.6)+el(x+4,32,4.2);a+=L(x-12,132,x+12,132,'p',2.4)+T(x-4,126,'−',{c:'e',z:15})+A(x+4,152,x+4,136,'e',1.6)+ho(x+4,162,4.2)}
  return {w:260,p:[['Donor: nhả electron lên dải dẫn',312,198,b(d+T(278,72,'E_d',{c:'p'}))],['Acceptor: lấy electron, để lại lỗ trống',312,198,b(a+T(278,134,'E_a',{c:'p'}))]],t:'Khoảng cách từ mức tạp tới mép dải chỉ ~0.045 eV, so với vùng cấm 1.12 eV. Vì thế ở 300 K gần như mọi tạp đều đã ion hóa.'};
};

/* ================= Chương 5 ================= */
F.fermipos=()=>{
  const p=(ef,ne,nh,s='')=>{let o=bd({a:14,b:134,ec:flat(60),ev:flat(140),top:14,bot:186});const r=rng(5);for(let i=0;i<ne;i++)o+=el(24+r()*100,54-r()*r()*32,3.6);for(let i=0;i<nh;i++)o+=ho(24+r()*100,147+r()*r()*30,3.6);return o+L(14,100,134,100,'m',1.2,'2 5')+T(139,104,'E_{Fi}',{z:12})+s+L(14,ef,134,ef,'f',2.6,'8 5')+T(139,ef+(Math.abs(ef-60)<14?-4:Math.abs(ef-140)<14?12:4),'E_F',{c:'f'})+T(139,ef<60&&ef>36?68:64,'E_c',{c:'e',z:12})+T(139,ef>130?142:144,'E_v',{c:'h',z:12})};
  return {w:128,p:[['Loại n',170,196,p(80,10,1)],['Loại p',170,196,p(120,1,10)],['n suy biến',170,196,p(42,0,0,R(14,42,120,18,'e',.45))],['p suy biến',170,196,p(162,0,0,R(14,140,120,22,'h',.4))]],t:'Pha tạp càng mạnh, mức Fermi càng gần mép dải. Khi nó chui hẳn vào dải thì bán dẫn suy biến và Boltzmann hết đúng.'};
};
F.tregimes=()=>{
  const p=(don,th,s)=>{let o=bd({a:14,b:174,ec:flat(52),ev:flat(130),top:12,bot:166});for(let i=0;i<5;i++){const x=32+i*31;o+=L(x-9,66,x+9,66,'p',2.2);if(i<don)o+=el(x,40-(i%2)*10,4)+T(x-4,81,'+',{c:'h',z:14});else o+=el(x,66,4)}for(let i=0;i<th;i++)o+=el(24+i*16+4,22+(i%3)*7,3.4)+ho(24+i*16+4,142+(i%3)*7,3.4);return o+T(180,57,'E_c',{c:'e'})+T(180,70,'E_d',{c:'p',z:12})+T(180,135,'E_v',{c:'h'})+s};
  return {w:165,p:[['T thấp: đóng băng',214,172,p(1,0,'')],['T vừa: ngoại lai, n₀ ≈ N_d'.replace('N_d','Nd'),214,172,p(5,0,'')],['T cao: thuần, nᵢ > Nd',214,172,p(5,9,'')]],t:'T thấp: electron còn kẹt ở donor. T vừa: donor nhả hết, n₀ phẳng, đây là vùng làm việc của linh kiện. T cao: cặp sinh nhiệt áp đảo.'};
};
F.falign=()=>{
  const lad=(x,yF,n0,n1)=>{let o='';for(let i=n0;i<=n1;i++){const y=30+i*11;o+=L(x,y,x+84,y,y>=yF?'e':'l',1.6);if(y>=yF)for(let k=0;k<4;k++)o+=el(x+14+k*19,y,2.6)}return o};
  let a=lad(40,58,0,12)+lad(210,104,2,14)+L(28,54,134,54,'f',2.4,'7 5')+T(28,46,'E_{FA}',{c:'f'})+L(200,99,306,99,'f',2.4,'7 5')+T(286,92,'E_{FB}',{c:'f'})+P('M130 66Q170 62 202 88','k',1.8)+A(196,82,206,92,'k',1.8)+M(168,54,'e^−',{c:'e'});
  let b=lad(74,82,1,13)+lad(178,82,1,13)+L(40,78,300,78,'f',2.6,'7 5')+T(304,82,'E_F',{c:'f'})+M(116,196,'A')+M(220,196,'B');
  a+=M(82,196,'A')+M(252,196,'B');
  return {w:260,p:[['Vừa chạm nhau: electron chảy A → B',340,204,a],['Cân bằng: một mức Fermi chung',340,204,b]],t:'Electron chảy từ nơi có mức Fermi cao sang nơi thấp cho tới khi hai mức bằng nhau. Mọi giản đồ ở Chương 8 và 10 đều bắt đầu từ quy tắc này.'};
};

/* ================= Chương 6 ================= */
F.drift=()=>{
  const V=[[0,0],[46,-52],[92,14],[34,44],[80,74],[128,20],[70,-6]];
  const run=(ox,oy,s,k)=>{let o='',q=V.map((v,i)=>[ox+v[0]-i*s,oy+v[1]]);for(let i=1;i<q.length;i++)o+=A(...q[i-1],...q[i],k,1.7);return o+el(...q[0],5)+`<circle cx="${n1(q[6][0])}" cy="${n1(q[6][1])}" r="6" fill="none" stroke="${C.k}" stroke-width="1.8"/>`};
  let a=run(96,88,0,'e')+T(20,180,'nhiều va chạm, quãng đường ròng ≈ 0');
  let b=run(190,88,27,'e')+A(230,20,318,20,'h',2.4)+M(274,38,'𝓔',{c:'h',z:15})+A(196,184,84,184,'k',2)+M(140,176,'v_d',{c:'k'});
  return {w:260,p:[['𝓔 = 0: chỉ có chuyển động nhiệt',340,196,a],['𝓔 ≠ 0: cộng thêm một chút trôi',340,196,b]],t:'Mỗi đoạn thẳng là một lần bay tự do giữa hai va chạm. Electron trôi ngược chiều điện trường; vận tốc trôi nhỏ hơn vận tốc nhiệt rất nhiều.'};
};
F.scatter=()=>{
  let a='';const r=rng(9);for(let i=0;i<7;i++)for(let j=0;j<4;j++){const x=30+i*46,y=30+j*42,dx=(r()-.5)*12,dy=(r()-.5)*12;a+=`<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${C.l}" stroke-dasharray="2 3"/>`+at(x+dx,y+dy,7,'l')}
  a+=P('M8 96L98 92L146 54L214 104L268 66L330 58','e',2.2)+el(8,96,5)+A(318,60,334,57,'e',2.2);
  let b='';for(const[x,y]of[[70,60],[230,60],[150,140],[300,140]])b+=ion(x,y,'+',11);
  b+=P('M12 26Q58 24 92 60T150 104','e',2.2)+P('M150 104Q178 116 186 150T214 178','e',2.2)+el(12,26,5)+A(206,170,218,182,'e',2.2)+P('M12 104Q90 112 132 172','h',2.2,{d:'6 4'})+ho(12,104,5)+T(166,30,'electron bị hút',{c:'e'})+T(8,190,'lỗ trống bị đẩy',{c:'h'});
  return {w:260,p:[['Tán xạ mạng: nguyên tử rung (phonon)',340,186,a],['Tán xạ tạp chất: lực Coulomb của ion',340,196,b]],t:'T tăng: mạng rung mạnh hơn, độ linh động giảm. T giảm hoặc pha tạp nhiều: hạt đi chậm qua ion nên bị bẻ lái mạnh hơn, độ linh động cũng giảm.'};
};
F.diffuse=()=>{
  const p=(k,nm,J)=>{const f=x=>34+100*(1-Math.exp(-(x-40)/95));let o=axes(40,140,326,14,'x',nm)+area(f,40,316,140,k,.14)+P(fx(f,40,316),k,2.6);const r=rng(3);for(let i=0;i<70;i++){const x=46+r()*262,y=140-r()*98;if(y>f(x)+7)o+=k==='e'?el(x,y,3):ho(x,y,3)}return o+A(170,30,250,30,k,2.4)+T(258,35,'dòng hạt',{c:k})+(J>0?A(170,56,250,56,'k',2.4):A(250,56,170,56,'k',2.4))+T(258,61,'dòng điện J',{c:'k'})};
  return {w:260,p:[['Electron: J ngược chiều dòng hạt',344,160,p('e','n(x)',-1)],['Lỗ trống: J cùng chiều dòng hạt',344,160,p('h','p(x)',1)]],t:'Cả hai loại hạt đều đi từ nơi đặc sang nơi loãng. Điện tích trái dấu nên hai dòng điện ngược nhau: đó là lý do hai công thức khác dấu.'};
};
F.graded=()=>{
  let a=axes(30,140,326,14,'x','N_d(x)')+area(x=>44+78*(1-Math.exp(-(x-30)/110)),30,316,140,'p',.2)+P(fx(x=>44+78*(1-Math.exp(-(x-30)/110)),30,316),'p',2.6);
  for(let i=0;i<5;i++)a+=ion(48+i*22,126,'+',7);for(let i=0;i<5;i++)a+=el(226+i*18,130,4);
  a+=A(150,96,230,96,'e',2)+T(150,88,'e^− khuếch tán',{c:'e'})+A(96,160,250,160,'h',2.4)+T(256,165,'𝓔_x',{c:'h',z:15});
  const g=x=>74-34*(x-20)/270;
  let b=bd({a:20,b:290,ec:g,ev:x=>g(x)+72,top:10,bot:172})+P(fx(x=>g(x)+38,20,290),'m',1.4,{d:'2 5'})+L(20,88,290,88,'f',2.4,'8 5')+T(296,45,'E_c',{c:'e'})+T(296,117,'E_v',{c:'h'})+T(296,82,'E_{Fi}')+T(296,98,'E_F',{c:'f'});
  return {w:260,p:[['Electron đi, ion dương ở lại → sinh ra 𝓔',344,176,a],['Mức Fermi phẳng, dải nghiêng',334,176,b]],t:'Độ dốc của dải chính là điện trường: 𝓔 = (1/e)·dE_c/dx. Ở cân bằng, dòng trôi do 𝓔 triệt tiêu đúng dòng khuếch tán.'.replace('dE_c/dx','dEc/dx')};
};

/* ================= Chương 7 ================= */
F.genrec=()=>{
  const b=s=>bd({a:12,b:158,ec:flat(56),ev:flat(136),top:12,bot:182})+s;
  return {w:128,p:[
    ['Sinh bởi photon',170,190,b(wave(14,96,72,96)+T(16,84,'hν',{c:'f'})+A(86,134,86,60,'e',2)+el(86,44,5)+ho(86,148,5))],
    ['Trực tiếp (dải – dải)',170,190,b(el(66,46,5)+A(66,56,66,134,'e',2)+ho(66,146,5)+wave(76,96,150,96)+T(124,84,'hν',{c:'f'}))],
    ['SRH (qua bẫy E_t)'.replace('E_t','Et'),170,190,b(L(58,96,110,96,'p',3)+T(116,101,'E_t',{c:'p'})+el(84,46,5)+A(84,56,84,92,'e',2)+A(84,100,84,134,'e',2)+ho(84,146,5)+T(16,122,'nhiệt'))],
    ['Auger (ba hạt)',170,190,b(el(54,48,5)+A(54,58,54,134,'e',2)+ho(54,146,5)+el(112,50,5)+A(112,44,112,16,'e',2)+P('M62 92Q88 92 106 58','f',1.6,{d:'4 3'})+T(76,112,'trao năng lượng',{c:'f',z:12}))]],
  t:'Một cách sinh và ba cách tái hợp. Trong Si, SRH qua bẫy gần giữa dải cấm thường quyết định thời gian sống; Auger chỉ mạnh khi mật độ hạt rất cao.'};
};
F.conti=()=>{
  const a=P('M110 60H230V160H110Z','m',1.6,{fill:'e',fo:.07})+P('M110 60L146 30H266L230 60M266 30V130L230 160','m',1.6)+A(24,112,104,112,'h',2.6)+T(20,100,'F_p(x)',{c:'h',z:14})+A(236,112,346,112,'h',2.6)+T(274,100,'F_p(x + dx)',{c:'h',z:14})+ho(136,84)+ho(164,132)+ho(196,90)+ho(212,140)+M(170,108,'+ sinh g_p',{c:'g'})+M(170,124,'− tái hợp',{c:'m'})+AA(110,174,230,174,'m')+M(170,190,'dx');
  return {w:300,p:[['',366,198,a]],t:'Đếm hạt trong một hộp nhỏ: tốc độ thay đổi = (vào − ra) + sinh − tái hợp. Đó là toàn bộ nội dung của phương trình liên tục.'};
};
F.ambi=()=>{
  const g=(m,s,h)=>x=>150-h*Math.exp(-((x-m)**2)/(2*s*s));
  let a=L(16,150,324,150,'m',1.3)+P(fx(g(150,36,96),20,320),'e',2.4)+P(fx(g(190,36,96),20,320),'h',2.4,{d:'7 4'})+T(82,60,'δn',{c:'e',z:15})+T(238,60,'δp',{c:'h',z:15})+A(110,22,230,22,'k',2.2)+T(238,27,'𝓔_{ngoài}',{c:'k'})+A(210,112,130,112,'f',2.4)+M(170,132,'𝓔_{nội} kéo lại',{c:'f'});
  let b=L(16,150,324,150,'m',1.3)+P(fx(g(110,30,104),20,320),'m',1.8,{d:'5 4'})+P(fx(g(214,42,72),20,320),'e',2.6)+P(fx(x=>g(214,42,72)(x)+3.5,20,320),'h',2.2,{d:'7 4'})+A(150,54,196,64,'k',2)+A(110,22,230,22,'k',2.2)+T(238,27,'𝓔_{ngoài}',{c:'k'})+M(110,168,'t = 0')+M(214,168,'t > 0: đi cùng nhau');
  return {w:260,p:[['Vừa tách ra là có lực kéo lại',340,176,a],['Kết quả: một gói chung, bám theo hạt thiểu số',340,176,b]],t:'Loại n: gói hạt dư trôi theo hướng của lỗ trống, kể cả phần electron cũng bị kéo theo. D và μ của gói là của hạt thiểu số.'};
};

/* ================= Chương 8 ================= */
const pnBox=(xp,xn,o={})=>{ /* thanh pn: vùng nghèo từ 170−xp tới 170+xn */
  const y=o.y||30,h=o.h||88,r=rng(o.seed||4),m=170;let s=R(16,y,m-xp-16,h,'h',.1)+R(m+xn,y,324-m-xn,h,'e',.1)+R(m-xp,y,xp+xn,h,'f',.1);
  s+=`<rect x="16" y="${y}" width="308" height="${h}" fill="none" stroke="${C.m}" stroke-width="1.5"/>`;
  for(let i=0;i<9;i++)for(let j=0;j<3;j++){const yy=y+16+j*28;const xl=30+i*16.4,xr=179+i*16.4;if(xl<164)s+=ion(xl,yy,'−',6);if(xr<320)s+=ion(xr,yy,'+',6)}
  const lim=m-xp-8;for(let i=0;i<9;i++)for(let j=0;j<3;j++){const yy=y+30+j*28-3,xl=30+i*16.4+8,xr=179+i*16.4-8;if(xl<lim&&yy<y+h-4)s+=ho(xl,yy-(r()*4),3.4);if(xr>m+xn+8&&xr<320&&yy<y+h-4)s+=el(xr,yy-(r()*4),3.4)}
  return s;
};
F.pnform=()=>{
  let a=pnBox(0,0)+L(170,24,170,124,'k',2)+M(92,18,'p',{c:'h',z:16,b:1})+M(248,18,'n',{c:'e',z:16,b:1})+A(122,138,214,138,'h',2.2)+E(116,143,'lỗ trống',{c:'h'})+A(222,162,130,162,'e',2.2)+T(228,167,'electron',{c:'e'})+M(170,186,'chênh nồng độ → khuếch tán qua mối nối');
  let b=pnBox(44,44)+M(74,18,'p trung hòa')+M(268,18,'n trung hòa')+M(170,18,'vùng nghèo W',{c:'f'})+L(126,30,126,118,'f',1.6,'5 4')+L(214,30,214,118,'f',1.6,'5 4')+A(214,138,126,138,'k',2.6)+T(222,143,'𝓔 (từ + sang −)',{c:'k'})+M(170,164,'lực điện = lực khuếch tán',{c:'k'})+M(170,182,'→ dòng tổng bằng 0');
  return {w:260,p:[['Vừa ghép: hạt tràn sang nhau',340,192,a],['Cân bằng: ion trần tạo ra điện trường',340,192,b]],t:'Vòng tròn có dấu là ion tạp cố định; chấm xanh là electron, vòng đỏ là lỗ trống. Hạt gặp nhau thì mất, để lại ion trần: đó là vùng nghèo.'};
};
const pnBand=(dV,lab,o={})=>{
  const a=62,b=128,H=62+dV,yL=o.y0||34,ec=x=>yL+H*s01((x-a)/(b-a)),ev=x=>ec(x)+84,W=210,h=o.h||238,Fp=yL+72,Fn=yL+H+10;
  let s=bd({a:12,b:176,ec,ev,top:10,bot:h-8})+L(a,14,a,h-10,'l',1.2,'4 4')+L(b,14,b,h-10,'l',1.2,'4 4');
  s+=L(12,Fp,dV?a:176,Fp,'f',2.2,'7 5');if(dV)s+=L(b,Fn,176,Fn,'f',2.2,'7 5');
  s+=dV?T(180,Fn+5+(dV<0?2:4),'E_{Fn}',{c:'f'})+T(14,Fp-9,'E_{Fp}',{c:'f'}):T(180,Fp+5+2,'E_F',{c:'f'});
  s+=T(180,yL+H-2,'E_c',{c:'e'})+T(180,yL+H+90,'E_v',{c:'h'});
  s+=L(b-8,yL,168,yL,'m',1.1,'3 3')+AA(158,yL+1,158,yL+H-1,'k')+E(154,yL+H/2-2,lab,{c:'k',z:12.5});
  const r=rng(8);for(let i=0;i<6;i++){s+=el(b+6+r()*40,yL+H-6-r()*10,3.4);s+=ho(16+r()*42,yL+91+r()*10,3.4)}
  return s;
};
F.pnbands=()=>{
  const H=250;
  return {w:165,p:[
    ['Cân bằng: Vₐ = 0',212,H,pnBand(0,'eV_{bi}',{h:H})],
    ['Phân cực ngược: rào cao lên',212,H,pnBand(38,'e(V_{bi}+V_R)',{h:H,y0:22})],
    ['Phân cực thuận: rào thấp đi',212,H,pnBand(-36,'',{h:H})+T(136,30,'e(V_{bi}−V_a)',{c:'k',z:12.5})+A(146,52,70,26,'e',2)+A(52,132,120,150,'h',2)]],
  t:'Trục đứng là năng lượng của electron: electron muốn đi xuống, lỗ trống muốn đi lên. Điện áp chỉ làm một việc: đổi chiều cao rào.'};
};
F.breakdown=()=>{
  const st=(a,b,y0,H,g)=>({ec:x=>y0+H*Math.max(0,Math.min(1,(x-a)/(b-a))),g});
  const z=st(120,176,30,118),ec=z.ec,ev=x=>ec(x)+56;
  let a=bd({a:14,b:300,ec,ev,top:10,bot:216})+T(306,152,'E_c',{c:'e'})+T(306,208,'E_v',{c:'h'})+el(116,96,5)+A(122,96,150,96,'e',2.4)+A(150,96,206,96,'e',2.4,'4 4')+T(212,100,'xuyên hầm',{c:'e'})+ho(100,96,5)+M(66,60,'p^+',{c:'h',z:15})+M(250,136,'n^+',{c:'e',z:15});
  const f=x=>22+130*Math.max(0,Math.min(1,(x-50)/220)),v=x=>f(x)+50;
  let b=bd({a:14,b:300,ec:f,ev:v,top:8,bot:216})+T(306,156,'E_c',{c:'e'})+T(306,206,'E_v',{c:'h'});
  const hop=(x,y,x2)=>A(x,y,x2,y,'e',2);
  b+=el(60,20,4.5)+hop(66,20,128)+el(132,20,4.5)+P(`M132 26V${n1(f(132)-6)}`,'e',1.5,{d:'3 3'})+el(132,f(132)-5,4.5)+A(144,v(144)-2,144,f(144)-1,'f',1.8)+el(152,f(152)-6,4.5)+ho(144,v(144)+8,4.5);
  for(const[x0,x2]of[[138,206],[158,226]]){const y=f(x0)-8;b+=hop(x0+4,y,x2)+el(x2+4,y,4.5)}
  b+=A(232,v(222)-4,232,f(232)+0,'f',1.8)+el(242,f(236)-7,4.5)+el(252,f(246)-7,4.5)+el(262,f(256)-6,4.5)+ho(232,v(232)+8,4.5)+T(150,16,'va chạm → sinh cặp mới',{c:'f'});
  return {w:260,p:[['Zener: pha tạp rất cao, rào rất mỏng',330,222,a],['Thác lũ: hạt nhanh đập ra cặp mới',330,222,b]],t:'Zener là xuyên hầm từ dải hóa trị bên p sang dải dẫn bên n. Thác lũ là phản ứng dây chuyền: 1 → 2 → 4 hạt.'};
};
F.profiles=()=>{
  const ax=axes(24,150,214,14,'x','N_d');
  return {w:165,p:[
    ['Đều (m = 0)',226,172,ax+E(214,26,'C ∝ V^{−1/2}',{c:'k'})+area(x=>84,24,204,150,'e',.14)+L(24,84,204,84,'e',2.6)],
    ['Tuyến tính (m = 1)',226,172,ax+M(110,26,'C ∝ V^{−1/3}',{c:'k'})+area(x=>150-(x-24)*.6,24,204,150,'e',.14)+L(24,150,204,42,'e',2.6)],
    ['Siêu nhọn (m = −3/2)',226,172,ax+E(214,26,'C ∝ V^{−2}',{c:'k'})+P('M32 30Q44 110 90 126T204 140V150H32Z','',0,{fill:'e',fo:.14})+P('M32 30Q44 110 90 126T204 140','e',2.6)]],
  t:'Hồ sơ pha tạp phía n (x = 0 là mối nối), với V = tổng thế qua mối nối. Càng nhọn ở gần mối nối, điện dung càng nhạy với điện áp: đó là varactor.'};
};

/* ================= Chương 9 ================= */
F.inject=()=>{
  let a=pnBox(20,20,{seed:9})+M(80,20,'p',{c:'h',z:16,b:1})+M(260,20,'n',{c:'e',z:16,b:1})+A(120,140,236,140,'h',2.4)+E(114,145,'lỗ trống tràn sang n',{c:'h',z:12})+A(220,162,104,162,'e',2.4)+T(226,167,'electron tràn sang p',{c:'e',z:12})+M(24,22,'(+)',{c:'h',z:15})+M(314,22,'(−)',{c:'e',z:15});
  const y=150,pn=x=>y-14-100*Math.exp(-(x-190)/40),np=x=>y-8-72*Math.exp(-(150-x)/46);
  let b=L(14,y,328,y,'m',1.3)+R(150,20,40,y-20,'f',.1)+area(pn,190,322,y,'h',.14)+area(np,18,150,y,'e',.14)+P(fx(pn,190,322),'h',2.6)+P(fx(np,18,150),'e',2.6)+L(190,y-14,322,y-14,'m',1.1,'4 4')+L(18,y-8,150,y-8,'m',1.1,'4 4')+T(200,30,'p_{n0}·e^{Va/Vt}',{c:'h'})+E(142,62,'n_{p0}·e^{Va/Vt}',{c:'e'})+T(258,100,'mất dần do',{z:12})+T(258,114,'tái hợp',{z:12})+M(150,166,'−x_p')+M(192,166,'x_n')+T(306,126,'p_{n0}',{z:12})+T(20,128,'n_{p0}',{z:12});
  return {w:260,p:[['Rào thấp: hạt đa số tràn qua',340,176,a],['Sang bên kia, chúng thành hạt thiểu số dư',340,176,b]],t:'Điốt dẫn được nhờ hạt thiểu số: phun qua mối nối, khuếch tán ra xa rồi tái hợp. Dòng điện đo bằng độ dốc tại mép vùng nghèo.'};
};
F.longshort=()=>{
  const y=140,ax=L(20,y,330,y,'m',1.3)+R(20,24,22,y-24,'f',.12)+L(20,y-10,320,y-10,'m',1.1,'4 4')+T(46,30,'p_n(x_n)',{c:'h'});
  const f=x=>y-10-96*Math.exp(-(x-42)/52);
  return {w:260,p:[
    ['Điốt dài: Wₙ ≫ Lₚ',344,170,ax+area(f,42,318,y,'h',.14)+P(fx(f,42,318),'h',2.6)+R(318,24,8,y-24,'k')+AA(42,y+10,94,y+10,'k')+M(68,y+26,'L_p',{c:'k'})+T(150,70,'tái hợp hết trước khi'  )+T(150,86,'tới tiếp xúc kim loại')],
    ['Điốt ngắn: Wₙ ≪ Lₚ',344,170,ax+P(`M42 ${y-106}L120 ${y-10}V${y}H42Z`,'',0,{fill:'h',fo:.14})+L(42,y-106,120,y-10,'h',2.6)+R(120,24,8,y-24,'k')+AA(42,y+10,120,y+10,'k')+M(81,y+26,'W_n',{c:'k'})+T(150,70,'đường thẳng, dốc hơn')+T(150,86,'→ dòng lớn hơn Lₚ/Wₙ lần')]],
  t:'Tiếp xúc kim loại ép nồng độ dư về 0. Khi nó ở gần, gradient lớn hơn, nên trong công thức dòng ta thay chiều dài khuếch tán bằng bề rộng thật.'};
};
F.scr=()=>{
  const k=(H,s,y0)=>{const ec=x=>y0+H*s01((x-80)/170),ev=x=>ec(x)+78;return {ec,ev,s:bd({a:14,b:316,ec,ev,top:8,bot:214})+L(80,12,80,210,'l',1.2,'4 4')+L(250,12,250,210,'l',1.2,'4 4')}};
  const r=k(96,'',26),f=k(26,'',52);
  let a=r.s,b=f.s;
  for(const x of[132,168,204]){const m=(r.ec(x)+r.ev(x))/2;a+=L(x-10,m,x+10,m,'p',2.6)+A(x,r.ev(x)-1,x,m+3,'e',1.7)+A(x,m-3,x,r.ec(x)+1,'e',1.7)+el(x,r.ec(x)-8,4)+ho(x,r.ev(x)+9,4)}
  a+=A(216,r.ec(204)-8,262,r.ec(204)-8,'e',2)+A(120,r.ev(132)+9,74,r.ev(132)+9,'h',2)+T(226,22,'𝓔 quét ra hai phía',{a:'middle'});
  for(const x of[142,166,190]){const m=(f.ec(x)+f.ev(x))/2;b+=L(x-9,m,x+9,m,'p',2.6)+el(x,f.ec(x)-8,4)+A(x,f.ec(x)-2,x,m-3,'e',1.7)+A(x,m+3,x,f.ev(x)-1,'e',1.7)+ho(x,f.ev(x)+9,4)}
  b+=A(304,f.ec(300)-10,206,f.ec(196)-12,'e',2)+A(26,f.ev(26)+12,128,f.ev(128)+14,'h',2);
  return {w:260,p:[['Ngược: bẫy sinh cặp → J_gen'.replace('J_gen','dòng sinh'),330,220,a],['Thuận: bẫy bắt cặp → dòng tái hợp',330,220,b]],t:'Vạch tím là mức bẫy giữa dải cấm. Lý thuyết điốt lý tưởng bỏ qua hai dòng này; ở Si, dòng sinh thường lớn hơn hẳn dòng bão hòa lý tưởng.'};
};
F.cdeq=()=>{
  const y=140,g=A0=>x=>y-8-A0*Math.exp(-(x-44)/60),d=fx(g(108),44,318);
  let a=L(20,y,330,y,'m',1.3)+R(20,20,24,y-20,'f',.12)+btw(g(108),g(74),44,318,'h',.3)+P(d,'h',1.8,{d:'6 4'})+P(fx(g(74),44,318),'h',2.6)+T(110,34,'V_a + ΔV',{c:'h'})+T(52,122,'V_a',{c:'h'})+T(150,82,'phần tô = ΔQ',{c:'k'})+T(150,99,'C_d = ΔQ / ΔV',{c:'k'})+E(330,y+18,'x (vùng n)');
  let b=L(12,86,46,86,'k',1.8)+at(46,86,3.5,'k')+L(46,36,46,136,'k',1.8)+res(46,36,130)+cap(46,86,130)+cap(46,136,130)+L(176,36,176,136,'k',1.8)+at(176,86,3.5,'k')+res(176,86,110)+L(286,86,326,86,'k',1.8)+`<circle cx="12" cy="86" r="4" fill="${C.bg}" stroke="${C.k}" stroke-width="1.8"/><circle cx="328" cy="86" r="4" fill="${C.bg}" stroke="${C.k}" stroke-width="1.8"/>`+M(111,20,'r_d = V_t / I_{DQ}',{c:'e'})+M(111,68,'C_d',{c:'h'})+M(111,118,'C_j',{c:'f'})+M(231,68,'r_s',{c:'k'})+T(196,122,'C_d: thuận lớn')+T(196,138,'C_j: ngược lớn');
  return {w:260,p:[['Điện tích thiểu số tích trữ thay đổi theo V',344,166,a],['Mạch tương đương tín hiệu nhỏ',344,166,b]],t:'Muốn đổi điện áp phải bơm thêm hoặc rút bớt đám hạt dư: đó là điện dung khuếch tán, và cũng là lý do điốt pn đóng ngắt chậm.'};
};

/* ================= Chương 10 ================= */
const metal=(x,w,y,h)=>R(x,y,w,h-y,'m',.35)+L(x,y,x+w,y,'f',2.2);
F.ms=()=>{
  let a=metal(16,96,112,214)+L(16,22,112,22,'m',1.2,'5 4')+L(196,22,324,22,'m',1.2,'5 4')+M(154,17,'mức chân không',{z:12})+AA(48,24,48,110,'k')+T(54,70,'eφ_m',{c:'k'})+M(64,134,'kim loại')+bd({a:196,b:324,ec:flat(68),ev:flat(150),top:44,bot:196})+L(196,82,324,82,'f',2.2,'7 5')+AA(226,24,226,66,'k')+T(231,48,'eχ',{c:'k'})+AA(280,24,280,80,'k')+T(285,48,'eφ_s',{c:'k'})+T(200,64,'E_c',{c:'e'})+T(200,98,'E_F',{c:'f'})+T(200,166,'E_v',{c:'h'})+M(262,120,'bán dẫn n');
  const ec=x=>x>236?96:96-52*(1-(x-112)/124)**2;
  let b=metal(16,96,112,214)+bd({a:112,b:310,ec,ev:x=>ec(x)+82,top:14,bot:208})+L(112,112,310,112,'f',2.2,'7 5')+L(112,14,112,208,'k',1.6)+L(60,44,112,44,'m',1.1,'3 3')+AA(84,46,84,110,'k')+E(80,82,'eφ_{B0}',{c:'k'})+L(112,44,290,44,'m',1.1,'3 3')+AA(268,46,268,94,'k')+T(274,74,'eV_{bi}',{c:'k'})+T(316,100,'E_c',{c:'e'})+T(316,116,'E_F',{c:'f'})+T(316,182,'E_v',{c:'h'});
  for(let i=0;i<4;i++)b+=T(122+i*26,130,'+',{c:'h',z:16});b+=AA(112,204,236,204,'f')+M(174,199,'W',{c:'f'})+M(64,134,'kim loại');
  return {w:260,p:[['Trước tiếp xúc: φm > φs',340,218,a],['Sau tiếp xúc: electron sang kim loại',342,218,b]],t:'Electron bán dẫn đứng cao hơn nên chảy sang kim loại, để lại ion donor dương. Dải cong lên và rào Schottky hình thành.'};
};
F.msbias=()=>{
  const p=(d,lab,ex)=>{const H=52+d,W=124*Math.sqrt(H/52),B=44,X=112+W,ec=x=>x>X?B+H:B+H-H*(1-(x-112)/W)**2,yb=B+H;return metal(16,96,112,230)+bd({a:112,b:304,ec,ev:x=>ec(x)+72,top:12,bot:226})+L(X-6>296?290:X,yb+16,304,yb+16,'f',2.2,'7 5')+L(112,12,112,226,'k',1.6)+L(60,B,300,B,'m',1.1,'3 3')+AA(84,46,84,110,'k')+E(80,82,'eφ_{B0}',{c:'k'})+AA(286,B+2,286,yb-2,'k')+lab(yb)+T(310,yb+4,'E_c',{c:'e'})+T(310,yb+20,'E_F',{c:'f'})+T(310,yb+76,'E_v',{c:'h'})+ex(yb)};
  return {w:260,p:[
    ['Ngược: rào phía bán dẫn cao lên',340,234,p(48,y=>E(282,66,'e(V_{bi}+V_R)',{c:'k',z:12.5}),y=>M(64,214,'(−)',{c:'e',z:15})+T(276,32,'(+)',{c:'h',z:15}))],
    ['Thuận: rào phía bán dẫn thấp đi',340,234,p(-32,y=>T(200,36,'e(V_{bi}−V_a)',{c:'k',z:12.5}),y=>el(214,y-7)+el(234,y-10)+el(254,y-6)+A(204,y-16,100,34,'e',2.2)+M(64,214,'(+)',{c:'h',z:15})+T(276,32,'(−)',{c:'e',z:15}))]],
  t:'Rào nhìn từ kim loại không đổi. Chỉ rào nhìn từ bán dẫn thay đổi theo điện áp: đó là gốc của tính chỉnh lưu.'};
};
F.image=()=>{
  let a=R(16,16,124,160,'m',.3)+L(140,12,140,180,'k',1.8)+M(76,34,'kim loại',{c:'k'})+M(250,34,'bán dẫn',{c:'k'});
  for(const h of[0,26,-26,52,-52])a+=P(`M210 100Q${140+Math.abs(h)*.1} ${100+h*1.5} 140 ${100+h*1.15}`,'l',1.4)+P(`M70 100Q${140-Math.abs(h)*.1} ${100+h*1.5} 140 ${100+h*1.15}`,'l',1.2,{d:'4 4'});
  a+=el(210,100,7)+`<circle cx="70" cy="100" r="8" fill="${C.bg}" stroke="${C.h}" stroke-width="1.8" stroke-dasharray="3 2"/>`+M(70,105,'+',{c:'h',z:15})+M(66,132,'điện tích ảnh',{c:'h'})+M(228,124,'electron',{c:'e'})+A(200,100,164,100,'k',2.4)+M(184,90,'F',{c:'k'})+AA(140,166,210,166,'m')+M(176,182,'x');
  const x0=70,f=x=>{const u=(x-x0)/22;return 44+u*7+17/u};
  let b=metal(14,56,132,190)+L(x0,12,x0,190,'k',1.6)+L(x0,44,316,44+246/22*7,'m',1.6,'6 4')+P(fx(f,x0+3.2,316,120),'e',2.6);
  const xm=x0+22*Math.sqrt(17/7),ym=f(xm);
  b+=L(x0,44,250,44,'l',1.2,'3 3')+L(xm,ym,250,ym,'l',1.2,'3 3')+AA(206,45,206,ym-1,'k')+T(212,58,'eΔφ',{c:'k'})+AA(52,46,52,130,'k')+E(48,92,'eφ_{B0}',{c:'k',z:12})+L(xm,ym+4,xm,182,'m',1.2,'3 4')+M(xm+4,200,'x_m')+T(208,126,'dốc = e𝓔')+T(120,160,'rào thật: thấp và tròn hơn',{c:'e',z:12});
  return {w:260,p:[['Electron bị "ảnh" của chính nó hút',320,190,a],['Đỉnh rào hạ xuống Δφ',320,206,b]],t:'Kim loại phản ứng như một tấm gương điện tích. Điện trường càng mạnh, rào càng hạ, nên dòng ngược Schottky không bão hòa hẳn.'};
};
F.pin=()=>{
  const ec=x=>x>250?104:104-46*(1-(x-140)/110)**2;
  let a=metal(16,112,120,214)+R(128,16,12,198,'g',.25)+bd({a:140,b:306,ec,ev:x=>ec(x)+88,top:14,bot:210})+L(16,120,306,120,'f',2.2,'7 5')+T(312,108,'E_c',{c:'e'})+T(312,124,'E_F',{c:'f'})+T(312,196,'E_v',{c:'h'});
  for(let i=0;i<12;i++){const y=66+i*6.6;a+=L(134,y,148,y,y<120?'l':'p',2.6)}
  a+=T(158,142,'trạng thái giao diện',{c:'p'})+T(158,157,'D_{it}, mức trung hòa φ_0',{c:'p',z:12})+M(72,142,'kim loại')+M(118,32,'δ',{c:'g',z:14,a:'end'});
  const X=v=>44+(v-3.4)*112,Y=v=>174-v*138;
  let b=axes(44,174,328,14,'φ_m (V)','φ_{Bn} (V)')+L(X(4.01),Y(0),X(5.06),Y(1.05),'m',1.6,'6 4')+T(X(4.98)-2,Y(1.06),'lý tưởng φ_m − χ',{a:'end',z:12})+L(X(3.5),Y(.38),X(5.85),Y(.96),'e',2.6)+T(X(3.52),Y(.27),'Si',{c:'e',b:1})+L(X(3.5),Y(.77),X(5.85),Y(.85),'h',2.6)+T(X(3.5),Y(.84),'GaAs: bị ghim ≈ 0.8',{c:'h',b:1});
  for(const v of[4,5])b+=L(X(v),171,X(v),177,'m')+M(X(v),190,v+'.0',{z:12});for(const v of[.4,.8])b+=L(41,Y(v),47,Y(v),'m')+E(38,Y(v)+4,String(v),{z:12});
  return {w:260,p:[['Bẫy ở mặt tiếp giáp giữ chặt mức Fermi',342,220,a],['φBn đo được theo kim loại',342,198,b]],t:'Mật độ trạng thái giao diện cao thì đổi kim loại cũng gần như không đổi rào. Vì thế φBn phải lấy từ thực nghiệm. Đường Si và GaAs vẽ phỏng theo Hình 9.5.'};
};
F.ohm=()=>{
  const e1=x=>x>150?92:92+26*(1-(x-76)/74)**2;
  let a=metal(12,64,106,196)+bd({a:76,b:196,ec:e1,ev:x=>e1(x)+66,top:20,bot:190})+L(76,106,196,106,'f',2,'7 5')+L(76,16,76,190,'k',1.6)+T(202,96,'E_c',{c:'e'})+T(202,111,'E_F',{c:'f'})+T(202,163,'E_v',{c:'h'})+el(82,106,3.6)+el(91,103,3.6)+el(101,99,3.6)+A(60,60,112,60,'e',2)+A(112,74,60,74,'e',2)+T(118,58,'đi lại',{z:12})+T(118,72,'tự do',{z:12});
  const e2=x=>x>96?112:112-72*(1-(x-76)/20)**2;
  let b=metal(12,64,106,196)+bd({a:76,b:196,ec:e2,ev:x=>e2(x)+60,top:16,bot:190})+L(76,106,196,106,'f',2,'7 5')+L(76,12,76,190,'k',1.6)+A(58,92,118,92,'e',2.2)+A(118,80,58,80,'e',2.2)+T(124,84,'xuyên hầm',{c:'e',z:12})+AA(76,30,96,30,'k')+T(102,34,'W ~ nm',{c:'k',z:12})+T(202,117,'E_c',{c:'e'})+T(202,103,'E_F',{c:'f'})+M(150,150,'n^+',{c:'h',z:15});
  let d=A(12,104,222,104,'m',1.2)+A(110,190,110,14,'m',1.2)+T(116,24,'I')+E(222,119,'V')+L(74,186,146,22,'g',2.8)+E(70,178,'Ohm',{c:'g',b:1})+P('M18 110H110Q134 104 146 82T166 22','h',2.6)+T(170,50,'Schottky',{c:'h',b:1,z:12});
  return {w:165,p:[['φm < φs: lớp tích tụ',228,202,a],['n⁺: rào mỏng, xuyên hầm',228,202,b],['Đặc tuyến I–V',228,202,d]],t:'Hai cách làm tiếp xúc Ohm. Thực tế gần như luôn dùng cách thứ hai, vì mức Fermi bị ghim nên khó tìm được kim loại có rào thấp.'};
};
F.align=()=>{
  const p=(a,b,cc,d)=>L(18,a,94,a,'e',2.8)+L(18,b,94,b,'h',2.8)+R(18,a,76,b-a,'l',.25)+L(112,cc,188,cc,'e',2.8)+L(112,d,188,d,'h',2.8)+R(112,cc,76,d-cc,'l',.25)+T(22,a-6,'E_{c1}',{c:'e'})+T(22,b+16,'E_{v1}',{c:'h'})+T(150,cc-6,'E_{c2}',{c:'e'})+T(150,d+16,'E_{v2}',{c:'h'});
  return {w:165,p:[['Bao trùm (straddling)',206,176,p(70,108,34,144)],['So le (staggered)',206,176,p(40,96,74,144)],['Đứt gãy (broken gap)',206,176,p(28,62,100,144)]],t:'Kiểu bao trùm phổ biến nhất (GaAs/AlGaAs): electron và lỗ trống đều bị giữ trong lớp có vùng cấm hẹp.'};
};
F.twodeg=()=>{
  const l=x=>66-26*((x-20)/140)**3,r=x=>58+58*Math.exp(-(x-160)/34);
  let a=area(l,20,160,14,'e')+area(r,160,316,14,'e')+P(fx(l,20,160),'e',2.4)+P(fx(r,160,316),'e',2.4)+L(160,40,160,116,'e',2.4)+L(20,82,316,82,'f',2.2,'8 5')+P(fx(r,160,200)+'L160 82Z','',0,{fill:'e',fo:.55});
  a+=T(320,64,'E_c',{c:'e',z:12})+T(320,87,'E_F',{c:'f',z:12})+M(84,140,'N-AlGaAs',{c:'k'})+M(84,156,'(pha donor)',{z:12})+M(244,140,'GaAs',{c:'k'})+M(244,156,'(không pha)',{z:12})+T(186,112,'2-DEG',{c:'e',b:1})+L(160,14,160,164,'l',1.2,'4 4')+AA(150,42,150,114,'k',1.2)+E(146,108,'ΔE_c',{c:'k'});
  for(let i=0;i<4;i++)a+=T(56+i*24,56,'+',{c:'h',z:15});
  const x0=70;let b=A(x0,160,x0,14,'m',1.4)+T(x0+7,24,'V(z)')+A(x0,160,322,160,'m',1.4)+E(322,176,'z')+L(x0,160,232,20,'k',2.4)+L(x0,20,x0,160,'k',3);
  b+=L(x0,118,x0+49,118,'e',2.4)+T(x0+98,124,'E_0',{c:'e'})+L(x0,74,x0+100,74,'e',2.4)+T(x0+136,72,'E_1',{c:'e'})+L(40,98,200,98,'f',2,'7 5')+T(204,103,'E_F',{c:'f'})+P(fx(x=>118-24*Math.sin(Math.min(1,(x-x0)/62)*Math.PI)**1.2*Math.exp(-(x-x0)/70)*1.3,x0,x0+62),'e',1.8)+M(196,194,'V(z) = e𝓔z,  V = ∞ khi z < 0',{c:'k'});
  return {w:260,p:[['Electron rơi vào giếng ở mặt GaAs',340,204,a],['Phóng to: giếng tam giác, mức rời rạc',340,204,b]],t:'Electron bị giữ theo phương z nhưng chạy tự do trong mặt phẳng. Ion donor ở lớp bên kia nên hầu như không tán xạ: độ linh động rất cao.'};
};
F.hemt=()=>{
  let a=R(20,66,300,46,'e',.16,'m')+R(20,118,300,58,'s2',1,'m')+R(20,112,300,6,'h',1)+M(170,94,'N-AlGaAs: lớp cấp electron',{c:'k'})+M(170,152,'GaAs không pha: kênh dẫn',{c:'k'});
  for(const[x,t]of[[30,'Nguồn'],[138,'Cổng'],[246,'Máng']])a+=R(x,38,64,28,'k',1,'',3)+M(x+32,57,t,{c:'bg'});
  a+=M(62,24,'tiếp xúc Ohm',{z:12})+M(170,24,'tiếp xúc Schottky',{z:12})+M(278,24,'tiếp xúc Ohm',{z:12})+A(196,130,286,130,'h',1.8)+T(28,134,'2-DEG',{c:'h',b:1});
  return {w:300,p:[['',340,186,a]],t:'HEMT gom cả chương vào một linh kiện: cổng Schottky điều khiển, hai cực Ohm dẫn dòng, và kênh là khí electron hai chiều.'};
};

/* ================= chèn vào trang ================= */
for(const f of document.querySelectorAll('figure[data-fig]')){
  const mk=F[f.dataset.fig];if(!mk){console.error('thiếu hình',f.dataset.fig);continue}
  const d=mk();f.classList.add('fig');f.style.setProperty('--w',d.w+'px');
  f.innerHTML=`<div class="pn">${d.p.map(([t,w,h,s])=>`<div>${t?`<p>${esc(t)}</p>`:''}<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(t||d.t).replace(/"/g,'&quot;')}" style="max-width:${Math.round(w*1.25)}px">${s}</svg></div>`).join('')}</div><figcaption>${esc(d.t)}</figcaption>`;
}
}
