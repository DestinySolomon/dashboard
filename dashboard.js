document.addEventListener("DOMContentLoaded", () => {
  // =======================================================
  // --- Page Switching Logic ---
  // =======================================================
  const navLinks = document.querySelectorAll(".sidebar-nav .nav-link");
  const pageContents = document.querySelectorAll(".page-content");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetPageId = link.getAttribute("data-page");
      navLinks.forEach((nav) => nav.classList.remove("active"));
      link.classList.add("active");
      pageContents.forEach((page) => {
        page.classList.toggle("hidden", page.id !== targetPageId);
      });
      if (window.innerWidth <= 992) {
        document.querySelector(".sidebar")?.classList.remove("active");
      }
    });
  });

  // =======================================================
  // --- Universal Modal Opening Logic ---
  // =======================================================
  const addRuleModal = document.getElementById("add-rule-modal-overlay");
  const openModalBtns = document.querySelectorAll(".open-rule-modal");

  const openModal = () => addRuleModal?.classList.remove("hidden");
  openModalBtns.forEach((btn) => btn.addEventListener("click", openModal));

  // =======================================================
  // --- Universal Modal Closing Logic ---
  // =======================================================
  const closeModalBtn = document.getElementById("modal-close-btn");

  const closeModal = () => addRuleModal?.classList.add("hidden");

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (addRuleModal)
    addRuleModal.addEventListener("click", (e) => {
      if (e.target === addRuleModal) closeModal();
    });

  // =======================================================
  // --- Dynamic "Add Rule" Form Logic ---
  // =======================================================
  const ruleTypeSelect = document.getElementById("rule-type");
  const ruleFieldsContainer = document.getElementById("rule-fields");
  const addRuleForm = document.getElementById("add-rule-form");

  const updateFormFields = () => {
    const selectedType = ruleTypeSelect.value;
    // Hide all fields first
    ruleFieldsContainer
      .querySelectorAll("input, select")
      .forEach((el) => el.classList.add("hidden"));

    // Show fields based on selection
    if (selectedType === "sl" || selectedType === "tp") {
      ruleFieldsContainer.querySelector(".form-row").classList.remove("hidden");
      ruleFieldsContainer
        .querySelectorAll(".form-row select, .form-row input")
        .forEach((el) => el.classList.remove("hidden"));
    } else if (selectedType === "max-open" || selectedType === "max-daily") {
      ruleFieldsContainer
        .querySelector("#single-value-input")
        .classList.remove("hidden");
    } else if (selectedType === "hours") {
      ruleFieldsContainer
        .querySelector("#time-range-input")
        .classList.remove("hidden");
    } else if (selectedType === "stop-day") {
      ruleFieldsContainer
        .querySelector("#day-select")
        .classList.remove("hidden");
    }
  };

  if (ruleTypeSelect)
    ruleTypeSelect.addEventListener("change", updateFormFields);

  // Initial call to set the correct fields when the modal opens
  updateFormFields();

  // Handle Form Submission
  if (addRuleForm) {
    addRuleForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let ruleName = "";
      let ruleValue = "";
      const type = ruleTypeSelect.value;
      const typeText =
        ruleTypeSelect.options[ruleTypeSelect.selectedIndex].text;

      if (type === "sl" || type === "tp") {
        const timeframe = document.getElementById("sl-tp-timeframe").value;
        const value = document.getElementById("sl-tp-value").value;
        const unit = document.getElementById("sl-tp-unit").value;
        ruleName = `${typeText} (${timeframe})`;
        ruleValue = `${value} ${unit}`;
      } else if (type === "max-open" || type === "max-daily") {
        ruleName = typeText;
        ruleValue = document.getElementById("single-value-input").value;
      } else if (type === "hours") {
        ruleName = typeText;
        ruleValue = document.getElementById("time-range-input").value;
      } else if (type === "stop-day") {
        ruleName = typeText;
        ruleValue = document.getElementById("day-select").value;
      }

      // Create and append the new rule card
      const newRuleCard = document.createElement("div");
      newRuleCard.className = "rule-card";
      newRuleCard.innerHTML = `
                <div class="rule-info">
                    <span class="rule-name">${ruleName}</span>
                    <span class="rule-value">${ruleValue}</span>
                </div>
                <div class="rule-controls">
                    <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
                    <button class="btn-icon"><i class="fa-solid fa-pencil"></i></button>
                    <button class="btn-icon btn-delete"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
      document.getElementById("rules-grid").appendChild(newRuleCard);

      addRuleForm.reset();
      updateFormFields(); // Reset fields to default view
      closeModal();
    });
  }

  // --- All other existing JS (Subscription, User Dropdown, etc.) should be here ---
});
