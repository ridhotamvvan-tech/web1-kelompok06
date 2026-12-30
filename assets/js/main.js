/* TeknoFix - navigasi, filter layanan, dan validasi formulir kontak */
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navList = document.querySelector("[data-nav-list]");

  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const filterButtons = document.querySelectorAll("[data-service-filter]");
  const serviceCards = document.querySelectorAll("[data-category]");
  if (filterButtons.length && serviceCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.dataset.serviceFilter;
        filterButtons.forEach((item) => item.classList.remove("is-active"));
        btn.classList.add("is-active");

        serviceCards.forEach((card) => {
          const match = category === "semua" || card.dataset.category === category;
          card.hidden = !match;
        });
      });
    });
  }

  const form = document.querySelector("#contactForm");
  if (!form) return;

  const feedback = document.querySelector("#formFeedback");

  function showFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = `feedback-box ${type}`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama = form.elements.nama.value.trim();
    const email = form.elements.email.value.trim();
    const telepon = form.elements.telepon.value.trim();
    const perangkat = form.elements.perangkat.value;
    const layanan = form.elements.layanan.value;
    const keluhan = form.elements.keluhan.value.trim();

    if (nama.length < 3) {
      showFeedback("Nama lengkap minimal 3 karakter.", "is-error");
      form.elements.nama.focus();
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      showFeedback("Masukkan alamat email yang valid.", "is-error");
      form.elements.email.focus();
      return;
    }

    const phoneDigits = telepon.replace(/\D/g, "");
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      showFeedback("Nomor telepon harus berisi 8 sampai 15 angka.", "is-error");
      form.elements.telepon.focus();
      return;
    }

    if (!perangkat || !layanan) {
      showFeedback("Silakan pilih jenis perangkat dan layanan.", "is-error");
      return;
    }

    if (keluhan.length < 10) {
      showFeedback("Jelaskan keluhan minimal 10 karakter.", "is-error");
      form.elements.keluhan.focus();
      return;
    }

    showFeedback(
      `Terima kasih, ${nama}. Pengajuan servis berhasil divalidasi (simulasi). Tim TeknoFix akan menghubungi Anda.`,
      "is-ok"
    );
    form.reset();
  });
});
