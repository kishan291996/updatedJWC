// <!-- EVENTS WE HOST -->
function handleAccordian(element, arrowId, imgPath) {
  let _answers = document.querySelectorAll(".ans");
  let panel = element.nextElementSibling;
  let _arrows = document.querySelectorAll(".arrow");
  let pTags = document.querySelectorAll(".qtn_title");

  _answers.forEach((item) => {
    if (!panel.style.maxHeight) {
      item.style.maxHeight = null;
      // item.style.paddingTop = 0;
    }
  });

  //remove class from all p tags
  pTags.forEach((item) => item.classList.remove("active_accordian"));

  //remove class from all arrows
  _arrows.forEach((item) => item.classList.remove("rotate_arrow"));

  //handle max-height
  if (panel.style.maxHeight) {
    panel.style.maxHeight = null;
    // panel.style.paddingTop = "0";
  } else {
    panel.style.maxHeight = panel.scrollHeight + "px";
    // panel.style.paddingTop = "22px";
    document.getElementById(arrowId).classList.add("rotate_arrow");
    element.querySelector(".qtn_title").classList.add("active_accordian");
  }

  document.getElementById("accordian_img").src = imgPath;
}

//first accordian to be open by default
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("first_qtn").click();
});

// <!-- VENUE SHOWCASE -->
function handleRoom(id, detailsId, element, subImageId, event) {
  let _images = document.querySelectorAll(".showcase_main_img_wrapper");
  _images.forEach((item) => item.classList.remove("active_room_image"));
  document.getElementById(id).classList.add("active_room_image");

  let _subimages = document.querySelectorAll(".room_details_wrapper");
  _subimages.forEach((item) => item.classList.remove("active_room_details"));
  document.getElementById(detailsId).classList.add("active_room_details");

  let _room_tabs = document.querySelectorAll(".room_tab");
  _room_tabs.forEach((item) => item.classList.remove("active_room_tab"));
  element.classList.add("active_room_tab");

  document.getElementById(subImageId).click();

  //line animation
  const p = event.target.closest("p");
  if (!p) return;

  const calcLeft = p.offsetLeft;
  document.getElementById("tabs").style.setProperty("--left", calcLeft + "px");
}

// <!-- MOBILE -->
function handleSliderRoom(id, tab_id) {
  let _swiper = document.querySelectorAll(".mob_slider");
  _swiper.forEach((item) => item.classList.remove("show_swiper"));
  document.getElementById(id).classList.add("show_swiper");

  let _tabs = document.querySelectorAll(".room_tab");
  _tabs.forEach((item) => item.classList.remove("active_room_tab"));
  document.getElementById(tab_id).classList.add("active_room_tab");
}

function handleRoomImage(id, path, element, html, subnameId, roomId) {
  document.getElementById(id).src = path;

  let _subimages = document.querySelectorAll(".subimage");
  _subimages.forEach((item) => item.classList.remove("active_subimage"));
  element.classList.add("active_subimage");

  document.getElementById(subnameId).innerHTML = html;

  let _room_details = document.querySelectorAll(".room_details_subwrapper");
  _room_details.forEach((item) => item.classList.remove("active_details"));
  document.getElementById(roomId).classList.add("active_details");
}

// HANDLE SCROLL TO TOP
function handleScrollTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

function scrolltoContent(){
  let targetElement = document.querySelector('.duration_wrapper')
  if (targetElement) {
    // Use scrollIntoView to scroll to the target element
    targetElement.scrollIntoView({ behavior: 'smooth' });
  }
  // console.log('Nice........')
}
