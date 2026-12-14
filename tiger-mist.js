(()=>{
 const base='https://y7-aniis.github.io/UID-/';
 const frame=document.querySelector('#tiger-demo');
 const stage=document.querySelector('.demo-stage');
 const shell=document.querySelector('.demo-window');
 const viewport=document.querySelector('.frame-viewport');
 const activate=document.querySelector('#demo-activate');
 const pause=document.querySelector('#demo-pause');
 const pages=[...document.querySelectorAll('[data-demo-page]')];
 const devices=[...document.querySelectorAll('[data-device]')];
 let page='index.html',device=matchMedia('(max-width:600px)').matches?'mobile':'desktop';
 function resize(){
  const style=getComputedStyle(stage);
  const available=stage.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)-2;
  const width=device==='mobile'?390:1280,height=device==='mobile'?760:800;
  const scale=Math.min(1,Math.max(0.1,available/width));
  shell.style.width=`${width*scale+2}px`;
  viewport.style.height=`${height*scale}px`;
  frame.style.width=`${width}px`;frame.style.height=`${height}px`;
  frame.style.transform=`scale(${scale})`;
  devices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.device===device)));
 }
 function interactive(on){activate.hidden=on;pause.hidden=!on;frame.tabIndex=on?0:-1;}
 activate.addEventListener('click',()=>{interactive(true);frame.focus();});
 pause.addEventListener('click',()=>{interactive(false);activate.focus();});
 devices.forEach(b=>b.addEventListener('click',()=>{
  if(device===b.dataset.device)return;
  device=b.dataset.device;resize();
  // The original prototype initializes mobile motion on page load.
  frame.src=base+page;interactive(false);
 }));
 pages.forEach(b=>b.addEventListener('click',()=>{
  page=b.dataset.demoPage;frame.src=base+page;
  pages.forEach(p=>p.setAttribute('aria-pressed',String(p===b)));interactive(false);
 }));
 document.querySelector('#demo-reload').addEventListener('click',()=>{frame.src=base+page;interactive(false);});
 new ResizeObserver(resize).observe(stage);
 interactive(false);resize();
})();
