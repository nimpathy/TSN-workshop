/* TSN Workshop navigation. Add <script src="navigation.js"></script> before </body> on simulator pages. */
(()=>{'use strict';if(document.getElementById('tsn-workshop-nav'))return;
const bar=document.createElement('nav');bar.id='tsn-workshop-nav';bar.setAttribute('aria-label','Workshop exercises');
bar.style.cssText='box-sizing:border-box;display:flex;flex-wrap:wrap;gap:12px;align-items:center;padding:13px 20px;background:#173a67;color:#fff;font:600 15px system-ui,Arial,sans-serif;';
const links=[['Workshop home','index.html'],['Exercise 1: SIR','sir.html'],['Exercise 2: Extended SIR','extended-sir.html']];
for(const [label,url] of links){const a=document.createElement('a');a.href=url;a.textContent=label;a.style.cssText='color:white;text-decoration:underline;text-underline-offset:3px;padding:5px 0;';if(location.pathname.endsWith('/'+url)){a.setAttribute('aria-current','page');a.style.textDecoration='none';a.style.opacity='.8'}bar.append(a)}
const soon=document.createElement('span');soon.textContent='Exercise 3: TB (coming soon)';soon.style.cssText='opacity:.75;padding:5px 0;';bar.append(soon);document.body.insertBefore(bar,document.body.firstChild);
})();
