"use client";

import { useRef } from "react";
import { Download, X } from "lucide-react";

import { cvs } from "../../data/site";

/** CV button that asks which version to download. The native dialog handles focus and Escape. */
export function CvPicker() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-line-strong px-3 text-[12.5px] font-medium transition-colors hover:border-fg-faint hover:bg-bg-subtle"
      >
        <Download size={13} strokeWidth={1.75} aria-hidden="true" />
        CV
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="cv-picker-title"
        // The panel fills the dialog, so a click on the dialog itself is a backdrop click.
        onClick={(e) => e.target === e.currentTarget && close()}
        className="cv-dialog m-auto w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-lg border border-line-strong bg-bg text-fg"
      >
        <div>
          <div className="flex items-start justify-between gap-4 py-4 pl-5 pr-3">
            <div>
              <h2 id="cv-picker-title" className="text-[16px] font-semibold tracking-[-0.01em]">
                Which CV do you need?
              </h2>
              <p className="mt-1 text-[13px] text-fg-muted">Pick the role you&apos;re hiring for.</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-bg-subtle hover:text-fg"
            >
              <X size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <ul className="divide-y divide-line border-t border-line">
            {cvs.map((cv) => (
              <li key={cv.href}>
                <a
                  href={cv.href}
                  download
                  onClick={close}
                  className="group flex items-center justify-between gap-4 px-5 py-3 transition-colors hover:bg-bg-subtle focus-visible:-outline-offset-2"
                >
                  <span className="min-w-0">
                    <span className="block text-[14px] font-medium">{cv.label}</span>
                    <span className="block text-[12.5px] text-fg-muted">{cv.note}</span>
                  </span>
                  <Download
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-fg-faint transition-colors group-hover:text-fg"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
