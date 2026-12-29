// ============================================================
// ATLAS PESAYANGAN — WebGIS Monitoring dan Pendataan Bidang Tanah
// ============================================================

const DEFAULT_CENTER = [-6.9065, 109.1385]; // Sekitar Desa Pesayangan, Kec. Talang, Kab. Tegal

// Data contoh awal (mengacu pada kelompok data PRD: Spasial, PBB, Letter C, Pendataan)
const DEMO_GEOJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        ID_BIDANG: "PSY-001",
        DUSUN: "Dusun I",
        RT_RW: "001/001",
        PENGGUNAAN: "Permukiman",
        LUAS_PETA_M2: 245,
        NOP: "332811000100100010",
        NAMA_WP_PBB: "H. Slamet Raharjo",
        LUAS_PBB_M2: 245,
        TAHUN_PBB: 2026,
        NO_LETTER_C: "C-104",
        PERSIL: "P.12",
        NAMA_LETTER_C: "Slamet Raharjo",
        LUAS_LETTER_C_M2: 245,
        STATUS_COCOK: "Cocok",
        PEMBARUAN_TERAKHIR: "2026-12-01"
      },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [109.1378, -6.9061],
          [109.1382, -6.9061],
          [109.1382, -6.9064],
          [109.1378, -6.9064],
          [109.1378, -6.9061]
        ]]
      }
    },
    {
      type: "Feature",
      properties: {
        ID_BIDANG: "PSY-002",
        DUSUN: "Dusun I",
        RT_RW: "002/001",
        PENGGUNAAN: "Pekarangan / Usaha",
        LUAS_PETA_M2: 318,
        NOP: "332811000100100020",
        NAMA_WP_PBB: "Siti Aminah",
        LUAS_PBB_M2: 300,
        TAHUN_PBB: 2026,
        NO_LETTER_C: "C-118",
        PERSIL: "P.14",
        NAMA_LETTER_C: "Karsono (Alm.)",
        LUAS_LETTER_C_M2: 310,
        STATUS_COCOK: "Perlu pencocokan",
        PEMBARUAN_TERAKHIR: "2026-11-20"
      },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [109.1382, -6.9061],
          [109.1387, -6.9061],
          [109.1387, -6.9064],
          [109.1382, -6.9064],
          [109.1382, -6.9061]
        ]]
      }
    },
    {
      type: "Feature",
      properties: {
        ID_BIDANG: "PSY-003",
        DUSUN: "Dusun II",
        RT_RW: "003/002",
        PENGGUNAAN: "Pertanian / Sawah",
        LUAS_PETA_M2: 520,
        NOP: "332811000100200030",
        NAMA_WP_PBB: "Ahmad Fauzi",
        LUAS_PBB_M2: 520,
        TAHUN_PBB: 2026,
        NO_LETTER_C: "C-209",
        PERSIL: "P.33",
        NAMA_LETTER_C: "Ahmad Fauzi",
        LUAS_LETTER_C_M2: 520,
        STATUS_COCOK: "Cocok",
        PEMBARUAN_TERAKHIR: "2026-12-05"
      },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [109.1378, -6.9065],
          [109.1384, -6.9065],
          [109.1384, -6.9069],
          [109.1378, -6.9069],
          [109.1378, -6.9065]
        ]]
      }
    },
    {
      type: "Feature",
      properties: {
        ID_BIDANG: "PSY-004",
        DUSUN: "Dusun II",
        RT_RW: "004/002",
        PENGGUNAAN: "Tanah Kosong",
        LUAS_PETA_M2: 190,
        NOP: "",
        NAMA_WP_PBB: "-",
        LUAS_PBB_M2: null,
        TAHUN_PBB: null,
        NO_LETTER_C: "Belum terdata",
        PERSIL: "-",
        NAMA_LETTER_C: "-",
        LUAS_LETTER_C_M2: null,
        STATUS_COCOK: "Belum lengkap",
        PEMBARUAN_TERAKHIR: "2026-10-12"
      },
      geometry: {
        type: "Polygon",
        coordinates: [[
          [109.1384, -6.9065],
          [109.1389, -6.9065],
          [109.1389, -6.9069],
          [109.1384, -6.9069],
          [109.1384, -6.9065]
        ]]
      }
    }
  ]
};

const AUTH_STORAGE_KEY = "bidang_desa_auth_user";
const WARGA_REGS_STORAGE_KEY = "atlas_pesayangan_warga_regs";
const REGISTERED_USERS_STORAGE_KEY = "atlas_pesayangan_registered_users";
const ALLOWED_EVIDENCE_EXTS = [".pdf", ".jpeg", ".jpg"];
const MAX_EVIDENCE_BYTES = 5 * 1024 * 1024; // 5 MB

// Akun demo untuk prototipe login Perangkat Desa & Warga Terverifikasi
const DEMO_USERS = [
  {
    id: "warga-1",
    username: "siti.aminah",
    altId: "3328114505850002",
    password: "warga123",
    role: "warga",
    name: "Siti Aminah",
    detail: "Dusun I RT 002/001"
  },
  {
    id: "warga-2",
    username: "slamet.raharjo",
    altId: "3328111203700001",
    password: "warga123",
    role: "warga",
    name: "H. Slamet Raharjo",
    detail: "Dusun I RT 001/001"
  },
  {
    id: "perangkat-1",
    username: "perangkat01",
    altId: "198504122010011005",
    password: "desa123",
    role: "perangkat",
    name: "Budi Santoso",
    detail: "Kaur Pemerintahan"
  },
  {
    id: "perangkat-2",
    username: "kades.pesayangan",
    altId: "197808172005011002",
    password: "admin123",
    role: "perangkat",
    name: "H. Darmawan",
    detail: "Kepala Desa"
  }
];

