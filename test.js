// Wait for the entire page to load before running the script
document.addEventListener("DOMContentLoaded", () => {
  // --- Sidebar Active Link Handler ---
  const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");

  const removeActiveClasses = () => {
    navLinks.forEach((link) => {
      link.classList.remove("active");
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      removeActiveClasses();
      link.classList.add("active");

      // On mobile, close the sidebar after clicking a link
      if (window.innerWidth <= 992) {
        sidebar.classList.remove("active");
      }
    });
  });

  // --- Mobile Menu Toggle Handler ---
  const menuToggle = document.getElementById("mobile-menu");
  const sidebar = document.querySelector(".sidebar");

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("active");
    });
  }
});

//USER ICON LOGIC

document.addEventListener("DOMContentLoaded", () => {
  // --- User Profile Dropdown Handler ---
  const profilePic = document.getElementById("profile-pic");
  const profileDropdown = document.getElementById("profile-dropdown");

  if (profilePic && profileDropdown) {
    profilePic.addEventListener("click", (event) => {
      // Stop the click from propagating to the window listener
      event.stopPropagation();
      profileDropdown.classList.toggle("active");
    });

    // Close the dropdown if the user clicks outside of it
    window.addEventListener("click", (event) => {
      if (profileDropdown.classList.contains("active")) {
        // Check if the click was outside the dropdown
        if (
          !profileDropdown.contains(event.target) &&
          !profilePic.contains(event.target)
        ) {
          profileDropdown.classList.remove("active");
        }
      }
    });
  }

  // ... The rest of your existing JS ...
});

//  Subscription Overlay

document.addEventListener("DOMContentLoaded", () => {
  // --- Subscription Overlay Handler ---
  const subscriptionOverlay = document.getElementById("subscription-overlay");
  const dashboardContainer = document.getElementById("dashboard-container");

  // In a real app, this value would come from your user's data
  const isSubscribed = false;

  if (!isSubscribed) {
    // If the user is not subscribed, show the overlay and blur the background
    subscriptionOverlay.classList.add("active");
    dashboardContainer.classList.add("blurred");
  }

  // You would then link the subscribe button to your payment page
  const subscribeButton = document.querySelector(".btn-subscribe");
  subscribeButton.addEventListener("click", () => {
    // For demonstration, this will hide the overlay.
    // In a real app, this would redirect to a subscription page:
    // window.location.href = '/subscribe';

    console.log("Redirecting to subscription page...");
    subscriptionOverlay.classList.remove("active");
    dashboardContainer.classList.remove("blurred");

    // subscribeButton.addEventListener("click", () => {
    //   // This line will redirect the user to your new subscription page.
    //   window.location.href = "subscribe.html";
    // });
  });

  // ... The rest of your existing JavaScript for the sidebar and menu toggle ...
  // ... (navLinks handler, menuToggle handler, etc.) ...
});

// REPLACE the existing planCards listener in main.js with this one.
document.addEventListener("DOMContentLoaded", () => {
  const planCards = document.querySelectorAll(".plan-card");

  if (planCards.length > 0) {
    planCards.forEach((card) => {
      card.addEventListener("click", () => {
        const planName = card.querySelector("h3").textContent;
        const planPrice = card.querySelector(".price").textContent;

        // Save selected plan details to localStorage
        localStorage.setItem("selectedPlanName", planName);
        localStorage.setItem("selectedPlanPrice", planPrice);

        // Redirect to the payment page
        window.location.href = "payment.html";
      });
    });
  }

  // ... The rest of your existing JS for dashboard & payment page logic ...
});

// Subscibe page
document.addEventListener("DOMContentLoaded", () => {
  const planCards = document.querySelectorAll(".plan-card");

  if (planCards.length > 0) {
    planCards.forEach((card) => {
      card.addEventListener("click", () => {
        // Find the button within the clicked card and click it
        const button = card.querySelector("button");
        if (button) {
          console.log(
            `Plan "${card.querySelector("h3").textContent}" selected.`
          );
          // In a real application, this would trigger the payment flow for this plan
          // For now, it just provides feedback in the console.
        }
      });
    });
  }

  // ... The rest of your existing JS for dashboard ...
});

// payment page

