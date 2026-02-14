
document.addEventListener("DOMContentLoaded", () => {

  /* ===================== CAROUSEL ===================== */
  const carouselTrack = document.getElementById("carouselTrack");
  if (carouselTrack) {
    let currentIndex = 0;
    const images = carouselTrack.getElementsByTagName("img");

    window.moveCarousel = function (direction) {
      const total = images.length;
      currentIndex += direction;
      if (currentIndex < 0) currentIndex = total - 1;
      if (currentIndex >= total) currentIndex = 0;

      const offset = -currentIndex * images[0].clientWidth;
      carouselTrack.style.transform = `translateX(${offset}px)`;
    };

    setInterval(() => moveCarousel(1), 4000);
  }

  /* ===================== SEARCH ===================== */
  const searchBtn = document.getElementById("searchBtn");
  const searchInput = document.getElementById("searchInput");

  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
      const brand = searchInput.value.trim().toLowerCase();

      if (!brand) {
        alert("Please enter a car brand");
        return;
      }

      function openDetails(carName) {
  window.location.href = `details.html?car=${encodeURIComponent(carName)}`;
}

    });
  }

  /* ===================== TEST DRIVE TIMINGS ===================== */
  const carTimings = {
    "BMW X5": ["10:00 AM", "12:00 PM", "2:00 PM"],
    "BMW X7": ["11:00 AM", "1:00 PM", "3:00 PM"],
    "Audi Q8": ["9:30 AM", "12:30 PM", "3:30 PM"],
    "Audi A6": ["10:15 AM", "1:15 PM", "4:15 PM"],
    "Tesla Model S": ["10:00 AM", "1:00 PM", "4:00 PM"],
    "Tesla Model 3": ["9:00 AM", "12:00 PM", "3:00 PM"],
    "Mercedes G-Class": ["10:30 AM", "1:30 PM", "4:30 PM"],
    "Mercedes C-Class": ["11:00 AM", "2:00 PM", "5:00 PM"],
    "Porsche 911": ["9:45 AM", "12:45 PM", "3:45 PM"],
    "Lamborghini Huracan": ["10:00 AM", "1:00 PM", "4:00 PM"]
  };

  const availableCars = Object.keys(carTimings);

  /* ===================== CAR CARD CLICK ===================== */
  document.querySelectorAll("#availableCars .car-test").forEach(card => {
    card.addEventListener("click", () => {
      const carName = card.dataset.car;
      alert(`Available timings for ${carName}:\n${carTimings[carName].join(", ")}`);
    });
  });

  /* ===================== MODAL ===================== */
  const modal = document.getElementById("testDriveModal");
  const testBtn = document.getElementById("testDriveBtn");
  const closeBtn = document.getElementById("closeModal");
  const form = document.getElementById("testDriveForm");
  const preferredCar = document.getElementById("preferredCar");
  const preferredTime = document.getElementById("preferredTime");

  testBtn.addEventListener("click", () => modal.style.display = "flex");

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  function closeModal() {
    modal.style.display = "none";
    form.reset();
    preferredTime.innerHTML = `<option value="">Select a Time Slot</option>`;
    clearErrors();
  }

  /* ===================== DYNAMIC TIME ===================== */
  preferredCar.addEventListener("input", () => {
    preferredTime.innerHTML = `<option value="">Select a Time Slot</option>`;
    const timings = carTimings[preferredCar.value.trim()];
    if (timings) {
      timings.forEach(t => {
        preferredTime.innerHTML += `<option>${t}</option>`;
      });
    }
  });

  /* ===================== FORM ===================== */
  form.addEventListener("submit", e => {
    e.preventDefault();

    let valid = true;
    const name = userName.value.trim();
    const email = userEmail.value.trim();
    const car = preferredCar.value.trim();
    const time = preferredTime.value;

    if (!name) { nameError.innerText = "*Required"; valid = false; }
    if (!email) { emailError.innerText = "*Required"; valid = false; }
    if (!availableCars.includes(car)) { carError.innerText = "*Car not available"; valid = false; }
    if (!time) { timeError.innerText = "*Select time"; valid = false; }

    if (valid) {
      alert(`✅ Test drive booked for ${car} at ${time}.\n📅 Date will be informed soon.`);
      closeModal();
    }
  });

  function clearErrors() {
    nameError.innerText = "";
    emailError.innerText = "";
    carError.innerText = "";
    timeError.innerText = "";
  }
});