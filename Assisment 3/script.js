AOS.init();
$('.owl-carousel').owlCarousel({
  margin: 10,
  autoplayHoverPause: true,
  loop: true,
  autoplay: true,
  autoplayTimeout: 5000,
  // autoWidth:true,
  items: 4
})
window.addEventListener("scroll", function () {
  let top = window.scrollY;
  let nav = document.querySelector('nav');
  let topBtn = this.document.querySelector(".topBtn")
  top > 60 ? (nav.style.boxShadow = "0px 20px 40px rgba(0, 102, 255, 0.07)") && (topBtn.style.opacity = 1) : (nav.style.boxShadow = "") && (topBtn.style.opacity = "");
});


// Smooth scroll to top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

let count = 1
function mode() {
  if (count) {



    let d_blue = document.querySelectorAll(".bg-d-blue")
    let d_blue2 = document.querySelectorAll(".bg-d-blue2")
    let t_white = document.querySelectorAll('.text-white');



    console.log(d_blue);

    // if (t_white) {

    for (const e of t_white) {
      e.classList.add("text-black");
      e.classList.remove("text-white");
    }


    for (const e of d_blue) {
      e.style.backgroundColor = 'white'
      e.style.color = 'black'
    }
    for (const e of d_blue2) {
      e.style.backgroundColor = '#F8FAFC'

    }



    count = 0
  } else {
    let d_blue = document.querySelectorAll(".bg-d-blue")

    let d_blue2 = document.querySelectorAll(".bg-d-blue2")
    let t_black = document.querySelectorAll('.text-black');

    for (const e of t_black) {
      e.classList.remove("text-black");
      e.classList.add("text-white");
    }

    for (const e of d_blue) {

      e.style.backgroundColor = '#000f30'
      e.style.color = 'black'
    }
    for (const e of d_blue2) {

      e.style.backgroundColor = '#081738'
      count = 1
    }
  }
}