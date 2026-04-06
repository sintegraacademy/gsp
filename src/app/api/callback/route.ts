import { NextRequest, NextResponse } from "next/server";

function sanitizeFileNamePart(value: string) {
  return value
    .trim()
    .replace(/[\\:*?"<>|\r\n\t]+/g, " ")
    .replace(/\s+/g, " ");
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const formType = formData.get("form_type")?.toString() ?? "po";
    const snkAgree = formData.get("snk_agree")?.toString() ?? "";
    const recaptchaToken =
      formData.get("g-recaptcha-response")?.toString() ?? "";

    if (formType === "po") {
      if (snkAgree !== "on") {
        return NextResponse.redirect(
          new URL("/?status=gagal&reason=snk_required", request.url),
          303,
        );
      }

      const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
      if (!recaptchaSecret || typeof recaptchaSecret !== "string") {
        console.error("RECAPTCHA_SECRET_KEY is not configured");
        return NextResponse.redirect(
          new URL("/?status=gagal&reason=captcha_not_configured", request.url),
          303,
        );
      }

      if (!recaptchaToken) {
        return NextResponse.redirect(
          new URL("/?status=gagal&reason=captcha_missing", request.url),
          303,
        );
      }

      try {
        const verifyRes = await fetch(
          "https://www.google.com/recaptcha/api/siteverify",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
              secret: recaptchaSecret,
              response: recaptchaToken,
              remoteip: request.headers.get("x-forwarded-for") ?? "",
            }),
          },
        );

        const verifyJson = (await verifyRes.json()) as {
          success?: boolean;
          "error-codes"?: string[];
        };

        if (!verifyJson.success) {
          console.error("reCAPTCHA verification failed", verifyJson);
          return NextResponse.redirect(
            new URL("/?status=gagal&reason=captcha_failed", request.url),
            303,
          );
        }
      } catch (captchaError) {
        console.error("reCAPTCHA verification error", captchaError);
        return NextResponse.redirect(
          new URL("/?status=gagal&reason=captcha_error", request.url),
          303,
        );
      }
    }

    const namaPerusahaan = formData.get("nama_perusahaan")?.toString() ?? "";
    const alamatPerusahaan =
      formData.get("alamat_perusahaan")?.toString() ?? "";
    const noPo = formData.get("no_po")?.toString() ?? "";
    const namaPic = formData.get("nama_pic")?.toString() ?? "";
    const nomorPic = formData.get("nomor_pic")?.toString() ?? "";
    const pkpNonPkp = formData.get("pkp_non_pkp")?.toString() ?? "";
    const rekening = formData.get("rekening")?.toString() ?? "";
    const namaPerusahaanSertifikat =
      formData.get("nama_perusahaan_sertifikat")?.toString() ?? "";
    const alamatPerusahaanSertifikat =
      formData.get("alamat_perusahaan_sertifikat")?.toString() ?? "";
    const top = formData.get("top")?.toString() ?? "";
    const submitDate = new Date();
    const submitDateLabel = `${String(submitDate.getDate()).padStart(2, "0")}/${String(
      submitDate.getMonth() + 1,
    ).padStart(2, "0")}`;

    const namaAlatList = formData.getAll("nama_alat").map((v) => v.toString());
    const jumlahUnitList = formData
      .getAll("jumlah_unit")
      .map((v) => v.toString());
    const alatDanUnit = namaAlatList.map((namaAlat, index) => ({
      namaAlat,
      jumlahUnit: jumlahUnitList[index] ?? "",
    }));

    const file = formData.get("foto_po");
    let fileInfo: { name?: string; type?: string; size?: number } | null = null;
    let fileBase64: string | null = null;

    if (file && file instanceof File && file.size > 0) {
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size <= maxSize) {
        const buffer = Buffer.from(await file.arrayBuffer());
        fileBase64 = buffer.toString("base64");
      }

      const sanitizedNamaPerusahaan = sanitizeFileNamePart(namaPerusahaan || "Tanpa Nama PT");
      const sanitizedNoPo = sanitizeFileNamePart(noPo || "Tanpa No PO");
      const extensionMatch = file.name.match(/(\.[^.]+)$/);
      const extension = extensionMatch ? extensionMatch[1] : "";
      const driveFileName = `${submitDateLabel} - ${sanitizedNamaPerusahaan} - ${sanitizedNoPo}${extension}`;

      fileInfo = {
        name: driveFileName,
        type: file.type || "application/octet-stream",
        size: file.size,
      };
    }

    const payload = {
      timestamp: submitDate.toISOString(),
      namaPerusahaan,
      alamatPerusahaan,
      noPo,
      namaPic,
      nomorPic,
      pkpNonPkp,
      rekening,
      namaPerusahaanSertifikat,
      alamatPerusahaanSertifikat,
      top,
      alatDanUnit,
      fileInfo,
      fileBase64,
    };

    const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_WEBAPP_URL;

    if (!scriptUrl || typeof scriptUrl !== "string") {
      console.error("GOOGLE_APPS_SCRIPT_WEBAPP_URL is not configured");
      return NextResponse.redirect(
        new URL("/?status=gagal&reason=not_configured", request.url),
        303,
      );
    }

    const trimmedUrl = scriptUrl.trim();
    if (
      !trimmedUrl.startsWith("https://script.google.com/macros/s/") ||
      !trimmedUrl.endsWith("/exec")
    ) {
      console.error(
        "GOOGLE_APPS_SCRIPT_WEBAPP_URL format invalid. Must be Web App URL: https://script.google.com/macros/s/XXX/exec"
      );
      return NextResponse.redirect(
        new URL("/?status=gagal&reason=url_format", request.url),
        303,
      );
    }

    const res = await fetch(trimmedUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const text = await res.text();
    if (!res.ok) {
      let failReason = "script_error";
      if (res.status === 401) {
        failReason = "unauthorized";
      } else if (
        res.status === 404 ||
        text.includes("Halaman Tidak Ditemukan") ||
        text.includes("Page Not Found") ||
        text.includes("<!DOCTYPE html")
      ) {
        failReason = "url_invalid";
      }
      console.error("Apps Script error", res.status, text.slice(0, 200));
      return NextResponse.redirect(
        new URL(`/?status=gagal&reason=${failReason}`, request.url),
        303,
      );
    }

    return NextResponse.redirect(
      new URL("/?status=berhasil", request.url),
      303,
    );
  } catch (error) {
    console.error("Callback error", error);
    return NextResponse.redirect(
      new URL("/?status=gagal", request.url),
      303,
    );
  }
}