// State aplikasi
const state = {
  role: "public", // public | warga | perangkat
  currentUser: null,
  registeredUsers: [],
  wargaRegistrations: [
    {
      id: "REG-001",
      name: "Ahmad Fauzi",
      nik: "3328111508880003",
      phone: "085742119002",
      dusun: "Dusun II RT 003/002",
      username: "ahmad.fauzi",
      password: "warga123",
      relation: "Pihak yang tercatat",
      bidangRef: "PSY-003",
      evidenceName: "SPPT_PBB_AhmadFauzi_2026.pdf",
      evidenceSize: "412 KB",
      submittedAt: "2026-12-18 14:20",
      status: "Menunggu verifikasi"
    }
  ],
  geojson: structuredClone(DEMO_GEOJSON),
  isCustomShp: false,
  selectedBidangId: null,
  submissions: [
    {
      id: "SUB-001",
      bidangId: "PSY-002",
      applicant: "Siti Aminah (Warga Terverifikasi)",
      relation: "Ahli waris",
      proposal: "Pembaruan nama tercatat Letter C ke ahli waris Siti Aminah",
      reason: "Pemilik awal (Karsono) telah wafat, surat keterangan waris terlampir.",
      evidence: "SK_Waris_Karsono.pdf",
      status: "Dalam verifikasi"
    }
  ],
  // Simulasi data PBB Saya & penautan NOP
  pbbRecords: {
    "332811000100100010": {
      bidangId: "PSY-001",
      letak: "Dusun I RT 001/001, Desa Pesayangan",
      linkedApproved: true,
      dataAvailable: true,
      source: "Rekap Pembayaran PBB Desa 2026",
      updatedAt: "2026-12-10 09:30",
      bills: [
        { year: 2026, amount: 125000, fine: 0, paid: 125000, paidDate: "2026-08-14", status: "Lunas" },
        { year: 2025, amount: 120000, fine: 0, paid: 120000, paidDate: "2025-07-22", status: "Lunas" }
      ]
    },
    "332811000100100020": {
      bidangId: "PSY-002",
      letak: "Dusun I RT 002/001, Desa Pesayangan",
      linkedApproved: false,
      dataAvailable: true,
      source: "Rekap PBB Desa 2026",
      updatedAt: "2026-12-01 14:00",
      bills: [
        { year: 2026, amount: 185000, fine: 0, paid: 0, paidDate: "-", status: "Belum lunas" }
      ]
    },
    "332811000100200030": {
      bidangId: "PSY-003",
      letak: "Dusun II RT 003/002, Desa Pesayangan",
      linkedApproved: true,
      dataAvailable: false, // Menguji aturan PRD: tampilkan "Data pembayaran belum tersedia", bukan "Belum lunas"
      source: "Menunggu sinkronisasi sumber Bapenda",
      updatedAt: "-",
      bills: []
    }
  },
  nopLinkRequests: [
    {
      id: "NOP-REQ-01",
      nop: "332811000100100020",
      bidangId: "PSY-002",
      applicant: "Siti Aminah",
      evidence: "SPPT_PBB_2025.jpg",
      type: "Penautan NOP",
      status: "Menunggu verifikasi"
    }
  ],
  auditLogs: [
    {
      time: "2026-12-05 10:15",
      bidangId: "PSY-003",
      officer: "Perangkat Desa (Admin)",
      change: "Status pencocokan: Perlu pencocokan → Cocok",
      basis: "Verifikasi kesesuaian SPPT PBB 2026 dan Buku Letter C C-209"
    }
  ]
};

// ============================================================
// Inisialisasi Peta Leaflet + OpenStreetMap
// ============================================================
const map = L.map("map").setView(DEFAULT_CENTER, 17);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 20,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

let parcelLayer = null;

function getParcelColor(status) {
  if (status === "Cocok") return "#10b981"; // emerald-500
  if (status === "Perlu pencocokan") return "#f59e0b"; // amber-500
  return "#f43f5e"; // rose-500
}

function getFeatureId(feature, idx) {
  const p = feature.properties || {};
  return p.ID_BIDANG || p.id_bidang || p.ID || p.NIB || p.FID || `SHP-${String(idx + 1).padStart(3, "0")}`;
}

function getFeatureStatus(feature) {
  const p = feature.properties || {};
  if (p.STATUS_COCOK) return p.STATUS_COCOK;
  if (p.NOP && p.NO_LETTER_C) return "Cocok";
  if (p.NOP || p.NO_LETTER_C) return "Perlu pencocokan";
  return "Belum lengkap";
}

function renderMapAndList() {
  if (parcelLayer) {
    map.removeLayer(parcelLayer);
  }

  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const statusFilter = document.getElementById("statusFilter").value;

  const filteredFeatures = (state.geojson.features || []).filter((f, idx) => {
    const id = String(getFeatureId(f, idx)).toLowerCase();
    const status = getFeatureStatus(f);
    const propsText = JSON.stringify(f.properties || {}).toLowerCase();
    const matchQuery = !query || id.includes(query) || propsText.includes(query);
    const matchStatus = statusFilter === "all" || status === statusFilter;
    return matchQuery && matchStatus;
  });

  const filteredCollection = { type: "FeatureCollection", features: filteredFeatures };

  parcelLayer = L.geoJSON(filteredCollection, {
    style: (feature) => {
      const status = getFeatureStatus(feature);
      const color = getParcelColor(status);
      return {
        color: color,
        weight: 2,
        fillColor: color,
        fillOpacity: 0.45
      };
    },
    onEachFeature: (feature, layer) => {
      const idx = state.geojson.features.indexOf(feature);
      const id = getFeatureId(feature, idx);
      layer.bindTooltip(`<strong>${id}</strong> (${getFeatureStatus(feature)})`, { sticky: true });
      layer.on("click", () => openDetailPanel(feature, idx));
    }
  }).addTo(map);

  // Render sidebar list
  const listEl = document.getElementById("parcelList");
  document.getElementById("parcelCount").textContent = filteredFeatures.length;

  if (filteredFeatures.length === 0) {
    listEl.innerHTML = `<p class="text-slate-500 italic">Tidak ada bidang yang sesuai filter.</p>`;
    return;
  }

  listEl.innerHTML = filteredFeatures.map((f) => {
    const idx = state.geojson.features.indexOf(f);
    const id = getFeatureId(f, idx);
    const p = f.properties || {};
    const status = getFeatureStatus(f);
    const dotCls = status === "Cocok"
      ? "bg-emerald-500"
      : status === "Perlu pencocokan"
        ? "bg-amber-400"
        : "bg-rose-500";
    const badgeCls = status === "Cocok"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200/70"
      : status === "Perlu pencocokan"
        ? "bg-amber-50 text-amber-700 border-amber-200/70"
        : "bg-rose-50 text-rose-700 border-rose-200/70";
    const shortStatus = status === "Perlu pencocokan" ? "Perlu cek" : status;

    const loc = [p.DUSUN, p.RT_RW].filter(Boolean).join(" • ") || p.PENGGUNAAN || "Data atribut SHP";
    const area = p.LUAS_PETA_M2 ? `${p.LUAS_PETA_M2} m²` : "";

    return `
      <button data-idx="${idx}" class="parcel-item group w-full text-left p-3 rounded-xl border border-slate-200/80 bg-white hover:border-emerald-400 hover:shadow-sm hover:bg-emerald-50/20 transition">
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex items-center gap-2 font-bold text-slate-800 group-hover:text-emerald-800">
            <span class="w-2 h-2 rounded-full shrink-0 ${dotCls}"></span>
            ${id}
          </span>
          <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold border ${badgeCls}">${shortStatus}</span>
        </div>
        <div class="flex items-center justify-between gap-2 mt-1 pl-4 text-[11px] text-slate-500">
          <span class="truncate">${loc}</span>
          ${area ? `<span class="font-medium text-slate-600 shrink-0">${area}</span>` : ""}
        </div>
      </button>
    `;
  }).join("");

  document.querySelectorAll(".parcel-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.idx);
      const feature = state.geojson.features[idx];
      openDetailPanel(feature, idx);
      // Zoom ke bidang terpilih
      const tempLayer = L.geoJSON(feature);
      map.fitBounds(tempLayer.getBounds(), { maxZoom: 19, padding: [40, 40] });
    });
  });
}

