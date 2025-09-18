// File: game.js
let levelAktif = null;
let nomorSoal = 0;
let soalAcak = [];

function mulaiGame(level) {
  levelAktif = level;
  nomorSoal = 0;

  // Acak soal setiap kali mulai
  soalAcak = [...soal[level]].sort(() => Math.random() - 0.5);

  tampilkanSoal();
}

function tampilkanSoal() {
  const pertanyaanDiv = document.getElementById("pertanyaan");
  const opsiDiv = document.getElementById("opsi");

  if (nomorSoal >= soalAcak.length) {
    pertanyaanDiv.innerHTML = "<h3>🎉 Selamat, kamu sudah menyelesaikan semua soal!</h3>";
    opsiDiv.innerHTML = "";
    return;
  }

  const q = soalAcak[nomorSoal];
  pertanyaanDiv.innerHTML = `<h3>${q.pertanyaan}</h3>`;

  opsiDiv.innerHTML = "";
  q.opsi.forEach(pilihan => {
    const btn = document.createElement("button");
    btn.textContent = pilihan;
    btn.className = "opsi";
    btn.onclick = () => cekJawaban(pilihan, q.jawaban);
    opsiDiv.appendChild(btn);
  });
}

function cekJawaban(pilihan, jawaban) {
  if (pilihan === jawaban) {
    alert("✅ Benar!");
  } else {
    alert("❌ Salah.\nJawaban yang benar: " + jawaban);
  }
  nomorSoal++;
  tampilkanSoal();
}
