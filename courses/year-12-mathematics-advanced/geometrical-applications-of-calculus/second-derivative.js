/* Lesson 4: changing tangent gradients and concavity.
   SVG geometry and labels share coordinates; all controls support touch. */
(() => {
  'use strict';
  if (!document.querySelector('.slides [data-gac4-tangents]')) return;
  const C={ink:'#152e3b',muted:'#607078',rule:'#d7d8ce',teal:'#007f78',orange:'#b55224',blue:'#3b66a8'};
  const label=(x,y,tex,c=C.ink,size=24)=>window.VectorDiagramMath.label(x,y,tex,c,size);
  const line=(x1,y1,x2,y2,c=C.muted,w=1.5,extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const text=(x,y,value,c=C.muted,size=20,anchor='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-family="Arial,sans-serif" font-size="${size}" text-anchor="${anchor}">${value}</text>`;
  const path=(f,a,b,sx,sy,n=200)=>{let d='';for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=`${i?'L':'M'}${sx(x).toFixed(2)} ${sy(f(x)).toFixed(2)}`;}return d;};
  const curve=(d,c=C.teal,w=3.5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const math=tex=>window.katex.renderToString(tex,{throwOnError:true});
  const fmt=n=>String(Number(n.toFixed(2)));
  function tangents(root){
    const svg=root.querySelector('svg'),slider=root.querySelector('input'),output=root.querySelector('output'),show=root.querySelector('.gac4-show'),result=root.querySelector('.gac4-tangent-result'),comparison=root.querySelector('.gac4-gradient-comparison');
    let sign=1,shown=false;
    function draw(){
      const x=Number(slider.value),f=z=>sign*z*z,m=2*sign*x,sx=z=>300+65*z,sy=z=>(sign===1?305:35)-65*z;
      let out=line(90,sy(0),510,sy(0))+line(sx(0),325,sx(0),15);
      out+=label(533,sy(0),'x',C.ink,23)+label(sx(0)+22,16,'y',C.ink,23)+label(490,sign===1?48:170,sign===1?'y=x^2':'y=-x^2',C.teal,29);
      for(const a of [-2,-1,0,1,2])out+=line(sx(a),sy(0)-4,sx(a),sy(0)+4)+text(sx(a)+(a===0?-15:0),sy(0)+(sign===1?26:-13),a);
      for(const a of [1,2,3,4]){const y=sign*a;out+=line(sx(0)-4,sy(y),sx(0)+4,sy(y))+text(sx(0)-17,sy(y)+6,y,C.muted,19,'end');}
      out+=curve(path(f,-2.05,2.05,sx,sy));
      for(const a of [-2,-1,0,1,2]){const h=.18,gradient=2*sign*a;out+=line(sx(a-h),sy(f(a)-gradient*h),sx(a+h),sy(f(a)+gradient*h),'#9aa8a5',2.5);}
      const h=.23;
      out+=line(sx(x-h),sy(f(x)-m*h),sx(x+h),sy(f(x)+m*h),C.orange,4)+`<circle cx="${sx(x)}" cy="${sy(f(x))}" r="5" fill="${C.orange}"/>`;
      svg.innerHTML=out;
      Object.assign(svg.dataset,{x:fmt(x),gradient:fmt(m),secondDerivative:String(2*sign)});
      output.textContent=fmt(x);
      root.querySelectorAll('[data-parabola]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.parabola)===sign)));
      root.querySelector('[data-step="-1"]').disabled=x<=-2;
      root.querySelector('[data-step="1"]').disabled=x>=2;
      result.hidden=comparison.hidden=!shown;
      if(shown){
        result.innerHTML=`<p>${math(`f'(${fmt(x)})=${fmt(m)}`)}</p><p>${math(`f''(x)=${2*sign}`)} · <strong>concave ${sign===1?'up':'down'}</strong></p>`;
        comparison.innerHTML=`<table><tbody><tr><th>${math('x')}</th>${[-2,-1,0,1,2].map(v=>`<td>${math(String(v))}</td>`).join('')}</tr><tr><th>${math("f'(x)")}</th>${[-2,-1,0,1,2].map(v=>`<td>${math(String(2*sign*v))}</td>`).join('')}</tr></tbody></table>`;
      }
    }
    function hide(){shown=false;show.textContent='Show';show.setAttribute('aria-expanded','false');}
    slider.addEventListener('input',draw);
    root.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{slider.value=String(Math.max(-2,Math.min(2,Number(slider.value)+Number(b.dataset.step)*.5)));draw();}));
    root.querySelectorAll('[data-parabola]').forEach(b=>b.addEventListener('click',()=>{sign=Number(b.dataset.parabola);hide();draw();}));
    show.addEventListener('click',()=>{shown=!shown;show.textContent=shown?'Hide':'Show';show.setAttribute('aria-expanded',String(shown));draw();});
    root.querySelector('.gac4-reset').addEventListener('click',()=>{sign=1;slider.value='-2';hide();draw();});
    draw();
  }
  function cubic(svg){
    const sx=x=>55+100*x,sy=y=>90-35*y,f=x=>x*x*x-6*x*x+9*x-4;
    let out=line(30,sy(0),485,sy(0))+line(sx(0),330,sx(0),20);
    out+=label(502,sy(0),'x',C.ink,24)+label(sx(0),10,'y',C.ink,24);
    for(const x of [1,2,3,4])out+=line(sx(x),sy(0)-4,sx(x),sy(0)+4)+text(sx(x),sy(0)+24,x);
    out+=text(sx(0)-14,sy(0)+24,'0');
    for(const y of [-6,-4,-2])out+=line(sx(0)-4,sy(y),sx(0)+4,sy(y))+text(sx(0)-17,sy(y)+6,y,C.muted,19,'end');
    out+=`<g class="gac4-cubic-down">${curve(path(f,-.18,2,sx,sy),C.ink)}</g><g class="gac4-cubic-up">${curve(path(f,2,4.18,sx,sy),C.ink)}</g>`;
    out+=`<g class="gac4-cubic-marker" opacity="0">${line(sx(1.6),sy(-2+1.2),sx(2.4),sy(-2-1.2),C.orange,3.5)}<circle cx="${sx(2)}" cy="${sy(-2)}" r="5" fill="${C.orange}"/>${label(sx(2)+80,sy(-2)-5,'(2,-2)',C.orange,26)}</g>`;
    svg.innerHTML=out;
    const section=svg.closest('section');
    const update=()=>{
      const marked=section.querySelector('.gac4-small').classList.contains('visible');
      const coloured=section.querySelector('.gac4-concavity-key').classList.contains('visible');
      svg.querySelector('.gac4-cubic-marker').setAttribute('opacity',marked?'1':'0');
      svg.querySelector('.gac4-cubic-down path').setAttribute('stroke',coloured?C.blue:C.ink);
      svg.querySelector('.gac4-cubic-up path').setAttribute('stroke',coloured?C.teal:C.ink);
      svg.dataset.concavityRevealed=String(coloured);
    };
    window.Reveal.on('fragmentshown',update);window.Reveal.on('fragmenthidden',update);window.Reveal.on('slidechanged',update);update();
  }
  function concavity(svg){
    const sx=x=>280+100*x,sy=y=>185-32*y,f=x=>x*x*x+x;
    let out=line(50,sy(0),510,sy(0))+line(sx(0),350,sx(0),20);
    out+=label(532,sy(0),'x',C.ink,24)+label(sx(0)+19,17,'y',C.ink,24);
    for(const x of [-1,1])out+=line(sx(x),sy(0)-4,sx(x),sy(0)+4)+text(sx(x),sy(0)+25,x);
    for(const y of [-4,-2,2,4])out+=line(sx(0)-4,sy(y),sx(0)+4,sy(y))+text(sx(0)-16,sy(y)+6,y,C.muted,19,'end');
    out+=text(sx(0)-14,sy(0)+25,0);
    out+=curve(path(f,-1.45,0,sx,sy),C.blue,4)+curve(path(f,0,1.45,sx,sy),C.teal,4);
    out+=line(sx(-.65),sy(-.65),sx(.65),sy(.65),C.orange,3.5);
    out+=`<circle cx="${sx(0)}" cy="${sy(0)}" r="5" fill="${C.orange}"/>`;
    out+=line(sx(0)-7,sy(0)-7,210,100,C.orange,1.5)+text(150,80,'Point of inflection',C.orange,21);
    out+=text(145,350,'Concave down',C.blue,22)+text(445,30,'Concave up',C.teal,22);
    svg.innerHTML=out;
  }
  function extremum(svg){
    const up=svg.dataset.gac4Extremum==='minimum',sx=x=>240+75*x,sy=y=>up?165-35*y:45+35*y;
    let out=curve(path(x=>x*x,-2,2,sx,sy));
    out+=line(170,sy(0),310,sy(0),C.orange,3.5)+`<circle cx="240" cy="${sy(0)}" r="5" fill="${C.orange}"/>`;
    out+=label(240,up?200:12,"f'(a)=0",C.ink,27);
    svg.innerHTML=out;
  }
  function quartic(svg){
    const sx=x=>215+100*x,sy=y=>230-42*y;
    let out=line(45,sy(0),395,sy(0))+line(sx(0),250,sx(0),20);
    out+=label(412,sy(0),'x',C.ink,24)+label(sx(0),10,'y',C.ink,24);
    for(const x of [-1,1])out+=line(sx(x),sy(0)-4,sx(x),sy(0)+4)+text(sx(x),sy(0)+27,x);
    out+=text(sx(0)-15,sy(0)+25,0);
    for(const y of [1,2,3,4])out+=line(sx(0)-4,sy(y),sx(0)+4,sy(y))+text(sx(0)-18,sy(y)+6,y,C.muted,19,'end');
    out+=curve(path(x=>x**4,-1.45,1.45,sx,sy))+label(340,35,'y=x^4',C.teal,27);
    out+=line(sx(-.45),sy(0),sx(.45),sy(0),C.orange,3.5);
    svg.innerHTML=out;
  }
  function boot(){
    if(!window.VectorDiagramMath?.ready||!window.Reveal?.isReady()||!window.katex){setTimeout(boot,40);return;}
    document.querySelectorAll('.slides [data-gac4-tangents]').forEach(tangents);
    document.querySelectorAll('.slides [data-gac4-cubic]').forEach(cubic);
    document.querySelectorAll('.slides [data-gac4-concavity]').forEach(concavity);
    document.querySelectorAll('.slides [data-gac4-extremum]').forEach(extremum);
    document.querySelectorAll('.slides [data-gac4-quartic]').forEach(quartic);
    document.body.dataset.gac4Ready='true';
  }
  boot();
})();