// ============================================================
// Detail Panel (Menghormati Hak Akses Peran PRD)
// ============================================================
function openDetailPanel(feature, idx) {
  const p = feature.properties || {};
  const id = getFeatureId(feature, idx);
  const status = getFeatureStatus(feature);
  state.selectedBidangId = id;

  document.getElementById("detailTitle").textContent = id;
  const body = document.getElementById("detailBody");

  const isPublic = state.role === "public";

  let html = `
    <div class="flex items-center justify-between bg-slate-50 p-2 rounded-lg border border-slate-200">
      <span class="text-slate-600 font-medium">Status Pencocokan</span>
      <span class="font-bold text-slate-800">${status}</span>
    </div>
    <div class="space-y-1">
      <h4 class="font-bold text-slate-700 uppercase text-[10px] tracking-wider">Informasi Spasial &amp; Umum</h4>
      <div class="grid grid-cols-2 gap-y-1 text-[11px]">
        <span class="text-slate-500">Dusun / RT-RW</span><span class="font-medium">${p.DUSUN || "-"} ${p.RT_RW || ""}</span>
        <span class="text-slate-500">Penggunaan</span><span class="font-medium">${p.PENGGUNAAN || "-"}</span>
        <span class="text-slate-500">Luas Geometri Peta</span><span class="font-medium">${p.LUAS_PETA_M2 ? p.LUAS_PETA_M2 + " m²" : "-"}</span>
      </div>
    </div>
  `;

  if (isPublic) {
    html += `
      <div class="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900 space-y-2">
        <p>Informasi rinci PBB, nama wajib pajak, Letter C, dan pengajuan pembaruan disembunyikan untuk akses publik.</p>
        <button type="button" onclick="openLoginModal('warga')" class="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-1.5 px-2.5 rounded-md font-semibold transition">
          Masuk (Warga / Perangkat Desa)
        </button>
      </div>
    `;
  } else {
    html += `
      <div class="space-y-1 pt-2 border-t border-slate-200">
        <h4 class="font-bold text-slate-700 uppercase text-[10px] tracking-wider">Administrasi PBB (Sumber Terpisah)</h4>
        <div class="grid grid-cols-2 gap-y-1 text-[11px]">
          <span class="text-slate-500">NOP</span><span class="font-mono font-medium">${p.NOP || "-"}</span>
          <span class="text-slate-500">Nama Wajib Pajak</span><span class="font-medium">${p.NAMA_WP_PBB || "-"}</span>
          <span class="text-slate-500">Luas Bumi Tercatat</span><span class="font-medium">${p.LUAS_PBB_M2 ? p.LUAS_PBB_M2 + " m²" : "-"}</span>
        </div>
      </div>
      <div class="space-y-1 pt-2 border-t border-slate-200">
        <h4 class="font-bold text-slate-700 uppercase text-[10px] tracking-wider">Arsip Letter C (Sumber Terpisah)</h4>
        <div class="grid grid-cols-2 gap-y-1 text-[11px]">
          <span class="text-slate-500">No. Letter C / Persil</span><span class="font-medium">${p.NO_LETTER_C || "-"} / ${p.PERSIL || "-"}</span>
          <span class="text-slate-500">Nama Tercatat</span><span class="font-medium">${p.NAMA_LETTER_C || "-"}</span>
          <span class="text-slate-500">Luas Dokumen</span><span class="font-medium">${p.LUAS_LETTER_C_M2 ? p.LUAS_LETTER_C_M2 + " m²" : "-"}</span>
        </div>
      </div>
    `;
  }

  // Tampilkan seluruh atribut asli dari SHP jika berasal dari upload SHP
  if (state.isCustomShp) {
    const entries = Object.entries(p);
    html += `
      <div class="space-y-1 pt-2 border-t border-slate-200">
        <h4 class="font-bold text-slate-700 uppercase text-[10px] tracking-wider">Atribut Asli Shapefile (.DBF)</h4>
        <div class="max-h-36 overflow-y-auto bg-slate-50 p-2 rounded border border-slate-200 space-y-1 text-[11px]">
          ${entries.length ? entries.map(([k, v]) => `<div class="flex justify-between gap-2"><span class="text-slate-500 font-mono">${k}</span><span class="font-medium text-right break-all">${v ?? "-"}</span></div>`).join("") : "<span class='text-slate-400'>Tidak ada atribut .dbf</span>"}
        </div>
      </div>
    `;
  }

  if (state.role === "warga") {
    html += `
      <div class="pt-3 border-t border-slate-200">
        <button id="btnOpenUpdate" class="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-2 rounded-lg font-semibold transition">
          Ajukan Pembaruan Data Bidang
        </button>
      </div>
    `;
  }

  body.innerHTML = html;
  document.getElementById("detailCard").classList.remove("hidden");

  const btnUpdate = document.getElementById("btnOpenUpdate");
  if (btnUpdate) {
    btnUpdate.addEventListener("click", () => {
      document.getElementById("updBidangId").value = id;
      document.getElementById("updBidangDisplay").value = id;
      document.getElementById("updateModal").classList.remove("hidden");
    });
  }
}

document.getElementById("closeDetail").addEventListener("click", () => {
  document.getElementById("detailCard").classList.add("hidden");
});

// ============================================================
// Upload & Parsing Shapefile (.zip atau .shp + .dbf + .prj)
// ============================================================
async function handleShpFiles(fileList) {
  const files = Array.from(fileList);
  if (!files.length) return;

  const statusEl = document.getElementById("shpStatus");
  statusEl.textContent = "Memproses Shapefile...";

  try {
    let parsedGeojson = null;
    const zipFile = files.find((f) => f.name.toLowerCase().endsWith(".zip"));

    if (zipFile) {
      const buf = await zipFile.arrayBuffer();
      parsedGeojson = await shp(buf);
    } else {
      const shpFile = files.find((f) => f.name.toLowerCase().endsWith(".shp"));
      if (!shpFile) {
        throw new Error("Pilih file .zip Shapefile atau minimal sertakan file .shp.");
      }
      const dbfFile = files.find((f) => f.name.toLowerCase().endsWith(".dbf"));
      const prjFile = files.find((f) => f.name.toLowerCase().endsWith(".prj"));

      const shpBuf = await shpFile.arrayBuffer();
      const prjText = prjFile ? await prjFile.text() : undefined;
      const geometries = shp.parseShp(shpBuf, prjText);

      if (dbfFile) {
        const dbfBuf = await dbfFile.arrayBuffer();
        const props = shp.parseDbf(dbfBuf);
        parsedGeojson = shp.combine([geometries, props]);
      } else {
        parsedGeojson = {
          type: "FeatureCollection",
          features: geometries.map((geom, i) => ({
            type: "Feature",
            properties: { ID_BIDANG: `SHP-${i + 1}` },
            geometry: geom
          }))
        };
      }
    }

    // Jika zip berisi multiple layers (array), gabungkan fitur-fiturnya
    if (Array.isArray(parsedGeojson)) {
      const mergedFeatures = parsedGeojson.flatMap((fc) => fc.features || []);
      parsedGeojson = { type: "FeatureCollection", features: mergedFeatures };
    }

    if (!parsedGeojson || !parsedGeojson.features || parsedGeojson.features.length === 0) {
      throw new Error("Shapefile tidak memiliki fitur geometri yang terbaca.");
    }

    state.geojson = parsedGeojson;
    state.isCustomShp = true;
    document.getElementById("detailCard").classList.add("hidden");
    document.getElementById("btnResetDemo").classList.remove("hidden");
    statusEl.innerHTML = `<span class="text-emerald-700 font-semibold">Berhasil memuat ${parsedGeojson.features.length} bidang dari Shapefile.</span>`;

    renderMapAndList();
    if (parcelLayer && parcelLayer.getBounds().isValid()) {
      map.fitBounds(parcelLayer.getBounds(), { padding: [30, 30] });
    }
    renderDashboard();
  } catch (err) {
    console.error(err);
    statusEl.innerHTML = `<span class="text-rose-600 font-semibold">Gagal membaca SHP: ${err.message}</span>`;
  }
}

