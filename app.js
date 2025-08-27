// dapatkan tanggal hari ini
const today = new Date();
const formatted = today.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
}).replaceAll('/', '/');
document.querySelector('#today').textContent = '' + formatted;

// Hitung 2 minggu setelah tanggal input
document.getElementById('hitung').addEventListener('click', () => {
  // 1) Ambil input
  const input = document.getElementById('userDate').value; // "YYYY-MM-DD"
  console.log(input);
  if (!input) {
    alert("Masukin dulu tanggalnya bang 😅");
    return;
  }

  // 2) Parse manual biar aman timezone
  const [y, m, d] = input.split('-').map(Number);
  const baseDate = new Date(y, m - 1, d); // tanggal yang user pilih

  // 3) Hitung tanggal + 14 hari (2 minggu)
  const resultDate = new Date(baseDate);
  resultDate.setDate(resultDate.getDate() + 14);

  // 4) Normalisasi ke awal hari (00:00) biar selisih hari akurat
  const today = new Date();
  const startOfToday  = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfResult = new Date(resultDate.getFullYear(), resultDate.getMonth(), resultDate.getDate());

  // 5) Selisih hari (result - today)
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const rawDiff = (startOfResult - startOfToday) / MS_PER_DAY; // bisa negatif (kalau sudah lewat)
  const diffDays = Math.ceil(rawDiff); // 0: hari ini, 1: besok, dst.
  console.log(`diffDays: ${diffDays}`)

  // 6) Format tampilan
  const hasil = resultDate.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const userInput = `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y}`;

  // 7) Ganti gambar sesuai jarak hari (urutkan dari paling kecil)
  if (diffDays > 7) {
    document.querySelector('#podimage').src = 'img/pod.png';
  } else if (diffDays >= 4 && diffDays < 7) {
    document.querySelector('#podimage').src = 'img/podyellow.png';
  } else if (diffDays <= 3) {
    document.querySelector('#podimage').src = 'img/podred.png';
  }

  // 8) Tulis ke UI
  document.getElementById('usage').textContent = ` ${userInput}`;
  document.getElementById('hasil').textContent = ` ${hasil}`;

  const nextRenewalText =
    diffDays > 0 ? `${diffDays} hari lagi` :
    diffDays === 0 ? `Hari ini` :
    `Telat ${Math.abs(diffDays)} hari`;

  document.getElementById('nextrenewal').textContent = `${nextRenewalText}`;
});
