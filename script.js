// Database Gejala sesuai Tabel Gambar
const gejalaList = {
    "B1": "Tidak ada gambar tertampil di monitor",
    "B2": "Terdapat garis horisontal / vertikal ditengah monitor",
    "B3": "Tidak ada tampilan awal bios",
    "B4": "Muncul pesan error pada bios",
    "B5": "Alarm bios berbunyi",
    "B6": "Terdengar suara aneh pada HDD",
    "B7": "Sering terjadi hang/crash saat menjalankan aplikasi",
    "B8": "Selalu Scandisk ketika booting",
    "B9": "Muncul pesan error saat menjalankan game atau aplikasi grafis",
    "B10": "Device driver informasi tidak terdeteksi dalam device manager",
    "B11": "Tiba-tiba OS melakukan restart otomatis",
    "B12": "Keluarnya blue screen pada OS Windows",
    "B13": "Suara tetap tidak keluar meskipun driver dan setting sudah benar",
    "B14": "Muncul pesan error saat menjalankan aplikasi audio",
    "B15": "Muncul pesan error saat pertama OS di-load dari HDD",
    "B16": "Tidak ada tanda-tanda dari sebagian/seluruh perangkat bekerja",
    "B17": "Sering tiba-tiba mati tanpa sebab",
    "B18": "Muncul pesan pada windows bahwa kekurangan virtual memori",
    "B19": "Aplikasi berjalan dengan lambat, respon lambat terhadap inputan",
    "B20": "Kinerja grafis terasa sangat berat (game/grafis)",
    "B21": "Device tidak terdeteksi dalam bios",
    "B22": "Informasi deteksi yang salah dalam bios",
    "B23": "Hanya sebagian perangkat yang bekerja",
    "B24": "Sebagian/seluruh karakter inputan mati",
    "B25": "Pointer mouse tidak merespon gerakan mouse"
};

const dataKerusakan = {
    "A1": "MONITOR RUSAK", "A2": "MEMORI RUSAK", "A3": "HDD RUSAK", "A4": "VGA RUSAK",
    "A5": "SOUND CARD RUSAK", "A6": "OS BERMASALAH", "A7": "APLIKASI RUSAK", "A8": "PSU RUSAK",
    "A9": "PROSESOR RUSAK", "A10": "MEMORY KURANG (UPGRADE)", "A11": "MEMORY VGA KURANG",
    "A12": "CLOCK PROSESOR KURANG TINGGI", "A13": "KABEL IDE RUSAK", "A14": "KURANG DAYA PSU",
    "A15": "PERANGKAT USB RUSAK", "A16": "KEYBOARD RUSAK", "A17": "MOUSE RUSAK"
};

const rules = [
    { id: "A1", if: ["B1", "B2"] },
    { id: "A2", if: ["B3", "B4", "B5", "B11", "B12"] },
    { id: "A3", if: ["B6", "B7", "B8", "B10", "B21", "B22"] },
    { id: "A4", if: ["B1", "B3", "B5", "B9", "B10", "B12", "B13"] },
    { id: "A5", if: ["B10", "B13", "B14"] },
    { id: "A6", if: ["B11", "B11", "B15"] },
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

let currentStep = 1;
let selectedSymptoms = [];

function mulaiDiagnosa() {
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('diagnostic-screen').style.display = 'block';
    updateQuestion();
}

function updateQuestion() {
    if (currentStep <= 25) {
        const bId = "B" + currentStep;
        document.getElementById('question-id').innerText = `Pertanyaan ${currentStep} dari 25`;
        document.getElementById('symptom-desc').innerText = gejalaList[bId];
        
        // Update Progress Bar
        const progress = (currentStep / 25) * 100;
        document.getElementById('progress-bar').style.width = progress + "%";
    } else {
        finishDiagnosa();
    }
}

function jawab(isYes) {
    if (isYes) {
        selectedSymptoms.push("B" + currentStep);
    }
    currentStep++;
    updateQuestion();
}

function finishDiagnosa() {
    document.getElementById('diagnostic-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    
    const resultList = document.getElementById('result-list');
    resultList.innerHTML = "";
    
    let findings = [];
    rules.forEach(rule => {
        const isMatch = rule.if.every(symptom => selectedSymptoms.includes(symptom));
        if (isMatch) {
            findings.push(dataKerusakan[rule.id]);
        }
    });

    if (findings.length > 0) {
        // Hapus duplikasi hasil
        let uniqueFindings = [...new Set(findings)];
        uniqueFindings.forEach(item => {
            resultList.innerHTML += `<div class="kerusakan-item">⚠️ ${item}</div>`;
        });
    } else {
        resultList.innerHTML = "<p>Maaf, gejala tidak cukup kuat untuk mendeteksi kerusakan spesifik. Silakan cek koneksi kabel fisik Anda.</p>";
    }
}

function resetDiagnosa() {
    currentStep = 1;
    selectedSymptoms = [];
    document.getElementById('result-screen').style.display = 'none';
    document.getElementById('welcome-screen').style.display = 'block';
}