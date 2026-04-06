# Setup: Simpan Data Form ke Google Sheets

Agar data dari form **Request A Call Back** tersimpan ke Google Sheets dan foto/dokumen PO ke Google Drive:

- **Spreadsheet (isian data):** https://docs.google.com/spreadsheets/d/1gVAEdBap81pvEnabJUwmHfaoFG9LyzB4RneyPowSbqY/edit?gid=147226051
- **Folder Drive (upload foto/dokumen PO):** folder tahun (mis. **PO 2026**) yang berisi subfolder per bulan — lihat bagian script di bawah (`PO_DRIVE_PARENT_FOLDER_ID`).

## 1. Buka spreadsheet Anda

Pastikan Anda memakai spreadsheet yang ingin dipakai.

## 2. Tambah Google Apps Script

1. Di Google Sheets: **Extensions** → **Apps Script**.
2. Hapus isi default, lalu tempel kode di bawah ini ke editor (Code.gs).
3. Simpan (Ctrl+S / Cmd+S).

```javascript
// Folder induk tahun (mis. "PO 2026"): https://drive.google.com/drive/folders/1USgQhQheZUgJtrIU9sYiKesSXERrdGtd
// Di dalamnya harus ada subfolder per bulan: Januari, Februari, Maret, April, … (huruf besar/kecil diabaikan; "maret" = "Maret")
var PO_DRIVE_PARENT_FOLDER_ID = "1USgQhQheZUgJtrIU9sYiKesSXERrdGtd";
// true = simpan ke subfolder bulan; false = simpan langsung di folder induk (tanpa subfolder bulan)
var SAVE_IN_MONTH_SUBFOLDER = true;
var SHEET_GID = 147226051;

var MONTH_NAMES_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function getUploadFolder(parentFolder, tanggalSubmit) {
  if (!SAVE_IN_MONTH_SUBFOLDER) return parentFolder;
  var canonical = MONTH_NAMES_ID[tanggalSubmit.getMonth()];
  var key = canonical.toLowerCase();
  var it = parentFolder.getFolders();
  while (it.hasNext()) {
    var sub = it.next();
    if (sub.getName().trim().toLowerCase() === key) return sub;
  }
  return parentFolder.createFolder(canonical);
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss
      .getSheets()
      .filter(function (s) {
        return s.getSheetId() === SHEET_GID;
      })[0];
    if (!sheet) sheet = ss.getSheets()[0];

    // Tanggal submit dari server (ISO string) atau pakai waktu sekarang
    var tanggalSubmit = data.timestamp
      ? new Date(data.timestamp)
      : new Date();

    var fotoLink = "";
    if (data.fileBase64 && data.fileInfo && data.fileInfo.name) {
      try {
        var parentFolder = DriveApp.getFolderById(PO_DRIVE_PARENT_FOLDER_ID);
        var folder = getUploadFolder(parentFolder, tanggalSubmit);
        var blob = Utilities.newBlob(
          Utilities.base64Decode(data.fileBase64),
          data.fileInfo.type || "application/octet-stream",
          data.fileInfo.name
        );
        var file = folder.createFile(blob);
        file.setSharing(
          DriveApp.Access.ANYONE_WITH_LINK,
          DriveApp.Permission.VIEW
        );
        fotoLink = file.getUrl();
      } catch (drvErr) {
        fotoLink = "(upload gagal: " + drvErr.toString() + ")";
      }
    } else if (data.fileInfo && data.fileInfo.name) {
      fotoLink = data.fileInfo.name;
    }

    // List alat dari payload
    var alatList = data.alatDanUnit || [];
    if (alatList.length === 0) alatList = [{ namaAlat: "", jumlahUnit: "" }];

    alatList.forEach(function (alat) {
      // Jika jumlah unit > 1, setiap unit akan dibuatkan baris terpisah
      var jumlah = parseInt(alat.jumlahUnit, 10);
      if (!jumlah || jumlah < 1) jumlah = 1;

      for (var i = 0; i < jumlah; i++) {
        sheet.appendRow([
          tanggalSubmit, // Kolom 1: Tanggal submit
          "", // Kolom 2: kolom merah (dikosongkan)
          "", // Kolom 3: kolom merah (dikosongkan)
          "", // Kolom 4: kolom merah (dikosongkan)
          data.namaPerusahaan || "",
          data.alamatPerusahaan || "",
          data.noPo || "",
          data.namaPic || "",
          data.nomorPic || "",
          alat.namaAlat || "",
          alat.jumlahUnit || "",
          data.namaPerusahaanSertifikat || "",
          data.alamatPerusahaanSertifikat || "",
          fotoLink,
          data.top || "",
          data.pkpNonPkp || "",
        ]);
      }
    });

    return ContentService.createTextOutput(
      JSON.stringify({ result: "ok" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ result: "error", message: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

**Catatan:**
- `SHEET_GID` (147226051) = gid sheet "Link mas Yasin". Jika beda, ganti dengan gid Anda (angka setelah `#gid=` di URL).
- `PO_DRIVE_PARENT_FOLDER_ID` = ID folder **tahun** di Drive (mis. **PO 2026**). Ambil dari URL: `.../folders/XXXXXXXX`. Script akan mencari subfolder yang namanya sama dengan bulan submit (bahasa Indonesia); jika belum ada, subfolder itu **akan dibuat otomatis**.
- Setiap awal tahun baru: ganti `PO_DRIVE_PARENT_FOLDER_ID` ke folder **PO 2027** (dll.), atau buat folder tahun baru lalu update ID di script dan **Deploy** ulang Web App.
- Untuk perilaku lama (satu folder tanpa subfolder bulan): set `SAVE_IN_MONTH_SUBFOLDER = false` dan isi `PO_DRIVE_PARENT_FOLDER_ID` dengan ID folder tujuan upload.

