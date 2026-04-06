"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function CallbackStatusMessage() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"berhasil" | "gagal" | null>(null);
  const hasShownSuccessRef = useRef(false);

  const reason = searchParams.get("reason");

  useEffect(() => {
    const s = searchParams.get("status");
    if (s === "berhasil") {
      if (!hasShownSuccessRef.current) {
        hasShownSuccessRef.current = true;
        alert("Data pemesanan anda berhasil tersimpan di database kami.");
        window.location.replace("/");
      }
      return;
    }
    if (s === "gagal") setStatus(s);
  }, [searchParams]);

  if (!status) return null;

  const getGagalMessage = () => {
    if (reason === "url_invalid") {
      return (
        <>
          <strong>URL Apps Script tidak valid (404).</strong> Pastikan Anda
          memakai URL <strong>Web App deployment</strong>, bukan URL editor.
          <br />
          <small>
            Buka spreadsheet → Extensions → Apps Script → Deploy → Manage
            deployments → salin <strong>Web app URL</strong> (format:{" "}
            <code>https://script.google.com/macros/s/.../exec</code>). Lihat{" "}
            <a href="/docs/GOOGLE_SHEETS_SETUP.md" target="_blank" rel="noreferrer">
              docs/GOOGLE_SHEETS_SETUP.md
            </a>
          </small>
        </>
      );
    }
    if (reason === "unauthorized") {
      return (
        <>
          <strong>Error 401 Unauthorized.</strong> Web App Apps Script menolak
          request karena pengaturan akses.
          <br />
          <small>
            <strong>Perbaikan:</strong> Deploy → Manage deployments → klik
            ikon pensil (Edit) → <strong>Who has access</strong> ubah menjadi{" "}
            <strong>Anyone</strong> (bukan &quot;Anyone with Google account&quot;
            ). Klik Deploy, lalu coba lagi.
          </small>
        </>
      );
    }
    if (reason === "url_format") {
      return (
        <>
          Format URL salah. Harus berupa Web App URL:{" "}
          <code>https://script.google.com/macros/s/XXXXXXXXXX/exec</code> — bukan
          URL editor atau spreadsheet.
        </>
      );
    }
    if (reason === "not_configured") {
      return (
        <>
          GOOGLE_APPS_SCRIPT_WEBAPP_URL belum dikonfigurasi. Buat file{" "}
          <code>.env.local</code> dan isi URL Web App. Lihat{" "}
          <a href="/docs/GOOGLE_SHEETS_SETUP.md" target="_blank" rel="noreferrer">
            docs/GOOGLE_SHEETS_SETUP.md
          </a>
          .
        </>
      );
    }
    return (
      <>
        Gagal menyimpan data. Pastikan Apps Script sudah di-deploy sebagai Web
        app dan URL di <code>.env.local</code> benar. Lihat{" "}
        <a href="/docs/GOOGLE_SHEETS_SETUP.md" target="_blank" rel="noreferrer">
          docs/GOOGLE_SHEETS_SETUP.md
        </a>
        .
      </>
    );
  };

  return (
    <div
      className={`col-12 alert ${status === "berhasil" ? "alert-success" : "alert-danger"}`}
      role="alert"
    >
      {status === "berhasil" && "Data berhasil dikirim dan tersimpan di Google Sheets."}
      {status === "gagal" && getGagalMessage()}
    </div>
  );
}
