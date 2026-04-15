// Game Quiz Dasar JS
function startGame() {
  let score = 0; // variabel untuk menyimpan skor

  // alert("Selamat datang di Game Quiz JavaScript!");
  document.getElementById("feedback").innerText = "Selamat datang di Game Quiz JavaScript!";


  // Pertanyaan 1: String Manipulation
  let q1 = prompt("Apa hasil dari 'Halo'.toLowerCase() ?");
  if (q1.trim() === "halo") {
    score++;
    console.log("Benar!");
  } else {
    console.log("Salah, seharusnya 'halo'");
  }

  // Pertanyaan 2: Variabel & Operator
  let q2 = prompt("Jika x=5 dan y=2, berapa x*y ?");
  if (parseInt(q2) === 10) {
    score++;
  }

  // Pertanyaan 3: Number & Math
  let rand = Math.floor(Math.random() * 10) + 1; // angka 1-10
  let q3 = prompt("Tebak angka antara 1-10 (acak):");
  if (parseInt(q3) === rand) {
    alert("Keren! Angka yang benar " + rand);
    score++;
  } else {
    alert("Salah, angka yang benar " + rand);
  }

  // Pertanyaan 4: String
  let q4 = prompt("Apa panjang string dari 'JavaScript' ?");
  if (parseInt(q4) === "JavaScript".length) {
    score++;
  }

  // Pertanyaan 5: Tipe Data
  let q5 = prompt("true + false dalam JavaScript menghasilkan apa?");
  if (q5.trim() === "false") {
    score++;
  }

  // Hasil akhir
  document.getElementById("result").innerText = 
    "Game selesai! Skor kamu: " + score + "/5";

  console.log("Skor akhir: " + score);
}