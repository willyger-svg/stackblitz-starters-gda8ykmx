// Basic UI interactions for Willyger

document.addEventListener('DOMContentLoaded', () => {
  // fade-in
  document.body.style.opacity = 0;
  setTimeout(()=>{ document.body.style.transition = 'opacity 600ms'; document.body.style.opacity=1 }, 80);

  // mobile menu toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const navUl = document.querySelector('.nav ul');
  if(menuBtn && navUl){
    menuBtn.addEventListener('click', ()=> navUl.classList.toggle('show'));
  }

  // newsletter demo
  const newsletter = document.getElementById('newsletter');
  if(newsletter){
    newsletter.addEventListener('submit', e=>{
      e.preventDefault();
      const email = newsletter.querySelector('input[type="email"]').value.trim();
      if(!email || email.indexOf('@')===-1){ alert('Please provide a valid email'); return; }
      const btn = newsletter.querySelector('button');
      btn.textContent = 'Subscribed ✓';
      btn.disabled = true;
      setTimeout(()=>{ btn.textContent='Subscribe'; btn.disabled=false; newsletter.reset(); alert('Subscribed (demo)'); }, 1200);
    });
  }

  // votes (demo)
  window.vote = function(id){
    const el = document.getElementById('votes-'+id);
    if(el){
      let n = parseInt(el.textContent||'0',10);
      el.textContent = n+1;
    } else {
      // fallback ids used on music page (nebula/skyline)
      const f = document.getElementById('votes-'+id);
      if(f) f.textContent = (parseInt(f.textContent||'0')+1);
    }
  };

  // register service worker for PWA
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('service-worker.js').then(reg=>{
      console.log('Service worker registered', reg.scope);
    }).catch(err=>{
      console.warn('Service worker failed', err);
    });
  }
});