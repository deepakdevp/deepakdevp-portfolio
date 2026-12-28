"use client";

import { PrintIcon } from "./Icons";

// Opens the browser's print dialog, where "Save as PDF" is one of the printers.
export function PrintButton() {
  return (
    <button type="button" className="button" onClick={() => window.print()}>
      Print / save as PDF
      <span className="button-icon">
        <PrintIcon />
      </span>
    </button>
  );
}
