// Mobile nav toggle
document.querySelectorAll('.nav-toggle').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const nav=btn.closest('.site-nav');
    const open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',open);
  });
});

// Highlight current page in nav + footer
(function(){
  let path=location.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'');
  path=path.split('/').pop()||'';
  document.querySelectorAll('[data-page]').forEach(a=>{
    if(a.dataset.page===path) a.classList.add('active');
  });
})();

// Fade-in on scroll (mirrors the original Framer appear effect)
(function(){
  const els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return;}
  const io=new IntersectionObserver(entries=>{
    entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
  },{threshold:.12});
  els.forEach(e=>io.observe(e));
})();

// Inquiry form
(function(){
  const form=document.getElementById('inquiry-form');
  if(!form) return;
  const status=form.querySelector('.form-status');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(form.querySelector('.hp input').value) return; // honeypot
    const data=new FormData(form);
    data.delete('website');
    const endpoint=form.dataset.endpoint;
    const btn=form.querySelector('button[type=submit]');
    btn.disabled=true; status.className='form-status'; status.textContent='Sending…';
    if(endpoint){
      try{
        const res=await fetch(endpoint,{method:'POST',body:data,headers:{Accept:'application/json'}});
        if(!res.ok) throw new Error(res.status);
        form.reset();
        status.className='form-status ok';
        status.textContent='Thank you. Your inquiry has been sent — we will be in touch shortly.';
      }catch(err){
        status.className='form-status err';
        status.textContent='Something went wrong. Please email kent@intratechinfra.com directly.';
      }
    }else{
      // No backend configured: open the visitor's email client with the details filled in.
      const lines=[];
      for(const [k,v] of data.entries()) if(v) lines.push(k+': '+v);
      const subject='Inquiry — '+(data.get('Inquiry Type')||'IntraTech')+' — '+(data.get('Company')||'');
      location.href='mailto:kent@intratechinfra.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\n'));
      status.className='form-status ok';
      status.textContent='Your email app should open with the inquiry pre-filled.';
    }
    btn.disabled=false;
  });
})();
