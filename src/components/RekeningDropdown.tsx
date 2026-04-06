"use client";

import { useEffect, useState } from "react";

const OPTIONS_PKP = [
  { value: "Rekening BSI", label: "Rekening BSI" },
  { value: "Rekening Mandiri", label: "Rekening Mandiri" },
];

const OPTIONS_NON_PKP = [{ value: "Rekening BSI", label: "Rekening BSI" }];

export default function RekeningDropdown() {
  const [pkpValue, setPkpValue] = useState("");
  const [options, setOptions] = useState<{ value: string; label: string }[]>([]);

  useEffect(() => {
    const form = document.getElementById("callback-form");
    if (!form) return;

    const pkpSelect = form.querySelector<HTMLSelectElement>(
      'select[name="pkp_non_pkp"]'
    );
    if (!pkpSelect) return;

    const updateOptions = () => {
      const value = pkpSelect.value;
      setPkpValue(value);
      if (value === "PKP") {
        setOptions(OPTIONS_PKP);
      } else if (value === "Non PKP") {
        setOptions(OPTIONS_NON_PKP);
      } else {
        setOptions([]);
      }
    };

    updateOptions();
    pkpSelect.addEventListener("change", updateOptions);
    return () => pkpSelect.removeEventListener("change", updateOptions);
  }, []);

  return (
    <div className="col-12 col-sm-6">
      <select
        key={pkpValue}
        name="rekening"
        className="form-control border-0"
        style={{ height: "55px" }}
        required
        disabled={options.length === 0}
      >
        <option value="">
          {options.length === 0
            ? pkpValue
              ? "Pilih Rekening"
              : "Pilih Rekening"
            : "Rekening"}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
