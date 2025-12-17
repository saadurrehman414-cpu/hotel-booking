/* =======================
   SLIDER (HOME PAGE)
======================= */
document.addEventListener("DOMContentLoaded", () => {

  const slides = document.querySelectorAll(".slides");
  const dots = document.querySelectorAll(".dot");
  const prev = document.querySelector(".arrow.left");
  const next = document.querySelector(".arrow.right");

  if (slides.length > 0 && next && prev) {
    let index = 0;
    let timer;

    function showSlide(i) {
      slides.forEach(s => s.classList.remove("active"));
      dots.forEach(d => d.classList.remove("active"));
      slides[i].classList.add("active");
      dots[i].classList.add("active");
      index = i;
    }

    function nextSlide() {
      index = (index + 1) % slides.length;
      showSlide(index);
    }

    function prevSlide() {
      index = (index - 1 + slides.length) % slides.length;
      showSlide(index);
    }

    function startAuto() {
      timer = setInterval(nextSlide, 4000);
    }

    function stopAuto() {
      clearInterval(timer);
    }

    next.addEventListener("click", nextSlide);
    prev.addEventListener("click", prevSlide);

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => showSlide(i));
    });

    const slider = document.getElementById("slider");
    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);

    startAuto();
  }
});

/* =======================
   BOOKING POPUP (GLOBAL)
   ⚠ MUST BE OUTSIDE
======================= */

function openBooking(hotelName) {
  const modal = document.getElementById("bookingModal");
  const hotelInput = document.getElementById("hotelName");

  if (modal && hotelInput) {
    modal.style.display = "flex";
    hotelInput.value = hotelName;
  }
}

function closeBooking() {
  const modal = document.getElementById("bookingModal");
  if (modal) {
    modal.style.display = "none";
  }
}
// Booking Modal Functions
function openBooking(hotelName){
  const modal=document.getElementById("bookingModal");
  const hotelInput=document.getElementById("hotelName");
  if(modal && hotelInput){
    modal.style.display="flex";
    hotelInput.value=hotelName;
  }
}
function closeBooking(){
  const modal=document.getElementById("bookingModal");
  if(modal){modal.style.display="none";}
}
// Open Booking Modal
function openBooking(hotelName){
  const modal = document.getElementById("bookingModal");
  const hotelInput = document.getElementById("hotelName");
  if(modal && hotelInput){
    modal.style.display = "flex";
    hotelInput.value = hotelName;
  }
}

// Close Booking Modal
function closeBooking(){
  const modal = document.getElementById("bookingModal");
  if(modal){
    modal.style.display = "none";
  }
}

// Handle Confirm Booking
const bookingForm = document.getElementById("bookingForm");
if(bookingForm){
  bookingForm.addEventListener("submit", function(e){
    e.preventDefault(); // Prevent page reload

    const hotel = document.getElementById("hotelName").value;
    const name = this.name.value;
    const email = this.email.value;
    const checkin = this.checkin.value;
    const checkout = this.checkout.value;

    // Show confirmation alert
    alert(`Booking Confirmed!\n\nHotel: ${hotel}\nName: ${name}\nEmail: ${email}\nCheck-in: ${checkin}\nCheck-out: ${checkout}`);

    // Close modal
    closeBooking();

    // Reset form
    bookingForm.reset();
  });
}
