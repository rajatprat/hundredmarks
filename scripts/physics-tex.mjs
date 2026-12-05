// Explicit notation for the supplied Class 10 physics formulas; preserve their stated signs and units.
const formulas=new Map([
 ['sin i / sin r = constant',String.raw`\frac{\sin i}{\sin r}=\text{constant}`],
 ['n₂₁ = (speed of light in medium 1) / (speed of light in medium 2) = v₁/v₂',String.raw`n_{21}=\frac{\text{speed of light in medium 1}}{\text{speed of light in medium 2}}=\frac{v_1}{v_2}`],
 ['n = c / v',String.raw`n=\frac{c}{v}`],
 ['1/v − 1/u = 1/f m = h′/h = v/u',String.raw`\frac{1}{v}-\frac{1}{u}=\frac{1}{f}\qquad m=\frac{h'}{h}=\frac{v}{u}`],
 ['1/v + 1/u = 1/f',String.raw`\frac{1}{v}+\frac{1}{u}=\frac{1}{f}`],
 ['m = h′/h = −v/u',String.raw`m=\frac{h'}{h}=-\frac{v}{u}`],
 ['P = 1/f (f in metres)',String.raw`P=\frac{1}{f}\qquad\text{(}f\text{ in metres)}`],
 ['P = P₁ + P₂ + P₃ + …',String.raw`P=P_1+P_2+P_3+\cdots`],
 ['R = 2f',String.raw`R=2f`],
 ['I = Q / t',String.raw`I=\frac{Q}{t}`],
 ['P = VI = I²R = V²/R',String.raw`P=VI=I^2R=\frac{V^2}{R}`],
 ['1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J',String.raw`1\,\mathrm{kWh}=1000\,\mathrm{W}\times3600\,\mathrm{s}=3.6\times10^6\,\mathrm{J}`],
 ['R = ρ l / A',String.raw`R=\rho\frac{l}{A}`],
 ['V ∝ I → V/I = constant = R → V = IR',String.raw`V\propto I\quad\Longrightarrow\quad\frac{V}{I}=\text{constant}=R\quad\Longrightarrow\quad V=IR`],
 ['R = V/I I = V/R',String.raw`R=\frac{V}{I}\qquad I=\frac{V}{R}`],
 ['V = W / Q',String.raw`V=\frac{W}{Q}`],
 ['V = V₁ + V₂ + V₃',String.raw`V=V_1+V_2+V_3`]
]);
export function physicsTex(html,document,strict=false){const root=document.createElement('div');root.innerHTML=html;const raw=root.textContent.trim().replace(/\s+/g,' ');if(formulas.has(raw))return [formulas.get(raw)];if(strict)throw new Error('Physics formula needs explicit TeX: '+raw);return ['\\text{'+raw.replace(/[{}%&#_$]/g,c=>'\\'+c)+'}']}
