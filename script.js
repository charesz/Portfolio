// 1. GLOBAL SCOPE: This must be outside the listener so HTML onclick can find it
function openModal(imgElement) {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("fullImage");
  const captionText = document.getElementById("caption");

  if (modal && modalImg) {
    modal.style.display = "flex"; // Using flex for perfect centering
    modal.style.flexDirection = "column";
    modal.style.justifyContent = "center";
    modal.style.alignItems = "center";
    
    modalImg.src = imgElement.src;
    captionText.innerHTML = imgElement.alt;
  }
}

// 2. DOM CONTENT LOADED: Runs once the page is finished loading
document.addEventListener("DOMContentLoaded", () => {
  
  // Smooth Scroll for Navigation Links
  const navLinks = document.querySelectorAll("nav ul li a");
  navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
      if (this.getAttribute("href").startsWith("#")) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: "smooth"
          });
        }
      }
    });
  });

  // Intersection Observer for Progress Bars (Skillset Section)
  const progressBars = document.querySelectorAll(".progress");
  const showProgress = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute("data-width");
        bar.style.width = width;
      }
    });
  };

  const observer = new IntersectionObserver(showProgress, { threshold: 0.5 });
  progressBars.forEach(bar => {
    observer.observe(bar);
  });

  // Modal Closing Logic
  const modal = document.getElementById("imageModal");
  const closeBtn = document.querySelector(".close-modal");

  if (closeBtn) {
    closeBtn.onclick = function() {
      modal.style.display = "none";
    }
  }

  // Close when clicking the dark background outside the image
  window.onclick = function(event) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  }
});