/* Dữ liệu dùng chung: chương, công thức, câu hỏi trắc nghiệm.
   Công thức: c = số chương, m = 1 (phải nhớ) | 0 (nhớ thêm), n = tên, t = LaTeX, d = ghi chú */
const R = String.raw;

window.CHAPTERS = [
  {id:"ch1", n:1, t:"Cấu trúc tinh thể chất rắn", b:"Buổi 1", nm:"Neamen Ch.1", fx:R`N=\frac{n_{\text{ô}}}{a^{3}},\ \ (hkl)`, p:"Mạng tinh thể, ô cơ sở SC/BCC/FCC, chỉ số Miller, cấu trúc kim cương, liên kết, khuyết tật và nuôi tinh thể."},
  {id:"ch2", n:2, t:"Nhập môn cơ học lượng tử", b:"Buổi 2–3", nm:"Neamen Ch.2", fx:R`E_n=\frac{n^{2}\pi^{2}\hbar^{2}}{2ma^{2}}`, p:"Lượng tử năng lượng, lưỡng tính sóng–hạt, phương trình Schrödinger, giếng thế, xuyên hầm, nguyên tử hydro."},
  {id:"ch3", n:3, t:"Lý thuyết lượng tử chất rắn", b:"Buổi 4", nm:"Neamen Ch.3", fx:R`f_F=\frac{1}{1+e^{(E-E_F)/kT}}`, p:"Dải năng lượng, mô hình Kronig–Penney, khối lượng hiệu dụng, lỗ trống, mật độ trạng thái, phân bố Fermi–Dirac."},
  {id:"ch4", n:4, t:"Bán dẫn ở trạng thái cân bằng", b:"Buổi 6", nm:"Neamen §4.1–4.2", fx:R`n_i^{2}=N_cN_ve^{-E_g/kT}`, p:"Nồng độ n₀, p₀, Nc, Nv; nồng độ thuần nᵢ; mức Fermi thuần; nguyên tử donor/acceptor và năng lượng ion hóa."},
  {id:"ch5", n:5, t:"Bán dẫn ngoại lai & suy biến", b:"Buổi 7", nm:"Neamen §4.3–4.6", fx:R`n_0p_0=n_i^{2}`, p:"n₀p₀ = nᵢ², tích phân Fermi–Dirac, suy biến, thống kê donor/acceptor, trung hòa điện, vị trí mức Fermi."},
  {id:"ch6", n:6, t:"Hiện tượng vận chuyển hạt tải", b:"Buổi 9", nm:"Neamen Ch.5", fx:R`J=\sigma\mathcal{E}+eD_n\frac{dn}{dx}`, p:"Dòng trôi, độ linh động, tán xạ, bão hòa vận tốc, dòng khuếch tán, hệ thức Einstein, hiệu ứng Hall."},
  {id:"ch7", n:7, t:"Hạt tải mất cân bằng", b:"Buổi 10", nm:"Neamen Ch.6", fx:R`L_p=\sqrt{D_p\tau_{p0}}`, p:"Sinh–tái hợp, thời gian sống, SRH, phương trình liên tục, vận chuyển lưỡng cực, chuẩn mức Fermi, bề mặt."},
  {id:"ch8", n:8, t:"Chuyển tiếp pn", b:"Buổi 11", nm:"Neamen Ch.7", fx:R`V_{bi}=V_t\ln\frac{N_aN_d}{n_i^{2}}`, p:"Vùng nghèo, rào thế nội tại, điện trường, phân cực ngược, điện dung chuyển tiếp, C–V, đánh thủng Zener và thác lũ, varactor."},
  {id:"ch9", n:9, t:"Điốt chuyển tiếp pn", b:"Buổi 12", nm:"Neamen Ch.8", fx:R`J=J_s\big[e^{V_a/V_t}-1\big]`, p:"Phun hạt thiểu số, điều kiện biên, phương trình điốt, dòng sinh – tái hợp, bơm mức cao, mô hình tín hiệu nhỏ."},
  {id:"ch10", n:10, t:"Schottky, Ohm & dị thể", b:"Buổi 13", nm:"Neamen Ch.9", fx:R`\phi_{B0}=\phi_m-\chi`, p:"Rào Schottky, lực ảnh, ghim mức Fermi, phát xạ nhiệt, tiếp xúc Ohm, quy tắc Anderson, 2-DEG, HEMT."}
];

