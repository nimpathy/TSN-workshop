/* TSN Workshop navigation: underline only the current page. */
(()=>{'use strict';
  if(document.getElementById('tsn-workshop-nav'))return;
  const bar=document.createElement('nav');
  bar.id='tsn-workshop-nav';
  bar.setAttribute('aria-label','Workshop exercises');
  bar.style.cssText='box-sizing:border-box;display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:13px 20px;background:#173a67;color:#fff;font:600 15px system-ui,Arial,sans-serif;';
  const links=[
    ['Workshop home','index.html'],
    ['Exercise 1: SIR','sir.html'],
    ['Exercise 2: Extended SIR','extended-sir.html']
  ];
  const current=location.pathname.split('/').pop()||'index.html';
  for(const [label,url] of links){
    const a=document.createElement('a');
    a.href=url;
    a.textContent=label;
    const active=current===url;
    a.style.cssText='color:white;text-decoration:'+(active?'underline':'none')+';text-underline-offset:4px;padding:5px 0;';
    if(active)a.setAttribute('aria-current','page');
    bar.append(a);
  }
  const soon=document.createElement('span');
  soon.textContent='Exercise 3: TB (coming soon)';
  soon.style.cssText='opacity:.75;padding:5px 0;';
  bar.append(soon);
  document.body.insertBefore(bar,document.body.firstChild);
})();