document.getElementById("shpInput").addEventListener("change", (e) => handleShpFiles(e.target.files));

const dropZone = document.getElementById("dropZone");
dropZone.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.classList.add("bg-emerald-100"); });
dropZone.addEventListener("dragleave", () => dropZone.classList.remove("bg-emerald-100"));
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("bg-emerald-100");
  handleShpFiles(e.dataTransfer.files);
});

document.getElementById("btnResetDemo").addEventListener("click", () => {
  state.geojson = structuredClone(DEMO_GEOJSON);
  state.isCustomShp = false;
  document.getElementById("shpInput").value = "";
  document.getElementById("btnResetDemo").classList.add("hidden");
  document.getElementById("shpStatus").textContent = "Menampilkan data contoh Desa Pesayangan (4 bidang). Unggah SHP untuk mengganti/menambah layer.";
  document.getElementById("detailCard").classList.add("hidden");
  renderMapAndList();
  map.setView(DEFAULT_CENTER, 17);
  renderDashboard();
});

// ============================================================
// Pencarian & Filter
// ============================================================
document.getElementById("btnSearch").addEventListener("click", renderMapAndList);
document.getElementById("searchInput").addEventListener("keyup", (e) => {
  if (e.key === "Enter") renderMapAndList();
});
document.getElementById("statusFilter").addEventListener("change", renderMapAndList);

// ============================================================
// Pengajuan Pembaruan Data Bidang (Warga Terverifikasi)
// ============================================================
function closeUpdateModal() {
  document.getElementById("updateModal").classList.add("hidden");
  document.getElementById("updateForm").reset();
}
document.getElementById("closeUpdateModal").addEventListener("click", closeUpdateModal);
document.getElementById("cancelUpdateModal").addEventListener("click", closeUpdateModal);

document.getElementById("updateForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fileInput = document.getElementById("updEvidence");
  const fileName = fileInput.files[0] ? fileInput.files[0].name : "dokumen_pendukung.pdf";

  state.submissions.unshift({
    id: `SUB-${String(state.submissions.length + 1).padStart(3, "0")}`,
    bidangId: document.getElementById("updBidangId").value,
    applicant: state.currentUser ? `${state.currentUser.name} (Warga Terverifikasi)` : "Warga Desa Terverifikasi",
    relation: document.getElementById("updRelation").value,
    proposal: document.getElementById("updProposal").value,
    reason: document.getElementById("updReason").value,
    evidence: fileName,
    status: "Diajukan"
  });

  closeUpdateModal();
  renderDashboard();
  alert("Pengajuan berhasil dikirim dengan status 'Diajukan' dan sedang menunggu pemeriksaan oleh Perangkat Desa.");
});