window.FORMULAS = [
/* ---------- Chương 1 ---------- */
{c:1,m:1,n:"Mật độ nguyên tử khối",t:R`N=\dfrac{\text{số nguyên tử trong ô}}{a^{3}}`,d:"a: hằng số mạng. Đếm nguyên tử: góc = 1/8, mặt = 1/2, cạnh = 1/4, bên trong = 1."},
{c:1,m:1,n:"Số nguyên tử trong một ô cơ sở",t:R`\text{SC}=1,\quad \text{BCC}=2,\quad \text{FCC}=4,\quad \text{Kim cương}=8`,d:"SC: 8·⅛. BCC: 8·⅛ + 1. FCC: 8·⅛ + 6·½. Kim cương: FCC + 4 nguyên tử bên trong."},
{c:1,m:1,n:"Mật độ nguyên tử mặt",t:R`N_s=\dfrac{\text{số nguyên tử thuộc mặt}}{\text{diện tích mặt}}`,d:"Ví dụ BCC mặt (110): 2 nguyên tử trên diện tích a·a√2."},
{c:1,m:1,n:"Chỉ số Miller (hkl)",t:R`(p,q,s)\ \to\ \left(\tfrac1p,\tfrac1q,\tfrac1s\right)\ \xrightarrow{\times \text{BSCNN}}\ (hkl)`,d:"Giao điểm với trục (theo đơn vị a) → nghịch đảo → nhân để được bộ số nguyên nhỏ nhất. Mặt song song trục: chỉ số 0."},
{c:1,m:0,n:"Khoảng cách giữa các mặt (hkl) — mạng lập phương",t:R`d_{hkl}=\dfrac{a}{\sqrt{h^{2}+k^{2}+l^{2}}}`,d:"Trong mạng lập phương, phương [hkl] vuông góc với mặt (hkl)."},
{c:1,m:0,n:"Khoảng cách lân cận gần nhất",t:R`r_{\text{SC}}=a,\ \ r_{\text{BCC}}=\tfrac{\sqrt3}{2}a,\ \ r_{\text{FCC}}=\tfrac{\sqrt2}{2}a,\ \ r_{\text{KC}}=\tfrac{\sqrt3}{4}a`,d:"Kim cương (Si, Ge): mỗi nguyên tử có 4 lân cận gần nhất tạo thành tứ diện."},
{c:1,m:0,n:"Hệ số lấp đầy",t:R`\text{SC}\ \tfrac{\pi}{6}\approx0.52,\ \ \text{BCC}\ \tfrac{\pi\sqrt3}{8}\approx0.68,\ \ \text{FCC}\ \tfrac{\pi\sqrt2}{6}\approx0.74,\ \ \text{KC}\ \tfrac{\pi\sqrt3}{16}\approx0.34`,d:"Tỉ lệ thể tích ô bị các quả cầu nguyên tử chiếm khi các nguyên tử lân cận gần nhất chạm nhau."},
{c:1,m:0,n:"Khối lượng riêng",t:R`\rho=\dfrac{N\cdot M}{N_A}`,d:"N: số nguyên tử/cm³, M: khối lượng mol (g/mol), N_A = 6.02×10²³. Si: 5×10²² cm⁻³, 2.33 g/cm³."},
{c:1,m:0,n:"Góc giữa hai phương trong mạng lập phương",t:R`\cos\theta=\dfrac{h_1h_2+k_1k_2+l_1l_2}{\sqrt{h_1^2+k_1^2+l_1^2}\,\sqrt{h_2^2+k_2^2+l_2^2}}`,d:"Áp dụng cho phương [h₁k₁l₁] và [h₂k₂l₂]."},
/* ---------- Chương 2 ---------- */
{c:2,m:1,n:"Năng lượng photon",t:R`E=h\nu=\dfrac{hc}{\lambda}`,d:"h = 6.625×10⁻³⁴ J·s. Đổi nhanh: E(eV) ≈ 1.24 / λ(μm)."},
{c:2,m:1,n:"Hiệu ứng quang điện",t:R`T=\tfrac12 mv^{2}=h\nu-\Phi=h\nu-h\nu_0\quad(\nu\ge\nu_0)`,d:"Φ: công thoát; ν₀: tần số giới hạn. Động năng không phụ thuộc cường độ sáng."},
{c:2,m:1,n:"Bước sóng de Broglie",t:R`\lambda=\dfrac{h}{p}=\dfrac{h}{mv},\qquad p=\hbar k,\ \ k=\dfrac{2\pi}{\lambda}`,d:"Hạt cũng có tính chất sóng."},
{c:2,m:1,n:"Nguyên lý bất định Heisenberg",t:R`\Delta p\,\Delta x\ge\hbar,\qquad \Delta E\,\Delta t\ge\hbar`,d:"ħ = h/2π = 1.054×10⁻³⁴ J·s. Đây là giới hạn cơ bản, không phải sai số đo."},
{c:2,m:1,n:"Phương trình Schrödinger phụ thuộc thời gian",t:R`-\dfrac{\hbar^{2}}{2m}\dfrac{\partial^{2}\Psi}{\partial x^{2}}+V(x)\Psi=j\hbar\dfrac{\partial\Psi}{\partial t}`,d:"Tách biến Ψ(x,t) = ψ(x)·e^{−jEt/ħ}."},
{c:2,m:1,n:"Phương trình Schrödinger không phụ thuộc thời gian",t:R`\dfrac{d^{2}\psi}{dx^{2}}+\dfrac{2m}{\hbar^{2}}\big(E-V(x)\big)\psi=0`,d:"Dùng cho mọi bài toán giếng thế, bậc thế, rào thế."},
{c:2,m:1,n:"Ý nghĩa hàm sóng & chuẩn hóa",t:R`|\Psi|^{2}=\Psi\Psi^{*}=|\psi(x)|^{2},\qquad \int_{-\infty}^{\infty}|\psi(x)|^{2}dx=1`,d:"|ψ|²dx: xác suất tìm thấy hạt trong [x, x+dx]. ψ và dψ/dx hữu hạn, đơn trị, liên tục (khi V hữu hạn)."},
{c:2,m:1,n:"Electron tự do",t:R`k=\dfrac{\sqrt{2mE}}{\hbar},\qquad E=\dfrac{\hbar^{2}k^{2}}{2m}=\dfrac{p^{2}}{2m}`,d:"Nghiệm sóng chạy ψ = A e^{jkx} + B e^{−jkx}."},
{c:2,m:1,n:"Giếng thế vô hạn (rộng a)",t:R`E_n=\dfrac{n^{2}\pi^{2}\hbar^{2}}{2ma^{2}},\qquad \psi_n(x)=\sqrt{\dfrac{2}{a}}\sin\dfrac{n\pi x}{a}`,d:"n = 1, 2, 3, … Năng lượng lượng tử hóa, E ∝ n². a = 5 Å → E₁ = 1.51 eV."},
{c:2,m:1,n:"Xác suất xuyên hầm (E ≪ V₀)",t:R`T\approx16\,\dfrac{E}{V_0}\Big(1-\dfrac{E}{V_0}\Big)e^{-2k_2a},\qquad k_2=\dfrac{\sqrt{2m(V_0-E)}}{\hbar}`,d:"a: bề rộng rào. T giảm theo hàm mũ khi a tăng."},
{c:2,m:1,n:"Nguyên tử một electron (hydro)",t:R`E_n=-\dfrac{m_0e^{4}}{(4\pi\varepsilon_0)^{2}\,2\hbar^{2}n^{2}}=-\dfrac{13.6\ \text{eV}}{n^{2}}`,d:"Năng lượng âm: electron bị liên kết với hạt nhân."},
{c:2,m:1,n:"Các số lượng tử",t:R`n=1,2,\dots;\ \ l=0,\dots,n-1;\ \ m=-l,\dots,+l;\ \ s=\pm\tfrac12`,d:"Nguyên lý loại trừ Pauli: không có hai electron cùng bộ (n, l, m, s). Mỗi lớp n chứa 2n² trạng thái."},
{c:2,m:0,n:"Bậc thế (E < V₀): độ xuyên sâu",t:R`|\psi_2(x)|^{2}\propto e^{-2k_2x},\qquad d=\dfrac1{k_2}`,d:"Hệ số phản xạ R = 1 nhưng vẫn có xác suất hạt xuất hiện trong vùng II."},
{c:2,m:0,n:"Hệ số truyền qua chính xác (rào chữ nhật, E < V₀)",t:R`T=\left[1+\dfrac{V_0^{2}\sinh^{2}(k_2a)}{4E(V_0-E)}\right]^{-1}`,d:"Khi k₂a ≫ 1 sẽ về dạng gần đúng 16(E/V₀)(1−E/V₀)e^{−2k₂a}."},
{c:2,m:0,n:"Bán kính Bohr",t:R`a_0=\dfrac{4\pi\varepsilon_0\hbar^{2}}{m_0e^{2}}=0.529\ \text{Å}`,d:"Khoảng cách có xác suất lớn nhất với trạng thái n = 1."},
{c:2,m:0,n:"Hiệu ứng Compton",t:R`\lambda_f-\lambda_i=\dfrac{h}{m_ec}(1-\cos\theta),\qquad p_{\text{photon}}=\dfrac{h}{\lambda}`,d:"Photon mang động lượng — bằng chứng tính hạt của ánh sáng."},
/* ---------- Chương 3 ---------- */
{c:3,m:1,n:"Khối lượng hiệu dụng",t:R`\dfrac{1}{m^{*}}=\dfrac{1}{\hbar^{2}}\dfrac{d^{2}E}{dk^{2}},\qquad F=m^{*}a=-e\mathcal{E}`,d:"Đáy dải dẫn: E − E_c = ħ²k²/2m*ₙ. Đỉnh dải hóa trị: E_v − E = ħ²k²/2m*ₚ (lỗ trống có m*ₚ > 0, điện tích +e)."},
{c:3,m:1,n:"Mật độ trạng thái (3D)",t:R`g_c(E)=\dfrac{4\pi(2m_n^{*})^{3/2}}{h^{3}}\sqrt{E-E_c},\qquad g_v(E)=\dfrac{4\pi(2m_p^{*})^{3/2}}{h^{3}}\sqrt{E_v-E}`,d:"Số trạng thái trên một đơn vị thể tích, một đơn vị năng lượng. Tỉ lệ √E."},
{c:3,m:1,n:"Hàm phân bố Fermi–Dirac",t:R`f_F(E)=\dfrac{1}{1+\exp\!\big(\frac{E-E_F}{kT}\big)},\qquad \dfrac{N(E)}{g(E)}=f_F(E)`,d:"Xác suất một trạng thái ở năng lượng E bị electron chiếm. f(E_F) = ½ ở mọi T > 0."},
{c:3,m:1,n:"Gần đúng Boltzmann",t:R`E-E_F\gg kT:\quad f_F(E)\approx\exp\!\Big[-\dfrac{E-E_F}{kT}\Big]`,d:"Thường dùng khi E − E_F ≥ 3kT. kT(300 K) = 0.0259 eV."},
{c:3,m:1,n:"Xác suất trạng thái trống (lỗ trống)",t:R`1-f_F(E)=\dfrac{1}{1+\exp\!\big(\frac{E_F-E}{kT}\big)}`,d:"Đối xứng quanh E_F: xác suất chiếm ở E_F + ΔE bằng xác suất trống ở E_F − ΔE."},
{c:3,m:0,n:"Mô hình Kronig–Penney",t:R`P'\dfrac{\sin\alpha a}{\alpha a}+\cos\alpha a=\cos ka,\qquad \alpha^{2}=\dfrac{2mE}{\hbar^{2}},\ \ P'=\dfrac{mV_0ba}{\hbar^{2}}`,d:"Năng lượng cho phép khi vế trái nằm trong [−1, 1] → xuất hiện dải cho phép và dải cấm."},
{c:3,m:0,n:"Tính tuần hoàn của giản đồ E–k",t:R`\cos ka=\cos(ka+2n\pi)\ \Rightarrow\ -\dfrac{\pi}{a}\le k\le\dfrac{\pi}{a}`,d:"Giản đồ vùng rút gọn (vùng Brillouin thứ nhất)."},
{c:3,m:0,n:"Mật độ trạng thái electron tự do",t:R`g(E)=\dfrac{4\pi(2m)^{3/2}}{h^{3}}\sqrt{E}`,d:"Số trạng thái từ 0 đến 1 eV: ≈ 4.5×10²¹ cm⁻³."},
{c:3,m:0,n:"Phân bố Maxwell–Boltzmann & Bose–Einstein",t:R`f_{MB}=e^{-(E-E_F)/kT},\qquad f_{BE}=\dfrac{1}{e^{E/kT}-1}`,d:"MB: hạt phân biệt được. BE: photon, phonon (không bị Pauli). FD: electron."},
{c:3,m:0,n:"Bước sóng cắt hấp thụ",t:R`\lambda_c=\dfrac{hc}{E_g}\ \Rightarrow\ \lambda_c(\mu\text{m})\approx\dfrac{1.24}{E_g(\text{eV})}`,d:"Si: 1.11 μm; GaAs: 0.87 μm. GaAs vùng cấm thẳng, Si vùng cấm xiên."},
/* ---------- Chương 4 ---------- */
{c:4,m:1,n:"Nồng độ electron cân bằng",t:R`n_0=N_c\exp\!\Big[-\dfrac{E_c-E_F}{kT}\Big]`,d:"Hợp lệ khi E_c − E_F ≫ kT (bán dẫn không suy biến)."},
{c:4,m:1,n:"Nồng độ lỗ trống cân bằng",t:R`p_0=N_v\exp\!\Big[-\dfrac{E_F-E_v}{kT}\Big]`,d:"Hợp lệ khi E_F − E_v ≫ kT."},
{c:4,m:1,n:"Mật độ trạng thái hiệu dụng",t:R`N_c=2\Big(\dfrac{2\pi m_n^{*}kT}{h^{2}}\Big)^{3/2},\qquad N_v=2\Big(\dfrac{2\pi m_p^{*}kT}{h^{2}}\Big)^{3/2}`,d:"Si 300 K: N_c = 2.8×10¹⁹, N_v = 1.04×10¹⁹ cm⁻³."},
{c:4,m:1,n:"Đổi N_c, N_v và kT theo nhiệt độ",t:R`N(T)=N(300)\Big(\dfrac{T}{300}\Big)^{3/2},\qquad kT=0.0259\Big(\dfrac{T}{300}\Big)\ \text{eV}`,d:"Lỗi hay gặp nhất: đổi T mà quên đổi một trong hai đại lượng."},
{c:4,m:1,n:"Nồng độ hạt tải thuần",t:R`n_i^{2}=N_cN_v\exp\!\Big[-\dfrac{E_g}{kT}\Big]`,d:"Bán dẫn thuần: n₀ = p₀ = nᵢ. Si 300 K: nᵢ = 1.5×10¹⁰ cm⁻³ (giá trị chấp nhận)."},
{c:4,m:1,n:"Vị trí mức Fermi thuần",t:R`E_{Fi}-E_{\text{midgap}}=\tfrac34kT\ln\!\Big(\dfrac{m_p^{*}}{m_n^{*}}\Big)`,d:"Si: −12.8 meV — gần như nằm giữa dải cấm."},
{c:4,m:1,n:"Năng lượng ion hóa donor (mô hình Bohr)",t:R`E\approx-\dfrac{m^{*}}{m_0}\cdot\dfrac{1}{\varepsilon_r^{2}}\cdot13.6\ \text{eV},\qquad r_n=n^{2}\varepsilon_r\dfrac{m_0}{m^{*}}a_0`,d:"Si (m* = 0.26m₀, εᵣ = 11.7): ≈ 25.8 meV, r₁ ≈ 24 Å. Thực nghiệm P trong Si: 45 meV."},
{c:4,m:0,n:"Nồng độ electron dạng tích phân",t:R`n_0=\int_{E_c}^{\infty}g_c(E)\,f_F(E)\,dE`,d:"Gốc của mọi công thức nồng độ — n(E) = g_c(E)·f_F(E)."},
{c:4,m:0,n:"Phụ thuộc nhiệt độ của nᵢ",t:R`n_i(T)\propto T^{3/2}\exp\!\Big[-\dfrac{E_g}{2kT}\Big]`,d:"Si: 250 K → 7×10⁷; 400 K → 2.4×10¹² cm⁻³ (tăng ~34 000 lần)."},
{c:4,m:0,n:"Vị trí E_Fi so với các mép dải",t:R`E_c-E_{Fi}=kT\ln\dfrac{N_c}{n_i},\qquad E_{Fi}-E_v=kT\ln\dfrac{N_v}{n_i}`,d:"Hệ quả trực tiếp của n₀ = p₀ = nᵢ."},
/* ---------- Chương 5 ---------- */
{c:5,m:1,n:"Định luật tác dụng khối lượng",t:R`n_0\,p_0=n_i^{2}`,d:"Đúng cho mọi bán dẫn không suy biến ở cân bằng nhiệt (dùng gần đúng Boltzmann)."},
{c:5,m:1,n:"n₀, p₀ theo E_F − E_Fi",t:R`n_0=n_i\exp\!\Big(\dfrac{E_F-E_{Fi}}{kT}\Big),\qquad p_0=n_i\exp\!\Big(-\dfrac{E_F-E_{Fi}}{kT}\Big)`,d:"E_F > E_Fi → loại n; E_F < E_Fi → loại p."},
{c:5,m:1,n:"Trung hòa điện tích",t:R`n_0+N_a^{-}=p_0+N_d^{+}`,d:"Với Nₐ⁻ = Nₐ − pₐ, N_d⁺ = N_d − n_d. Ion hóa hoàn toàn: n₀ + Nₐ = p₀ + N_d."},
{c:5,m:1,n:"Nồng độ hạt tải đa số (bán dẫn loại n)",t:R`n_0=\dfrac{N_d-N_a}{2}+\sqrt{\Big(\dfrac{N_d-N_a}{2}\Big)^{2}+n_i^{2}}`,d:"Khi N_d − Nₐ ≫ nᵢ: n₀ ≈ N_d − Nₐ; rồi p₀ = nᵢ²/n₀."},
{c:5,m:1,n:"Nồng độ hạt tải đa số (bán dẫn loại p)",t:R`p_0=\dfrac{N_a-N_d}{2}+\sqrt{\Big(\dfrac{N_a-N_d}{2}\Big)^{2}+n_i^{2}}`,d:"Khi Nₐ − N_d ≫ nᵢ: p₀ ≈ Nₐ − N_d; rồi n₀ = nᵢ²/p₀."},
{c:5,m:1,n:"Vị trí mức Fermi theo pha tạp",t:R`E_c-E_F=kT\ln\dfrac{N_c}{n_0},\qquad E_F-E_v=kT\ln\dfrac{N_v}{p_0}`,d:"Loại n: n₀ ≈ N_d − Nₐ; loại p: p₀ ≈ Nₐ − N_d. Pha tạp càng mạnh, E_F càng gần mép dải."},
{c:5,m:1,n:"Mức Fermi so với mức Fermi thuần",t:R`E_F-E_{Fi}=kT\ln\dfrac{n_0}{n_i},\qquad E_{Fi}-E_F=kT\ln\dfrac{p_0}{n_i}`,d:"Hay dùng nhất khi vẽ giản đồ dải."},
{c:5,m:1,n:"Thống kê donor",t:R`n_d=\dfrac{N_d}{1+\frac12\exp\!\big(\frac{E_d-E_F}{kT}\big)}=N_d-N_d^{+}`,d:"Hệ số ½ (thừa số suy biến g = 2) do spin: mỗi donor chỉ nhận một electron."},
{c:5,m:1,n:"Không suy biến vs suy biến",t:R`\text{Không suy biến: } E_c-E_F\ge3kT\ \text{và}\ E_F-E_v\ge3kT`,d:"Suy biến khi pha tạp ~ N_c hoặc N_v: E_F đi vào dải dẫn/hóa trị, phải dùng tích phân Fermi–Dirac."},
{c:5,m:0,n:"Thống kê acceptor",t:R`p_a=\dfrac{N_a}{1+\frac1g\exp\!\big(\frac{E_F-E_a}{kT}\big)}=N_a-N_a^{-},\quad g=4`,d:"g = 4 cho mức acceptor trong Si và GaAs."},
{c:5,m:0,n:"Tỉ lệ electron còn ở mức donor",t:R`\dfrac{n_d}{n_d+n_0}=\dfrac{1}{1+\frac{N_c}{2N_d}\exp\!\big[-\frac{E_c-E_d}{kT}\big]}`,d:"P trong Si, N_d = 10¹⁶, 300 K: 0.41% → coi như ion hóa hoàn toàn."},
{c:5,m:0,n:"Tích phân Fermi–Dirac",t:R`n_0=\dfrac{2}{\sqrt\pi}N_cF_{1/2}(\eta_F),\quad F_{1/2}(\eta_F)=\int_0^\infty\dfrac{\eta^{1/2}d\eta}{1+e^{\eta-\eta_F}},\quad \eta_F=\dfrac{E_F-E_c}{kT}`,d:"Dùng khi gần đúng Boltzmann không đúng (E_F gần hoặc trong dải dẫn)."},
{c:5,m:0,n:"n₀p₀ theo các tham số vật liệu",t:R`n_0p_0=N_cN_v\exp\!\Big(-\dfrac{E_g}{kT}\Big)`,d:"Không phụ thuộc vị trí E_F → không phụ thuộc pha tạp."},
/* ---------- Chương 6 ---------- */
{c:6,m:1,n:"Vận tốc trôi & độ linh động",t:R`v_{dn}=-\mu_n\mathcal{E},\quad v_{dp}=\mu_p\mathcal{E},\qquad \mu_n=\dfrac{e\tau_{cn}}{m_{cn}^{*}},\ \ \mu_p=\dfrac{e\tau_{cp}}{m_{cp}^{*}}`,d:"τ_c: thời gian trung bình giữa hai va chạm. Đơn vị μ: cm²/V·s."},
{c:6,m:1,n:"Mật độ dòng trôi",t:R`J_{drf}=e(\mu_nn+\mu_pp)\mathcal{E}=\sigma\mathcal{E}`,d:"Bán dẫn pha tạp: chỉ cần số hạng hạt tải đa số."},
{c:6,m:1,n:"Độ dẫn & điện trở suất",t:R`\sigma=e(\mu_nn+\mu_pp),\qquad \rho=\dfrac1\sigma,\qquad R=\dfrac{\rho L}{A}`,d:"Loại n: ρ ≈ 1/(eμₙN_d). Thuần: σᵢ = e nᵢ(μₙ + μₚ)."},
{c:6,m:1,n:"Quy tắc Matthiessen",t:R`\dfrac1\mu=\dfrac1{\mu_L}+\dfrac1{\mu_I}`,d:"μ_L ∝ T^{−3/2} (tán xạ mạng), μ_I ∝ T^{3/2}/N_I (tán xạ tạp chất ion hóa). Giá trị nhỏ áp đảo."},
{c:6,m:1,n:"Mật độ dòng khuếch tán",t:R`J_{n,dif}=eD_n\dfrac{dn}{dx},\qquad J_{p,dif}=-eD_p\dfrac{dp}{dx}`,d:"Chú ý hai dấu khác nhau — lỗi thường gặp nhất trong đề thi."},
{c:6,m:1,n:"Mật độ dòng tổng",t:R`J=en\mu_n\mathcal{E}+ep\mu_p\mathcal{E}+eD_n\dfrac{dn}{dx}-eD_p\dfrac{dp}{dx}`,d:"Trôi + khuếch tán, chồng chập cho từng loại hạt tải."},
{c:6,m:1,n:"Hệ thức Einstein",t:R`\dfrac{D_n}{\mu_n}=\dfrac{D_p}{\mu_p}=\dfrac{kT}{e}`,d:"kT/e = 0.0259 V ở 300 K. Si: Dₙ ≈ 35, Dₚ ≈ 12.4 cm²/s."},
{c:6,m:1,n:"Trường nội do pha tạp không đồng đều",t:R`\mathcal{E}_x=-\Big(\dfrac{kT}{e}\Big)\dfrac{1}{N_d(x)}\dfrac{dN_d(x)}{dx}`,d:"Ở cân bằng, dòng trôi cân bằng dòng khuếch tán. Pha tạp hàm mũ → trường đều."},
{c:6,m:1,n:"Hiệu ứng Hall",t:R`V_H=\dfrac{I_xB_z}{epd}\ (\text{loại p}),\qquad V_H=-\dfrac{I_xB_z}{end}\ (\text{loại n})`,d:"d: bề dày theo phương B. Dấu V_H cho biết loại hạt tải."},
{c:6,m:1,n:"Độ linh động từ phép đo Hall",t:R`\mu_p=\dfrac{I_xL}{epV_xWd},\qquad \mu_n=\dfrac{I_xL}{enV_xWd}`,d:"L: chiều dài, W: bề rộng, d: bề dày mẫu."},
{c:6,m:0,n:"Hệ số Hall",t:R`R_H=\dfrac{V_Hd}{I_xB_z}=\dfrac{1}{ep}\ (\text{loại p}),\qquad \mu=|R_H|\,\sigma`,d:"R_H > 0: loại p; R_H < 0: loại n."},
{c:6,m:0,n:"Bão hòa vận tốc",t:R`v_d=\dfrac{\mu_0\mathcal{E}}{\big[1+(\mu_0\mathcal{E}/v_{sat})^{\beta}\big]^{1/\beta}}`,d:"v_sat ≈ 10⁷ cm/s trong Si. Ohm sai khi 𝓔 ≳ 10⁴ V/cm."},
{c:6,m:0,n:"Tốc độ va chạm cộng nghịch đảo",t:R`\dfrac1\tau=\dfrac1{\tau_L}+\dfrac1{\tau_I}`,d:"Nguồn gốc của quy tắc Matthiessen."},
{c:6,m:0,n:"Vận tốc nhiệt",t:R`\tfrac12m^{*}v_{th}^{2}=\tfrac32kT`,d:"v_th ~ 10⁷ cm/s ở 300 K; chuyển động nhiệt hỗn loạn, không sinh dòng."},
/* ---------- Chương 7 ---------- */
{c:7,m:1,n:"Nồng độ khi có hạt tải dư",t:R`n=n_0+\delta n,\qquad p=p_0+\delta p,\qquad np\ne n_i^{2}`,d:"Sinh do ánh sáng: δn = δp."},
{c:7,m:1,n:"Tốc độ tái hợp hạt thiểu số dư",t:R`R_n'=\dfrac{\delta n}{\tau_{n0}}\ (\text{loại p}),\qquad R_p'=\dfrac{\delta p}{\tau_{p0}}\ (\text{loại n})`,d:"Bơm mức thấp (LLI): δn ≪ hạt tải đa số. Trạng thái dừng: δn = g′τ."},
{c:7,m:1,n:"Suy giảm theo thời gian",t:R`\delta n(t)=\delta n(0)\,e^{-t/\tau_{n0}},\qquad \tau_{n0}=\dfrac{1}{\alpha_rp_0}`,d:"Sau khi ngắt sáng. Còn 10% sau t = τ·ln10 ≈ 2.3τ."},
{c:7,m:1,n:"Phương trình khuếch tán hạt thiểu số (loại n)",t:R`D_p\dfrac{\partial^{2}(\delta p_n)}{\partial x^{2}}-\mu_p\mathcal{E}\dfrac{\partial(\delta p_n)}{\partial x}+g'-\dfrac{\delta p_n}{\tau_{p0}}=\dfrac{\partial(\delta p_n)}{\partial t}`,d:"Với loại p, thay δpₙ → δnₚ, Dₚ → Dₙ, −μₚ → +μₙ, τₚ₀ → τₙ₀."},
{c:7,m:1,n:"Chiều dài khuếch tán",t:R`L_p=\sqrt{D_p\tau_{p0}},\qquad L_n=\sqrt{D_n\tau_{n0}}`,d:"Quãng đường trung bình hạt thiểu số khuếch tán trước khi tái hợp."},
{c:7,m:1,n:"Bơm ổn định tại bề mặt",t:R`\delta p(x)=\delta p(0)\,e^{-x/L_p}`,d:"Nghiệm dừng, 𝓔 = 0, g′ = 0 với x > 0."},
{c:7,m:1,n:"Chuẩn mức Fermi",t:R`n_0+\delta n=n_i\exp\!\Big(\dfrac{E_{Fn}-E_{Fi}}{kT}\Big),\qquad p_0+\delta p=n_i\exp\!\Big(\dfrac{E_{Fi}-E_{Fp}}{kT}\Big)`,d:"E_Fn − E_Fp = kT·ln(np/nᵢ²). Ở cân bằng E_Fn = E_Fp = E_F."},
{c:7,m:1,n:"Thời gian hồi phục điện môi",t:R`\tau_d=\dfrac{\varepsilon}{\sigma}`,d:"Si loại n 10¹⁵: τ_d ≈ 5 ps ≪ τ → tựa trung hòa δn ≈ δp gần như tức thì."},
{c:7,m:1,n:"Phương trình liên tục",t:R`\dfrac{\partial p}{\partial t}=-\dfrac1e\dfrac{\partial J_p}{\partial x}+g_p-\dfrac{p}{\tau_{pt}},\qquad \dfrac{\partial n}{\partial t}=\dfrac1e\dfrac{\partial J_n}{\partial x}+g_n-\dfrac{n}{\tau_{nt}}`,d:"Bảo toàn hạt trong một thể tích vi phân: thay đổi = dòng vào − dòng ra + sinh − tái hợp."},
{c:7,m:0,n:"Tái hợp trực tiếp",t:R`\dfrac{dn}{dt}=\alpha_r\big(n_i^{2}-np\big),\qquad R=\alpha_rnp`,d:"Ở cân bằng G = R = αᵣnᵢ²."},
{c:7,m:0,n:"Tái hợp Shockley–Read–Hall",t:R`R=\dfrac{np-n_i^{2}}{\tau_{p0}(n+n')+\tau_{n0}(p+p')},\quad n'=n_ie^{(E_t-E_{Fi})/kT}`,d:"τₙ₀ = 1/(CₙN_t), τₚ₀ = 1/(CₚN_t). Bẫy gần giữa dải cấm nguy hiểm nhất."},
{c:7,m:0,n:"Cộng thời gian sống",t:R`\dfrac{1}{\tau}=\dfrac{1}{\tau_{\text{SRH}}}+\dfrac{1}{\tau_{\text{rad}}}+\dfrac{1}{\tau_{\text{Auger}}}`,d:"Cơ chế nhanh nhất quyết định thời gian sống."},
{c:7,m:0,n:"Hệ số lưỡng cực",t:R`D'=\dfrac{D_nD_p(n+p)}{D_nn+D_pp},\qquad \mu'=\dfrac{\mu_n\mu_p(p-n)}{\mu_nn+\mu_pp}`,d:"LLI loại n: D′ → Dₚ, μ′ → −μₚ: hạt thiểu số điều khiển tất cả."},
{c:7,m:0,n:"Thí nghiệm Haynes–Shockley",t:R`\mu_p=\dfrac{d}{\mathcal{E}_0t_0},\qquad D_p=\dfrac{(\mu_p\mathcal{E}_0)^{2}(\Delta t)^{2}}{16\,t_0}`,d:"t₀: thời điểm đỉnh xung; Δt: bề rộng xung giữa hai thời điểm tín hiệu còn 1/e giá trị đỉnh."},
{c:7,m:0,n:"Vận tốc tái hợp bề mặt",t:R`D_p\dfrac{d(\delta p)}{dx}\Big|_{x=0}=s\,\delta p(0),\qquad s=\dfrac{D_p}{L_p}\Big[\dfrac{g'\tau_{p0}}{\delta p(0)}-1\Big]`,d:"Si trần: s ~ 10⁴–10⁶ cm/s; thụ động SiO₂ tốt: s ≈ 10 cm/s."},
{c:7,m:0,n:"Sinh đều và ngắt sáng",t:R`\delta p(t)=g'\tau_{p0}\big(1-e^{-t/\tau_{p0}}\big)\ \ \text{(bật)},\qquad \delta p(t)=\delta p(0)e^{-t/\tau_{p0}}\ \ \text{(tắt)}`,d:"Trạng thái dừng đạt sau vài τ."},
/* ---------- Chương 8 ---------- */
{c:8,m:1,n:"Rào thế nội tại",t:R`V_{bi}=\dfrac{kT}{e}\ln\!\Big(\dfrac{N_aN_d}{n_i^{2}}\Big)`,d:"Phụ thuộc logarit: đổi pha tạp 10 lần chỉ đổi V_bi khoảng 60 mV. Si thường 0.6 – 0.9 V."},
{c:8,m:1,n:"Trung hòa điện tích trong vùng nghèo",t:R`N_a\,x_p=N_d\,x_n`,d:"Bên pha tạp ít có vùng nghèo rộng hơn."},
{c:8,m:1,n:"Bề rộng vùng nghèo",t:R`W=\sqrt{\dfrac{2\varepsilon_s(V_{bi}+V_R)}{e}\Big[\dfrac{N_a+N_d}{N_aN_d}\Big]}`,d:"Cân bằng: V_R = 0. Phân cực thuận: thay V_R bằng −V_a. Mối nối nhảy bậc, pha tạp đều."},
{c:8,m:1,n:"Bề rộng nghèo mỗi phía",t:R`x_n=W\,\dfrac{N_a}{N_a+N_d},\qquad x_p=W\,\dfrac{N_d}{N_a+N_d}`,d:"Cách viết gọn, tương đương hai công thức căn trong slide: tính W trước rồi chia theo tỉ lệ pha tạp."},
{c:8,m:1,n:"Điện trường cực đại",t:R`|\mathcal{E}_{max}|=\dfrac{eN_dx_n}{\varepsilon_s}=\dfrac{eN_ax_p}{\varepsilon_s}=\dfrac{2(V_{bi}+V_R)}{W}`,d:"Tại mối nối luyện kim x = 0. Nhớ bằng tam giác: ½·W·𝓔max = tổng thế."},
{c:8,m:1,n:"Điện dung chuyển tiếp",t:R`C'=\dfrac{\varepsilon_s}{W}=\sqrt{\dfrac{e\varepsilon_sN_aN_d}{2(V_{bi}+V_R)(N_a+N_d)}},\qquad C=C'A`,d:"Đơn vị F/cm². Giảm khi V_R tăng."},
{c:8,m:1,n:"Chuyển tiếp một phía & đo C–V",t:R`W\approx\sqrt{\dfrac{2\varepsilon_s(V_{bi}+V_R)}{eN_d}},\qquad \Big(\dfrac{1}{C'}\Big)^{2}=\dfrac{2(V_{bi}+V_R)}{e\varepsilon_sN_d}`,d:"Với p⁺n. Đồ thị (1/C′)² theo V_R: cắt trục tại −V_bi, độ dốc 2/(eεN_d)."},
{c:8,m:1,n:"Điện áp đánh thủng (một phía)",t:R`V_B=\dfrac{\varepsilon_s\mathcal{E}_{crit}^{2}}{2eN_B}`,d:"N_B: pha tạp bên loãng. Si 4×10¹⁵ cm⁻³: V_B khoảng 100 V."},
{c:8,m:0,n:"Điện trường trong vùng nghèo",t:R`\mathcal{E}=-\dfrac{eN_a}{\varepsilon_s}(x+x_p)\ (x\le0),\qquad \mathcal{E}=-\dfrac{eN_d}{\varepsilon_s}(x_n-x)\ (x\ge0)`,d:"Tích phân phương trình Poisson, 𝓔 = 0 tại hai mép."},
{c:8,m:0,n:"Điện thế trong vùng nghèo",t:R`\phi=\dfrac{eN_a}{2\varepsilon_s}(x+x_p)^{2}\ (x\le0),\qquad V_{bi}=\dfrac{e}{2\varepsilon_s}\big(N_dx_n^{2}+N_ax_p^{2}\big)`,d:"Chọn φ = 0 tại −x_p. Đây là bước trung gian để suy ra W."},
{c:8,m:0,n:"Điều kiện thác lũ",t:R`1-\dfrac{1}{M_n}=\int_0^{W}\alpha\,dx,\qquad M_n\to\infty:\ \int_0^{W}\alpha\,dx=1`,d:"α: số cặp sinh ra trên mỗi cm đường đi, giả thiết αₙ = αₚ."},
{c:8,m:0,n:"Chuyển tiếp tuyến tính",t:R`x_0=\Big[\dfrac{3\varepsilon_s}{2ea}(V_{bi}+V_R)\Big]^{1/3},\qquad C'=\Big[\dfrac{ea\varepsilon_s^{2}}{12(V_{bi}+V_R)}\Big]^{1/3}`,d:"a: gradient pha tạp (cm⁻⁴), ρ = eax. Điện dung giảm chậm hơn: số mũ −1/3."},
{c:8,m:0,n:"Siêu nhọn & varactor",t:R`C=C_0(V_{bi}+V_R)^{-1/(m+2)},\qquad f_r=\dfrac{1}{2\pi\sqrt{LC}}`,d:"N = Bx^m. m = 0: đều; 1: tuyến tính; −3/2: tần số cộng hưởng tỉ lệ thuận với điện áp."},
/* ---------- Chương 9 ---------- */
{c:9,m:1,n:"Điều kiện biên hạt thiểu số",t:R`n_p(-x_p)=n_{p0}\,e^{V_a/V_t},\qquad p_n(x_n)=p_{n0}\,e^{V_a/V_t}`,d:"n_p0 = nᵢ²/Nₐ, p_n0 = nᵢ²/N_d. Mỗi 60 mV (300 K) tăng 10 lần."},
{c:9,m:1,n:"Phân bố hạt thiểu số dư (điốt dài)",t:R`\delta p_n(x)=p_{n0}\big[e^{V_a/V_t}-1\big]e^{(x_n-x)/L_p}`,d:"Phía p tương tự với n_p0, Lₙ và (x_p + x). Điều kiện: vùng trung hòa dài hơn hẳn L."},
{c:9,m:1,n:"Phương trình điốt lý tưởng",t:R`J=J_s\Big[\exp\!\Big(\dfrac{eV_a}{kT}\Big)-1\Big]`,d:"Ngược và |V| ≫ Vₜ: J ≈ −J_s."},
{c:9,m:1,n:"Mật độ dòng bão hòa ngược",t:R`J_s=\dfrac{eD_pp_{n0}}{L_p}+\dfrac{eD_nn_{p0}}{L_n}=en_i^{2}\Big[\dfrac{1}{N_a}\sqrt{\dfrac{D_n}{\tau_{n0}}}+\dfrac{1}{N_d}\sqrt{\dfrac{D_p}{\tau_{p0}}}\Big]`,d:"Bên pha tạp loãng quyết định. Si: cỡ 10⁻¹¹ A/cm²."},
{c:9,m:1,n:"Dòng sinh khi phân cực ngược",t:R`J_{gen}=\dfrac{en_iW}{2\tau_0},\qquad J_R=J_s+J_{gen}`,d:"τ₀ = (τp0 + τn0)/2. Tăng theo W nên dòng ngược thật không bão hòa; ở Si thường ≫ J_s."},
{c:9,m:1,n:"Dòng tái hợp & hệ số lý tưởng",t:R`J_{rec}=\dfrac{eWn_i}{2\tau_0}e^{V_a/2V_t},\qquad I=I_s\Big[\exp\!\Big(\dfrac{V_a}{nV_t}\Big)-1\Big]`,d:"n = 1: khuếch tán; n = 2: tái hợp trong vùng nghèo hoặc bơm mức cao."},
{c:9,m:1,n:"Điện trở khuếch tán (tín hiệu nhỏ)",t:R`r_d=\dfrac{1}{g_d}=\dfrac{nV_t}{I_{DQ}}`,d:"1 mA → 25.9 Ω ở 300 K. Không phải V/I."},
{c:9,m:1,n:"Điện dung khuếch tán",t:R`C_d=\dfrac{1}{2V_t}\big(I_{p0}\tau_{p0}+I_{n0}\tau_{n0}\big)`,d:"Tỉ lệ với dòng phân cực và thời gian sống. Áp đảo C_j khi phân cực thuận."},
{c:9,m:0,n:"Điốt ngắn",t:R`J_p=\dfrac{eD_pp_{n0}}{W_n}\big[e^{V_a/V_t}-1\big]\qquad(W_n\ll L_p)`,d:"Phân bố tuyến tính; thay L_p bằng W_n."},
{c:9,m:0,n:"Bơm mức cao",t:R`\delta n\approx\delta p\approx n_i\,e^{V_a/2V_t}\ \Rightarrow\ I\propto e^{V_a/2V_t}`,d:"Khi hạt dư vượt nồng độ hạt đa số."},
{c:9,m:0,n:"Nhiệt độ & dòng bão hòa",t:R`I_s\propto n_i^{2}\propto T^{3}e^{-E_g/kT}`,d:"Si: tăng khoảng 4 lần mỗi 10 °C. Giữ dòng không đổi thì V_a giảm 1.7 – 2 mV/°C."},
{c:9,m:0,n:"Dẫn nạp tín hiệu nhỏ & điện trở nối tiếp",t:R`Y=g_d+j\omega C_d,\qquad V_{app}=V_a+Ir_s`,d:"Mạch đầy đủ: r_s nối tiếp với (r_d ∥ C_d ∥ C_j)."},
/* ---------- Chương 10 ---------- */
{c:10,m:1,n:"Rào Schottky lý tưởng",t:R`\phi_{B0}=\phi_m-\chi`,d:"Rào mà electron phía kim loại nhìn thấy; không phụ thuộc pha tạp."},
{c:10,m:1,n:"Rào nội tại phía bán dẫn",t:R`V_{bi}=\phi_{B0}-\phi_n,\qquad \phi_n=\dfrac{kT}{e}\ln\dfrac{N_c}{N_d}`,d:"Đây là rào thay đổi theo điện áp: V_bi + V_R (ngược), V_bi − V_a (thuận)."},
{c:10,m:1,n:"Vùng nghèo Schottky",t:R`W=\sqrt{\dfrac{2\varepsilon_s(V_{bi}+V_R)}{eN_d}},\qquad |\mathcal{E}_{max}|=\dfrac{eN_dW}{\varepsilon_s}`,d:"Giống chuyển tiếp p⁺n; toàn bộ vùng nghèo nằm trong bán dẫn."},
{c:10,m:1,n:"Rào thực từ phép đo C–V",t:R`\Big(\dfrac1{C'}\Big)^{2}=\dfrac{2(V_{bi}+V_R)}{e\varepsilon_sN_d}\ \Rightarrow\ \phi_{Bn}=V_{bi}+\phi_n`,d:"Giao điểm cho V_bi, độ dốc cho N_d, rồi tính φₙ."},
{c:10,m:1,n:"Dòng điốt Schottky (phát xạ nhiệt)",t:R`J=J_{sT}\big[e^{V_a/V_t}-1\big],\qquad J_{sT}=A^{*}T^{2}\exp\!\Big(-\dfrac{e\phi_{Bn}}{kT}\Big)`,d:"Dòng hạt đa số. J_sT lớn hơn J_s của pn khoảng 5 – 7 bậc nên điện áp mở chỉ ~0.3 V."},
{c:10,m:1,n:"Điều kiện tiếp xúc Ohm lý tưởng",t:R`\text{loại n: }\phi_m<\phi_s,\qquad \text{loại p: }\phi_m>\phi_s`,d:"φ_s = χ + φₙ. Thực tế thường dùng lớp n⁺ hoặc p⁺ để xuyên hầm."},
{c:10,m:1,n:"Quy tắc Anderson (bậc dải)",t:R`\Delta E_c=e(\chi_n-\chi_P),\qquad \Delta E_c+\Delta E_v=\Delta E_g`,d:"Chữ hoa: vật liệu vùng cấm rộng. Ge/GaAs: 0.06 eV và 0.70 eV."},
{c:10,m:0,n:"Hạ rào do lực ảnh",t:R`\Delta\phi=\sqrt{\dfrac{e\mathcal{E}}{4\pi\varepsilon_s}},\qquad x_m=\sqrt{\dfrac{e}{16\pi\varepsilon_s\mathcal{E}}}`,d:"φ_Bn = φ_B0 − Δφ. Thường vài chục mV, nhưng nằm trong hàm mũ."},
{c:10,m:0,n:"Hằng số Richardson hiệu dụng",t:R`A^{*}=\dfrac{4\pi em_n^{*}k^{2}}{h^{3}}=120\,\dfrac{m_n^{*}}{m_0}\ \text{A/(K}^2\text{cm}^2)`,d:"Ví dụ trong giáo trình dùng 114 cho Si."},
{c:10,m:0,n:"Ghim mức Fermi",t:R`D_{it}\to\infty:\ \phi_{Bn}=\tfrac1e(E_g-e\phi_0),\qquad D_{it}\delta\to0:\ \phi_{Bn}=\phi_m-\chi`,d:"φ₀: mức trung hòa của trạng thái giao diện, đo từ E_v. GaAs bị ghim quanh 0.8 V."},
{c:10,m:0,n:"Điện trở tiếp xúc riêng",t:R`R_c=\Big(\dfrac{\partial J}{\partial V}\Big)^{-1}_{V=0}=\dfrac{(kT/e)\,e^{e\phi_{Bn}/kT}}{A^{*}T^{2}}\ \text{(pha loãng)}`,d:"Đơn vị Ω·cm². Không phụ thuộc pha tạp khi N_d < 10¹⁸."},
{c:10,m:0,n:"Tiếp xúc xuyên hầm",t:R`J_t\propto e^{-e\phi_{Bn}/E_{oo}},\quad E_{oo}=\dfrac{e\hbar}{2}\sqrt{\dfrac{N_d}{\varepsilon_sm_n^{*}}},\quad R_c\propto\exp\!\Big(\dfrac{2\sqrt{\varepsilon_sm_n^{*}}}{\hbar}\dfrac{\phi_{Bn}}{\sqrt{N_d}}\Big)`,d:"Áp đảo khi N_d > 10¹⁹ cm⁻³."},
{c:10,m:0,n:"Dị thể nP: rào nội tại",t:R`V_{bi}=\phi_{sP}-\phi_{sn},\qquad eV_{bi}=\Delta E_v+kT\ln\!\Big(\dfrac{p_{po}}{p_{no}}\cdot\dfrac{N_{vn}}{N_{vP}}\Big)`,d:"p_po: lỗ trống phía P; p_no = nᵢ²/N_d phía n."},
{c:10,m:0,n:"Dị thể nP: vùng nghèo",t:R`x_n=\sqrt{\dfrac{2\varepsilon_n\varepsilon_PN_{aP}V_{bi}}{eN_{dn}(\varepsilon_nN_{dn}+\varepsilon_PN_{aP})}},\qquad N_{dn}x_n=N_{aP}x_P`,d:"Điều kiện biên: ε𝓔 liên tục tại x = 0, nên 𝓔 nhảy bậc nếu hai ε khác nhau."},
{c:10,m:0,n:"Giếng tam giác của 2-DEG",t:R`V(z)=e\mathcal{E}z\ (z>0),\qquad V=\infty\ (z<0)`,d:"Năng lượng theo z bị lượng tử hóa (E₀, E₁…), chuyển động theo x, y tự do."}
];

