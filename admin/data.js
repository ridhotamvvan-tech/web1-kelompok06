/* TeknoFix Admin - CRUD data antrean (penyimpanan localStorage) */
document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "teknofix_data_antrean_v1";
  const initialData = [
    { id: 1, ticket: "TF-001", customer: "Andi Saputra", device: "Laptop ASUS", service: "Cleaning & Repaste", technician: "Sari Kusuma", status: "Diproses" },
    { id: 2, ticket: "TF-002", customer: "Nadia Putri", device: "Laptop Lenovo", service: "Upgrade SSD", technician: "Dimas Nugroho", status: "Menunggu" },
    { id: 3, ticket: "TF-003", customer: "Budi Santoso", device: "PC Desktop", service: "Diagnostik", technician: "Raka Wijaya", status: "Selesai" },
    { id: 4, ticket: "TF-004", customer: "Maya Lestari", device: "Laptop Acer", service: "Ganti LCD", technician: "Sari Kusuma", status: "Menunggu" },
    { id: 5, ticket: "TF-005", customer: "Rizky Ramadhan", device: "Laptop HP", service: "Instalasi OS", technician: "Dimas Nugroho", status: "Diproses" }
  ];

  const $ = (selector) => document.querySelector(selector);
  const tableBody = $("#dataTableBody");
  const dataModal = bootstrap.Modal.getOrCreateInstance($("#dataModal"));
  const detailModal = bootstrap.Modal.getOrCreateInstance($("#detailModal"));
  const toast = bootstrap.Toast.getOrCreateInstance($("#liveToast"));
  let records = loadData();

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialData;
    } catch (error) {
      console.warn("Data tersimpan tidak dapat dibaca. Memakai data awal.", error);
      return initialData;
    }
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }

  function notify(message) {
    $("#toastMessage").textContent = message;
    toast.show();
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }

  function render() {
    const keyword = $("#searchInput").value.trim().toLowerCase();
    const status = $("#statusFilter").value;
    const sort = $("#sortSelect").value;
    let filtered = records.filter((item) => {
      const text = [item.ticket, item.customer, item.device, item.service, item.technician].join(" ").toLowerCase();
      return text.includes(keyword) && (!status || item.status === status);
    });

    if (sort === "name") filtered.sort((a, b) => a.customer.localeCompare(b.customer, "id"));
    else filtered.sort((a, b) => b.id - a.id);

    tableBody.innerHTML = filtered.map((item) => `
      <tr>
        <td class="fw-semibold">${escapeHTML(item.ticket)}</td>
        <td>${escapeHTML(item.customer)}</td>
        <td>${escapeHTML(item.device)}</td>
        <td>${escapeHTML(item.service)}</td>
        <td>${escapeHTML(item.technician)}</td>
        <td><span class="badge ${statusClass(item.status)} badge-status">${escapeHTML(item.status)}</span></td>
        <td class="text-nowrap">
          <button class="btn btn-sm btn-outline-info" data-action="detail" data-id="${item.id}" type="button">Detail</button>
          <button class="btn btn-sm btn-outline-primary" data-action="edit" data-id="${item.id}" type="button">Edit</button>
          <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${item.id}" type="button">Hapus</button>
        </td>
      </tr>`).join("");

    $("#emptyState").classList.toggle("d-none", filtered.length !== 0);
    $("#totalCount").textContent = records.length;
    $("#waitingCount").textContent = records.filter((item) => item.status === "Menunggu").length;
    $("#doneCount").textContent = records.filter((item) => item.status === "Selesai").length;
  }

  function statusClass(status) {
    if (status === "Selesai") return "text-bg-success";
    if (status === "Diproses") return "text-bg-primary";
    return "text-bg-warning";
  }

  function openAddModal() {
    $("#dataForm").reset();
    $("#editId").value = "";
    $("#dataModalTitle").textContent = "Tambah Antrean";
    $("#modalAlert").classList.add("d-none");
    dataModal.show();
  }

  function openEditModal(item) {
    $("#dataForm").reset();
    $("#editId").value = item.id;
    $("#ticket").value = item.ticket;
    $("#customer").value = item.customer;
    $("#device").value = item.device;
    $("#service").value = item.service;
    $("#technician").value = item.technician;
    $("#status").value = item.status;
    $("#dataModalTitle").textContent = "Edit Antrean";
    $("#modalAlert").classList.add("d-none");
    dataModal.show();
  }

  $("#addDataBtn").addEventListener("click", openAddModal);
  $("#searchInput").addEventListener("input", render);
  $("#statusFilter").addEventListener("change", render);
  $("#sortSelect").addEventListener("change", render);

  tableBody.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    const item = records.find((record) => record.id === id);
    if (!item) return;

    if (button.dataset.action === "detail") {
      $("#detailContent").innerHTML = `
        <dl class="row mb-0">
          <dt class="col-5">Kode tiket</dt><dd class="col-7">${escapeHTML(item.ticket)}</dd>
          <dt class="col-5">Pelanggan</dt><dd class="col-7">${escapeHTML(item.customer)}</dd>
          <dt class="col-5">Perangkat</dt><dd class="col-7">${escapeHTML(item.device)}</dd>
          <dt class="col-5">Layanan</dt><dd class="col-7">${escapeHTML(item.service)}</dd>
          <dt class="col-5">Teknisi</dt><dd class="col-7">${escapeHTML(item.technician)}</dd>
          <dt class="col-5">Status</dt><dd class="col-7">${escapeHTML(item.status)}</dd>
        </dl>`;
      detailModal.show();
    } else if (button.dataset.action === "edit") {
      openEditModal(item);
    } else if (button.dataset.action === "delete") {
      if (window.confirm(`Hapus antrean ${item.ticket} milik ${item.customer}?`)) {
        records = records.filter((record) => record.id !== id);
        saveData();
        render();
        notify("Data antrean berhasil dihapus.");
      }
    }
  });

  $("#dataForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const editId = Number($("#editId").value) || null;
    const item = {
      id: editId || (records.length ? Math.max(...records.map((record) => record.id)) + 1 : 1),
      ticket: $("#ticket").value.trim().toUpperCase(),
      customer: $("#customer").value.trim(),
      device: $("#device").value.trim(),
      service: $("#service").value.trim(),
      technician: $("#technician").value,
      status: $("#status").value
    };
    const alertBox = $("#modalAlert");

    if (!item.ticket || item.customer.length < 3 || !item.device || !item.service || !item.technician) {
      alertBox.textContent = "Lengkapi semua kolom. Nama pelanggan minimal 3 karakter.";
      alertBox.classList.remove("d-none");
      return;
    }

    const duplicate = records.some((record) => record.ticket.toLowerCase() === item.ticket.toLowerCase() && record.id !== editId);
    if (duplicate) {
      alertBox.textContent = "Kode tiket sudah digunakan. Masukkan kode tiket yang berbeda.";
      alertBox.classList.remove("d-none");
      $("#ticket").focus();
      return;
    }

    if (editId) {
      records = records.map((record) => record.id === editId ? item : record);
      notify("Data antrean berhasil diperbarui.");
    } else {
      records.push(item);
      notify("Data antrean baru berhasil ditambahkan.");
    }

    saveData();
    render();
    dataModal.hide();
  });

  $("#themeToggle").addEventListener("click", () => {
    const html = document.documentElement;
    const nextTheme = html.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-bs-theme", nextTheme);
    notify(`Mode ${nextTheme === "dark" ? "gelap" : "terang"} diaktifkan.`);
  });

  render();
});