// ============================================================
// Fitur PBB Saya (Validasi NOP 18 Digit & Penautan)
// ============================================================
document.getElementById("nopForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nop = document.getElementById("nopInput").value.trim();
  const errEl = document.getElementById("nopError");
  const resEl = document.getElementById("pbbResult");

  errEl.classList.add("hidden");
  resEl.classList.add("hidden");

  if (state.role === "public") {
    errEl.textContent = "Akses ditolak: hanya Warga Desa Terverifikasi atau Perangkat Desa yang dapat menggunakan fitur PBB Saya.";
    errEl.classList.remove("hidden");
    return;
  }

  if (!/^\d{18}$/.test(nop)) {
    errEl.textContent = "Format NOP tidak valid. NOP wajib terdiri atas tepat 18 angka.";
    errEl.classList.remove("hidden");
    return;
  }

  const record = state.pbbRecords[nop];
  if (!record) {
    resEl.innerHTML = `
      <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs">
        <p class="font-bold text-slate-800">NOP ${nop} belum terhubung dengan objek Anda.</p>
        <p class="text-slate-600 mt-1">NOP hanya berfungsi sebagai kunci pencarian. Ajukan penautan NOP dengan bukti hubungan terhadap bidang untuk diverifikasi perangkat desa.</p>
        <button onclick="requestNopLink('${nop}')" class="mt-3 bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 rounded-md font-medium">
          Ajukan Penautan NOP
        </button>
      </div>
    `;
    resEl.classList.remove("hidden");
    return;
  }

  if (!record.linkedApproved && state.role !== "perangkat") {
    resEl.innerHTML = `
      <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
        <p class="font-bold">Penautan NOP ${nop} (${record.bidangId}) belum disetujui.</p>
        <p class="mt-1">Akses tagihan dan riwayat pembayaran hanya dibuka setelah perangkat desa menyetujui penautan.</p>
        <button onclick="requestNopLink('${nop}', '${record.bidangId}')" class="mt-3 bg-amber-700 hover:bg-amber-800 text-white px-3 py-1.5 rounded-md font-medium">
          Ajukan / Cek Penautan NOP
        </button>
      </div>
    `;
    resEl.classList.remove("hidden");
    return;
  }

  let billsHtml = "";
  if (!record.dataAvailable) {
    billsHtml = `
      <div class="p-3 rounded-lg bg-slate-100 border border-slate-300 text-xs text-slate-700 font-medium">
        Data pembayaran belum tersedia. (Sistem tidak menyimpulkan sebagai "Belum lunas" apabila sumber data belum tersedia.)
      </div>
    `;
  } else {
    billsHtml = `
      <table class="w-full text-xs text-left border-collapse">
        <thead>
          <tr class="bg-slate-100 border-b border-slate-200">
            <th class="py-2 px-3">Tahun Pajak</th>
            <th class="py-2 px-3">Nominal Tagihan</th>
            <th class="py-2 px-3">Denda</th>
            <th class="py-2 px-3">Jumlah Dibayar</th>
            <th class="py-2 px-3">Tgl Bayar</th>
            <th class="py-2 px-3">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          ${record.bills.map((b) => `
            <tr>
              <td class="py-2 px-3 font-semibold">${b.year}</td>
              <td class="py-2 px-3">Rp ${b.amount.toLocaleString("id-ID")}</td>
              <td class="py-2 px-3">Rp ${b.fine.toLocaleString("id-ID")}</td>
              <td class="py-2 px-3">Rp ${b.paid.toLocaleString("id-ID")}</td>
              <td class="py-2 px-3">${b.paidDate}</td>
              <td class="py-2 px-3 font-bold ${b.status === "Lunas" ? "text-emerald-700" : "text-rose-700"}">${b.status}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  }

  resEl.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
      <div>
        <p class="text-xs text-slate-500">NOP: <span class="font-mono font-bold text-slate-800">${nop}</span> (${record.bidangId})</p>
        <p class="text-xs text-slate-600">Letak Objek: ${record.letak}</p>
      </div>
      <div class="text-right text-[11px] text-slate-500">
        <div>Sumber: ${record.source}</div>
        <div>Pembaruan: ${record.updatedAt}</div>
      </div>
    </div>
    ${billsHtml}
    <div class="pt-2 border-t border-slate-200 flex items-center justify-between gap-3">
      <span class="text-[11px] text-slate-500">Catatan tidak sesuai? Unggah bukti untuk diperiksa petugas (tidak otomatis mengubah status lunas).</span>
      <button onclick="reportPaymentMismatch('${nop}', '${record.bidangId}')" class="shrink-0 text-xs bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 px-3 py-1.5 rounded-md font-semibold">
        Laporkan Ketidaksesuaian
      </button>
    </div>
  `;
  resEl.classList.remove("hidden");
});

window.requestNopLink = function (nop, bidangId = "Belum tertaut") {
  state.nopLinkRequests.unshift({
    id: `NOP-REQ-${state.nopLinkRequests.length + 1}`,
    nop,
    bidangId,
    applicant: state.currentUser ? state.currentUser.name : "Warga Desa Terverifikasi",
    evidence: "Bukti_Kepemilikan_SPPT.pdf",
    type: "Penautan NOP",
    status: "Menunggu verifikasi"
  });
  renderDashboard();
  alert("Permohonan penautan NOP telah dikirim ke perangkat desa untuk diverifikasi.");
};

window.reportPaymentMismatch = function (nop, bidangId) {
  state.nopLinkRequests.unshift({
    id: `RPT-${state.nopLinkRequests.length + 1}`,
    nop,
    bidangId,
    applicant: state.currentUser ? state.currentUser.name : "Warga Desa Terverifikasi",
    evidence: "Bukti_Transfer_PBB.jpg",
    type: "Laporan Ketidaksesuaian Pembayaran",
    status: "Menunggu pemeriksaan (Status lunas tidak berubah otomatis)"
  });
  renderDashboard();
  alert("Laporan ketidaksesuaian pembayaran tercatat untuk diperiksa perangkat desa.");
};

// ============================================================
// Dashboard Monitoring, Verifikasi, & Audit Trail
// ============================================================
function renderDashboard() {
  const features = state.geojson.features || [];
  const total = features.length;
  const matched = features.filter((f) => getFeatureStatus(f) === "Cocok").length;
  const needMatch = features.filter((f) => getFeatureStatus(f) === "Perlu pencocokan").length;
  const openSubs = state.submissions.filter((s) => s.status !== "Selesai" && s.status !== "Ditolak").length;
  const pendingNop = state.nopLinkRequests.filter((r) => r.status.toLowerCase().includes("menunggu")).length;
  const pendingWarga = state.wargaRegistrations.filter((r) => r.status === "Menunggu verifikasi").length;
  const totalPending = openSubs + pendingNop + pendingWarga;

  // Update count badges on Dashboard sub-tabs and main Navbar
  const badgeSub = document.getElementById("badgeSubCount");
  const badgeNop = document.getElementById("badgeNopCount");
  const badgeWarga = document.getElementById("badgeWargaCount");
  const navBadge = document.getElementById("navPendingBadge");
  if (badgeSub) badgeSub.textContent = openSubs;
  if (badgeNop) badgeNop.textContent = pendingNop;
  if (badgeWarga) badgeWarga.textContent = pendingWarga;
  if (navBadge) {
    navBadge.textContent = totalPending;
    navBadge.classList.toggle("hidden", totalPending === 0);
  }

  document.getElementById("kpiGrid").innerHTML = `
    <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-3">
      <div>
        <p class="text-[11px] font-semibold text-slate-500">Total Bidang</p>
        <p class="text-2xl font-extrabold text-slate-900 mt-0.5">${total}</p>
      </div>
      <div class="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>
      </div>
    </div>
    <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-3">
      <div>
        <p class="text-[11px] font-semibold text-slate-500">Data Cocok</p>
        <p class="text-2xl font-extrabold text-emerald-600 mt-0.5">${matched}</p>
      </div>
      <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
      </div>
    </div>
    <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-3">
      <div>
        <p class="text-[11px] font-semibold text-slate-500">Perlu Pencocokan</p>
        <p class="text-2xl font-extrabold text-amber-500 mt-0.5">${needMatch}</p>
      </div>
      <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
      </div>
    </div>
    <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-3">
      <div>
        <p class="text-[11px] font-semibold text-slate-500">Antrean Verifikasi</p>
        <p class="text-2xl font-extrabold text-sky-600 mt-0.5">${totalPending}</p>
      </div>
      <div class="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      </div>
    </div>
  `;

  const isOfficer = state.role === "perangkat";
  document.getElementById("dashRoleWarning").classList.toggle("hidden", isOfficer);
  document.getElementById("pbbRoleWarning").classList.toggle("hidden", state.role !== "public");

  const subBody = document.getElementById("submissionsTable");
  subBody.innerHTML = state.submissions.map((s, i) => `
    <tr class="hover:bg-slate-50/70 transition">
      <td class="py-3 px-3 font-mono font-bold text-slate-800">${s.bidangId}</td>
      <td class="py-3 px-3">
        <div class="font-semibold text-slate-800">${s.applicant}</div>
        <div class="text-[11px] text-slate-500">${s.relation} &bull; ${s.evidence}</div>
      </td>
      <td class="py-3 px-3">
        <div class="font-medium text-slate-800">${s.proposal}</div>
        <div class="text-[11px] text-slate-500">${s.reason}</div>
      </td>
      <td class="py-3 px-3">
        <span class="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-semibold whitespace-nowrap">${s.status}</span>
      </td>
      <td class="py-3 px-3 space-x-1 whitespace-nowrap text-right">
        <button ${!isOfficer ? "disabled" : ""} onclick="updateSubStatus(${i}, 'Perlu dilengkapi')" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 font-semibold disabled:opacity-40 transition">Lengkapi</button>
        <button ${!isOfficer ? "disabled" : ""} onclick="updateSubStatus(${i}, 'Ditolak')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold disabled:opacity-40 transition">Tolak</button>
        <button ${!isOfficer ? "disabled" : ""} onclick="updateSubStatus(${i}, 'Selesai')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold disabled:opacity-40 transition">Setujui &amp; Terapkan</button>
      </td>
    </tr>
  `).join("");

  const nopList = document.getElementById("nopRequestsList");
  nopList.innerHTML = state.nopLinkRequests.map((r, i) => `
    <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/60 hover:bg-slate-50 transition">
      <div>
        <div class="font-bold text-slate-800">${r.type} &bull; <span class="font-mono text-emerald-700">${r.nop}</span> <span class="text-slate-400 font-normal">(${r.bidangId})</span></div>
        <div class="text-[11px] text-slate-500 mt-0.5">Pemohon: ${r.applicant} &bull; Bukti: ${r.evidence} &bull; Status: <strong class="text-slate-700">${r.status}</strong></div>
      </div>
      ${r.type === "Penautan NOP" && r.status === "Menunggu verifikasi" ? `
        <button ${!isOfficer ? "disabled" : ""} onclick="approveNopLink(${i})" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold disabled:opacity-40 transition">
          Setujui Penautan NOP
        </button>
      ` : ""}
    </div>
  `).join("");

  const auditBody = document.getElementById("auditTable");
  auditBody.innerHTML = state.auditLogs.map((a) => `
    <tr class="hover:bg-slate-50/70 transition">
      <td class="py-3 px-3 whitespace-nowrap text-slate-500">${a.time}</td>
      <td class="py-3 px-3 font-mono font-bold text-slate-800">${a.bidangId}</td>
      <td class="py-3 px-3 font-medium text-slate-700">${a.officer}</td>
      <td class="py-3 px-3 text-slate-800">${a.change}</td>
      <td class="py-3 px-3 text-slate-500">${a.basis}</td>
    </tr>
  `).join("");

  const regsBody = document.getElementById("wargaRegsTable");
  if (regsBody) {
    if (!state.wargaRegistrations.length) {
      regsBody.innerHTML = `<tr><td colspan="5" class="py-4 px-3 text-center text-slate-500 italic">Belum ada pendaftaran warga baru.</td></tr>`;
    } else {
      regsBody.innerHTML = state.wargaRegistrations.map((r, i) => {
        const badgeCls = r.status === "Disetujui"
          ? "bg-emerald-100 text-emerald-800 border-emerald-300"
          : r.status === "Ditolak"
            ? "bg-rose-100 text-rose-800 border-rose-300"
            : "bg-amber-100 text-amber-800 border-amber-300";

        return `
          <tr>
            <td class="py-2.5 px-3">
              <div class="font-semibold text-slate-800">${r.name}</div>
              <div class="text-[11px] font-mono text-slate-500">NIK: ${r.nik}</div>
              <div class="text-[11px] text-slate-500">${r.dusun}</div>
            </td>
            <td class="py-2.5 px-3">
              <div class="font-mono font-semibold">${r.username}</div>
              <div class="text-[11px] text-slate-500">HP: ${r.phone}</div>
              <div class="text-[10px] text-slate-400">Daftar: ${r.submittedAt || "-"}</div>
            </td>
            <td class="py-2.5 px-3">
              <div class="font-semibold">${r.relation} &bull; <span class="font-mono">${r.bidangRef}</span></div>
              <div class="text-[11px] text-emerald-700 mt-0.5">Berkas: ${r.evidenceName} ${r.evidenceSize ? `(${r.evidenceSize})` : ""}</div>
            </td>
            <td class="py-2.5 px-3">
              <span class="px-2 py-0.5 rounded-full border font-semibold ${badgeCls}">${r.status}</span>
            </td>
            <td class="py-3 px-3 whitespace-nowrap space-x-1 text-right">
              ${r.status === "Menunggu verifikasi" ? `
                <button ${!isOfficer ? "disabled" : ""} onclick="reviewWargaRegistration(${i}, 'Disetujui')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold disabled:opacity-40 transition">Setujui</button>
                <button ${!isOfficer ? "disabled" : ""} onclick="reviewWargaRegistration(${i}, 'Ditolak')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold disabled:opacity-40 transition">Tolak</button>
              ` : `<span class="text-slate-400 italic">Selesai diproses</span>`}
            </td>
          </tr>
        `;
      }).join("");
    }
  }
}

window.updateSubStatus = function (index, newStatus) {
  const sub = state.submissions[index];
  const prevStatus = sub.status;
  sub.status = newStatus;

  if (newStatus === "Selesai") {
    const now = new Date().toISOString().slice(0, 16).replace("T", " ");
    const officerLabel = state.currentUser
      ? `${state.currentUser.name} (${state.currentUser.detail})`
      : "Perangkat Desa";
    state.auditLogs.unshift({
      time: now,
      bidangId: sub.bidangId,
      officer: officerLabel,
      change: `Status pengajuan ${sub.id}: ${prevStatus} → Selesai (${sub.proposal})`,
      basis: `Verifikasi bukti ${sub.evidence} (${sub.relation})`
    });
  }
  renderDashboard();
};

window.approveNopLink = function (index) {
  const req = state.nopLinkRequests[index];
  req.status = "Disetujui";
  if (state.pbbRecords[req.nop]) {
    state.pbbRecords[req.nop].linkedApproved = true;
  }
  renderDashboard();
};

function saveWargaStorage() {
  localStorage.setItem(WARGA_REGS_STORAGE_KEY, JSON.stringify(state.wargaRegistrations));
  localStorage.setItem(REGISTERED_USERS_STORAGE_KEY, JSON.stringify(state.registeredUsers));
}

window.reviewWargaRegistration = function (index, decision) {
  const reg = state.wargaRegistrations[index];
  if (!reg || reg.status !== "Menunggu verifikasi") return;

  reg.status = decision;
  const now = new Date().toISOString().slice(0, 16).replace("T", " ");
  const officerLabel = state.currentUser
    ? `${state.currentUser.name} (${state.currentUser.detail})`
    : "Perangkat Desa";

  if (decision === "Disetujui") {
    const exists = state.registeredUsers.some(
      (u) => u.username.toLowerCase() === reg.username.toLowerCase() || u.altId === reg.nik
    );
    if (!exists) {
      state.registeredUsers.push({
        id: `warga-reg-${reg.id}`,
        username: reg.username,
        altId: reg.nik,
        password: reg.password,
        role: "warga",
        name: reg.name,
        detail: reg.dusun
      });
    }
    state.auditLogs.unshift({
      time: now,
      bidangId: reg.bidangRef || "-",
      officer: officerLabel,
      change: `Pendaftaran akun warga ${reg.name} (${reg.username}): Menunggu verifikasi → Disetujui`,
      basis: `Verifikasi NIK ${reg.nik}, hubungan "${reg.relation}", dan bukti ${reg.evidenceName}`
    });
  } else {
    state.auditLogs.unshift({
      time: now,
      bidangId: reg.bidangRef || "-",
      officer: officerLabel,
      change: `Pendaftaran akun warga ${reg.name} (${reg.username}): Menunggu verifikasi → Ditolak`,
      basis: `Pemeriksaan identitas / bukti ${reg.evidenceName} belum memenuhi syarat`
    });
  }

  saveWargaStorage();
  renderDashboard();
};

// ============================================================
// Navigasi Tab, Sub-Tab Dashboard, Filter Chips & SHP Toggle
// ============================================================
function switchToTab(target) {
  if (target === "dashboard" && state.role !== "perangkat") {
    target = "map";
  }

  document.querySelectorAll(".tab-btn").forEach((b) => {
    const isActive = b.dataset.tab === target;
    b.classList.toggle("bg-white", isActive);
    b.classList.toggle("text-emerald-700", isActive);
    b.classList.toggle("shadow-sm", isActive);
    b.classList.toggle("text-slate-600", !isActive);
    b.classList.toggle("hover:text-slate-900", !isActive);
    b.classList.toggle("hover:bg-white/60", !isActive);
  });

  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
  document.getElementById(`tab-${target}`).classList.remove("hidden");

  if (target === "map") {
    setTimeout(() => map.invalidateSize(), 100);
  }
}

function syncRoleTabs() {
  const isOfficer = state.role === "perangkat";
  const dashBtn = document.querySelector('.tab-btn[data-tab="dashboard"]');
  const dashPanel = document.getElementById("tab-dashboard");
  if (dashBtn) {
    dashBtn.classList.toggle("hidden", !isOfficer);
  }
  if (!isOfficer && dashPanel && !dashPanel.classList.contains("hidden")) {
    switchToTab("map");
  }
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchToTab(btn.dataset.tab));
});

// Status Filter Chips in Sidebar
document.querySelectorAll(".status-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const val = chip.dataset.status;
    document.getElementById("statusFilter").value = val;
    document.querySelectorAll(".status-chip").forEach((c) => {
      const active = c.dataset.status === val;
      c.classList.toggle("bg-slate-900", active);
      c.classList.toggle("text-white", active);
      c.classList.toggle("bg-slate-100", !active);
      c.classList.toggle("text-slate-600", !active);
    });
    renderMapAndList();
  });
});

// Collapsible Upload SHP Panel
const toggleShpBtn = document.getElementById("toggleShpBtn");
if (toggleShpBtn) {
  toggleShpBtn.addEventListener("click", () => {
    const panel = document.getElementById("shpPanel");
    const icon = document.getElementById("toggleShpIcon");
    const isHidden = panel.classList.toggle("hidden");
    icon.classList.toggle("rotate-180", !isHidden);
  });
}

// Quick NOP demo buttons
document.querySelectorAll(".nop-quick").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("nopInput").value = btn.dataset.nop;
    if (state.role !== "public") {
      document.getElementById("nopForm").dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    }
  });
});

// Dashboard Sub-tabs
document.querySelectorAll(".dash-subtab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.dashTab;
    document.querySelectorAll(".dash-subtab").forEach((t) => {
      const active = t.dataset.dashTab === target;
      t.className = active
        ? "dash-subtab inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white transition"
        : "dash-subtab inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200/70 transition";
      const badge = t.querySelector("span:last-child");
      if (badge) {
        badge.className = active
          ? "text-[10px] px-1.5 py-0.5 rounded-full bg-white/20 text-white font-bold"
          : "text-[10px] px-1.5 py-0.5 rounded-full bg-slate-200 text-slate-700 font-bold";
      }
    });
    document.querySelectorAll(".dash-panel").forEach((p) => p.classList.add("hidden"));
    document.getElementById(`dash-panel-${target}`).classList.remove("hidden");
  });
});

// ============================================================
// Sistem Login: Perangkat Desa & Warga Terverifikasi
// ============================================================
let selectedLoginRole = "warga";

function getAllUsers() {
  return [...DEMO_USERS, ...state.registeredUsers];
}

function renderAuthArea() {
  const authArea = document.getElementById("authArea");
  if (!authArea) return;

  syncRoleTabs();

  if (!state.currentUser) {
    authArea.innerHTML = `
      <button type="button" onclick="openRegisterModal()" class="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-3.5 py-2 rounded-xl transition">
        Daftar
      </button>
      <button type="button" onclick="openLoginModal('warga')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl shadow-sm shadow-emerald-600/20 transition">
        Masuk
      </button>
    `;
    return;
  }

  const isPerangkat = state.currentUser.role === "perangkat";
  const roleBadge = isPerangkat
    ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 font-bold text-[10px]">Perangkat Desa</span>`
    : `<span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200 font-bold text-[10px]">Warga Terverifikasi</span>`;

  authArea.innerHTML = `
    <div class="flex items-center gap-2.5 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-1.5">
      <div class="text-right leading-tight">
        <div class="font-bold text-slate-800">${state.currentUser.name}</div>
        <div class="text-[10px] text-slate-500 hidden sm:block">${state.currentUser.detail}</div>
      </div>
      ${roleBadge}
    </div>
    <button type="button" onclick="logoutUser()" class="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/70 font-semibold px-3 py-2 rounded-xl transition">
      Keluar
    </button>
  `;
}

