document.addEventListener('DOMContentLoaded', function() {
    // --- Fungsionalitas Dropdown Navigasi ---
    var dropdownToggle = document.getElementById('dropdown-toggle');
    var dropdownMenu = document.querySelector('.nav-dropdown');

    if (dropdownToggle && dropdownMenu) {

        dropdownToggle.addEventListener('click', function(event) {
            event.preventDefault(); 
            dropdownMenu.classList.toggle('show-dropdown');
        });

        document.addEventListener('click', function(event) {
            if (!dropdownToggle.contains(event.target) && !dropdownMenu.contains(event.target)) {
                // Conditional: Cek apakah dropdown sedang terbuka sebelum menutupnya
                if (dropdownMenu.classList.contains('show-dropdown')) {
                    dropdownMenu.classList.remove('show-dropdown');
                }
            }
        });
    }
    
    // --- Fungsi Utama Formulir Pemesanan (dengan Conditional & Loop) ---
    var orderForm = document.querySelector('.order-form');
    var selectPaket = document.getElementById('paket');
    var inputNama = document.getElementById('nama');
    var inputTanggal = document.getElementById('tanggal');

    if (orderForm && selectPaket && inputNama && inputTanggal) {
        
        // Mengatur tanggal minimum hari ini
        const today = new Date().toISOString().split('T')[0];
        inputTanggal.setAttribute('min', today);


        orderForm.addEventListener('submit', function(event) {
            event.preventDefault();

            if (!orderForm.checkValidity()) {
                // Memastikan validasi browser bawaan (required, pattern) terpenuhi
                return;
            }

            // Conditional Tambahan: Cek paket sudah dipilih
            if (selectPaket.value === "") {
                alert("⚠️ Harap pilih salah satu Paket Sewa sebelum melanjutkan.");
                return;
            }

            // Conditional Utama: Konfirmasi dari user
            var isConfirmed = confirm("Apakah Anda yakin ingin melanjutkan pemesanan dengan detail yang telah diisi?");

            if (isConfirmed) {
                
                // Loop untuk menampilkan detail pesanan di konsol (Contoh penggunaan loop)
                const detailPesanan = [
                    {key: "Nama", value: inputNama.value},
                    {key: "Paket", value: selectPaket.options[selectPaket.selectedIndex].text},
                    {key: "Tanggal", value: inputTanggal.value}
                ];

                console.log("--- Detail Pemesanan Baru (Loop) ---");
                for (let i = 0; i < detailPesanan.length; i++) {
                    console.log(`${detailPesanan[i].key}: ${detailPesanan[i].value}`);
                }
                console.log("-----------------------------------");
                
                // Pesan sukses
                alert("✅ Pemesanan Berhasil! Silakan tunggu konfirmasi lebih lanjut melalui email.");
                orderForm.reset(); // Mengosongkan form
            } else {
                // Conditional Else: Jika user membatalkan
                alert("❌ Pemesanan dibatalkan. Data Anda tersimpan, silakan periksa kembali detailnya.");
            }
        });
    }
});