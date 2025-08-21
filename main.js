 // edit header in mobile screen
function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    menu.classList.toggle("active");
}
document.addEventListener("DOMContentLoaded", () => {


// Animation when scroll
const cards = document.querySelectorAll(".card-hidden");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target); // مرة واحدة
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));

// Filter logic
// countryFilter كان class مش id -> استخدم querySelector
const countryFilter = document.querySelector(".countryFilter");
const priceFilter   = document.getElementById("priceFilter");
const durationFilter= document.getElementById("durationFilter");

function filterCards() {
  const country  = (countryFilter?.value || "").trim().toLowerCase();
  const price    = (priceFilter?.value   || "").trim().toLowerCase();
  const duration = (durationFilter?.value|| "").trim();

  cards.forEach(card => {
    const c = (card.dataset.country  || "").toLowerCase();
    const p = (card.dataset.price    || "").toLowerCase();
    const d = (card.dataset.duration || "");

    const matchCountry  = !country  || c === country;
    const matchDuration = !duration || d === duration;

    let matchPrice = true;
    if (price === "low")  matchPrice = p === "low";
    if (price === "high") matchPrice = p === "high";

    card.style.display = (matchCountry && matchPrice && matchDuration) ? "" : "none";
  });
}

[countryFilter, priceFilter, durationFilter].forEach(el => {
  if (el) el.addEventListener("change", filterCards);
});


// countries details
const destinations = {
  France: {
    title: "Paris",
    description: `The city of light, romance, and culture. 
Walk along the Champs-Élysées, enjoy a sunset view from the Eiffel Tower, and admire the masterpieces at the Louvre Museum. 
Discover Montmartre’s artistic streets, taste authentic French pastries in a local café, 
and take a cruise along the Seine River at night.`,
    image: "images/paris.jpg",
    price: "$1500",
    nights: 7,
    country: "France"
  },
  Maldives: {
    title: "Maldives",
    description: `Paradise beaches with crystal-clear waters and luxury resorts. 
Relax in an overwater villa, snorkel among colorful corals and tropical fish, 
and watch stunning sunsets over the Indian Ocean. 
Enjoy world-class spa treatments, private dining on the beach, 
and unforgettable romantic experiences in one of the most beautiful destinations on Earth.`,
    image: "images/maldives.webp",
    price: "$3000",
    nights: 14,
    country: "Maldives"
  },
  Japan: {
    title: "Tokyo",
    description: `Where tradition meets modern life. 
Visit ancient temples and shrines, experience the excitement of Shibuya Crossing, and explore Akihabara’s anime culture. 
Try authentic sushi and ramen, enjoy cherry blossom festivals in spring, 
and take day trips to Mount Fuji and Kyoto for a blend of history and breathtaking scenery.`,
    image: "images/tokyo.jpg",
    price: "$1800",
    nights: 7,
    country: "Japan"
  },
  Egypt: {
    title: "Cairo",
    description: `Where history comes alive. 
Stand before the Great Pyramids of Giza and the Sphinx, explore the treasures of Tutankhamun in the Egyptian Museum, 
and enjoy a traditional felucca ride on the Nile River. 
Wander through Khan El Khalili bazaar, taste authentic Egyptian street food, 
and discover the rich heritage that makes Cairo one of the most fascinating cities in the world.`,
    image: "images/cairo.webp",
    price: "$900",
    nights: 3,
    country: "Egypt"
  },
  Italy: {
    title: "Roma",
    description: `Explore the heart of the Roman Empire. 
Visit the Colosseum, walk through the Roman Forum, and admire the art and architecture of Vatican City. 
Throw a coin in the Trevi Fountain, enjoy a gelato by the Spanish Steps, 
and wander through charming cobblestone streets filled with history, culture, and world-famous Italian cuisine.`,
    image: "images/roma1.webp",
    price: "$1700",
    nights: 7,
    country: "Italy"
  },
  Greece: {
    title: "Athens",
    description: `Ancient ruins, charming streets, and breathtaking sea views. 
Climb up to the Acropolis to see the Parthenon, stroll through Plaka’s colorful alleys, and taste authentic Greek souvlaki. 
Take a boat trip to the Greek islands, relax on sandy beaches, 
and enjoy sunsets that paint the sky in magical colors over the Aegean Sea.`,
    image: "images/OIP.webp",
    price: "$800",
    nights: 3,
    country: "Greece"
  },
  UAE: {
    title: "Dubai",
    description: `Luxury shopping, ultramodern architecture, and desert adventures. 
Admire the Burj Khalifa, explore Dubai Mall, and experience the charm of old souks along the creek. 
Go on a desert safari with dune bashing and camel rides, relax on Jumeirah Beach, 
and enjoy the vibrant nightlife and global cuisine that make Dubai a unique blend of tradition and modernity.`,
    image: "images/dubaijpg.webp",
    price: "$2500",
    nights: 7,
    country: "United Arab Emirates"
  }
};