function selectLoginRoleTab(role) {
  selectedLoginRole = role;
  document.querySelectorAll(".login-role-tab").forEach((tab) => {
    const active = tab.dataset.loginRole === role;
    tab.classList.toggle("bg-white", active);
    tab.classList.toggle("text-emerald-800", active);
    tab.classList.toggle("shadow-sm", active);
    tab.classList.toggle("text-slate-600", !active);
  });

  const label = document.getElementById("loginIdLabel");
  const input = document.getElementById("loginIdentifier");
  const hint = document.getElementById("demoAccountHint");

  if (role === "perangkat") {
    label.textContent = "NIP atau Username Perangkat Desa";
    input.placeholder = "Contoh: perangkat01 atau 198504122010011005";
    hint.innerHTML = `
      <div><strong>Username:</strong> <code>perangkat01</code> | <strong>Sandi:</strong> <code>desa123</code> (Budi Santoso)</div>
      <div><strong>Username:</strong> <code>kades.pesayangan</code> | <strong>Sandi:</strong> <code>admin123</code> (H. Darmawan)</div>
    `;
  } else {
    label.textContent = "NIK atau Username Warga Terverifikasi";
    input.placeholder = "Contoh: siti.aminah atau 3328114505850002";
    hint.innerHTML = `
      <div><strong>Username:</strong> <code>siti.aminah</code> | <strong>Sandi:</strong> <code>warga123</code> (Siti Aminah)</div>
      <div><strong>Username:</strong> <code>slamet.raharjo</code> | <strong>Sandi:</strong> <code>warga123</code> (H. Slamet Raharjo)</div>
    `;
  }

  const registerCta = document.getElementById("loginRegisterCta");
  if (registerCta) {
    registerCta.classList.toggle("hidden", role === "perangkat");
  }

  document.getElementById("loginError").classList.add("hidden");
}

