function tampilkan() {
    let nim = document.getElementById("nim").value;
    let nama = document.getElementById("nama").value;
    let prodi = document.getElementById("prodi").value;

    document.getElementById("output").value =
`========== BIODATA MAHASISWA ==========

NIM            : ${nim}
Nama           : ${nama}
Program Studi  : ${prodi}`;
}

function resetForm() {
    document.getElementById("nim").value = "";
    document.getElementById("nama").value = "";
    document.getElementById("prodi").value = "";
    document.getElementById("output").value = "";
}