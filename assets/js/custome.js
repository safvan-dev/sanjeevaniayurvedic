// header menu toggle



  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const dropdown = document.querySelector('.dropdown');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  dropdown.addEventListener('click', () => {
    dropdown.classList.toggle('active');
  });




// /////

// swiper js

new Swiper(".heroSwiper", {
  loop: true,
  speed: 1000,
  autoplay: {
    delay: 4500,
    disableOnInteraction: false
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  }
});


// cource section 

document.querySelectorAll(".tab-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelectorAll(".tab-btn").forEach(b=>b.classList.remove("active"));
    document.querySelectorAll(".tab-pane").forEach(tab=>tab.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});


// faculty swiper

new Swiper(".facultySwiper", {
  loop: true,
  spaceBetween: 30,
  pagination: {
    el: ".facultySwiper .swiper-pagination",
    clickable: true
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    576: { slidesPerView: 2 },
    992: { slidesPerView: 3 }
  }
});


// testimonial swiper

new Swiper(".testimonialSwiper", {
  loop: true,
  spaceBetween: 10,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false
  },
  pagination: {
    el: ".testimonialSwiper .swiper-pagination",
    clickable: true
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1200: { slidesPerView: 3 }
  }
});

// faq 

document.querySelectorAll('.faq-question').forEach(item=>{
  item.addEventListener('click',()=>{
    const parent = item.parentElement;
    parent.classList.toggle('active');
  });
});



// /////

// course detail page testominial slider




new Swiper(".testimonialSwiper", {
  loop:true,
  spaceBetween:30,
  autoplay:{
    delay:4000,
    disableOnInteraction:false,
  },
  pagination:{
    el:".swiper-pagination",
    clickable:true,
  },
  breakpoints:{
    0:{ slidesPerView:1 },
    768:{ slidesPerView:2 }
  }
});

