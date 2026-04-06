"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      <Link
        href="/"
        className={`nav-item nav-link${isActive("/") ? " active" : ""}`}
      >
        Form PO
      </Link>
      <Link
        href="/egc"
        className={`nav-item nav-link${isActive("/egc") ? " active" : ""}`}
      >
        Form EGC
      </Link>
      {/* <Link
        href="/cashback"
        className={`nav-item nav-link${isActive("/cashback") ? " active" : ""}`}
      >
        Form Cashback
      </Link> */}
    </>
  );
}
