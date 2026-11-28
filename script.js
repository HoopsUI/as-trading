// ============================================================
// UPDATE YOUR REAL CONTACT DETAILS HERE
// Format for WhatsApp: country code + 10-digit number (no '+' or spaces)
// Example: "919876543210"
// ============================================================
const BUSINESS_CONTACT = {
  whatsappNumber: "91XXXXXXXXXX",
  emailId: "info@astrading-example.com",
  phoneDisplay: "+91 XXXXX XXXXX"
};

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const quoteModal = document.getElementById("quoteModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const openQuoteButtons = document.querySelectorAll(".open-quote-btn");
  const blockSizeSelect = document.getElementById("blockSizeSelect");
  const quoteForm = document.getElementById("quoteForm");
  const sendEmailBtn = document.getElementById("sendEmailBtn");
  const formStatus = document.getElementById("formStatus");
  const heroWhatsappLink = document.getElementById("heroWhatsappLink");

  // Sync WhatsApp quick button if real number is configured
  if (!BUSINESS_CONTACT.whatsappNumber.includes("X")) {
    const quickMsg = encodeURIComponent(
      "Hello A.S. Trading, I would like to inquire about Grade 1 AAC blocks and adhesives."
    );
    heroWhatsappLink.href = `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${quickMsg}`;
    heroWhatsappLink.target = "_blank";
    heroWhatsappLink.rel = "noopener noreferrer";
  }

  // Mobile Menu Toggle
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a link is clicked
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Open Quote Modal
  function openModal(preselectedSize) {
    if (preselectedSize) {
      blockSizeSelect.value = preselectedSize;
    }
    formStatus.textContent = "";
    quoteModal.classList.add("is-open");
    quoteModal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    quoteModal.classList.remove("is-open");
    quoteModal.setAttribute("aria-hidden", "true");
  }

  openQuoteButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenSize = btn.getAttribute("data-size");
      openModal(chosenSize);
    });
  });

  closeModalBtn.addEventListener("click", closeModal);

  quoteModal.addEventListener("click", (event) => {
    if (event.target === quoteModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && quoteModal.classList.contains("is-open")) {
      closeModal();
    }
  });

  // Build Quote Message
  function buildInquiryText() {
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const city = document.getElementById("citySelect").value;
    const size = document.getElementById("blockSizeSelect").value;
    const notes = document.getElementById("requirementNotes").value.trim();

    return (
      `Hello A.S. Trading,\n` +
      `I would like a quote for Grade 1 AAC Blocks / Adhesives:\n` +
      `- Name: ${name || "Not provided"}\n` +
      `- Phone: ${phone || "Not provided"}\n` +
      `- Delivery City: ${city}\n` +
      `- Block Thickness: ${size}\n` +
      `- Requirement: ${notes || "Please share pricing & availability."}`
    );
  }

  // Submit via WhatsApp
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = buildInquiryText();

    if (BUSINESS_CONTACT.whatsappNumber.includes("X")) {
      formStatus.textContent =
        "Update your WhatsApp number in script.js to enable direct WhatsApp sending.";
      return;
    }

    const url = `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    formStatus.textContent = "Opening WhatsApp with your requirement details...";
  });

  // Send via Email
  sendEmailBtn.addEventListener("click", () => {
    if (!quoteForm.reportValidity()) return;

    const message = buildInquiryText();
    const subject = encodeURIComponent("AAC Block & Adhesive Quote Request - A.S. Trading");
    const body = encodeURIComponent(message);

    window.location.href = `mailto:${BUSINESS_CONTACT.emailId}?subject=${subject}&body=${body}`;
    formStatus.textContent = "Opening your email app...";
  });
});
