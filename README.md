# Shopee AI Verification System

Sistem ini dirancang untuk menangani case logistik barang besar (Bulky Items) di Shopee dengan pendekatan **Zero-Risk Checkout**. Menggunakan AI (Gemini) untuk verifikasi kerusakan demi proses refund/replacement yang instan.

## 🚀 Fitur Utama

1.  **Automatic Insurance Inclusion**:
    *   Setiap pesanan di atas **Rp 1.000.000** masuk kategori Bulky dan mendapatkan asuransi logistik otomatis.
    *   Pengguna tidak perlu mencentang opsi tambahan; asuransi menjadi fitur default.
2.  **Protected by Shopee Label**:
    *   Sinyal kepercayaan visual di halaman checkout ("Protected by Shopee").
    *   Memberikan rasa aman bagi pembeli barang mahal.
3.  **AI-Enabled Claim System**:
    *   Verifikasi kerusakan menggunakan Gemini AI.
    *   Sistem menganalisis pola kerusakan dari foto yang diunggah secara real-time.
4.  **Seamless Refund / Replacement Flow**:
    *   Setelah AI menyetujui, refund/replacement dipicu secara otomatis tanpa intervensi manual yang rumit.

---

## 📱 Panduan Penggunaan (Step-by-Step)

### 1. Memilih Produk Bulky
*   Buka aplikasi dan pilih produk sofa (atau barang besar lainnya).
*   Perhatikan banner **"Automatic Insurance Inclusion"** di bagian detail produk. Ini menandakan barang dilindungi secara otomatis.

### 2. Zero-Risk Checkout
*   Klik **"Beli Sekarang"**.
*   Di halaman checkout, Anda akan melihat label eksklusif **"Protected by Shopee"** dengan latar belakang elegan.
*   Klik **"Buat Pesanan"** untuk menyelesaikan transaksi.

### 3. Mengajukan Klaim Garansi
*   (Simulasi) Jika barang sampai dalam kondisi rusak, buka **Claims Center**.
*   Klik pada area unggah foto dan pilih foto sofa yang rusak (sistem akan otomatis menampilkan foto sofa yang sobek untuk demo).
*   Lihat log **"Shopee AI"** bekerja di latar belakang:
    *   Menghubungkan ke Gemini Flash.
    *   Menganalisis tekstil dan struktur sofa.
    *   Memvalidasi tingkat kerusakan.

### 4. Resolusi Instan
*   Setelah AI memberikan status **"VALID"**, tombol "Proses Pengembalian Dana" akan muncul.
*   Klik tombol tersebut untuk mendapatkan konfirmasi sukses. Dana akan diteruskan ke ShopeePay/Rekening secara otomatis.

---

## 🛠️ Detail Teknis

*   **Frontend**: HTML5, Vanilla CSS (Mobile-responsive UI).
*   **AI Engine**: Google Gemini 1.5 Flash (Placeholder di `app.js`).
*   **Design Intent**: Dominan Shopee Orange (`#ee4d2d`), Modern typography, dan Smooth Animations.

---

## 📦 Lokasi File

*   Main Page: [index.html](file:///Users/rafkiyuda/.gemini/antigravity/scratch/shopee-ai-verification-system/index.html)
*   Styles: [style.css](file:///Users/rafkiyuda/.gemini/antigravity/scratch/shopee-ai-verification-system/style.css)
*   Logic: [app.js](file:///Users/rafkiyuda/.gemini/antigravity/scratch/shopee-ai-verification-system/app.js)
*   Assets: [assets/images/](file:///Users/rafkiyuda/.gemini/antigravity/scratch/shopee-ai-verification-system/assets/images/)

> [!TIP]
> Untuk menggunakan Gemini API sungguhan, pastikan Anda mengganti `YOUR_GEMINI_API_KEY_HERE` di file `app.js` dengan API Key yang valid.
