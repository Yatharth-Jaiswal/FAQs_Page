// ==========================================================================
// Travel_X FAQ Page Interaction Script
// ==========================================================================

function initFaqInteractions() {
  // Main Category FAQ Accordions
  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach((header) => {
    header.addEventListener("click", function () {
      const isCurrentlyActive = this.classList.contains("active");
      const accordionBody = this.nextElementSibling;

      // Optional: If you want only one open item per category at a time, uncomment below:
      /*
      const parentCard = this.closest(".accordion-card");
      if (parentCard) {
        parentCard.querySelectorAll(".accordion-header").forEach(otherHeader => {
          if (otherHeader !== header) {
            otherHeader.classList.remove("active");
            otherHeader.setAttribute("aria-expanded", "false");
            if (otherHeader.nextElementSibling) {
              otherHeader.nextElementSibling.classList.remove("show");
            }
          }
        });
      }
      */

      if (isCurrentlyActive) {
        this.classList.remove("active");
        this.setAttribute("aria-expanded", "false");
        if (accordionBody) {
          accordionBody.classList.remove("show");
        }
      } else {
        this.classList.add("active");
        this.setAttribute("aria-expanded", "true");
        if (accordionBody) {
          accordionBody.classList.add("show");
        }
      }
    });
  });

  // Header Blurry Glassmorphic Background on Scroll
  const faqHeader = document.getElementById("header") || document.querySelector(".faq-header");
  function handleNavScroll() {
    if (window.scrollY > 20) {
      faqHeader?.classList.add("scrolled");
    } else {
      faqHeader?.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", handleNavScroll, { passive: true });
  handleNavScroll();

  // Footer Accordions on Mobile (<= 600px)
  const footerAccordions = document.querySelectorAll("footer .accordion");
  footerAccordions.forEach((accordion) => {
    accordion.style.cursor = "pointer";
    accordion.addEventListener("click", function (e) {
      e.preventDefault();
      this.classList.toggle("active");
      const panel = this.nextElementSibling;
      if (panel) {
        panel.classList.toggle("show");
      }
    });
  });

  // Back to Top Button
  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // Global Scroll Progress Bar
  let progressBar = document.getElementById("scrollProgress");
  if (!progressBar) {
    progressBar = document.createElement("div");
    progressBar.id = "scrollProgress";
    progressBar.className = "scroll-progress-bar";
    document.body.prepend(progressBar);
  }
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = scrollPercent + "%";
  }, { passive: true });
}

// Initialize on DOM load or immediately if already ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initFaqInteractions);
} else {
  initFaqInteractions();
}