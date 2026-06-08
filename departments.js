// Shared behaviors for the Departments & Communications pages.
(function(){
  var headerEl = document.querySelector('.site-header');
  function setHeaderH(){ if(headerEl) document.documentElement.style.setProperty('--header-h', headerEl.offsetHeight+'px'); }
  addEventListener('load', setHeaderH); addEventListener('resize', setHeaderH);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(setHeaderH);

  // TOC scroll-spy
  var sections = document.querySelectorAll('section[id]'), navLinks = document.querySelectorAll('.toc-nav a');
  function spy(){ var cur='', y=scrollY+200; sections.forEach(function(s){ if(y>=s.offsetTop && y<s.offsetTop+s.offsetHeight) cur=s.id; });
    navLinks.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href')==='#'+cur); }); }
  addEventListener('scroll', spy); addEventListener('load', spy);

  // Presenter Mode
  var pBtn = document.getElementById('presentBtn');
  if(pBtn) pBtn.addEventListener('click', function(){ document.body.classList.toggle('presenter');
    pBtn.textContent = document.body.classList.contains('presenter') ? 'Exit Presenter' : 'Presenter Mode'; setHeaderH(); });

  // Download PDF
  var pdf = document.getElementById('pdfBtn');
  if(pdf) pdf.addEventListener('click', function(){ window.print(); });

  // Deck navigation
  var slides = [].slice.call(document.querySelectorAll('.hero,.module'));
  var prevBtn = document.getElementById('prevBtn'), nextBtn = document.getElementById('nextBtn');
  function currentIndex(){ var h = (headerEl?headerEl.offsetHeight:0)+12, idx=0; slides.forEach(function(s,i){ if(s.offsetTop<=scrollY+h) idx=i; }); return idx; }
  function go(d){ var i=Math.max(0,Math.min(slides.length-1,currentIndex()+d)); if(slides[i]) slides[i].scrollIntoView({behavior:'smooth'}); }
  function syncDeck(){ var i=currentIndex(); if(prevBtn) prevBtn.disabled=i<=0; if(nextBtn) nextBtn.disabled=i>=slides.length-1; }
  if(prevBtn && nextBtn){ prevBtn.onclick=function(){go(-1);}; nextBtn.onclick=function(){go(1);}; addEventListener('scroll',syncDeck); addEventListener('load',syncDeck); }
  addEventListener('keydown', function(e){ if(e.key==='ArrowRight'||e.key==='PageDown'||e.key==='ArrowDown'){go(1);} else if(e.key==='ArrowLeft'||e.key==='PageUp'||e.key==='ArrowUp'){go(-1);} });
})();