## 3. Deploy sebagai Web App

1. Di editor Apps Script: **Deploy** → **New deployment**.
2. Klik ikon roda gigi di samping "Select type" → pilih **Web app**.
3. Isi:
   - **Description:** misalnya "Callback form"
   - **Execute as:** Me (akun Anda)
   - **Who has access:** **Anyone** — WAJIB pilih opsi ini (bukan "Anyone with Google account"). Agar request dari server Next.js tanpa login Google bisa diterima.
4. Klik **Deploy**.
5. **Authorize** jika diminta (pilih akun Google, izinkan akses).
6. **Copy URL Web App** (bentuk: `https://script.google.com/macros/s/XXXX.../exec`).

## 4. Set URL di project Next.js

1. Di folder `client`, salin `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Buka `.env.local` dan ganti nilai `GOOGLE_APPS_SCRIPT_WEBAPP_URL` dengan URL Web App yang Anda salin:
   ```
   GOOGLE_APPS_SCRIPT_WEBAPP_URL=https://script.google.com/macros/s/XXXXXXXXXX/exec
   ```
3. Restart dev server (`npm run dev`).

Setelah itu, setiap submit form **Request A Call Back** akan:
1. Dikirim ke API Next.js → Apps Script
2. Data tersimpan sebagai baris baru di sheet (kolom sesuai spreadsheet Anda)
3. Foto/dokumen PO di-upload ke folder Drive (subfolder **bulan** di dalam folder tahun, jika `SAVE_IN_MONTH_SUBFOLDER` aktif) dan link tersimpan di kolom "Foto/dokumen PO"
4. **No. PO** dikirim sekali per pengajuan (`data.noPo`) dan biasanya diisi di kolom **setelah Alamat Perusahaan**. **Jika ada beberapa alat:** setiap alat membuat **baris baru** dengan data perusahaan/No. PO/PIC sama; yang berbeda per baris: Nama Alat dan Jumlah Unit