/* Hằng số */
window.CONSTS = [
  ["Điện tích electron","e","1.60 × 10⁻¹⁹ C"],
  ["Khối lượng electron tự do","m₀","9.11 × 10⁻³¹ kg"],
  ["Hằng số Planck","h","6.625 × 10⁻³⁴ J·s = 4.135 × 10⁻¹⁵ eV·s"],
  ["Hằng số Planck rút gọn","ħ = h/2π","1.054 × 10⁻³⁴ J·s"],
  ["Hằng số Boltzmann","k","1.38 × 10⁻²³ J/K = 8.62 × 10⁻⁵ eV/K"],
  ["Nhiệt năng ở 300 K","kT","0.0259 eV (kT/e = 0.0259 V)"],
  ["Hằng số điện môi chân không","ε₀","8.85 × 10⁻¹⁴ F/cm"],
  ["Tốc độ ánh sáng","c","2.998 × 10¹⁰ cm/s"],
  ["Số Avogadro","N_A","6.02 × 10²³ mol⁻¹"],
  ["Bán kính Bohr","a₀","0.529 Å"],
  ["Electron-volt","1 eV","1.60 × 10⁻¹⁹ J"],
  ["Angstrom","1 Å","10⁻⁸ cm = 10⁻¹⁰ m"]
];