const urlParams = new URLSearchParams(window.location.search);
const country = urlParams.get("country");

// show data
if (country && destinations[country]) {
  const data = destinations[country];
  document.getElementById("destinationTitle").innerText = data.title;
  document.getElementById("destinationDescription").innerText = data.description;
  document.getElementById("destinationImage").src = data.image;
  document.getElementById("destinationPrice").innerText = data.price;
  document.getElementById("destinationNights").innerText = data.nights;
  document.getElementById("destinationCountry").innerText = data.country;
}



  /* ========== GALLERY ========== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const galleryImgs = document.querySelectorAll(".gallery-item img");
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

if (lightbox && lightboxImg && galleryImgs.length) {
  // Lightbox
  const lightboxCloseBtn = lightbox.querySelector(".close"); // استهداف داخل lightbox
  galleryImgs.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
    });
  });
  lightboxCloseBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });
}

// Filter
if (filterBtns.length && galleryItems.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.getAttribute("data-category");
      galleryItems.forEach(item => {
        item.style.display =
          category === "all" || item.getAttribute("data-category") === category
            ? "block"
            : "none";
      });
    });
  });
}


  /* ========== BOOKING ========== */
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const country = document.getElementById("countryFilter").value;
      const date = document.getElementById("date").value;
      alert(`✅ Booking Confirmed!\n\nName: ${name}\nCountry: ${country}\nDate: ${date}`);
    });
  }

  /* ========== CONTACT ========== */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      if (name && email && message) {
        alert(`✅ Thank you, ${name}! Your message has been sent.`);
        this.reset();
      } else {
        alert("❌ Please fill in all required fields.");
      }
    });
  }
});


//auth
// ===== Desktop Elements =====
const modalDesktop = document.getElementById("authModalDesktop");
const openBtnDesktop = document.getElementById("openAuthDesktop");
const closeBtnDesktop = document.getElementById("closeModalDesktop");
const formTitleDesktop = document.getElementById("formTitleDesktop");
const authFormDesktop = document.getElementById("authFormDesktop");
const toggleFormDesktop = document.getElementById("toggleFormDesktop");

// ===== Mobile Elements =====
const modalMobile = document.getElementById("authModal");
const openBtnMobile = document.getElementById("openAuth");
const closeBtnMobile = document.getElementById("closeModal");
const formTitleMobile = document.getElementById("formTitle");
const authFormMobile = document.getElementById("authFormmobile");
const toggleFormMobile = document.getElementById("toggleForm");

// ===== Function to open/close modal =====
function setupModal(openBtn, modal, closeBtn) {
  openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
}

// ===== Function to toggle Sign In / Sign Up =====
function setupFormToggle(toggleBtn, formTitle, authForm) {
  let isSignIn = true;

  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (isSignIn) {
      formTitle.textContent = "Sign Up";
      authForm.innerHTML = `
        <input type="text" placeholder="Username" required>
        <input type="email" placeholder="Email" required>
        <input type="password" placeholder="Password" required>
        <button type="submit">Sign Up</button>
      `;
      toggleBtn.textContent = "Sign In";
    } else {
      formTitle.textContent = "Sign In";
      authForm.innerHTML = `
        <input type="text" placeholder="Username or Email" required>
        <input type="password" placeholder="Password" required>
        <button type="submit">Sign In</button>
      `;
      toggleBtn.textContent = "Sign Up";
    }

    isSignIn = !isSignIn;
  });
}

// ===== Initialize Desktop and Mobile =====
setupModal(openBtnDesktop, modalDesktop, closeBtnDesktop);
setupFormToggle(toggleFormDesktop, formTitleDesktop, authFormDesktop);

setupModal(openBtnMobile, modalMobile, closeBtnMobile);
setupFormToggle(toggleFormMobile, formTitleMobile, authFormMobile);
