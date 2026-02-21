let currentIndex = 0;

function moveSlide(step) {
  const carousel = document.getElementById("carousel1");
  const items = carousel.querySelectorAll(".carousel-item");
  const totalItems = items.length;

  currentIndex = (currentIndex + step + totalItems) % totalItems;

  carousel.style.transform =
    `translateX(-${currentIndex * 100}%)`;
    
}
function goToSlide(index) {
  const carousel = document.getElementById("carousel1");
  const items = carousel.querySelectorAll(".carousel-item");
  const totalItems = items.length;

  if(index >= 0 && index < totalItems){
    currentIndex = index;
    carousel.style.transform =
      `translateX(-${currentIndex * 100}%)`;
  }
}