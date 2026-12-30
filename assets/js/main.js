document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navList = document.querySelector("[data-nav-list]");
  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navList.classList.toggle("is-open", !expanded);
    });
  }

  const filterButtons = document.querySelectorAll("[data-service-filter]");
  const serviceCards = document.querySelectorAll("[data-category]");
  if (filterButtons.length && serviceCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-service-filter");
        filterButtons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        serviceCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          card.hidden = target !== "semua" && cat !== target;
        });
      });
    });
  }

  const form = document.querySelector("#form-servis");
  const feedback = document.querySelector("#form-feedback");
  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nama = form.querySelector("#nama")?.value.trim() || "";
      const email = form.querySelector("#email")?.value.trim() || "";
      const telepon = form.querySelector("#telepon")?.value.trim() || "";
      const perangkat = form.querySelector("#perangkat")?.value.trim() || "";
      const tanggal = form.querySelector("#tanggal")?.value || "";
      const keluhan = form.querySelector("#keluhan")?.value.trim() || "";

      const errors = [];
      if (nama.length < 3) errors.push("Nama lengkap minimal 3 karakter.");
      if (!email.includes("@")) errors.push("Alamat email belum valid.");
      if (telepon.replace(/\D/g, "").length < 8) errors.push("Nomor telepon minimal 8 digit.");
      if (!perangkat) errors.push("Pilih jenis perangkat terlebih dahulu.");
      if (!tanggal) errors.push("Pilih tanggal rencana kunjungan.");
      if (keluhan.length < 10) errors.push("Deskripsi keluhan minimal 10 karakter.");

      feedback.className = "feedback-box";
      if (errors.length > 0) {
        feedback.classList.add("is-error");
        feedback.textContent = "Mohon perbaiki: " + errors.join(" ");
        return;
      }
      feedback.classList.add("is-ok");
      feedback.textContent = `Permintaan servis untuk ${nama} (${perangkat}, rencana ${tanggal}) tercatat secara lokal (simulasi front-end).`;
      form.reset();
    });
  }
});
