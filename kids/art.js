/* Study Bible Kids: drawing kit, backgrounds, icons and Pip the Lamb. Scenes are 400x300. */
/* ---------- little drawing kit (scene units 400x300) ---------- */
let seed=3;const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647);
const svg=(w,h,s,c="")=>`<svg viewBox="0 0 ${w} ${h}" class="${c}" aria-hidden="true">${s}</svg>`;
const L="#23203a";
const stars=(n,col="#fff",maxY=200)=>{seed=11;let s="";for(let i=0;i<n;i++){const x=rnd()*400,y=rnd()*maxY,r=1+rnd()*2.2;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${col}" opacity="${(.5+rnd()*.5).toFixed(2)}"/>`}return s};
const cloud=(x,y,s=1,c="#fff")=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-26" cy="4" r="16"/><circle cx="0" cy="-6" r="22"/><circle cx="26" cy="4" r="16"/><rect x="-42" y="4" width="84" height="16" rx="8"/></g>`;
const sun=(x,y,r=26)=>{let rays="";for(let i=0;i<12;i++){const a=i*Math.PI/6;rays+=`<line x1="${x+Math.cos(a)*(r+6)}" y1="${y+Math.sin(a)*(r+6)}" x2="${x+Math.cos(a)*(r+16)}" y2="${y+Math.sin(a)*(r+16)}"/>`}return `<g stroke="#ffb400" stroke-width="5" stroke-linecap="round">${rays}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f" stroke="#ffb400" stroke-width="4"/>`};
const moon=(x,y,r=18)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff4c4"/><circle cx="${x+r*.45}" cy="${y-r*.25}" r="${r*.85}" fill="#1a2350" opacity=".9"/>`;
const hills=(a="#8fd46b",b="#6cbd4f",y=230)=>`<path d="M0,${y} Q100,${y-28} 200,${y-4} T400,${y-6} V300 H0Z" fill="${a}"/><path d="M0,${y+24} Q120,${y+8} 240,${y+28} T400,${y+20} V300 H0Z" fill="${b}"/>`;
const waves=(y,c,a=8,o=0)=>{let d=`M0,${y}`;for(let x=0;x<=400;x+=40)d+=` Q${x+10+o},${y-a} ${x+20},${y} T${x+40},${y}`;return `<path d="${d} V300 H0Z" fill="${c}"/>`};
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-46" width="12" height="46" rx="4" fill="#8a5a2b"/><circle cx="0" cy="-62" r="26" fill="#3fa34d"/><circle cx="-18" cy="-50" r="16" fill="#4cb85a"/><circle cx="18" cy="-52" r="17" fill="#4cb85a"/></g>`;
const palm=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,0 Q-6,-50 4,-90" stroke="#8a5a2b" stroke-width="9" fill="none"/><g fill="#3d9b48"><path d="M4,-90 Q-30,-100 -48,-78 Q-22,-90 4,-86Z"/><path d="M4,-90 Q38,-102 52,-78 Q26,-90 4,-86Z"/><path d="M4,-92 Q-10,-120 -32,-118 Q-10,-108 2,-88Z"/><path d="M4,-92 Q22,-122 40,-116 Q20,-108 6,-88Z"/></g></g>`;
const flowers=(n=6,y=270)=>{seed=5;let s="";const cs=["#ff6b8a","#ffd23f","#b98cff","#ff9a3d"];for(let i=0;i<n;i++){const x=20+rnd()*360,yy=y+rnd()*20,c=cs[i%4];s+=`<g transform="translate(${x.toFixed(0)} ${yy.toFixed(0)})"><circle r="5" cx="-5" fill="${c}"/><circle r="5" cx="5" fill="${c}"/><circle r="5" cy="-5" fill="${c}"/><circle r="5" cy="5" fill="${c}"/><circle r="3.5" fill="#fff6b0"/></g>`}return s};
const rock=(x,y,w,h,c="#9a948a")=>`<path d="M${x-w/2},${y} Q${x-w/2},${y-h} ${x-w/6},${y-h} Q${x+w/4},${y-h*1.1} ${x+w/2},${y-h*.4} L${x+w/2},${y}Z" fill="${c}" stroke="${L}" stroke-width="3"/>`;
const house=(x,y,w,h,c="#f2d9a6")=>`<g stroke="${L}" stroke-width="3"><rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}"/><rect x="${x-4}" y="${y-h-8}" width="${w+8}" height="10" fill="#d9b77c"/></g><rect x="${x+w*.38}" y="${y-h*.5}" width="${w*.24}" height="${h*.5}" rx="${w*.12}" fill="#6b4a2b"/><rect x="${x+w*.12}" y="${y-h*.8}" width="${w*.18}" height="${h*.18}" fill="#4a5a8a"/>`;
const town=(y=250,tone="#f2d9a6")=>house(20,y,60,62,tone)+house(90,y,48,80,"#f6e2bb")+house(300,y,70,58,tone)+house(250,y,44,90,"#efd09a");
const burst=(x,y)=>{let r="";for(let i=0;i<16;i++){const a=i*Math.PI/8;r+=`<path d="M${x},${y} L${x+Math.cos(a-.08)*260},${y+Math.sin(a-.08)*260} L${x+Math.cos(a+.08)*260},${y+Math.sin(a+.08)*260}Z"/>`}return `<g fill="#fff3a6" opacity=".55">${r}</g><circle cx="${x}" cy="${y}" r="90" fill="url(#glow)"/><circle cx="${x}" cy="${y}" r="30" fill="#fffbe0"/>`};
const bolt=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0,0 L-18,40 L-4,40 L-14,76 L16,28 L2,28 L12,0Z" fill="#ffe14d" stroke="${L}" stroke-width="3"/>`;
const rainbow=(x,y,r)=>["#ff4d4d","#ff9f1c","#ffd23f","#5cc95a","#3aa0ff","#8a63d2"].map((c,i)=>`<path d="M${x-r+i*9},${y} A${r-i*9},${r-i*9} 0 0 1 ${x+r-i*9},${y}" stroke="${c}" stroke-width="10" fill="none"/>`).join("");
const star=(x,y,r=14,c="#ffd23f")=>{let p="";for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=`${(x+Math.cos(a)*rr).toFixed(1)},${(y+Math.sin(a)*rr).toFixed(1)} `}return `<polygon points="${p}" fill="${c}" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>`};
const bigStar=(x,y)=>`<circle cx="${x}" cy="${y}" r="40" fill="url(#glow)"/>`+star(x,y,16,"#fff6b0")+`<path d="M${x},${y+18} L${x},${y+70}" stroke="#fff6b0" stroke-width="3" opacity=".6"/>`;

/* people: origin at feet, ~125 tall at scale 1 */
function man(x,y,s=1,o={}){
 const sk=o.skin||"#eab98e",rb=o.robe||"#4f8fe0",hr=o.hair||"#5a3b22",f=o.face||"happy",d=o.kneel?22:0;
 const arm=k=>({down:[26,-28],up:[30,-106],out:[44,-62],pray:[3,-64],hold:[22,-44],wave:[40,-96]}[k]||[26,-28]);
 const A=Array.isArray(o.arms)?o.arms:[o.arms||"down",o.arms||"down"];
 let g="";
 if(o.glow)g+=`<circle cx="0" cy="-64" r="86" fill="url(#glow)"/>`;
 if(o.wings)g+=`<path d="M-12,${-62+d} C-78,${-118+d} -90,${-36+d} -18,${-30+d}Z M12,${-62+d} C78,${-118+d} 90,${-36+d} 18,${-30+d}Z" fill="#fff" stroke="#9cc6ff" stroke-width="3"/>`;
 if(o.staff)g+=`<path d="M34,2 L34,-104${o.staff=="crook"?" Q34,-126 48,-122 Q58,-116 52,-104":""}" stroke="#8a5a2b" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if(o.spear)g+=`<path d="M-40,4 L-40,-150" stroke="#6b4a2b" stroke-width="6"/><path d="M-48,-148 L-40,-172 L-32,-148Z" fill="#c0c7d0" stroke="${L}" stroke-width="2"/>`;
 g+=`<path d="M${o.kneel?-34:-27},0 Q${o.kneel?-30:-27},-6 -18,${-62+d} Q0,${-70+d} 18,${-62+d} L${o.kneel?34:27},0Z" fill="${rb}" stroke="${L}" stroke-width="3"/>`;
 if(o.armor)g+=`<path d="M-20,-62 L20,-62 L18,-30 L-18,-30Z" fill="#b8c0ca" stroke="${L}" stroke-width="3"/><path d="M-27,0 L-24,-20 L24,-20 L27,0Z" fill="#9aa3ad" stroke="${L}" stroke-width="3"/>`;
 g+=`<rect x="-19" y="${-42+d}" width="38" height="7" rx="3" fill="${o.sash||"#f2c14e"}"/>`;
 A.forEach((k,i)=>{const sx=i?16:-16,[ex,ey]=arm(k),X=i?ex:-ex;g+=`<path d="M${sx},${-56+d} L${X},${ey+d}" stroke="${rb}" stroke-width="12" stroke-linecap="round"/><circle cx="${X}" cy="${ey+d}" r="6.5" fill="${sk}" stroke="${L}" stroke-width="2"/>`});
 if(o.holdItem)g+=o.holdItem(d);
 const hy=-88+d;
 if(o.girl&&!o.cloth)g+=`<path d="M-24,${hy} Q-28,${hy-30} 0,${hy-28} Q28,${hy-30} 24,${hy} L26,${hy+30} L16,${hy+26} L16,${hy} L-16,${hy} L-16,${hy+26} L-26,${hy+30}Z" fill="${hr}"/>`;
 g+=`<circle cx="0" cy="${hy}" r="22" fill="${sk}" stroke="${L}" stroke-width="3"/>`;
 if(o.cloth)g+=`<path d="M-26,${hy+8} Q-30,${hy-28} 0,${hy-28} Q30,${hy-28} 26,${hy+8} L28,${hy+28} L18,${hy+24} Q21,${hy-12} 0,${hy-13} Q-21,${hy-12} -18,${hy+24} L-28,${hy+28}Z" fill="${o.cloth}" stroke="${L}" stroke-width="3"/><rect x="-24" y="${hy-14}" width="48" height="6" rx="3" fill="${o.band||"#fff"}" opacity=".8"/>`;
 else if(!o.girl&&!o.bald)g+=`<path d="M-22,${hy-2} Q-24,${hy-26} 0,${hy-25} Q24,${hy-26} 22,${hy-2} Q16,${hy-14} 0,${hy-14} Q-16,${hy-14} -22,${hy-2}Z" fill="${hr}"/>`;
 else if(o.girl)g+=`<path d="M-22,${hy-2} Q-24,${hy-26} 0,${hy-25} Q24,${hy-26} 22,${hy-2} Q12,${hy-16} -2,${hy-12} Q-14,${hy-16} -22,${hy-2}Z" fill="${hr}"/>`;
 if(o.beard)g+=`<path d="M-17,${hy+4} Q-16,${hy+28} 0,${hy+30} Q16,${hy+28} 17,${hy+4} Q8,${hy+14} 0,${hy+14} Q-8,${hy+14} -17,${hy+4}Z" fill="${o.beard}"/>`;
 const ey=hy-2;
 if(f=="sleep")g+=`<path d="M-12,${ey} Q-8,${ey+4} -4,${ey} M4,${ey} Q8,${ey+4} 12,${ey}" stroke="${L}" stroke-width="2.5" fill="none"/>`;
 else{const er=f=="scared"||f=="wow"?4:3.2;g+=`<circle cx="-8" cy="${ey}" r="${er}" fill="${L}"/><circle cx="8" cy="${ey}" r="${er}" fill="${L}"/><circle cx="-7" cy="${ey-1.4}" r="1.2" fill="#fff"/><circle cx="9" cy="${ey-1.4}" r="1.2" fill="#fff"/>`}
 if(f=="grr")g+=`<path d="M-14,${ey-9} L-3,${ey-5} M14,${ey-9} L3,${ey-5}" stroke="${L}" stroke-width="3"/>`;
 if(f=="sad"||f=="scared")g+=`<path d="M-13,${ey-8} L-4,${ey-10} M13,${ey-8} L4,${ey-10}" stroke="${L}" stroke-width="2.5"/>`;
 const my=hy+11,mc=o.beard?"#fff":L;
 g+= f=="happy"?`<path d="M-7,${my-2} Q0,${my+6} 7,${my-2}" stroke="${mc}" stroke-width="3" fill="none" stroke-linecap="round"/>`
  : f=="wow"||f=="scared"?`<ellipse cx="0" cy="${my+1}" rx="4" ry="5" fill="${L}" stroke="${mc}" stroke-width="1.5"/>`
  : f=="sad"?`<path d="M-6,${my+3} Q0,${my-3} 6,${my+3}" stroke="${mc}" stroke-width="3" fill="none" stroke-linecap="round"/>`
  : f=="grr"?`<path d="M-7,${my+1} L7,${my+1}" stroke="${mc}" stroke-width="3" stroke-linecap="round"/>`
  : `<path d="M-5,${my} Q0,${my+3} 5,${my}" stroke="${mc}" stroke-width="2.5" fill="none"/>`;
 if(!o.beard&&f!="grr")g+=`<circle cx="-14" cy="${hy+6}" r="4" fill="#ff8fa3" opacity=".5"/><circle cx="14" cy="${hy+6}" r="4" fill="#ff8fa3" opacity=".5"/>`;
 if(o.crown)g+=`<path d="M-16,${hy-18} L-16,${hy-36} L-8,${hy-26} L0,${hy-40} L8,${hy-26} L16,${hy-36} L16,${hy-18}Z" fill="#ffc531" stroke="${L}" stroke-width="2.5"/>`;
 if(o.helmet)g+=`<path d="M-24,${hy-2} Q-24,${hy-30} 0,${hy-30} Q24,${hy-30} 24,${hy-2}Z" fill="#a3acb6" stroke="${L}" stroke-width="3"/><path d="M-3,${hy-30} L-3,${hy-44} L3,${hy-44} L3,${hy-30}Z" fill="#d9413b"/>`;
 if(o.bandage)g+=`<rect x="-22" y="${hy-12}" width="44" height="8" rx="3" fill="#fff" stroke="${L}" stroke-width="2"/>`;
 const fl=o.flip?-1:1;
 return `<g transform="translate(${x} ${y}) scale(${fl*s} ${s})${o.lie?" translate(0 -24) rotate(-90)":""}${o.tilt?` rotate(${o.tilt})`:""}">${g}</g>`;
}
const sheep=(x,y,s=1,o={})=>`<g transform="translate(${x} ${y}) scale(${o.flip?-s:s} ${s})"><g fill="#3d3a4b"><rect x="-18" y="-16" width="7" height="16" rx="3"/><rect x="-4" y="-16" width="7" height="16" rx="3"/><rect x="10" y="-16" width="7" height="16" rx="3"/></g><g fill="${L}"><circle cx="-14" cy="-28" r="16"/><circle cx="0" cy="-34" r="18"/><circle cx="14" cy="-28" r="16"/><circle cx="0" cy="-22" r="17"/></g><g fill="#fff"><circle cx="-14" cy="-28" r="13"/><circle cx="0" cy="-34" r="15"/><circle cx="14" cy="-28" r="13"/><circle cx="0" cy="-22" r="14"/></g><ellipse cx="24" cy="-34" rx="11" ry="13" fill="#4a4560" stroke="${L}" stroke-width="2.5"/><ellipse cx="14" cy="-40" rx="6" ry="3.5" fill="#4a4560" transform="rotate(-30 14 -40)"/><circle cx="21" cy="-36" r="2.4" fill="#fff"/><circle cx="28" cy="-36" r="2.4" fill="#fff"/>${o.sad?`<path d="M20,-26 Q24,-30 28,-26" stroke="#fff" stroke-width="2" fill="none"/>`:`<path d="M20,-28 Q24,-24 28,-28" stroke="#fff" stroke-width="2" fill="none"/>`}</g>`;
const lion=(x,y,s=1,o={})=>{let m="";for(let i=0;i<14;i++){const a=i*Math.PI/7;m+=`${(Math.cos(a)*34).toFixed(1)},${(-42+Math.sin(a)*34).toFixed(1)} ${(Math.cos(a+.22)*26).toFixed(1)},${(-42+Math.sin(a+.22)*26).toFixed(1)} `}
 return `<g transform="translate(${x} ${y}) scale(${o.flip?-s:s} ${s})">${o.head?"":`<path d="M70,-30 Q92,-40 88,-58" stroke="#c97f2a" stroke-width="5" fill="none"/><circle cx="88" cy="-60" r="6" fill="#8a4a1a"/><ellipse cx="44" cy="-24" rx="42" ry="22" fill="#eaa53e" stroke="${L}" stroke-width="3"/><rect x="18" y="-10" width="12" height="12" rx="5" fill="#eaa53e" stroke="${L}" stroke-width="2.5"/><rect x="62" y="-10" width="12" height="12" rx="5" fill="#eaa53e" stroke="${L}" stroke-width="2.5"/>`}<polygon points="${m}" fill="#b4601c" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-42" r="21" fill="#f3b54c" stroke="${L}" stroke-width="3"/>${o.sleep?`<path d="M-11,-46 Q-7,-42 -3,-46 M3,-46 Q7,-42 11,-46" stroke="${L}" stroke-width="2.5" fill="none"/><text x="18" y="-70" font-size="16" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">z z</text>`:`<circle cx="-7" cy="-46" r="3" fill="${L}"/><circle cx="7" cy="-46" r="3" fill="${L}"/>`}<path d="M-5,-38 L5,-38 L0,-33Z" fill="#6b3a1a"/><path d="M-6,-30 Q0,-26 6,-30" stroke="${L}" stroke-width="2" fill="none"/></g>`};
const bigFish=(x,y,s=1,o={})=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M95,0 L150,-45 L140,0 L150,45Z" fill="#3c6fc8" stroke="${L}" stroke-width="3"/><ellipse cx="0" cy="0" rx="110" ry="62" fill="#4a86e0" stroke="${L}" stroke-width="4"/><path d="M-90,20 Q0,70 90,20 Q0,50 -90,20Z" fill="#a8d0ff"/><path d="M-20,-60 Q10,-95 40,-58" fill="#3c6fc8" stroke="${L}" stroke-width="3"/>${o.inside?`<ellipse cx="10" cy="4" rx="44" ry="32" fill="#ffe3c2" stroke="${L}" stroke-width="3"/>`+man(10,30,.42,{robe:"#e07b39",hair:"#2d1d12",beard:"#2d1d12",kneel:1,arms:"pray",face:"calm"}):""}<circle cx="-70" cy="-18" r="10" fill="#fff" stroke="${L}" stroke-width="3"/><circle cx="-72" cy="-18" r="4.5" fill="${L}"/><path d="M-108,10 Q-92,18 -78,10" stroke="${L}" stroke-width="3" fill="none"/></g>`;
const fish=(x,y,s=1,c="#ff9a3d")=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M14,0 L28,-10 L28,10Z" fill="${c}" stroke="${L}" stroke-width="2"/><ellipse rx="18" ry="10" fill="${c}" stroke="${L}" stroke-width="2.5"/><circle cx="-9" cy="-2" r="2.2" fill="${L}"/></g>`;
const bird=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-14,0 Q-7,-10 0,0 Q7,-10 14,0" stroke="${L}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const dove=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24,0 Q-10,-18 14,-8 L28,-14 L22,-2 Q8,14 -24,0Z" fill="#fff" stroke="${L}" stroke-width="3"/><path d="M-6,-6 Q4,-34 20,-28 Q10,-14 4,-4Z" fill="#fff" stroke="${L}" stroke-width="3"/><circle cx="-14" cy="-4" r="2" fill="${L}"/><path d="M-24,0 L-32,2 L-24,4" fill="#ff9a3d"/><path d="M-32,2 Q-44,0 -50,10" stroke="#3d9b48" stroke-width="3" fill="none"/><ellipse cx="-44" cy="4" rx="5" ry="3" fill="#5cc95a"/></g>`;
const elephant=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${L}" stroke-width="3"><rect x="-30" y="-24" width="12" height="24" rx="4" fill="#9aa5b4"/><rect x="14" y="-24" width="12" height="24" rx="4" fill="#9aa5b4"/><ellipse cx="0" cy="-40" rx="40" ry="28" fill="#aab5c4"/><circle cx="-40" cy="-54" r="20" fill="#aab5c4"/><path d="M-56,-46 Q-70,-20 -60,-6" fill="none" stroke-width="9" stroke="#aab5c4"/><ellipse cx="-30" cy="-56" rx="12" ry="16" fill="#c4cdd9"/><circle cx="-48" cy="-58" r="2.5" fill="${L}" stroke="none"/></g>`;
const giraffe=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${L}" stroke-width="3"><rect x="-20" y="-40" width="8" height="40" fill="#f5c24c"/><rect x="12" y="-40" width="8" height="40" fill="#f5c24c"/><ellipse cx="0" cy="-48" rx="30" ry="18" fill="#f5c24c"/><path d="M-20,-56 L-30,-120 L-18,-120 L-6,-58Z" fill="#f5c24c"/><ellipse cx="-32" cy="-126" rx="16" ry="10" fill="#f5c24c"/><g stroke="none" fill="#c9852e"><circle cx="6" cy="-50" r="5"/><circle cx="-10" cy="-44" r="4"/><circle cx="-22" cy="-90" r="4"/><circle cx="14" cy="-42" r="4"/></g><path d="M-28,-134 L-28,-144 M-36,-134 L-38,-144" /><circle cx="-38" cy="-128" r="2" fill="${L}" stroke="none"/></g>`;
const donkey=(x,y,s=1,rider="")=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${L}" stroke-width="3"><rect x="-30" y="-30" width="9" height="30" rx="3" fill="#8f8a96"/><rect x="18" y="-30" width="9" height="30" rx="3" fill="#8f8a96"/><ellipse cx="0" cy="-40" rx="38" ry="20" fill="#a39fab"/><path d="M-30,-50 L-44,-80 L-26,-84 L-18,-56Z" fill="#a39fab"/><ellipse cx="-46" cy="-80" rx="16" ry="11" fill="#a39fab"/><path d="M-40,-90 L-36,-108 L-30,-90 M-48,-90 L-48,-108 L-42,-90" fill="#a39fab"/><circle cx="-50" cy="-82" r="2" fill="${L}" stroke="none"/><path d="M38,-44 Q50,-40 48,-24" fill="none"/></g>${rider}`;
const ark=(x,y,s=1,o={})=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${L}" stroke-width="3"><path d="M-80,-92 L0,-124 L80,-92Z" fill="#7a4321"/><rect x="-70" y="-92" width="140" height="54" fill="#c98b50"/>${o.peek?`<g transform="translate(-26 -48) scale(.5)" stroke-width="5">${giraffe(0,0,1).replace(/<g transform[^>]*>/,"<g>")}</g>`:""}<rect x="-14" y="-82" width="28" height="22" fill="#5a3216"/><rect x="30" y="-80" width="18" height="16" fill="#5a3216"/><path d="M-124,-40 L124,-40 L98,0 L-98,0Z" fill="#9b5b2e"/><path d="M-116,-27 L116,-27 M-106,-13 L106,-13" fill="none" stroke-width="2"/></g>`;
const boat=(x,y,s=1,crew="",o={})=>`<g transform="translate(${x} ${y}) scale(${s})${o.tilt?` rotate(${o.tilt})`:""}"><path d="M0,-20 L0,-150" stroke="#6b4a2b" stroke-width="6"/>${o.sail===false?"":`<path d="M4,-146 Q60,-100 4,-36Z" fill="#fff" stroke="${L}" stroke-width="3"/>`}${crew}<path d="M-100,-24 L100,-24 L78,12 L-78,12Z" fill="#a9652f" stroke="${L}" stroke-width="3"/><path d="M-92,-10 L92,-10" stroke="${L}" stroke-width="2"/></g>`;
const manger=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${L}" stroke-width="3"><path d="M-34,0 L-26,-30 M34,0 L26,-30" stroke="#8a5a2b" stroke-width="6"/><path d="M-40,-32 L40,-32 L30,-6 L-30,-6Z" fill="#b07440"/><path d="M-40,-32 Q-20,-46 0,-38 Q20,-48 40,-32Z" fill="#f5d36b"/><circle cx="-10" cy="-44" r="11" fill="#f2c9a0"/><ellipse cx="10" cy="-42" rx="22" ry="10" fill="#fff"/><path d="M-14,-44 Q-10,-41 -6,-44" fill="none" stroke-width="2"/></g>`;
const basket=(x,y,s=1,bread=true)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="${L}" stroke-width="3">${bread?`<ellipse cx="-8" cy="-26" rx="14" ry="9" fill="#d99a4e"/><ellipse cx="10" cy="-28" rx="14" ry="9" fill="#e6a95a"/>`:""}<path d="M-26,-22 L26,-22 L20,0 L-20,0Z" fill="#c78a3e"/><path d="M-22,-12 L22,-12" stroke-width="2"/></g>`;
const cross=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#4a2f22"><rect x="-5" y="-110" width="10" height="110"/><rect x="-30" y="-86" width="60" height="9"/></g>`;
const tomb=(x,y,open)=>`<path d="M${x-120},${y} Q${x-110},${y-140} ${x},${y-140} Q${x+120},${y-140} ${x+130},${y}Z" fill="#a59d92" stroke="${L}" stroke-width="3"/><ellipse cx="${x}" cy="${y-38}" rx="30" ry="38" fill="#2c2620"/>`+(open?`<circle cx="${x+78}" cy="${y-34}" r="34" fill="#c2bbb0" stroke="${L}" stroke-width="3"/>`:`<circle cx="${x+6}" cy="${y-36}" r="38" fill="#c2bbb0" stroke="${L}" stroke-width="3"/>`);
const stones=(x,y)=>[0,1,2,3,4].map(i=>`<circle cx="${x+i*11}" cy="${y-(i%2)*6}" r="5" fill="#b9b4ac" stroke="${L}" stroke-width="2"/>`).join("");
const swirl=(x,y)=>`<path d="M${x-14},${y} A14,14 0 1 1 ${x+14},${y}" stroke="${L}" stroke-width="3" fill="none" stroke-dasharray="5 4"/><circle cx="${x+16}" cy="${y-4}" r="5" fill="#b9b4ac" stroke="${L}" stroke-width="2"/>`;
const crowd=(x,y,w,rows=3,sc=.55)=>{seed=21;let s="";const robes=["#e46a6a","#5b8fd9","#f2b84b","#7bc47f","#b48ad8","#e89a5a"],skins=["#eab98e","#d6a06f","#b07a4f"];for(let r=0;r<rows;r++)for(let c=0;c<w/26;c++){s+=man(x+c*26+(r%2)*13,y+r*16,sc-r*.04,{robe:robes[Math.floor(rnd()*6)],skin:skins[Math.floor(rnd()*3)],hair:["#3a2a1a","#5a3b22","#1d1a17"][Math.floor(rnd()*3)],face:"happy",girl:rnd()>.6})}return s};
const jars=(x,y)=>`<path d="M${x-6},${y} L${x-8},${y-14} Q${x},${y-20} ${x+8},${y-14} L${x+6},${y}Z" fill="#c7793a" stroke="${L}" stroke-width="2"/>`;
const coins=(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="#ffd23f" stroke="${L}" stroke-width="2"/><circle cx="${x+8}" cy="${y-4}" r="5" fill="#ffd23f" stroke="${L}" stroke-width="2"/>`;
const thorns=(x,y)=>`<path d="M${x-26},${y} Q${x-20},${y-26} ${x},${y-20} Q${x+20},${y-30} ${x+28},${y}Z" fill="#4a7a3a" stroke="${L}" stroke-width="3"/><path d="M${x-14},${y-16} l-6,-6 M${x+6},${y-20} l2,-8 M${x+18},${y-12} l7,-4" stroke="${L}" stroke-width="2"/>`;
const bubbles=()=>{seed=9;let s="";for(let i=0;i<14;i++)s+=`<circle cx="${(rnd()*400).toFixed(0)}" cy="${(rnd()*280).toFixed(0)}" r="${(2+rnd()*5).toFixed(1)}" fill="none" stroke="#bfe3ff" stroke-width="2"/>`;return s};

/* backgrounds */
const BG={
 space:()=>`<rect width="400" height="300" fill="#0e0b2a"/>`+stars(40,"#fff",300),
 sky:()=>`<rect width="400" height="300" fill="url(#gSky)"/>`+cloud(70,60)+cloud(310,42,.8)+hills(),
 garden:()=>`<rect width="400" height="300" fill="url(#gSky)"/>`+cloud(300,46,.8)+hills("#8fd46b","#74c556")+tree(40,240,1)+tree(360,236,.9)+palm(330,250,.7)+flowers(10),
 coast:()=>`<rect width="400" height="300" fill="url(#gSky)"/>`+cloud(90,50)+`<path d="M200,190 H400 V300 H200Z" fill="url(#gSea)"/>`+waves(196,"#4fb3f0",6)+`<path d="M0,200 Q120,186 230,210 Q250,260 210,300 H0Z" fill="#7cc85b" stroke="${L}" stroke-width="3"/>`,
 night:()=>`<rect width="400" height="300" fill="url(#gNight)"/>`+stars(34,"#fff",170)+moon(340,52)+hills("#2f5d47","#254c3a",236),
 sea:()=>`<rect width="400" height="300" fill="url(#gSky)"/>`+cloud(80,48)+cloud(320,62,.7)+`<rect y="200" width="400" height="100" fill="url(#gSea)"/>`+waves(202,"#5cbcf2",6),
 eve:()=>`<rect width="400" height="300" fill="url(#gEve)"/>`+`<circle cx="320" cy="200" r="34" fill="#ffcf5a"/><rect y="200" width="400" height="100" fill="#3f6fb5"/>`+waves(202,"#5a8cd0",5),
 storm:()=>`<rect width="400" height="300" fill="url(#gStorm)"/>`+cloud(60,40,1.2,"#4a5266")+cloud(220,30,1.4,"#3e4558")+cloud(350,50,1.1,"#4a5266")+`<g stroke="#c9d6e8" stroke-width="2" opacity=".5">${[...Array(16)].map((_,i)=>`<line x1="${i*26}" y1="${60+(i%3)*10}" x2="${i*26-10}" y2="${100+(i%3)*10}"/>`).join("")}</g><rect y="196" width="400" height="104" fill="#24476b"/>`+waves(200,"#34618f",22),
 desert:()=>`<rect width="400" height="300" fill="url(#gDesert)"/>`+sun(330,60,22)+`<path d="M0,226 Q120,200 220,228 T400,220 V300 H0Z" fill="#f0c27a"/><path d="M0,252 Q140,236 260,256 T400,250 V300 H0Z" fill="#e6af62"/>`,
 shore:()=>`<rect width="400" height="300" fill="url(#gDesert)"/>`+`<path d="M0,170 H260 Q230,230 200,300 H0Z" fill="url(#gSea)"/>`+`<path d="M260,170 H400 V300 H200 Q230,230 260,170Z" fill="#f0c27a"/><path d="M0,176 Q60,168 120,176 T250,174" stroke="#9fd8ff" stroke-width="4" fill="none"/>`,
 parted:()=>`<rect width="400" height="300" fill="url(#gNight)"/>`+stars(16,"#fff",80)+`<path d="M170,120 L230,120 L330,300 L70,300Z" fill="#e8c287"/><path d="M0,90 Q90,80 170,120 L70,300 H0Z" fill="url(#gSea)" stroke="${L}" stroke-width="3"/><path d="M400,90 Q310,80 230,120 L330,300 H400Z" fill="url(#gSea)" stroke="${L}" stroke-width="3"/>`+fish(50,170,.8,"#ffd23f")+fish(350,200,.8,"#ff7b9c")+`<path d="M0,90 Q30,76 60,88 T120,92 T170,120" stroke="#cfeeff" stroke-width="5" fill="none"/><path d="M400,90 Q370,76 340,88 T280,92 T230,120" stroke="#cfeeff" stroke-width="5" fill="none"/>`,
 field:()=>`<rect width="400" height="300" fill="url(#gSky)"/>`+cloud(320,50,.9)+hills("#9ad46e","#7cc556",222)+tree(370,226,.7),
 river:()=>`<rect width="400" height="300" fill="url(#gSky)"/>`+cloud(90,50)+hills("#9ad46e","#7cc556",210)+`<path d="M0,250 Q120,228 220,256 T400,246 L400,280 Q300,292 200,276 T0,282Z" fill="#5cbcf2" stroke="${L}" stroke-width="3"/>`,
 rocks:()=>`<rect width="400" height="300" fill="url(#gEve)"/>`+`<path d="M0,190 L60,140 L120,180 L190,120 L260,170 L330,130 L400,170 V300 H0Z" fill="#a0846a"/><path d="M0,240 Q100,220 200,246 T400,236 V300 H0Z" fill="#8a6d55"/>`,
 town:()=>`<rect width="400" height="300" fill="url(#gSky)"/>`+cloud(200,40,.8)+`<rect y="250" width="400" height="50" fill="#e8c287"/>`+town(),
 townNight:()=>`<rect width="400" height="300" fill="url(#gNight)"/>`+stars(24,"#fff",120)+`<rect y="250" width="400" height="50" fill="#8c7a5c"/>`+town(250,"#c9b48a"),
 palace:()=>`<rect width="400" height="300" fill="#f6e2bb"/><rect y="240" width="400" height="60" fill="#d9b77c"/>`+[40,140,260,360].map(x=>`<rect x="${x-14}" y="40" width="28" height="200" fill="#fff3d6" stroke="${L}" stroke-width="3"/>`).join("")+`<rect x="0" y="26" width="400" height="18" fill="#e0b55c" stroke="${L}" stroke-width="3"/><path d="M160,240 L240,240 L230,300 L170,300Z" fill="#c0392b" opacity=".8"/>`,
 room:()=>`<rect width="400" height="300" fill="#f3dfb6"/><rect y="250" width="400" height="50" fill="#d6b27a"/><rect x="250" y="60" width="110" height="120" rx="55" fill="url(#gSky)" stroke="${L}" stroke-width="4"/><path d="M305,60 V180 M250,130 H360" stroke="${L}" stroke-width="4"/>`+`<rect x="40" y="70" width="70" height="180" fill="#b07a4a" stroke="${L}" stroke-width="3"/>`,
 den:()=>`<rect width="400" height="300" fill="url(#gDen)"/><path d="M150,0 L250,0 L300,260 L100,260Z" fill="#fff3b0" opacity=".18"/><circle cx="200" cy="0" r="50" fill="#bde4ff" stroke="${L}" stroke-width="3"/><path d="M0,250 Q200,236 400,250 V300 H0Z" fill="#7a5238"/>`+rock(30,260,80,70,"#6b4a35")+rock(380,260,80,90,"#6b4a35"),
 under:()=>`<rect width="400" height="300" fill="url(#gDeep)"/>`+bubbles()+`<path d="M0,280 Q100,266 200,282 T400,276 V300 H0Z" fill="#d9c08a"/><path d="M40,290 Q30,250 46,220 Q36,250 52,290Z M360,290 Q350,240 370,200 Q356,250 372,290Z" fill="#3d9b48"/>`,
 stable:()=>`<rect width="400" height="300" fill="url(#gNight)"/>`+stars(24,"#fff",80)+`<path d="M40,110 L200,50 L360,110Z" fill="#7a4321" stroke="${L}" stroke-width="3"/><rect x="60" y="110" width="280" height="150" fill="#b98250" stroke="${L}" stroke-width="3"/><path d="M60,140 H340 M60,180 H340 M60,220 H340" stroke="#9a6a3c" stroke-width="2"/><rect y="255" width="400" height="45" fill="#e6c36a"/>`,
 road:()=>`<rect width="400" height="300" fill="url(#gDesert)"/>`+`<path d="M0,200 Q100,170 200,196 T400,186 V300 H0Z" fill="#d8b276"/><path d="M0,268 Q200,236 400,262 L400,290 Q200,262 0,296Z" fill="#c49a5e"/>`+rock(70,236,70,40)+rock(350,226,60,34),
 hill:()=>`<rect width="400" height="300" fill="url(#gEve)"/><path d="M0,250 Q120,150 200,140 Q280,150 400,250 V300 H0Z" fill="#6b5a7a"/>`,
 tombNight:()=>`<rect width="400" height="300" fill="url(#gNight)"/>`+stars(20,"#fff",90)+moon(70,52,16)+`<rect y="250" width="400" height="50" fill="#2f5d47"/>`+tomb(230,260,false),
 dawn:()=>`<rect width="400" height="300" fill="url(#gDawn)"/>`+`<circle cx="60" cy="150" r="40" fill="#ffd23f" opacity=".85"/>`+`<rect y="250" width="400" height="50" fill="#74c556"/>`+flowers(6,262),
};

/* sticker / trail icons, 100x100 */
const ic=(bg,inner)=>svg(100,100,`<circle cx="50" cy="50" r="47" fill="#fff" stroke="${L}" stroke-width="3"/><circle cx="50" cy="50" r="40" fill="${bg}"/>${inner}`);
const ICON={
 creation:()=>ic("#8fd3ff",`<circle cx="50" cy="56" r="22" fill="#3aa0ff" stroke="${L}" stroke-width="3"/><path d="M36,50 Q44,40 52,48 Q58,58 48,64 Q40,66 36,50Z M58,38 Q68,44 66,54 Q60,50 58,38Z" fill="#5cc95a"/>`+star(26,28,7)+star(76,30,6)),
 noah:()=>ic("#bfe8ff",rainbow(50,70,34)+cloud(30,70,.5)+cloud(72,70,.5)),
 sea:()=>ic("#ffe1a8",`<path d="M14,40 Q30,34 40,46 L46,90 H14Z M86,40 Q70,34 60,46 L54,90 H86Z" fill="#3aa0ff" stroke="${L}" stroke-width="3"/><path d="M40,46 L60,46 L64,90 L36,90Z" fill="#f0c27a"/>`),
 david:()=>ic("#c9f0b0",`<path d="M30,26 Q52,60 70,26" stroke="#8a5a2b" stroke-width="4" fill="none"/><circle cx="50" cy="50" r="9" fill="#b9b4ac" stroke="${L}" stroke-width="3"/>`+stones(28,76)),
 daniel:()=>ic("#ffd3a8",lion(50,92,1.05,{head:1})),
 jonah:()=>ic("#8fc6ff",bigFish(48,54,.3)),
 born:()=>ic("#3d4c8f",star(50,46,24,"#ffe066")+`<path d="M50,72 L50,88" stroke="#ffe066" stroke-width="3"/>`),
 storm:()=>ic("#7d889c",boat(50,62,.28,"",{})+waves(70,"#34618f",6).replace("V300 H0Z","V100 H0Z")),
 bread:()=>ic("#ffe7a8",`<ellipse cx="40" cy="44" rx="20" ry="12" fill="#d99a4e" stroke="${L}" stroke-width="3"/><path d="M30,40 l6,8 M40,38 l6,8 M50,40 l5,7" stroke="${L}" stroke-width="2"/>`+fish(56,70,.9,"#5cbcf2")),
 sheep:()=>ic("#c9f0b0",sheep(46,80,1.05)),
 samaritan:()=>ic("#ffc7d1",`<path d="M50,82 C10,56 22,22 50,40 C78,22 90,56 50,82Z" fill="#ff5b5b" stroke="${L}" stroke-width="3"/><rect x="34" y="46" width="32" height="12" rx="4" fill="#fff" stroke="${L}" stroke-width="2" transform="rotate(-20 50 52)"/>`),
 easter:()=>ic("#ffd9a8",`<circle cx="50" cy="38" r="14" fill="#ffd23f"/><path d="M14,84 Q16,46 50,46 Q84,46 86,84Z" fill="#a59d92" stroke="${L}" stroke-width="3"/><ellipse cx="50" cy="70" rx="10" ry="14" fill="#2c2620"/><circle cx="74" cy="74" r="10" fill="#c2bbb0" stroke="${L}" stroke-width="2"/>`),
};
const starIcon=(on=true)=>svg(40,40,star(20,21,17,on?"#ffd23f":"#e0dcef"));

/* Pip the Lamb */
function pip(mood="happy"){
 const C=[[100,112,50],[62,106,30],[138,106,30],[74,78,28],[126,78,28],[100,66,30],[72,136,26],[128,136,26],[100,146,28]];
 const mouth=mood=="wow"?`<ellipse cx="100" cy="122" rx="6" ry="7" fill="${L}"/>`:`<path d="M92,118 Q100,128 108,118" stroke="${L}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
 return svg(200,200,`<g fill="#3b3550" stroke="${L}" stroke-width="3"><rect x="68" y="150" width="14" height="34" rx="7"/><rect x="90" y="156" width="14" height="30" rx="7"/><rect x="108" y="156" width="14" height="30" rx="7"/><rect x="124" y="150" width="14" height="34" rx="7"/></g><g fill="${L}">${C.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+4}"/>`).join("")}</g><g fill="#fff">${C.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g><ellipse cx="62" cy="92" rx="16" ry="9" fill="#ffc9bd" stroke="${L}" stroke-width="3" transform="rotate(-25 62 92)"/><ellipse cx="138" cy="92" rx="16" ry="9" fill="#ffc9bd" stroke="${L}" stroke-width="3" transform="rotate(25 138 92)"/><ellipse cx="100" cy="106" rx="31" ry="33" fill="#fff0e4" stroke="${L}" stroke-width="3.5"/><g fill="#fff"><circle cx="88" cy="74" r="12"/><circle cx="100" cy="70" r="13"/><circle cx="112" cy="74" r="12"/></g><ellipse cx="88" cy="102" rx="7" ry="9" fill="${L}"/><ellipse cx="112" cy="102" rx="7" ry="9" fill="${L}"/><circle cx="86" cy="98" r="3" fill="#fff"/><circle cx="110" cy="98" r="3" fill="#fff"/><ellipse cx="78" cy="116" rx="7" ry="4" fill="#ff9fb0"/><ellipse cx="122" cy="116" rx="7" ry="4" fill="#ff9fb0"/>${mouth}<path d="M70,136 Q100,150 130,136 L130,146 Q100,160 70,146Z" fill="#ff5b5b" stroke="${L}" stroke-width="3"/><path d="M116,146 L124,170 L110,166Z" fill="#ff5b5b" stroke="${L}" stroke-width="3"/>`);
}

/* ---------- people presets ---------- */
const P={
 noah:{hair:"#eee",beard:"#e6e6e6",robe:"#7b5ea7"},
 moses:{robe:"#c0563b",hair:"#9a9a9a",beard:"#b5b5b5",staff:"staff"},
 david:{robe:"#f2a541",hair:"#7a4a1f",sash:"#6fbf73"},
 goliath:{helmet:1,armor:1,robe:"#6b5b45",beard:"#3a2a1a",face:"grr",spear:1},
 daniel:{robe:"#2f8f8f",hair:"#3a2a1a",beard:"#3a2a1a"},
 king:{crown:1,robe:"#7b3fa0",hair:"#3a2a1a",beard:"#3a2a1a",sash:"#ffd23f"},
 jonah:{robe:"#e07b39",hair:"#2d1d12",beard:"#2d1d12"},
 mary:{girl:1,cloth:"#3d6fd6",robe:"#9fc5ff",band:"#fff"},
 joseph:{robe:"#8a6a4a",cloth:"#c9a77a",beard:"#4a3220",staff:"staff"},
 angel:{wings:1,glow:1,robe:"#fff",hair:"#f5d36b",sash:"#ffd23f"},
 jesus:{robe:"#f7f3ea",sash:"#c0392b",hair:"#5a3b22",beard:"#5a3b22"},
 pete:{robe:"#4f8fe0",hair:"#3a2a1a",beard:"#3a2a1a"},
 andy:{robe:"#6fbf73",hair:"#7a4a1f",beard:"#7a4a1f"},
 jim:{robe:"#e46a6a",hair:"#1d1a17",beard:"#1d1a17"},
 shep:{robe:"#6aa84f",cloth:"#e8d9b0",beard:"#6b4a2b",staff:"crook"},
 trav:{robe:"#d9d9d9",hair:"#3a2a1a",beard:"#3a2a1a"},
 priest:{robe:"#fff",cloth:"#3d6fd6",band:"#ffd23f",beard:"#888"},
 levi:{robe:"#a0b4d0",cloth:"#fff",beard:"#5a3b22"},
 sam:{robe:"#e2a33a",cloth:"#b5542b",beard:"#3a2a1a"},
 woman:{girl:1,cloth:"#b48ad8",robe:"#f2d0e8"},
 woman2:{girl:1,cloth:"#e46a6a",robe:"#ffd9b0",skin:"#d6a06f"},
};
const p=(k,x,y,s,o={})=>man(x,y,s,Object.assign({},P[k],o));

