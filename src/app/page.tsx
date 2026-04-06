import { Suspense } from "react";
import Script from "next/script";
import CallbackStatusMessage from "@/components/CallbackStatusMessage";
import NavLinks from "@/components/NavLinks";
import RekeningDropdown from "@/components/RekeningDropdown";

export default function HomePage() {
  return (
    <>
      <Script
        src="https://www.google.com/recaptcha/api.js"
        strategy="lazyOnload"
      />
      <Script
        id="po-recaptcha-callbacks"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.onPoRecaptchaSuccess = function () {
              var btn = document.getElementById('submit-po');
              if (btn) btn.disabled = false;
            };
            window.onPoRecaptchaExpired = function () {
              var btn = document.getElementById('submit-po');
              if (btn) btn.disabled = true;
            };
          `,
        }}
      />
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
            <a href="/" className="navbar-brand d-flex align-items-center gap-3 mb-0">
              <img src="/img/Logo Icon.png" alt="Logo" />
              <div className="brand-company-name d-flex flex-column">
                <span className="brand-blue">GARUDA</span>
                <span className="brand-blue">SYSTRAIN</span>
                <span className="brand-orange">PROBETECH</span>
              </div>
            </a>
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
              {/* <a href="/" className="nav-item nav-link active">
                Home
              </a>
              <a href="/about" className="nav-item nav-link nav-link-disabled" aria-disabled="true">
                About
              </a>
              <a href="/service" className="nav-item nav-link nav-link-disabled" aria-disabled="true">
                Service
              </a>
              <div className="nav-item dropdown">
                <a
                  href="#"
                  className="nav-link dropdown-toggle nav-link-disabled"
                  data-bs-toggle="dropdown"
                  aria-disabled="true"
                  tabIndex={-1}
                >
                  Pages
                </a>
                <div className="dropdown-menu m-0">
                  <a href="/project" className="dropdown-item nav-link-disabled">
                    Our Project
                  </a>
                  <a href="/team" className="dropdown-item nav-link-disabled">
                    The Team
                  </a>
                  <a href="/testimonial" className="dropdown-item nav-link-disabled">
                    Testimonial
                  </a>
                  <a href="/blog" className="dropdown-item nav-link-disabled">
                    Blog Grid
                  </a>
                  <a href="/detail" className="dropdown-item nav-link-disabled">
                    Blog Detail
                  </a>
                </div>
              </div>
              <a href="/contact" className="nav-item nav-link nav-link-disabled" aria-disabled="true">
                Contact
              </a>
              <a
                href="/#callback-form"
                className="nav-item nav-link bg-primary text-white px-5 ms-3 d-none d-lg-block"
              >
                Get A Quote <i className="bi bi-arrow-right" />
              </a> */}
              <NavLinks />
            </div>
          </div>
        </nav>
      </div>
      {/* Navbar End */}

      {/* Carousel Start */}
      {/* <div className="container-fluid p-0">
        <div
          id="header-carousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img className="w-100" src="/img/carousel-1.jpg" alt="Image" />
              <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                <div className="p-3" style={{ maxWidth: "900px" }}>
                  <i className="fa fa-home fa-4x text-primary mb-4 d-none d-sm-block" />
                  <h1 className="display-2 text-uppercase text-white mb-md-4">
                    Riksa Uji &amp; Sertifikasi K3
                  </h1>
                  <a href="#callback-form" className="btn btn-primary py-md-3 px-md-5 mt-2">
                    Dapatkan Penawaran
                  </a>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img className="w-100" src="/img/carousel-2.jpg" alt="Image" />
              <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                <div className="p-3" style={{ maxWidth: "900px" }}>
                  <i className="fa fa-tools fa-4x text-primary mb-4 d-none d-sm-block" />
                  <h1 className="display-2 text-uppercase text-white mb-md-4">
                    Pilihan Terbaik untuk Riksa Uji
                  </h1>
                  <a href="#callback-form" className="btn btn-primary py-md-3 px-md-5 mt-2">
                    Dapatkan Penawaran
                  </a>
                </div>
              </div>
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#header-carousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#header-carousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div> */}
      {/* Carousel End */}

      {/* About Start */}
      {/* <div className="container-fluid py-6 px-5">
        <div className="row g-5">
          <div className="col-lg-7">
            <h1 className="display-5 text-uppercase mb-4">
              Riksa Uji &amp; Sertifikasi <span className="text-primary">K3</span>
            </h1>
            <h4 className="text-uppercase mb-3 text-body">
              Riksa uji bukan hanya kewajiban, tetapi investasi untuk masa depan
              perusahaan Anda.
            </h4>
            <p>
              Ketika Anda berada di lingkungan kerja yang melibatkan mesin dan
              alat berat, keselamatan kerja menjadi hal yang tidak bisa
              ditawar. Riksa uji memastikan bahwa setiap pesawat angkat, pesawat
              angkut, instalasi listrik, hingga alat proteksi kebakaran berada
              dalam kondisi aman dan memenuhi standar K3 yang berlaku.
            </p>
            <div className="row gx-5 py-2">
              <div className="col-sm-6 mb-2">
                <p className="fw-bold mb-2">
                  <i className="fa fa-check text-primary me-3" />
                  Meningkatkan Keselamatan &amp; Kesehatan Kerja
                </p>
                <p className="fw-bold mb-2">
                  <i className="fa fa-check text-primary me-3" />
                  Memastikan Kepatuhan Regulasi
                </p>
                <p className="fw-bold mb-2">
                  <i className="fa fa-check text-primary me-3" />
                  Mengurangi Risiko Kecelakaan &amp; Kerugian
                </p>
              </div>
              <div className="col-sm-6 mb-2">
                <p className="fw-bold mb-2">
                  <i className="fa fa-check text-primary me-3" />
                  Menjamin Kualitas Peralatan
                </p>
                <p className="fw-bold mb-2">
                  <i className="fa fa-check text-primary me-3" />
                  Meningkatkan Produktivitas Perusahaan
                </p>
                <p className="fw-bold mb-2">
                  <i className="fa fa-check text-primary me-3" />
                  Meningkatkan Kepercayaan Klien
                </p>
              </div>
            </div>
            <p className="mb-4">
              Melalui riksa uji yang tepat, perusahaan dapat memastikan bahwa
              seluruh peralatan kerja aman dioperasikan, memperpanjang umur
              pakai alat, serta menciptakan lingkungan kerja yang lebih aman,
              efisien, dan produktif.
            </p>
            <img src="/img/signature.jpg" alt="" />
          </div>
          <div className="col-lg-5 pb-5" style={{ minHeight: "400px" }}>
            <div className="position-relative bg-dark-radial h-100 ms-5">
              <img
                className="position-absolute w-100 h-100 mt-5 ms-n5"
                src="/img/about.jpg"
                style={{ objectFit: "cover" }}
                alt=""
              />
            </div>
          </div>
        </div>
      </div> */}
      {/* About End */}

      {/* Services Start */}
      {/* <div className="container-fluid bg-light py-6 px-5">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
          <h1 className="display-5 text-uppercase mb-4">
            Kategori Pelayanan <span className="text-primary">Riksa Uji</span>
          </h1>
        </div>
        <div className="row g-5">
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-white d-flex flex-column align-items-center text-center">
              <img className="img-fluid" src="/img/service-1.jpg" alt="" />
              <div className="service-icon bg-white">
                <i className="fa fa-3x fa-building text-primary" />
              </div>
              <div className="px-4 pb-4">
                <h4 className="text-uppercase mb-3">
                  Pesawat Angkat &amp; Angkut (PAPA)
                </h4>
                <p>
                  Pemeriksaan dan pengujian pesawat angkat dan angkut untuk
                  memastikan beban kerja aman, mencegah kegagalan alat, dan
                  menjaga keselamatan operator.
                </p>
                <a className="btn text-primary" href="">
                  Read More <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-white rounded d-flex flex-column align-items-center text-center">
              <img className="img-fluid" src="/img/service-2.jpg" alt="" />
              <div className="service-icon bg-white">
                <i className="fa fa-3x fa-home text-primary" />
              </div>
              <div className="px-4 pb-4">
                <h4 className="text-uppercase mb-3">
                  Pesawat Tenaga Produksi (PTP)
                </h4>
                <p>
                  Riksa uji pesawat tenaga produksi untuk memastikan mesin
                  produksi bekerja optimal, efisien, dan sesuai regulasi K3 yang
                  berlaku.
                </p>
                <a className="btn text-primary" href="">
                  Read More <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-white rounded d-flex flex-column align-items-center text-center">
              <img className="img-fluid" src="/img/service-3.jpg" alt="" />
              <div className="service-icon bg-white">
                <i className="fa fa-3x fa-drafting-compass text-primary" />
              </div>
              <div className="px-4 pb-4">
                <h4 className="text-uppercase mb-3">
                  Pesawat Uap &amp; Bejana Tekan (PUBT)
                </h4>
                <p>
                  Pemeriksaan bejana tekan dan pesawat uap untuk mencegah
                  kebocoran, ledakan, serta memastikan sistem bekerja pada
                  tekanan yang aman.
                </p>
                <a className="btn text-primary" href="">
                  Read More <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-white rounded d-flex flex-column align-items-center text-center">
              <img className="img-fluid" src="/img/service-4.jpg" alt="" />
              <div className="service-icon bg-white">
                <i className="fa fa-3x fa-palette text-primary" />
              </div>
              <div className="px-4 pb-4">
                <h4 className="text-uppercase mb-3">
                  Elevator, Eskalator &amp; Lift
                </h4>
                <p>
                  Pengujian sistem angkat vertikal untuk memastikan operasi yang
                  aman bagi pengguna di gedung perkantoran, industri, maupun
                  fasilitas umum.
                </p>
                <a className="btn text-primary" href="">
                  Read More <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-white rounded d-flex flex-column align-items-center text-center">
              <img className="img-fluid" src="/img/service-5.jpg" alt="" />
              <div className="service-icon bg-white">
                <i className="fa fa-3x fa-tools text-primary" />
              </div>
              <div className="px-4 pb-4">
                <h4 className="text-uppercase mb-3">
                  Instalasi Listrik &amp; Petir
                </h4>
                <p>
                  Pemeriksaan instalasi listrik dan sistem penangkal petir untuk
                  mengurangi risiko kebakaran, korsleting, dan bahaya sengatan
                  listrik.
                </p>
                <a className="btn text-primary" href="">
                  Read More <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-white rounded d-flex flex-column align-items-center text-center">
              <img className="img-fluid" src="/img/service-6.jpg" alt="" />
              <div className="service-icon bg-white">
                <i className="fa fa-3x fa-paint-brush text-primary" />
              </div>
              <div className="px-4 pb-4">
                <h4 className="text-uppercase mb-3">
                  Alat Proteksi Kebakaran
                </h4>
                <p>
                  Pengujian dan verifikasi kelayakan sistem proteksi kebakaran
                  seperti APAR, hydrant, dan alarm untuk memastikan berfungsi
                  saat kondisi darurat.
                </p>
                <a className="btn text-primary" href="">
                  Read More <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* Services End */}

      {/* Appointment Start */}
      <div className="container-fluid py-6 px-2 px-md-4 px-lg-5">
        <div className="row gx-3 gx-lg-5">
          <div className="col-lg-4 mb-5 mb-lg-0">
            <div className="mb-4">
              <h1 className="display-5 text-uppercase mb-4">
                Form <span className="text-primary">Pengajuan PO</span>
              </h1>
            </div>
            <p className="mb-4">
              Ajukan permintaan kalibrasi atau jasa riksa uji dengan melengkapi
              data perusahaan, detail alat yang akan dikalibrasi, dan mengunggah
              dokumen PO/Surat Pesanan Anda.
            </p>
            <ul className="list-unstyled mb-5 small text-muted">
              <li className="mb-2">
                <i className="bi bi-check2 text-primary me-2" />
                Data perusahaan &amp; PIC
              </li>
              <li className="mb-2">
                <i className="bi bi-check2 text-primary me-2" />
                Daftar alat &amp; jumlah unit
              </li>
              <li className="mb-2">
                <i className="bi bi-check2 text-primary me-2" />
                Dokumen PO (foto/PDF)
              </li>
            </ul>
            <a className="btn btn-primary py-3 px-5" href="#callback-form">
              Isi Form PO
            </a>
          </div>
          <div className="col-lg-8 col-12">
            <div className="bg-light text-center p-3 p-md-5">
              <form
                id="callback-form"
                action="/api/callback"
                method="POST"
                encType="multipart/form-data"
              >
                <input type="hidden" name="form_type" value="po" />
                <div className="row g-3 text-start">
                  <Suspense fallback={null}>
                    <CallbackStatusMessage />
                  </Suspense>
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      name="nama_perusahaan"
                      className="form-control border-0"
                      placeholder="Nama Perusahaan"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      name="nama_pic"
                      className="form-control border-0"
                      placeholder="Nama PIC"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      name="alamat_perusahaan"
                      className="form-control border-0"
                      placeholder="Alamat Perusahaan"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="tel"
                      name="nomor_pic"
                      className="form-control border-0"
                      placeholder="Nomor PIC"
                      style={{ height: "55px" }}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      name="no_po"
                      className="form-control border-0"
                      placeholder="No. PO"
                      style={{ height: "55px" }}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label small text-muted fw-bold">
                      Nama Alat &amp; Jumlah Unit
                    </label>
                    <div id="alat-unit-list">
                      <div className="row g-2 mb-2 alat-unit-row">
                        <div className="col-sm-5">
                          <input
                            type="text"
                            name="nama_alat"
                            className="form-control border-0"
                            placeholder="Nama Alat"
                            style={{ height: "55px" }}
                            required
                          />
                        </div>
                        <div className="col-sm-4">
                          <input
                            type="number"
                            name="jumlah_unit"
                            className="form-control border-0"
                            placeholder="Jumlah Unit"
                            style={{ height: "55px" }}
                            min={1}
                            required
                          />
                        </div>
                        <div className="col-sm-3 d-flex align-items-center">
                          <button
                            type="button"
                            className="btn btn-outline-primary btn-remove-alat d-none"
                            title="Hapus"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary mt-1"
                      id="btn-tambah-alat"
                    >
                      + Tambah Alat
                    </button>
                  </div>

                  <div className="col-12 col-sm-6">
                    <select
                      name="pkp_non_pkp"
                      className="form-control border-0"
                      style={{ height: "55px" }}
                      required
                    >
                      <option value="">PKP / Non PKP</option>
                      <option value="PKP">PKP</option>
                      <option value="Non PKP">Non PKP</option>
                    </select>
                  </div>
                  <RekeningDropdown />
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      name="nama_perusahaan_sertifikat"
                      className="form-control border-0"
                      placeholder="Nama Perusahaan di Sertifikat / Suket"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      name="alamat_perusahaan_sertifikat"
                      className="form-control border-0"
                      placeholder="Alamat Pemakaian Alat"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input
                      type="text"
                      name="top"
                      className="form-control border-0"
                      placeholder="TOP (Terms of Payment)"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small text-muted">
                      Foto/Dokumen PO
                    </label>
                    <input
                      type="file"
                      name="foto_po"
                      className="form-control border-0"
                      accept="image/*,.pdf,.doc,.docx"
                    />
                  </div>
                  <div className="col-12">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="snk_agree"
                        name="snk_agree"
                        required
                      />
                      <label
                        className="form-check-label small"
                        htmlFor="snk_agree"
                      >
                        Saya telah membaca dan menyetujui syarat dan ketentuan
                        yang berlaku.
                      </label>
                    </div>
                  </div>
                  {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
                    <div className="col-12">
                      <div
                        className="g-recaptcha"
                        data-callback="onPoRecaptchaSuccess"
                        data-expired-callback="onPoRecaptchaExpired"
                        data-sitekey={
                          process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
                        }
                      />
                    </div>
                  )}
                  <div className="col-12">
                    <button
                      id="submit-po"
                      className="btn btn-primary w-100 py-3"
                      type="submit"
                      disabled
                    >
                      Kirim Pengajuan PO
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* Appointment End */}

      {/* Portfolio Start */}
      {/* <div className="container-fluid bg-light py-6 px-5">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
          <h1 className="display-5 text-uppercase mb-4">
            Some Of Our <span className="text-primary">Popular</span> Dream
            Projects
          </h1>
        </div>
        <div className="row gx-5">
          <div className="col-12 text-center">
            <div className="d-inline-block bg-dark-radial text-center pt-4 px-5 mb-5">
              <ul className="list-inline mb-0" id="portfolio-flters">
                <li
                  className="btn btn-outline-primary bg-white p-2 active mx-2 mb-4"
                  data-filter="*"
                >
                  <img
                    src="/img/portfolio-1.jpg"
                    style={{ width: "150px", height: "100px" }}
                  />
                  <div
                    className="position-absolute top-0 start-0 end-0 bottom-0 m-2 d-flex align-items-center justify-content-center"
                    style={{ background: "rgba(4, 15, 40, .3)" }}
                  >
                    <h6 className="text-white text-uppercase m-0">All</h6>
                  </div>
                </li>
                <li
                  className="btn btn-outline-primary bg-white p-2 mx-2 mb-4"
                  data-filter=".first"
                >
                  <img
                    src="/img/portfolio-2.jpg"
                    style={{ width: "150px", height: "100px" }}
                  />
                  <div
                    className="position-absolute top-0 start-0 end-0 bottom-0 m-2 d-flex align-items-center justify-content-center"
                    style={{ background: "rgba(4, 15, 40, .3)" }}
                  >
                    <h6 className="text-white text-uppercase m-0">
                      Construction
                    </h6>
                  </div>
                </li>
                <li
                  className="btn btn-outline-primary bg-white p-2 mx-2 mb-4"
                  data-filter=".second"
                >
                  <img
                    src="/img/portfolio-3.jpg"
                    style={{ width: "150px", height: "100px" }}
                  />
                  <div
                    className="position-absolute top-0 start-0 end-0 bottom-0 m-2 d-flex align-items-center justify-content-center"
                    style={{ background: "rgba(4, 15, 40, .3)" }}
                  >
                    <h6 className="text-white text-uppercase m-0">
                      Renovation
                    </h6>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="row g-5 portfolio-container">
          <div className="col-xl-4 col-lg-6 col-md-6 portfolio-item first">
            <div className="position-relative portfolio-box">
              <img
                className="img-fluid w-100"
                src="/img/portfolio-1.jpg"
                alt=""
              />
              <a className="portfolio-title shadow-sm" href="">
                <p className="h4 text-uppercase">Project Name</p>
                <span className="text-body">
                  <i className="fa fa-map-marker-alt text-primary me-2" />
                  Gg. Cemara, RT.02/RW.07, Bubulak, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16115
                </span>
              </a>
              <a
                className="portfolio-btn"
                href="/img/portfolio-1.jpg"
                data-lightbox="portfolio"
              >
                <i className="bi bi-plus text-white" />
              </a>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-6 portfolio-item second">
            <div className="position-relative portfolio-box">
              <img
                className="img-fluid w-100"
                src="/img/portfolio-2.jpg"
                alt=""
              />
              <a className="portfolio-title shadow-sm" href="">
                <p className="h4 text-uppercase">Project Name</p>
                <span className="text-body">
                  <i className="fa fa-map-marker-alt text-primary me-2" />
                  Gg. Cemara, RT.02/RW.07, Bubulak, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16115
                </span>
              </a>
              <a
                className="portfolio-btn"
                href="/img/portfolio-2.jpg"
                data-lightbox="portfolio"
              >
                <i className="bi bi-plus text-white" />
              </a>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-6 portfolio-item first">
            <div className="position-relative portfolio-box">
              <img
                className="img-fluid w-100"
                src="/img/portfolio-3.jpg"
                alt=""
              />
              <a className="portfolio-title shadow-sm" href="">
                <p className="h4 text-uppercase">Project Name</p>
                <span className="text-body">
                  <i className="fa fa-map-marker-alt text-primary me-2" />
                  Gg. Cemara, RT.02/RW.07, Bubulak, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16115
                </span>
              </a>
              <a
                className="portfolio-btn"
                href="/img/portfolio-3.jpg"
                data-lightbox="portfolio"
              >
                <i className="bi bi-plus text-white" />
              </a>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-6 portfolio-item second">
            <div className="position-relative portfolio-box">
              <img
                className="img-fluid w-100"
                src="/img/portfolio-4.jpg"
                alt=""
              />
              <a className="portfolio-title shadow-sm" href="">
                <p className="h4 text-uppercase">Project Name</p>
                <span className="text-body">
                  <i className="fa fa-map-marker-alt text-primary me-2" />
                  Gg. Cemara, RT.02/RW.07, Bubulak, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16115
                </span>
              </a>
              <a
                className="portfolio-btn"
                href="/img/portfolio-4.jpg"
                data-lightbox="portfolio"
              >
                <i className="bi bi-plus text-white" />
              </a>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-6 portfolio-item first">
            <div className="position-relative portfolio-box">
              <img
                className="img-fluid w-100"
                src="/img/portfolio-5.jpg"
                alt=""
              />
              <a className="portfolio-title shadow-sm" href="">
                <p className="h4 text-uppercase">Project Name</p>
                <span className="text-body">
                  <i className="fa fa-map-marker-alt text-primary me-2" />
                  Gg. Cemara, RT.02/RW.07, Bubulak, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16115
                </span>
              </a>
              <a
                className="portfolio-btn"
                href="/img/portfolio-5.jpg"
                data-lightbox="portfolio"
              >
                <i className="bi bi-plus text-white" />
              </a>
            </div>
          </div>
          <div className="col-xl-4 col-lg-6 col-md-6 portfolio-item second">
            <div className="position-relative portfolio-box">
              <img
                className="img-fluid w-100"
                src="/img/portfolio-6.jpg"
                alt=""
              />
              <a className="portfolio-title shadow-sm" href="">
                <p className="h4 text-uppercase">Project Name</p>
                <span className="text-body">
                  <i className="fa fa-map-marker-alt text-primary me-2" />
                  Gg. Cemara, RT.02/RW.07, Bubulak, Kec. Bogor Bar., Kota Bogor, Jawa Barat 16115
                </span>
              </a>
              <a
                className="portfolio-btn"
                href="/img/portfolio-6.jpg"
                data-lightbox="portfolio"
              >
                <i className="bi bi-plus text-white" />
              </a>
            </div>
          </div>
        </div>
      </div> */}
      {/* Portfolio End */}

      {/* Team Start */}
      {/* <div className="container-fluid py-6 px-5">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
          <h1 className="display-5 text-uppercase mb-4">
            We Are <span className="text-primary">Professional &amp; Expert</span>{" "}
            Workers
          </h1>
        </div>
        <div className="row g-5">
          <div className="col-xl-3 col-lg-4 col-md-6">
            <div className="row g-0">
              <div className="col-10" style={{ minHeight: "300px" }}>
                <div className="position-relative h-100">
                  <img
                    className="position-absolute w-100 h-100"
                    src="/img/team-1.jpg"
                    style={{ objectFit: "cover" }}
                    alt=""
                  />
                </div>
              </div>
              <div className="col-2">
                <div className="h-100 d-flex flex-column align-items-center justify-content-between bg-light">
                  <a className="btn" href="#">
                    <i className="fab fa-twitter" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-linkedin-in" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-instagram" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-youtube" />
                  </a>
                </div>
              </div>
              <div className="col-12">
                <div className="bg-light p-4">
                  <h4 className="text-uppercase">Adam Phillips</h4>
                  <span>CEO &amp; Founder</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-4 col-md-6">
            <div className="row g-0">
              <div className="col-10" style={{ minHeight: "300px" }}>
                <div className="position-relative h-100">
                  <img
                    className="position-absolute w-100 h-100"
                    src="/img/team-2.jpg"
                    style={{ objectFit: "cover" }}
                    alt=""
                  />
                </div>
              </div>
              <div className="col-2">
                <div className="h-100 d-flex flex-column align-items-center justify-content-between bg-light">
                  <a className="btn" href="#">
                    <i className="fab fa-twitter" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-linkedin-in" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-instagram" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-youtube" />
                  </a>
                </div>
              </div>
              <div className="col-12">
                <div className="bg-light p-4">
                  <h4 className="text-uppercase">Dylan Adams</h4>
                  <span>Civil Engineer</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-4 col-md-6">
            <div className="row g-0">
              <div className="col-10" style={{ minHeight: "300px" }}>
                <div className="position-relative h-100">
                  <img
                    className="position-absolute w-100 h-100"
                    src="/img/team-3.jpg"
                    style={{ objectFit: "cover" }}
                    alt=""
                  />
                </div>
              </div>
              <div className="col-2">
                <div className="h-100 d-flex flex-column align-items-center justify-content-between bg-light">
                  <a className="btn" href="#">
                    <i className="fab fa-twitter" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-linkedin-in" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-instagram" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-youtube" />
                  </a>
                </div>
              </div>
              <div className="col-12">
                <div className="bg-light p-4">
                  <h4 className="text-uppercase">Jhon Doe</h4>
                  <span>Interior Designer</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-4 col-md-6">
            <div className="row g-0">
              <div className="col-10" style={{ minHeight: "300px" }}>
                <div className="position-relative h-100">
                  <img
                    className="position-absolute w-100 h-100"
                    src="/img/team-4.jpg"
                    style={{ objectFit: "cover" }}
                    alt=""
                  />
                </div>
              </div>
              <div className="col-2">
                <div className="h-100 d-flex flex-column align-items-center justify-content-between bg-light">
                  <a className="btn" href="#">
                    <i className="fab fa-twitter" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-linkedin-in" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-instagram" />
                  </a>
                  <a className="btn" href="#">
                    <i className="fab fa-youtube" />
                  </a>
                </div>
              </div>
              <div className="col-12">
                <div className="bg-light p-4">
                  <h4 className="text-uppercase">Josh Dunn</h4>
                  <span>Painter</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* Team End */}

      {/* Testimonial Start */}
      {/* <div className="container-fluid bg-light py-6 px-5">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
          <h1 className="display-5 text-uppercase mb-4">
            What Our <span className="text-primary">Happy Cleints</span> Say!!!
          </h1>
        </div>
        <div className="row gx-0 align-items-center">
          <div className="col-xl-4 col-lg-5 d-none d-lg-block">
            <img
              className="img-fluid w-100 h-100"
              src="/img/testimonial.jpg"
              alt=""
            />
          </div>
          <div className="col-xl-8 col-lg-7 col-md-12">
            <div className="testimonial bg-light">
              <div className="owl-carousel testimonial-carousel">
                <div className="row gx-4 align-items-center">
                  <div className="col-xl-4 col-lg-5 col-md-5">
                    <img
                      className="img-fluid w-100 h-100 bg-light p-lg-3 mb-4 mb-md-0"
                      src="/img/testimonial-1.jpg"
                      alt=""
                    />
                  </div>
                  <div className="col-xl-8 col-lg-7 col-md-7">
                    <h4 className="text-uppercase mb-0">Client Name</h4>
                    <p>Profession</p>
                    <p className="fs-5 mb-0">
                      <i className="fa fa-2x fa-quote-left text-primary me-2" />{" "}
                      Dolores sed duo clita tempor justo dolor et stet lorem kasd
                      labore dolore lorem ipsum. At lorem lorem magna ut labore
                      et tempor diam tempor erat. Erat dolor rebum sit ipsum.
                    </p>
                  </div>
                </div>
                <div className="row gx-4 align-items-center">
                  <div className="col-xl-4 col-lg-5 col-md-5">
                    <img
                      className="img-fluid w-100 h-100 bg-light p-lg-3 mb-4 mb-md-0"
                      src="/img/testimonial-2.jpg"
                      alt=""
                    />
                  </div>
                  <div className="col-xl-8 col-lg-7 col-md-7">
                    <h4 className="text-uppercase mb-0">Client Name</h4>
                    <p>Profession</p>
                    <p className="fs-5 mb-0">
                      <i className="fa fa-2x fa-quote-left text-primary me-2" />{" "}
                      Dolores sed duo clita tempor justo dolor et stet lorem kasd
                      labore dolore lorem ipsum. At lorem lorem magna ut labore
                      et tempor diam tempor erat. Erat dolor rebum sit ipsum.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* Testimonial End */}

      {/* Blog Start */}
      {/* <div className="container-fluid py-6 px-5">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "600px" }}>
          <h1 className="display-5 text-uppercase mb-4">
            Latest <span className="text-primary">Articles</span> From Our Blog
            Post
          </h1>
        </div>
        <div className="row g-5">
          <div className="col-lg-4 col-md-6">
            <div className="bg-light">
              <img className="img-fluid" src="/img/blog-1.jpg" alt="" />
              <div className="p-4">
                <div className="d-flex justify-content-between mb-4">
                  <div className="d-flex align-items-center">
                    <img
                      className="rounded-circle me-2"
                      src="/img/user.jpg"
                      width={35}
                      height={35}
                      alt=""
                    />
                    <span>John Doe</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="ms-3">
                      <i className="far fa-calendar-alt text-primary me-2" />
                      01 Jan, 2045
                    </span>
                  </div>
                </div>
                <h4 className="text-uppercase mb-3">
                  Rebum diam clita lorem erat magna est erat
                </h4>
                <a className="text-uppercase fw-bold" href="">
                  Read More <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="bg-light">
              <img className="img-fluid" src="/img/blog-2.jpg" alt="" />
              <div className="p-4">
                <div className="d-flex justify-content-between mb-4">
                  <div className="d-flex align-items-center">
                    <img
                      className="rounded-circle me-2"
                      src="/img/user.jpg"
                      width={35}
                      height={35}
                      alt=""
                    />
                    <span>John Doe</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="ms-3">
                      <i className="far fa-calendar-alt text-primary me-2" />
                      01 Jan, 2045
                    </span>
                  </div>
                </div>
                <h4 className="text-uppercase mb-3">
                  Rebum diam clita lorem erat magna est erat
                </h4>
                <a className="text-uppercase fw-bold" href="">
                  Read More <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="bg-light">
              <img className="img-fluid" src="/img/blog-3.jpg" alt="" />
              <div className="p-4">
                <div className="d-flex justify-content-between mb-4">
                  <div className="d-flex align-items-center">
                    <img
                      className="rounded-circle me-2"
                      src="/img/user.jpg"
                      width={35}
                      height={35}
                      alt=""
                    />
                    <span>John Doe</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="ms-3">
                      <i className="far fa-calendar-alt text-primary me-2" />
                      01 Jan, 2045
                    </span>
                  </div>
                </div>
                <h4 className="text-uppercase mb-3">
                  Rebum diam clita lorem erat magna est erat
                </h4>
                <a className="text-uppercase fw-bold" href="">
                  Read More <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* Blog End */}

      {/* Footer Start */}
      <footer
        className="footer container-fluid position-relative bg-dark bg-light-radial text-white-50 py-4 px-4"
        role="contentinfo"
        itemScope
        itemType="https://schema.org/Organization"
      >
        {/* JSON-LD Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Garuda Systrain Probetech",
              alternateName: "GSP",
              description: "Perusahaan profesional di bidang riksa uji (inspection & testing) dan sertifikasi K3 (Keselamatan dan Kesehatan Kerja). Melayani inspeksi, pengujian peralatan, dan sertifikasi standar keselamatan kerja untuk berbagai industri.",
              ...(process.env.NEXT_PUBLIC_APP_URL && {
                url: process.env.NEXT_PUBLIC_APP_URL,
              }),
              logo: "/img/Logo Icon.png",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Gg. Cemara, RT.02/RW.07, Bubulak",
                addressLocality: "Kec. Bogor Bar., Kota Bogor",
                addressRegion: "Jawa Barat",
                postalCode: "16115",
                addressCountry: "ID",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+62 811‑1380‑4834",
                email: "marketingprobetech@gmail.com",
                contactType: "customer service",
              },
            }),
          }}
        />
        <div className="row g-4">
          <div className="col-lg-6 pe-lg-4">
            <a
              href="/"
              className="navbar-brand d-flex align-items-center gap-2"
              itemProp="url"
              title="Garuda Systrain Probetech - Beranda"
            >
              <img
                src="/img/Logo Icon.png"
                alt="Logo Garuda Systrain Probetech - Riksa Uji dan Sertifikasi K3"
                style={{ height: "48px" }}
                itemProp="logo"
              />
              <div className="brand-company-name d-flex flex-column" itemProp="name">
                <span className="brand-blue">GARUDA</span>
                <span className="brand-blue">SYSTRAIN</span>
                <span className="brand-orange">PROBETECH</span>
              </div>
            </a>
            <p itemProp="description" className="small mb-0" style={{ lineHeight: 1.5 }}>
              <strong>Garuda Systrain Probetech</strong> adalah perusahaan profesional di bidang{" "}
              <strong>riksa uji</strong> dan <strong>sertifikasi K3</strong>. Kami melayani inspeksi, pengujian peralatan, dan sertifikasi standar keselamatan kerja untuk berbagai industri.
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
            {/* <div className="d-flex justify-content-start mt-4">
              <a
                className="btn btn-lg btn-primary btn-lg-square rounded-0 me-2"
                href="#"
              >
                <i className="fab fa-twitter" />
              </a>
              <a
                className="btn btn-lg btn-primary btn-lg-square rounded-0 me-2"
                href="#"
              >
                <i className="fab fa-facebook-f" />
              </a>
              <a
                className="btn btn-lg btn-primary btn-lg-square rounded-0 me-2"
                href="#"
              >
                <i className="fab fa-linkedin-in" />
              </a>
              <a
                className="btn btn-lg btn-primary btn-lg-square rounded-0"
                href="#"
              >
                <i className="fab fa-instagram" />
              </a>
            </div> */}
          </div>
          </div>
        </div>
      </footer>
      <div className="container-fluid bg-dark bg-light-radial text-white border-top border-primary px-0">
        <div className="d-flex flex-column flex-md-row justify-content-between">
          <div className="py-3 px-4 text-center text-md-start small">
            <p className="mb-0">
              &copy;{" "}
              <a className="text-primary" href="#">
                Garuda Systrain Probetech
              </a>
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

      {/* Back to Top */}
      <a
        href="#"
        className="btn btn-lg btn-primary btn-lg-square back-to-top"
      >
        <i className="bi bi-arrow-up" />
      </a>
    </>
  );
}

