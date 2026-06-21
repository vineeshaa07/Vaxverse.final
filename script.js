// Appointment Form

const appointmentForm = document.getElementById("appointmentForm");
const successMessage = document.getElementById("successMessage");

if (appointmentForm) {
  appointmentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    successMessage.innerHTML =
      "✅ Appointment Booked Successfully!";

    successMessage.style.color = "#4ade80";

    appointmentForm.reset();

    setTimeout(() => {
      successMessage.innerHTML = "";
    }, 4000);
  });
}

// FAQ Accordion

const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;

    if (answer.style.display === "block") {
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }
  });
});

// Counter Animation

const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  const target = parseInt(counter.innerText);

  if (!isNaN(target)) {
    let count = 0;

    const updateCounter = () => {
      count += Math.ceil(target / 100);

      if (count > target) {
        counter.innerText = target + "+";
      } else {
        counter.innerText = count;
        requestAnimationFrame(updateCounter);
      }
    };

    updateCounter();
  }
});

// Navbar Shadow on Scroll

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.boxShadow =
      "0 4px 20px rgba(0,0,0,0.3)";
  } else {
    navbar.style.boxShadow = "none";
  }
});

// Smooth Fade Animation

const revealElements = document.querySelectorAll(
  ".card, .stat-card, .tracker-card, .emergency-card, .action-card, .testimonial-card, .tip-card, .history-container, .achievement-badges"
);

const revealOnScroll = () => {
  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop =
      element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }
  });
};

revealElements.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(40px)";
  element.style.transition =
    "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Contact Form

const contactForm = document.querySelector(".contact form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("📩 Message Sent Successfully!");

    contactForm.reset();
  });
}

// Welcome Popup

window.onload = () => {
  console.log("Welcome to VaxVerse 🚀");
};
function showDetails(center) {

    if(center === "Government Hospital") {
        alert(
            "🏥 Government Hospital\n\n" +
            "📍 Coimbatore, Tamil Nadu\n" +
            "🕒 Time: 8:00 AM - 6:00 PM\n" +
            "💉 Vaccines: Polio, BCG, Hepatitis B\n" +
            "📞 Contact: +91 9876543210"
        );
    }

    else if(center === "City Health Center") {
        alert(
            "🏥 City Health Center\n\n" +
            "📍 Gandhipuram, Coimbatore\n" +
            "🕒 Time: 9:00 AM - 5:00 PM\n" +
            "💉 Vaccines: COVID-19, MMR, Polio\n" +
            "📞 Contact: +91 9123456780"
        );
    }

    else if(center === "Community Clinic") {
        alert(
            "🏥 Community Clinic\n\n" +
            "📍 Peelamedu, Coimbatore\n" +
            "🕒 Time: 8:30 AM - 4:30 PM\n" +
            "💉 Vaccines: Hepatitis B, BCG, MMR\n" +
            "📞 Contact: +91 9988776655"
        );
    }
}
function callEmergency() {
  alert("🚑 Emergency Ambulance Contact: 108");  
}

// Vaccine Search Filtering
document.addEventListener("DOMContentLoaded", () => {
  const vaccineSearch = document.getElementById("vaccineSearch");
  if (vaccineSearch) {
    vaccineSearch.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase().trim();
      const vaccineCards = document.querySelectorAll("#vaccines .card");
      
      vaccineCards.forEach((card) => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const content = card.textContent.toLowerCase();
        
        if (title.includes(searchTerm) || content.includes(searchTerm)) {
          card.style.display = "block";
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        } else {
          card.style.display = "none";
        }
      });
    });
  }
});

// Live Date & Time Clock Widget
document.addEventListener("DOMContentLoaded", () => {
  const clockTextElement = document.getElementById("live-clock-time");
  
  if (clockTextElement) {
    const updateClock = () => {
      const now = new Date();
      const options = {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      };
      clockTextElement.textContent = now.toLocaleDateString('en-US', options);
    };
    
    updateClock();
    setInterval(updateClock, 1000);
  }
});