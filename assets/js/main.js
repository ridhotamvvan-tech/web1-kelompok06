/* TeknoFix - navigasi, filter layanan, dan validasi formulir kontak */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Navigasi mobile
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navList = document.querySelector("[data-nav-list]");
  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Filter layanan (layanan.html)
  const filterButtons = Array.from(
    document.querySelectorAll(
      "[data-service-filter], [data-filter], [data-filter-btn], .filter-btn"
    )
  );
  const serviceCards = Array.from(
    document.querySelectorAll(
      "[data-category], [data-kategori], .service-card"
    )
  );

  if (filterButtons.length > 0 && serviceCards.length > 0) {
    const getFilterValue = (btn) => {
      const raw = (
        btn.dataset.serviceFilter ||
        btn.dataset.filter ||
        btn.dataset.filterBtn ||
        ""
      )
        .trim()
        .toLowerCase();
      if (raw) return raw;

      const text = (btn.textContent || "").trim().toLowerCase();
      if (text.startsWith("semua") || text === "all") return "semua";
      if (text.startsWith("hardware")) return "hardware";
      if (text.startsWith("perawatan")) return "perawatan";
      if (text.startsWith("sistem")) return "sistem";
      return text;
    };

    const applyFilter = (rawValue) => {
      const filterValue = (rawValue || "semua").trim().toLowerCase();

      filterButtons.forEach((btn) => {
        const btnValue = getFilterValue(btn);
        const isMatch =
          (filterValue === "semua" &&
            (btnValue === "semua" || btnValue === "all")) ||
          btnValue === filterValue;

        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });

      serviceCards.forEach((card) => {
        const cardCategory = (
          card.dataset.category ||
          card.dataset.kategori ||
          ""
        )
          .trim()
          .toLowerCase();

        const show =
          filterValue === "semua" ||
          filterValue === "all" ||
          cardCategory === filterValue;

        card.hidden = !show;
        card.classList.toggle("is-hidden", !show);
      });
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(getFilterValue(btn));
      });
    });

    const activeBtn = filterButtons.find((btn) =>
      btn.classList.contains("is-active")
    );
    applyFilter(activeBtn ? getFilterValue(activeBtn) : "semua");
  }

  // 3. Validasi formulir (#form-servis)
  const servisForm = document.querySelector("#form-servis");
  const servisFeedback = document.querySelector("#form-feedback");
  if (servisForm && servisFeedback) {
    servisForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nama = servisForm.querySelector("#nama")?.value.trim() || "";
      const email = servisForm.querySelector("#email")?.value.trim() || "";
      const telepon = servisForm.querySelector("#telepon")?.value.trim() || "";
      const perangkat = servisForm.querySelector("#perangkat")?.value.trim() || "";
      const tanggal = servisForm.querySelector("#tanggal")?.value || "";
      const keluhan = servisForm.querySelector("#keluhan")?.value.trim() || "";

      const errors = [];
      if (nama.length < 3) errors.push("Nama lengkap minimal 3 karakter.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Alamat email belum valid.");
      }
      if (telepon.replace(/\D/g, "").length < 8) {
        errors.push("Nomor telepon minimal 8 digit.");
      }
      if (!perangkat) errors.push("Pilih jenis perangkat terlebih dahulu.");
      if (!tanggal) errors.push("Pilih tanggal rencana kunjungan.");
      if (keluhan.length < 10) errors.push("Deskripsi keluhan minimal 10 karakter.");

      servisFeedback.className = "feedback-box";
      if (errors.length > 0) {
        servisFeedback.classList.add("is-error");
        servisFeedback.textContent = "Mohon perbaiki: " + errors.join(" ");
        return;
      }

      servisFeedback.classList.add("is-ok");
      servisFeedback.textContent = `Permintaan servis untuk ${nama} (${perangkat}, rencana ${tanggal}) tercatat secara lokal (simulasi front-end).`;
      servisForm.reset();
    });
  }

  // 4. Validasi formulir alternatif (#contactForm)
  const contactForm = document.querySelector("#contactForm");
  if (!contactForm) return;

  const contactFeedback = document.querySelector("#formFeedback");
  const showContactFeedback = (message, type) => {
    if (!contactFeedback) return;
    contactFeedback.textContent = message;
    contactFeedback.className = `feedback-box ${type}`;
  };

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama = contactForm.elements.nama?.value.trim() || "";
    const email = contactForm.elements.email?.value.trim() || "";
    const telepon = contactForm.elements.telepon?.value.trim() || "";
    const perangkat = contactForm.elements.perangkat?.value || "";
    const layanan = contactForm.elements.layanan?.value || "";
    const keluhan = contactForm.elements.keluhan?.value.trim() || "";

    if (nama.length < 3) {
      showContactFeedback("Nama lengkap minimal 3 karakter.", "is-error");
      contactForm.elements.nama?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showContactFeedback("Masukkan alamat email yang valid.", "is-error");
      contactForm.elements.email?.focus();
      return;
    }

    const phoneDigits = telepon.replace(/\D/g, "");
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      showContactFeedback("Nomor telepon harus berisi 8 sampai 15 angka.", "is-error");
      contactForm.elements.telepon?.focus();
      return;
    }

    if (!perangkat || !layanan) {
      showContactFeedback("Silakan pilih jenis perangkat dan layanan.", "is-error");
      return;
    }

    if (keluhan.length < 10) {
      showContactFeedback("Jelaskan keluhan minimal 10 karakter.", "is-error");
      contactForm.elements.keluhan?.focus();
      return;
    }

    showContactFeedback(
      `Terima kasih, ${nama}. Pengajuan servis berhasil divalidasi (simulasi). Tim TeknoFix akan menghubungi Anda.`,
      "is-ok"
    );
    contactForm.reset();
  });
});