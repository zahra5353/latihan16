// fungsi untuk mengecek kelulusan siswa
function cekkelulusan() {
  // ambil nilai dari elemen input
  let nilaiInput = Number(document.getElementById("nilai").value);
  
  // ambil hadir dari elemen input
  // diubah menjadi tipe data number
  let hadirInput = Number(document.getElementById("hadir").value);
  
  
  // membuat variabel untuk menyimpan hasil
  let hasil = "";
  
  // validasi input kosong 
  if(!nilaiInput || !hadirInput) {
    hasil = "⚠️ Nilai dan kehadiran haarus di sini";
    
    document.getElementById("hasil").innerHTML = hasil
    return
  }
}