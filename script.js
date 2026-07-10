  // ---- floating stars generator ----
  const starField = document.getElementById('starField');
  const colors = ['c-white','c-purple','c-magenta','c-cyan'];
  const STAR_COUNT = 46;

  for(let i=0;i<STAR_COUNT;i++){
    const s = document.createElement('div');
    s.className = 'star ' + colors[Math.floor(Math.random()*colors.length)];
    const size = Math.random()*3 + 1.5;
    s.style.width = size+'px';
    s.style.height = size+'px';
    s.style.left = Math.random()*100+'%';
    s.style.top = Math.random()*100+'%';
    s.style.setProperty('--dx', (Math.random()*30-15)+'px');
    s.style.setProperty('--dy', (Math.random()*30-15)+'px');
    s.style.animationDelay = (Math.random()*4)+'s, '+(Math.random()*6)+'s';
    s.style.animationDuration = (2.6+Math.random()*2.4)+'s, '+(10+Math.random()*8)+'s';
    starField.appendChild(s);
  }

  // ---- mobile menu toggle ----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileItems = document.querySelectorAll('.mobile-links li, .mobile-cta');

  function toggleMenu(){
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }
  function closeMenu(){
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }
  hamburger.addEventListener('click', toggleMenu);
  mobileItems.forEach(item => item.addEventListener('click', toggleMenu));

  // auto-reset the mobile menu the instant the viewport crosses back to desktop width,
  // so the nav links reappear and the overlay/hamburger reset with no page refresh needed
  const desktopQuery = window.matchMedia('(min-width: 861px)');
  function handleBreakpointChange(e){
    if(e.matches){ closeMenu(); }
  }
  if(desktopQuery.addEventListener){
    desktopQuery.addEventListener('change', handleBreakpointChange);
  } else {
    desktopQuery.addListener(handleBreakpointChange);
  }
  // also catch continuous drag-resizing (e.g. resizing a desktop browser window)
  let resizeTimer;
  window.addEventListener('resize', ()=>{
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(()=>{
      if(window.innerWidth > 860){ closeMenu(); }
    }, 100);
  });

  // ---- combined mouse + scroll parallax on the background image ----
  const hero = document.getElementById('hero');
  const bgImage = document.querySelector('.bg-image');

  let mouseX = 0, mouseY = 0;
  let scrollY = 0;
  let currentX = 0, currentY = 0;

  hero.addEventListener('mousemove', (e)=>{
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  hero.addEventListener('mouseleave', ()=>{
    mouseX = 0; mouseY = 0;
  });
  window.addEventListener('scroll', ()=>{
    scrollY = window.scrollY;
  }, { passive:true });

  function animateParallax(){
    // smooth easing toward target mouse position
    currentX += (mouseX - currentX) * 0.06;
    currentY += (mouseY - currentY) * 0.06;

    const moveX = currentX * -22;
    const moveY = currentY * -16 + scrollY * 0.18;
    const scale = 1.05 + Math.min(scrollY * 0.00025, 0.06);

    bgImage.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale})`;
    starField.style.transform = `translate(${currentX*12}px, ${currentY*9 - scrollY*0.06}px)`;

    requestAnimationFrame(animateParallax);
  }
  animateParallax();
