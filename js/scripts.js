
document.addEventListener("DOMContentLoaded", function () {

  /* =========================
     SCROLL TO TOP BUTTON
  ========================== */
  let lastScroll = 0;
  const scrollToTopBtn = document.querySelector(".scrolltotop");

  window.addEventListener("scroll", function () {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    // Show when scrolling UP & past 500px
    if (currentScroll < lastScroll && currentScroll > 500) {
      scrollToTopBtn && (scrollToTopBtn.style.display = "block");
    } 
    // Hide otherwise
    else {
      scrollToTopBtn && (scrollToTopBtn.style.display = "none");
    }

    lastScroll = currentScroll;
  });

  // Scroll to top on click
  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  /* =========================
     HEADER STICKY + HIDE/SHOW
  ========================== */
  const header = document.querySelector(".header-nav");
  let lastScrollTop = 0;

  window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (!header) return;

    // Sticky behavior
    if (scrollTop > 0) {
      header.classList.add("menu-sticky");
    } else {
      header.classList.remove("menu-sticky");
    }

    // Hide on scroll down, show on scroll up
    if (scrollTop > lastScrollTop && scrollTop > 20) {
      // scrolling DOWN
      header.classList.add("header-hide");
      header.classList.remove("header-show");
    } else {
      // scrolling UP
      header.classList.add("header-show");
      header.classList.remove("header-hide");
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // prevent negative
  });





});




   // AOS Initialization
    AOS.init({
        offset: 120,
        delay: 0,
        duration: 1400,
        easing: 'ease',
        once: true,
        mirror: false,
        anchorPlacement: 'top-bottom',
    });


    document.getElementById("year").textContent = new Date().getFullYear();


    /* ── CURSOR GLOW ── */
const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});