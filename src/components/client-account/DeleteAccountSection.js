"use client";

import { useState } from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export default function DeleteAccountSection() {
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmInput, setConfirmInput] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  function handleConfirmDelete(e) {
    e.preventDefault();
    if (confirmInput.trim() !== "DELETE") {
      showToast("Please type 'DELETE' exactly to confirm account closure.", "error");
      return;
    }

    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setModalOpen(false);
      showToast("Account scheduled for deletion. You have been signed out.", "info");
      setTimeout(() => {
        window.location.href = "/";
      }, 1200);
    }, 800);
  }

  return (
    <>
      {/* Danger Zone Card */}
      <section id="section-danger" className="rounded-3xl border border-rose-200 bg-rose-50/40 p-6 sm:p-7 shadow-xs space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            <h3 className="font-headline text-base sm:text-lg font-bold text-rose-900">
              Danger Zone — Delete Account
            </h3>
          </div>
          <p className="font-sans text-xs text-rose-700/80 mt-0.5">
            Permanently close your client profile, delete all saved gigs, and purge active contract histories.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-rose-200/70 text-xs text-slate-700 space-y-2 leading-relaxed">
          <p>
            <strong>Warning:</strong> Deleting your account is completely permanent. Once confirmed:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Any pending orders will be automatically disputed and reviewed by escrow mediation.</li>
            <li>All bookmarked gigs, client reviews, and direct chat archives will be permanently erased.</li>
            <li>Your registered email will be released after a mandatory 30-day security hold.</li>
          </ul>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Account</span>
          </button>
        </div>
      </section>

      {/* Confirmation Dialog Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-100">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline text-base font-bold text-slate-900">
                    Are you absolutely sure?
                  </h4>
                  <p className="font-sans text-xs text-rose-600 font-semibold">
                    This action cannot be undone.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmDelete} className="space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                To confirm permanent deletion of your client account, please type{" "}
                <strong className="text-rose-600 font-mono">DELETE</strong> in the field below:
              </p>

              <div>
                <input
                  type="text"
                  value={confirmInput}
                  onChange={(e) => setConfirmInput(e.target.value)}
                  placeholder="Type DELETE to confirm"
                  className="w-full rounded-2xl border border-rose-300 p-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-500/10 font-mono font-bold"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={confirmInput !== "DELETE" || isDeleting}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-xs transition disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  {isDeleting ? "Deleting Account..." : "Permanently Delete My Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