window.openLoginModal = function (defaultRole = "warga") {
  document.getElementById("loginForm").reset();
  document.getElementById("loginPassword").type = "password";
  document.getElementById("togglePasswordBtn").textContent = "Tampilkan";
  selectLoginRoleTab(defaultRole);
  document.getElementById("loginModal").classList.remove("hidden");
  setTimeout(() => document.getElementById("loginIdentifier").focus(), 50);
};

function closeLoginModal() {
  document.getElementById("loginModal").classList.add("hidden");
  document.getElementById("loginError").classList.add("hidden");
}

window.logoutUser = function () {
  state.currentUser = null;
  state.role = "public";
  localStorage.removeItem(AUTH_STORAGE_KEY);
  document.getElementById("detailCard").classList.add("hidden");
  document.getElementById("pbbResult").classList.add("hidden");
  document.getElementById("nopError").classList.add("hidden");
  renderAuthArea();
  renderDashboard();
};

function initAuth() {
  try {
    const savedRegs = localStorage.getItem(WARGA_REGS_STORAGE_KEY);
    if (savedRegs) {
      const parsedRegs = JSON.parse(savedRegs);
      if (Array.isArray(parsedRegs)) state.wargaRegistrations = parsedRegs;
    }
    const savedUsers = localStorage.getItem(REGISTERED_USERS_STORAGE_KEY);
    if (savedUsers) {
      const parsedUsers = JSON.parse(savedUsers);
      if (Array.isArray(parsedUsers)) state.registeredUsers = parsedUsers;
    }
  } catch {
    localStorage.removeItem(WARGA_REGS_STORAGE_KEY);
    localStorage.removeItem(REGISTERED_USERS_STORAGE_KEY);
  }

  try {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const validUser = getAllUsers().find((u) => u.id === parsed.id && u.role === parsed.role);
      if (validUser) {
        state.currentUser = validUser;
        state.role = validUser.role;
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
  renderAuthArea();
}

document.querySelectorAll(".login-role-tab").forEach((tab) => {
  tab.addEventListener("click", () => selectLoginRoleTab(tab.dataset.loginRole));
});

document.getElementById("closeLoginModal").addEventListener("click", closeLoginModal);

document.getElementById("togglePasswordBtn").addEventListener("click", () => {
  const pwdInput = document.getElementById("loginPassword");
  const btn = document.getElementById("togglePasswordBtn");
  const isHidden = pwdInput.type === "password";
  pwdInput.type = isHidden ? "text" : "password";
  btn.textContent = isHidden ? "Sembunyikan" : "Tampilkan";
});

document.getElementById("fillDemoBtn").addEventListener("click", () => {
  const demo = DEMO_USERS.find((u) => u.role === selectedLoginRole);
  if (!demo) return;
  document.getElementById("loginIdentifier").value = demo.username;
  document.getElementById("loginPassword").value = demo.password;
  document.getElementById("loginError").classList.add("hidden");
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const identifier = document.getElementById("loginIdentifier").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const errEl = document.getElementById("loginError");

  const user = getAllUsers().find(
    (u) =>
      (u.username.toLowerCase() === identifier || u.altId.toLowerCase() === identifier) &&
      u.password === password
  );

  if (!user) {
    errEl.textContent = "Username / NIK / NIP atau kata sandi tidak sesuai.";
    errEl.classList.remove("hidden");
    return;
  }

  if (user.role !== selectedLoginRole) {
    const targetLabel = user.role === "perangkat" ? "Perangkat Desa" : "Warga Terverifikasi";
    errEl.textContent = `Akun ini terdaftar sebagai ${targetLabel}. Silakan pilih tab "${targetLabel}".`;
    errEl.classList.remove("hidden");
    return;
  }

  state.currentUser = user;
  state.role = user.role;
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ id: user.id, role: user.role }));

  closeLoginModal();
  document.getElementById("detailCard").classList.add("hidden");
  document.getElementById("pbbResult").classList.add("hidden");
  document.getElementById("nopError").classList.add("hidden");
  renderAuthArea();
  renderDashboard();
});

