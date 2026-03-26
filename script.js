// Database Kerusakan (A)
const dataKerusakan = {
    "A1": "MONITOR RUSAK",
    "A2": "MEMORI RUSAK",
    "A3": "HDD RUSAK",
    "A4": "VGA RUSAK",
    "A5": "SOUND CARD RUSAK",
    "A6": "OS BERMASALAH",
    "A7": "APLIKASI RUSAK",
    "A8": "PSU RUSAK",
    "A9": "PROSESOR RUSAK",
    "A10": "MEMORY KURANG (PERLU UPGRADE MEMORY)",
    "A11": "MEMORY VGA KURANG (PERLU UPGRADE VGA)",
    "A12": "CLOCK PROSOR KURANG TINGGI (PERLU UPGRADE PROSESOR)",
    "A13": "KABEL IDE RUSAK",
    "A14": "KURANG DAYA PADA PSU (PERLU UPGRADE PSU)",
    "A15": "PERANGKAT USB RUSAK",
    "A16": "KEYBOARD RUSAK",
    "A17": "MOUSE RUSAK"
};

// Aturan/Rules (Knowledge Base dari Tabel)
const rules = [
    { id: "A1", if: ["B1", "B2"] },
    { id: "A2", if: ["B3", "B4", "B5", "B11", "B12"] },
    { id: "A3", if: ["B6", "B7", "B8", "B10", "B21", "B22"] },
    { id: "A4", if: ["B1", "B3", "B5", "B9", "B10", "B12", "B13"] },
    { id: "A5", if: ["B10", "B13", "B14"] },
    { id: "A6", if: ["B11", "B15"] },
    { id: "A7", if: ["B7", "B12"] },
    { id: "A8", if: ["B16", "B17"] },
    { id: "A9", if: ["B1", "B3", "B4", "B5"] },
    { id: "A10", if: ["B18", "B19"] },
    { id: "A11", if: ["B9", "B20"] },
    { id: "A12", if: ["B19"] },
    { id: "A13", if: ["B21"] },
    { id: "A14", if: ["B5", "B23"] },
    { id: "A15", if: ["B10"] },
    { id: "A16", if: ["B10", "B24"] },
    { id: "A17", if: ["B10", "B25"] }
];

// Generate Checkboxes Gejala (B1 - B25)
const grid = document.getElementById('symptoms-grid');
for (let i = 1; i <= 25; i++) {
    const bId = "B" + i;
    grid.innerHTML += `
        <div class="symptom-item">
            <input type="checkbox" id="${bId}" value="${bId}">
            <label for="${bId}">Gejala ${bId}</label>
        </div>
    `;
}

function diagnosa() {
    // Ambil semua B yang dicentang
    const selectedSymptoms = [];
    for (let i = 1; i <= 25; i++) {
        const cb = document.getElementById("B" + i);
        if (cb.checked) selectedSymptoms.push(cb.value);
    }

    const hasilDiv = document.getElementById('hasil-kerusakan');
    const resultArea = document.getElementById('result-area');
    hasilDiv.innerHTML = "";

    let ditemukan = false;

    // Cek setiap rule
    rules.forEach(rule => {
        // Cek apakah SEMUA gejala dalam rule ada di pilihan user
        const match = rule.if.every(symptom => selectedSymptoms.includes(symptom));
        
        if (match) {
            ditemukan = true;
            hasilDiv.innerHTML += `<div class="kerusakan-item">• ${dataKerusakan[rule.id]}</div>`;
        }
    });

    if (!ditemukan) {
        hasilDiv.innerHTML = "Gejala tidak mencukupi untuk mendiagnosa kerusakan secara spesifik.";
    }

    resultArea.style.display = "block";
}