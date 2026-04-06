import Link from "next/link";
import NavLinks from "@/components/NavLinks";

export const metadata = {
  title: "Form Cashback | Garuda Systrain Probetech",
  description:
    "Form pengajuan klaim cashback - Garuda Systrain Probetech",
};

export default function FormCashbackPage() {
  return (
    <>
      {/* Topbar Start */}
      <div className="container-fluid px-5 d-none d-lg-block">
        <div className="row gx-5">
          <div className="col-lg-4 text-center py-3">
            <div className="d-inline-flex align-items-center">
              <i className="bi bi-geo-alt fs-1 text-primary me-3" />
              <div className="text-start">
                <h6 className="text-uppercase fw-bold">Our Office</h6>
                <span>Gg. Cemara, Bubulak, Kota Bogor 16115</span>
              </div>
            </div>
          </div>
          <div className="col-lg-4 text-center border-start border-end py-3">
            <div className="d-inline-flex align-items-center">
              <i className="bi bi-envelope-open fs-1 text-primary me-3" />
              <div className="text-start">
                <h6 className="text-uppercase fw-bold">Email Us</h6>
                <span>marketingprobetech@gmail.com</span>
              </div>
            </div>
          </div>
          <div className="col-lg-4 text-center py-3">
            <div className="d-inline-flex align-items-center">
              <i className="bi bi-phone-vibrate fs-1 text-primary me-3" />
              <div className="text-start">
                <h6 className="text-uppercase fw-bold">Call Us</h6>
                <span>+62 811‑1380‑4834</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Topbar End */}

      {/* Navbar Start */}
      <div className="container-fluid sticky-top bg-dark bg-light-radial shadow-sm px-5 pe-lg-0">
        <nav className="navbar navbar-expand-lg bg-dark bg-light-radial navbar-dark py-3 py-lg-0">
          <div className="d-flex justify-content-between align-items-center w-100 w-lg-auto">
            <Link href="/" className="navbar-brand d-flex align-items-center gap-3 mb-0">
              <img src="/img/Logo Icon.png" alt="Logo" />
              <div className="brand-company-name d-flex flex-column">
                <span className="brand-blue">GARUDA</span>
                <span className="brand-blue">SYSTRAIN</span>
                <span className="brand-orange">PROBETECH</span>
              </div>
            </Link>
            <button
              className="navbar-toggler ms-lg-2"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
          </div>
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto py-0">
              <NavLinks />
            </div>
          </div>
        </nav>
      </div>
      {/* Navbar End */}

      {/* Form Cashback Start */}
      <div className="container-fluid py-6 px-2 px-md-4 px-lg-5">
        <div className="row gx-3 gx-lg-5">
          <div className="col-lg-4 mb-5 mb-lg-0">
            <div className="mb-4">
              <h1 className="display-5 text-uppercase mb-4">
                Form <span className="text-primary">Cashback</span>
              </h1>
            </div>
            <p className="mb-4">
              Klaim cashback atau pengembalian dana sesuai program yang berlaku.
              Lengkapi data di bawah ini beserta bukti transaksi. Tim kami akan
              memverifikasi dan memproses permintaan Anda.
            </p>
            <ul className="list-unstyled mb-5 small text-muted">
              <li className="mb-2">
                <i className="bi bi-check2 text-primary me-2" />
                Data pemohon &amp; kontak
              </li>
              <li className="mb-2">
                <i className="bi bi-check2 text-primary me-2" />
                No. invoice / transaksi
              </li>
              <li className="mb-2">
                <i className="bi bi-check2 text-primary me-2" />
                Rekening tujuan &amp; bukti transfer
              </li>
            </ul>
            <Link className="btn btn-primary py-3 px-5" href="#cashback-form">
              Isi Form Cashback
            </Link>
          </div>
          <div className="col-lg-8 col-12">
            <div className="bg-light text-center p-3 p-md-5">
              <form
                id="cashback-form"
                action="/api/callback"
                method="POST"
                encType="multipart/form-data"
              >
                <input type="hidden" name="form_type" value="cashback" />
                <div className="row g-3 text-start">
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      name="nama_lengkap"
                      className="form-control border-0"
                      placeholder="Nama Lengkap"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="tel"
                      name="nomor_telepon"
                      className="form-control border-0"
                      placeholder="Nomor Telepon"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="email"
                      name="email"
                      className="form-control border-0"
                      placeholder="Email"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      name="nama_perusahaan"
                      className="form-control border-0"
                      placeholder="Nama Perusahaan (jika ada)"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      name="no_invoice"
                      className="form-control border-0"
                      placeholder="No. Invoice / No. Transaksi"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      name="nama_bank"
                      className="form-control border-0"
                      placeholder="Nama Bank"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      name="no_rekening"
                      className="form-control border-0"
                      placeholder="Nomor Rekening"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      name="atas_nama_rekening"
                      className="form-control border-0"
                      placeholder="Atas Nama Rekening"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small text-muted">
                      Bukti Transaksi / Invoice (foto/PDF)
                    </label>
                    <input
                      type="file"
                      name="bukti_transaksi"
                      className="form-control border-0"
                      accept="image/*,.pdf"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <textarea
                      name="keterangan"
                      className="form-control border-0"
                      placeholder="Keterangan tambahan (opsional)"
                      rows={3}
                    />
                  </div>
                  <div className="col-12">
                    <button
                      className="btn btn-primary w-100 py-3"
                      type="submit"
                    >
                      Kirim Pengajuan Cashback
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* Form Cashback End */}

      {/* Footer Start */}
      <footer
        className="footer container-fluid position-relative bg-dark bg-light-radial text-white-50 py-4 px-4"
        role="contentinfo"
      >
        <div className="row g-4">
          <div className="col-lg-6 pe-lg-4">
            <Link
              href="/"
              className="navbar-brand d-flex align-items-center gap-2"
              title="Garuda Systrain Probetech - Beranda"
            >
              <img
                src="/img/Logo Icon.png"
                alt="Logo Garuda Systrain Probetech"
                style={{ height: "48px" }}
              />
              <div className="brand-company-name d-flex flex-column">
                <span className="brand-blue">GARUDA</span>
                <span className="brand-blue">SYSTRAIN</span>
                <span className="brand-orange">PROBETECH</span>
              </div>
            </Link>
            <p className="small mb-0" style={{ lineHeight: 1.5 }}>
              <strong>Garuda Systrain Probetech</strong> adalah perusahaan
              profesional di bidang <strong>riksa uji</strong> dan{" "}
              <strong>sertifikasi K3</strong>. Kami melayani inspeksi, pengujian
              peralatan, dan sertifikasi standar keselamatan kerja untuk berbagai
              industri.
            </p>
          </div>
          <div className="col-lg-4 ps-lg-4">
            <div className="d-flex flex-column gap-0">
              <p className="small mb-1">
                <i className="fa fa-map-marker-alt me-2" />
                Gg. Cemara, RT.02/RW.07, Bubulak, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16115
              </p>
              <p className="small mb-1">
                <i className="fa fa-phone-alt me-2" />
                +62 811‑1380‑4834
              </p>
              <p className="small mb-0">
                <i className="fa fa-envelope me-2" />
                marketingprobetech@gmail.com
              </p>
            </div>
          </div>
        </div>
      </footer>
      <div className="container-fluid bg-dark bg-light-radial text-white border-top border-primary px-0">
        <div className="d-flex flex-column flex-md-row justify-content-between">
          <div className="py-3 px-4 text-center text-md-start small">
            <p className="mb-0">
              &copy;{" "}
              <Link className="text-primary" href="/">
                Garuda Systrain Probetech
              </Link>
              . All Rights Reserved.
            </p>
          </div>
          <div className="py-3 px-4 bg-primary footer-shape position-relative text-center text-md-end small">
            <p className="mb-0">
              <span className="text-white">by</span>{" "}
              <span className="text-dark">GSYS GROUP</span>
            </p>
          </div>
        </div>
      </div>
      {/* Footer End */}

      <a
        href="#"
        className="btn btn-lg btn-primary btn-lg-square back-to-top"
      >
        <i className="bi bi-arrow-up" />
      </a>
    </>
  );
}