// ============================================================
// Pendaftaran Warga Terverifikasi (Identitas + Bukti PDF/JPEG/JPG)
// ============================================================
function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validateEvidenceFile(file) {
  if (!file) return "Dokumen bukti hubungan dengan objek tanah wajib diunggah.";
  const lowerName = file.name.toLowerCase();
  const validExt = ALLOWED_EVIDENCE_EXTS.some((ext) => lowerName.endsWith(ext));
  const validMime = file.type === "application/pdf" || file.type === "image/jpeg";
  if (!validExt && !validMime) {
    return "Format berkas tidak didukung. Unggah berkas dengan ekstensi .pdf, .jpeg, atau .jpg.";
  }
  if (file.size > MAX_EVIDENCE_BYTES) {
    return "Ukuran berkas melebihi batas maksimal 5 MB.";
  }
  return null;
}

window.openRegisterModal = function () {
  closeLoginModal();
  document.getElementById("registerForm").reset();
  document.getElementById("regError").classList.add("hidden");
  document.getElementById("regSuccess").classList.add("hidden");
  document.getElementById("regFileInfo").classList.add("hidden");
  document.getElementById("submitRegisterBtn").disabled = false;
  document.getElementById("registerModal").classList.remove("hidden");
  setTimeout(() => document.getElementById("regName").focus(), 50);
};

window.closeRegisterModal = function () {
  document.getElementById("registerModal").classList.add("hidden");
  document.getElementById("regError").classList.add("hidden");
  document.getElementById("regSuccess").classList.add("hidden");
};

document.getElementById("closeRegisterModal").addEventListener("click", closeRegisterModal);
document.getElementById("cancelRegisterModal").addEventListener("click", closeRegisterModal);

document.getElementById("regEvidence").addEventListener("change", (e) => {
  const file = e.target.files[0];
  const errEl = document.getElementById("regError");
  const infoEl = document.getElementById("regFileInfo");

  errEl.classList.add("hidden");
  infoEl.classList.add("hidden");

  if (!file) return;
  const fileErr = validateEvidenceFile(file);
  if (fileErr) {
    errEl.textContent = fileErr;
    errEl.classList.remove("hidden");
    e.target.value = "";
    return;
  }

  infoEl.textContent = `Berkas dipilih: ${file.name} (${formatFileSize(file.size)})`;
  infoEl.classList.remove("hidden");
});

document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const errEl = document.getElementById("regError");
  const okEl = document.getElementById("regSuccess");
  errEl.classList.add("hidden");
  okEl.classList.add("hidden");

  const name = document.getElementById("regName").value.trim();
  const nik = document.getElementById("regNik").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const dusun = document.getElementById("regDusun").value.trim();
  const username = document.getElementById("regUsername").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value;
  const relation = document.getElementById("regRelation").value;
  const bidangRef = document.getElementById("regBidangRef").value.trim();
  const file = document.getElementById("regEvidence").files[0];

  if (!/^\d{16}$/.test(nik)) {
    errEl.textContent = "Format NIK tidak valid. NIK wajib terdiri atas tepat 16 angka.";
    errEl.classList.remove("hidden");
    return;
  }

  if (/\s/.test(username) || username.length < 4) {
    errEl.textContent = "Username minimal 4 karakter dan tidak boleh mengandung spasi.";
    errEl.classList.remove("hidden");
    return;
  }

  if (password.length < 6) {
    errEl.textContent = "Kata sandi minimal 6 karakter.";
    errEl.classList.remove("hidden");
    return;
  }

  const allUsers = getAllUsers();
  const userTaken = allUsers.some(
    (u) => u.username.toLowerCase() === username || u.altId === nik
  ) || state.wargaRegistrations.some(
    (r) => (r.status === "Menunggu verifikasi" || r.status === "Disetujui") &&
      (r.username.toLowerCase() === username || r.nik === nik)
  );

  if (userTaken) {
    errEl.textContent = "Username atau NIK sudah terdaftar / sedang menunggu verifikasi.";
    errEl.classList.remove("hidden");
    return;
  }

  const fileErr = validateEvidenceFile(file);
  if (fileErr) {
    errEl.textContent = fileErr;
    errEl.classList.remove("hidden");
    return;
  }

  const now = new Date().toISOString().slice(0, 16).replace("T", " ");
  state.wargaRegistrations.unshift({
    id: `REG-${String(state.wargaRegistrations.length + 1).padStart(3, "0")}`,
    name,
    nik,
    phone,
    dusun,
    username,
    password,
    relation,
    bidangRef,
    evidenceName: file.name,
    evidenceSize: formatFileSize(file.size),
    submittedAt: now,
    status: "Menunggu verifikasi"
  });

  saveWargaStorage();
  renderDashboard();

  okEl.innerHTML = `Pendaftaran atas nama <strong>${name}</strong> berhasil dikirim dengan status <strong>Menunggu verifikasi</strong>. Setelah diverifikasi dan disetujui oleh <strong>Perangkat Desa</strong>, Anda dapat masuk menggunakan username <code>${username}</code> atau NIK Anda.`;
  okEl.classList.remove("hidden");
  document.getElementById("registerForm").reset();
  document.getElementById("regFileInfo").classList.add("hidden");
});

// Render awal
initAuth();
renderMapAndList();
renderDashboard();
