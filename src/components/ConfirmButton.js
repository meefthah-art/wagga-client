"use client";
import { useRef } from "react";

// Button that opens a confirm dialog before the action runs
export default function ConfirmButton({ children, title, text, onConfirm, className = "btn btn-error btn-xs", confirmLabel = "Yes, continue", disabled }) {
  const ref = useRef(null);
  return (
    <>
      <button className={className} disabled={disabled} onClick={() => ref.current?.showModal()}>{children}</button>
      <dialog ref={ref} className="modal">
        <div className="modal-box">
          <h3 className="text-lg font-bold">{title}</h3>
          <p className="py-3 text-sm">{text}</p>
          <div className="modal-action">
            <form method="dialog" className="flex gap-2">
              <button className="btn btn-ghost">Keep it</button>
              <button className="btn btn-error" onClick={onConfirm}>{confirmLabel}</button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
}