/* Tính chất vật liệu ở 300 K (Neamen, Phụ lục B) */
window.MATS = {
  Si:  {Eg:1.12, a:5.43, er:11.7, chi:4.01, Nc:2.8e19, Nv:1.04e19, ni:1.5e10, mn:1.08, mp:0.56, mcn:0.26, mcp:0.37, un:1350, up:480, dd:0.045, da:0.045, N:5.0e22},
  GaAs:{Eg:1.42, a:5.65, er:13.1, chi:4.07, Nc:4.7e17, Nv:7.0e18, ni:1.8e6,  mn:0.067,mp:0.48, mcn:0.067,mcp:0.48, un:8500, up:400, dd:0.0058,da:0.028, N:4.42e22},
  Ge:  {Eg:0.66, a:5.65, er:16.0, chi:4.13, Nc:1.04e19,Nv:6.0e18, ni:2.4e13, mn:0.55, mp:0.37, mcn:0.12, mcp:0.28, un:3900, up:1900,dd:0.012, da:0.0104,N:4.42e22}
};

/* Trắc nghiệm cuối chương: q = câu hỏi, o = lựa chọn, a = đáp án đúng (chỉ số), w = giải thích */
window.QUIZ = {
ch1:[
 {q:"Ô cơ sở FCC chứa bao nhiêu nguyên tử?",o:["1","2","4","8"],a:2,w:"8 góc × ⅛ + 6 mặt × ½ = 1 + 3 = 4."},
 {q:"Một mặt cắt các trục tại x = 1a, y = 2a, z = ∞ (song song trục z). Chỉ số Miller là",o:["(120)","(210)","(1 ½ 0)","(012)"],a:1,w:"Nghịch đảo (1, ½, 0) → nhân 2 → (210)."},
{q:"Cấu trúc tinh thể của Si và Ge là",o:["Lập phương tâm khối","Kim cương — hai mạng FCC lồng nhau lệch ¼ đường chéo","Lục giác xếp chặt","Zincblende với hai loại nguyên tử"],a:1,w:"Kim cương: mọi nguyên tử cùng loại, mỗi nguyên tử liên kết với 4 lân cận theo hình tứ diện. Zincblende (GaAs) có hai loại nguyên tử."},
 {q:"Phương pháp nào nuôi lớp đơn tinh thể mỏng trên đế ở nhiệt độ thấp hơn nhiệt độ nóng chảy, cho phép điều khiển pha tạp chính xác trong chân không?",o:["Czochralski","Tinh chế vùng","Epitaxy chùm phân tử (MBE)","Khuếch tán tạp chất"],a:2,w:"MBE bốc bay nguyên tử bán dẫn và tạp chất lên đế trong chân không, điều khiển pha tạp rất chính xác."}
],
ch2:[
 {q:"Một electron có vận tốc 10⁵ m/s. Bước sóng de Broglie xấp xỉ",o:["0.727 Å","7.27 Å","72.7 Å","727 Å"],a:2,w:"λ = h/mv = 6.625×10⁻³⁴ / (9.11×10⁻³¹ × 10⁵) = 7.27×10⁻⁹ m = 72.7 Å."},
 {q:"Trong giếng thế vô hạn, nếu tăng bề rộng giếng a lên gấp đôi thì E₁",o:["tăng gấp đôi","giảm một nửa","giảm 4 lần","không đổi"],a:2,w:"Eₙ = n²π²ħ²/(2ma²) ∝ 1/a²."},
 {q:"Với rào thế E < V₀, khi bề rộng rào tăng thì xác suất xuyên hầm",o:["giảm tuyến tính","giảm theo hàm mũ","tăng","bằng 0 ngay lập tức"],a:1,w:"T ∝ exp(−2k₂a)."},
 {q:"Số trạng thái lượng tử (kể cả spin) của lớp n = 2 là",o:["2","4","8","18"],a:2,w:"2n² = 8: một trạng thái 2s và ba trạng thái 2p, mỗi trạng thái hai spin."}
],
ch3:[
 {q:"Khối lượng hiệu dụng của electron tỉ lệ nghịch với",o:["độ dốc dE/dk","độ cong d²E/dk²","bề rộng vùng cấm","nhiệt độ"],a:1,w:"1/m* = (1/ħ²)·d²E/dk². Dải càng cong thì m* càng nhỏ."},
 {q:"Xác suất một trạng thái ở E = E_F + kT bị chiếm là",o:["50%","36.8%","26.9%","2.7%"],a:2,w:"f = 1/(1 + e) = 0.269."},
 {q:"Khi nào dùng được gần đúng Boltzmann cho electron?",o:["E − E_F ≫ kT","E = E_F","T = 0 K","E − E_F < 0"],a:0,w:"Khi E − E_F ≥ ~3kT, số hạng 1 trong mẫu số bỏ qua được."},
 {q:"Si là bán dẫn vùng cấm xiên nghĩa là",o:["đáy dải dẫn và đỉnh dải hóa trị ở cùng k","đáy dải dẫn và đỉnh dải hóa trị ở các giá trị k khác nhau","Eg < 0","không có dải cấm"],a:1,w:"Chuyển mức cần thêm phonon để bảo toàn động lượng → Si phát quang kém, GaAs (vùng cấm thẳng) dùng cho LED, laser."}
],
ch4:[
 {q:"Si ở 300 K có E_F dưới E_c 0.25 eV. n₀ bằng (N_c = 2.8×10¹⁹ cm⁻³)",o:["1.8×10¹³ cm⁻³","1.8×10¹⁵ cm⁻³","2.8×10¹⁹ cm⁻³","6.4×10⁻⁵ cm⁻³"],a:1,w:"n₀ = 2.8×10¹⁹·exp(−0.25/0.0259) = 2.8×10¹⁹ × 6.4×10⁻⁵ ≈ 1.8×10¹⁵ cm⁻³."},
 {q:"Khi đổi nhiệt độ, những đại lượng nào phải đổi theo?",o:["Chỉ kT","Chỉ N_c, N_v","Cả N_c, N_v (∝ T^{3/2}) và kT (∝ T)","Không đại lượng nào"],a:2,w:"Quên một trong hai là lỗi phổ biến nhất của chương."},
 {q:"Vì sao E_Fi của Si hơi thấp hơn tâm dải cấm?",o:["Vì mₚ* < mₙ* nên số hạng (3/4)kT·ln(mₚ*/mₙ*) âm","Vì Eg giảm theo T","Vì có tạp chất","Vì N_c < N_v"],a:0,w:"mₚ* = 0.56 < mₙ* = 1.08 → ln < 0 → lệch −12.8 meV."},
 {q:"Phosphorus (nhóm V) trong Si đóng vai trò",o:["acceptor, mức Eₐ gần E_v","donor, mức E_d gần E_c","tạp chất lưỡng tính","bẫy giữa dải cấm"],a:1,w:"Electron thứ 5 liên kết yếu (~45 meV) nên dễ bị kích thích lên dải dẫn."}
],
ch5:[
 {q:"Si 300 K pha tạp N_d = 5×10¹⁵, Nₐ = 2×10¹⁵ cm⁻³. p₀ xấp xỉ",o:["2.25×10⁴ cm⁻³","7.5×10⁴ cm⁻³","3×10¹⁵ cm⁻³","1.5×10¹⁰ cm⁻³"],a:1,w:"n₀ ≈ 3×10¹⁵ → p₀ = (1.5×10¹⁰)²/3×10¹⁵ = 7.5×10⁴ cm⁻³."},
 {q:"Bán dẫn bị suy biến (degenerate) khi",o:["E_F nằm giữa dải cấm","pha tạp rất cao, E_F đi vào dải dẫn hoặc dải hóa trị","nhiệt độ thấp","N_d = Nₐ"],a:1,w:"Khi đó gần đúng Boltzmann sai, phải dùng tích phân Fermi–Dirac."},
 {q:"Hiện tượng đóng băng (freeze-out) xảy ra khi",o:["T rất cao","T rất thấp, electron quay lại mức donor","pha tạp quá cao","chiếu sáng mạnh"],a:1,w:"Ở T → 0 K, không còn đủ nhiệt năng để ion hóa donor, n₀ → 0."},
 {q:"Tăng N_d trong bán dẫn loại n thì E_c − E_F",o:["tăng","giảm","không đổi","đổi dấu ngay"],a:1,w:"E_c − E_F = kT·ln(N_c/N_d): N_d tăng → E_F tiến gần E_c."}
],
ch6:[
 {q:"GaAs loại n, N_d = 10¹⁶ cm⁻³, μₙ = 8500 cm²/V·s, 𝓔 = 10 V/cm. Mật độ dòng trôi",o:["13.6 A/cm²","136 A/cm²","1360 A/cm²","0.136 A/cm²"],a:1,w:"J = eμₙn𝓔 = 1.6×10⁻¹⁹ × 8500 × 10¹⁶ × 10 = 136 A/cm²."},
 {q:"μ_L = 1350, μ_I = 350 cm²/V·s. Độ linh động tổng hợp",o:["1700","850","≈ 278","≈ 350"],a:2,w:"1/μ = 1/1350 + 1/350 → μ ≈ 278 cm²/V·s."},
 {q:"Với mẫu loại n đo Hall, điện áp Hall V_H",o:["dương","âm","bằng 0","không phụ thuộc B"],a:1,w:"V_H = −IₓB_z/(end) < 0 với electron."},
 {q:"Hệ thức Einstein cho biết",o:["D/μ = kT/e","D·μ = kT","D = μ","μ = eτ/m*"],a:0,w:"Khuếch tán và trôi đều do cùng các quá trình tán xạ, nên D và μ liên hệ qua kT/e."}
],
ch7:[
 {q:"Si loại p, Nₐ = 5×10¹⁶, g′ = 2×10²⁰ cm⁻³s⁻¹, τₙ₀ = 0.5 μs. δn ở trạng thái dừng",o:["10¹² cm⁻³","10¹⁴ cm⁻³","10¹⁶ cm⁻³","5×10¹⁶ cm⁻³"],a:1,w:"δn = g′τₙ₀ = 2×10²⁰ × 5×10⁻⁷ = 10¹⁴ cm⁻³ ≪ p₀ → bơm mức thấp."},
 {q:"Dưới bơm mức thấp trong bán dẫn loại n, hệ số khuếch tán lưỡng cực D′ ≈",o:["Dₙ","Dₚ","Dₙ + Dₚ","0"],a:1,w:"n ≫ p → D′ → Dₚ, μ′ → −μₚ: hạt tải thiểu số (lỗ trống) quyết định."},
 {q:"Thời gian hồi phục điện môi τ_d = ε/σ của Si loại n 10¹⁵ cm⁻³ cỡ",o:["ps","μs","ms","s"],a:0,w:"τ_d ≈ 4.8 ps ≪ thời gian sống ~μs → giả thiết tựa trung hòa δn ≈ δp."},
 {q:"Khi chiếu sáng một mẫu loại n ở mức thấp, chuẩn mức Fermi nào dịch chuyển nhiều?",o:["E_Fn","E_Fp","Cả hai như nhau","Không mức nào"],a:1,w:"n gần như không đổi nên E_Fn ≈ E_F; p tăng nhiều bậc nên E_Fp tụt mạnh xuống dưới E_Fi."}
],
ch8:[
 {q:"Chuyển tiếp p⁺n có N_a ≫ N_d. Vùng nghèo nằm chủ yếu ở",o:["phía p⁺","phía n","đều hai bên","không có vùng nghèo"],a:1,w:"Nₐxₚ = N_dxₙ nên xₙ/xₚ = Nₐ/N_d ≫ 1: bên pha loãng gánh gần hết."},
 {q:"Tăng N_a lên 10 lần (300 K) thì V_bi",o:["tăng 10 lần","tăng khoảng 60 mV","giảm khoảng 60 mV","không đổi"],a:1,w:"ΔV_bi = Vₜ·ln10 = 0.0259 × 2.303 ≈ 0.060 V."},
 {q:"Một chuyển tiếp có V_bi + V_R tăng 4 lần. W và C′ thay đổi thế nào?",o:["W ×4, C′ ÷4","W ×2, C′ ÷2","W ÷2, C′ ×2","W ×2, C′ không đổi"],a:1,w:"W ∝ √(V_bi + V_R) nên tăng 2 lần; C′ = ε/W giảm 2 lần."},
 {q:"W = 2 μm khi V_bi + V_R = 10 V. Điện trường cực đại bằng",o:["5×10⁴ V/cm","10⁵ V/cm","2×10⁵ V/cm","5×10⁶ V/cm"],a:1,w:"𝓔max = 2V/W = 2 × 10 / (2×10⁻⁴ cm) = 10⁵ V/cm. Nhớ đổi μm sang cm."},
 {q:"Đánh thủng Zener khác thác lũ ở chỗ nó",o:["cần vùng nghèo rộng","là xuyên hầm trực tiếp giữa hai dải, gặp ở pha tạp rất cao","do nhiệt độ cao","chỉ có ở phân cực thuận"],a:1,w:"Pha tạp cao làm vùng nghèo rất mỏng, electron xuyên hầm từ dải hóa trị bên p sang dải dẫn bên n."}
],
ch9:[
 {q:"Ở 300 K, tăng V_a thêm 0.12 V thì dòng điốt lý tưởng tăng khoảng",o:["2 lần","10 lần","100 lần","1000 lần"],a:2,w:"Mỗi 60 mV là một bậc 10: 120 mV là hai bậc."},
 {q:"Si có N_d = 10¹⁶, V_a = 0.60 V. Nồng độ lỗ trống tại mép vùng nghèo phía n khoảng",o:["2.25×10⁴ cm⁻³","2.6×10¹⁴ cm⁻³","10¹⁶ cm⁻³","1.5×10¹⁰ cm⁻³"],a:1,w:"pₙ = 2.25×10⁴ × e^(0.60/0.0259) ≈ 2.6×10¹⁴ cm⁻³."},
 {q:"Đo được n ≈ 2 ở điện áp thuận thấp. Cơ chế chiếm ưu thế là",o:["khuếch tán trong vùng trung hòa","tái hợp trong vùng nghèo","đánh thủng thác lũ","điện trở nối tiếp"],a:1,w:"J_rec ∝ e^(V_a/2Vₜ) nên n = 2."},
 {q:"Dòng ngược thật của điốt Si tăng chậm theo V_R vì",o:["V_bi tăng","vùng nghèo rộng ra nên dòng sinh tăng","độ linh động tăng","pha tạp thay đổi"],a:1,w:"J_gen = enᵢW/2τ₀, mà W ∝ √(V_bi + V_R)."},
 {q:"Điốt p⁺n có I_DQ = 2 mA, τ_p0 = 1 μs. r_d và C_d là",o:["12.95 Ω và 38.6 nF","25.9 Ω và 19.3 nF","12.95 Ω và 38.6 pF","325 Ω và 38.6 nF"],a:0,w:"r_d = 25.9 mV / 2 mA = 12.95 Ω; C_d = Iτ/(2Vₜ) = 2×10⁻³ × 10⁻⁶ / 0.0518 = 38.6 nF."}
],
ch10:[
 {q:"Kim loại φₘ = 5.1 V trên n-Si (χ = 4.01 V). Rào Schottky lý tưởng là",o:["9.11 V","1.09 V","0.54 V","0.206 V"],a:1,w:"φ_B0 = φₘ − χ = 5.10 − 4.01 = 1.09 V."},
 {q:"Tăng điện áp ngược lên điốt Schottky thì rào nào thay đổi nhiều?",o:["rào nhìn từ kim loại φ_B0","rào nhìn từ bán dẫn","cả hai như nhau","không rào nào"],a:1,w:"Rào phía bán dẫn thành V_bi + V_R; φ_B0 chỉ giảm rất nhẹ do lực ảnh."},
 {q:"Điốt Schottky đóng ngắt nhanh hơn điốt pn vì",o:["điện dung bằng 0","dòng do hạt đa số, không có hạt thiểu số tích trữ","rào cao hơn","pha tạp thấp hơn"],a:1,w:"Không phải chờ rút hoặc tái hợp hạt thiểu số khi chuyển sang ngược."},
 {q:"Cách thực tế nhất để làm tiếp xúc Ohm trên n-Si là",o:["chọn kim loại có φₘ thật lớn","pha tạp n⁺ rất đậm ở mặt để electron xuyên hầm","giảm pha tạp ở mặt","thêm lớp oxit dày"],a:1,w:"W ∝ 1/√N_d: pha đậm làm rào chỉ còn vài nm, R_c giảm nhiều bậc."},
 {q:"2-DEG ở AlGaAs/GaAs có độ linh động rất cao vì",o:["GaAs có vùng cấm rộng","electron nằm tách khỏi ion donor sinh ra nó","nhiệt độ thấp hơn","có nhiều lỗ trống"],a:1,w:"Donor nằm trong AlGaAs, electron chạy trong GaAs không pha tạp: tán xạ tạp chất ion hóa giảm mạnh."}
]};