document.addEventListener("DOMContentLoaded", () => {
  // --- Payment Page Logic ---
  const planNameEl = document.getElementById("plan-name");
  const planPriceEl = document.getElementById("plan-price");
  const totalPriceEl = document.getElementById("total-price");
  const cardForm = document.getElementById("card-form");

  // Check if we are on the payment page by looking for the elements
  if (planNameEl && planPriceEl && totalPriceEl) {
    // Retrieve data from localStorage
    const selectedPlanName =
      localStorage.getItem("selectedPlanName") || "No Plan Selected";
    const selectedPlanPrice =
      localStorage.getItem("selectedPlanPrice") || "$0.00";

    // Update the order summary on the page
    planNameEl.textContent = `${selectedPlanName} Plan`;
    planPriceEl.textContent = selectedPlanPrice
      .replace("/month", "")
      .replace("/quarter", "")
      .replace("/year", "");
    totalPriceEl.textContent = planPriceEl.textContent;
  }

  // --- User-Friendly Card Formatting ---
  const cardNumberInput = document.getElementById("card-number");
  const expiryDateInput = document.getElementById("expiry-date");
  const cvcInput = document.getElementById("cvc");

  if (cardNumberInput) {
    cardNumberInput.addEventListener("input", (e) => {
      e.target.value = e.target.value
        .replace(/[^\d]/g, "")
        .replace(/(.{4})/g, "$1 ")
        .trim();
    });
  }

  if (expiryDateInput) {
    expiryDateInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/[^\d]/g, "");
      if (value.length > 2) {
        value = value.slice(0, 2) + " / " + value.slice(2, 4);
      }
      e.target.value = value;
    });
  }

  if (cvcInput) {
    cvcInput.addEventListener("input", (e) => {
      e.target.value = e.target.value.replace(/[^\d]/g, "").slice(0, 3);
    });
  }

  if (cardForm) {
    cardForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevents the form from actually submitting
      alert(
        "Payment processing is not implemented in this demo. This is where it would connect to a backend payment gateway like Stripe or Paystack."
      );
    });
  }
});

// MY RULES SECTION LOGIC
document.addEventListener("DOMContentLoaded", () => {
  // --- Page Switching Logic ---
  const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");
  const pageContents = document.querySelectorAll(".page-content");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetPageId = link.getAttribute("data-page");

      // Update active link
      navLinks.forEach((nav) => nav.classList.remove("active"));
      link.classList.add("active");

      // Show the target page and hide others
      pageContents.forEach((page) => {
        if (page.id === targetPageId) {
          page.classList.remove("hidden");
        } else {
          page.classList.add("hidden");
        }
      });
    });
  });



  // --- "Add New Rule" Modal Logic ---
  const addRuleBtn = document.getElementById("add-rule-btn");
  const modalOverlay = document.getElementById("add-rule-modal-overlay");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const addRuleForm = document.getElementById("add-rule-form");

  // Function to open the modal
  if (addRuleBtn) {
    addRuleBtn.addEventListener("click", () => {
      modalOverlay.classList.remove("hidden");
    });
  }

  // Function to close the modal
  const closeModal = () => {
    modalOverlay.classList.add("hidden");
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        // Close only if clicking the background
        closeModal();
      }
    });
  }

  // Handle form submission
  if (addRuleForm) {
    addRuleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const category = document.getElementById("rule-category").value;
      const name = document.getElementById("rule-name").value;
      const value = document.getElementById("rule-value").value;

      // Create a new rule card and add it to the correct grid
      const ruleCardHTML = `
                <div class="rule-card">
                    <div class="rule-info">
                        <span class="rule-name">${name}</span>
                        <span class="rule-value">${value}</span>
                    </div>
                    <div class="rule-controls">
                        <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
                        <button class="btn-icon"><i class="fa-solid fa-pencil"></i></button>
                        <button class="btn-icon btn-delete"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;

      if (category === "pl") {
        document.getElementById("pl-rules-grid").innerHTML += ruleCardHTML;
      } else if (category === "tm") {
        document.getElementById("tm-rules-grid").innerHTML += ruleCardHTML;
      }

      // In a real app, you would send this data to the backend to save it.

      addRuleForm.reset(); // Clear the form
      closeModal(); // Close the modal
    });
  }

  // ... all your other existing JS code ...
});
