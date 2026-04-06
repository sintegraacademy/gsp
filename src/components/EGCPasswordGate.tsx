"use client";

import { useEffect, useState } from "react";

type EGCPasswordGateProps = {
  children: React.ReactNode;
};

export default function EGCPasswordGate({ children }: EGCPasswordGateProps) {
  const [initialized, setInitialized] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("egc-access-granted");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as { expiresAt?: number } | null;
        const expiresAt = parsed?.expiresAt;
        if (typeof expiresAt === "number" && Date.now() < expiresAt) {
          setAuthorized(true);
        } else {
          window.localStorage.removeItem("egc-access-granted");
        }
      } catch {
        window.localStorage.removeItem("egc-access-granted");
      }
    }
    setInitialized(true);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/egc-auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = (await res.json()) as { success?: boolean };

      if (data.success) {
        if (typeof window !== "undefined") {
          const oneHourMs = 60 * 60 * 1000;
          const expiresAt = Date.now() + oneHourMs;
          window.localStorage.setItem(
            "egc-access-granted",
            JSON.stringify({ expiresAt }),
          );
        }
        setAuthorized(true);
      } else {
        setError("Password salah. Silakan coba lagi.");
      }
    } catch (err) {
      console.error("EGC auth error", err);
      setError("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  if (!initialized) {
    return null;
  }

  if (authorized) {
    return <>{children}</>;
  }

  return (
    <div className="position-relative" style={{ minHeight: "100vh" }}>
      <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex align-items-center justify-content-center" style={{ zIndex: 1050 }}>
        <div className="card shadow" style={{ maxWidth: "400px", width: "100%" }}>
          <div className="card-body">
            <h5 className="card-title mb-3 text-center">Akses Form EGC</h5>
            <p className="text-muted small mb-3 text-center">
              Masukkan password untuk mengakses halaman ini.
            </p>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <div className="alert alert-danger py-2 small mb-3">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Memeriksa..." : "Masuk"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

