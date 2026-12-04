import { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";
import { CheckCircle2, XCircle, X } from "lucide-react";

interface FlashData {
    success?: string;
    error?: string;
}

export default function ToastNotification() {
    const page = usePage();
    const flash = page.flash as FlashData;

    const [toast, setToast] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);

    useEffect(() => {
        if (flash?.success) {
            setToast({
                type: "success",
                message: flash.success,
            });
        } else if (flash?.error) {
            setToast({
                type: "error",
                message: flash.error,
            });
        }
    }, [flash]);

    useEffect(() => {
        if (!toast) return;

        const timer = window.setTimeout(() => {
            setToast(null);
        }, 4000);

        return () => window.clearTimeout(timer);
    }, [toast]);

    if (!toast) return null;

    const isSuccess = toast.type === "success";

    return (
        <div className="fixed right-5 top-5 z-[9999] w-[calc(100%-2.5rem)] max-w-sm">
            <div
                role="alert"
                aria-live="assertive"
                className={`flex items-start gap-3 rounded-2xl border bg-white p-4 shadow-2xl ${
                    isSuccess
                        ? "border-emerald-200"
                        : "border-red-200"
                }`}
            >
                <div
                    className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                        isSuccess
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-red-50 text-red-600"
                    }`}
                >
                    {isSuccess ? (
                        <CheckCircle2 size={24} />
                    ) : (
                        <XCircle size={24} />
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <h3
                        className={`text-sm font-bold ${
                            isSuccess
                                ? "text-emerald-700"
                                : "text-red-700"
                        }`}
                    >
                        {isSuccess ? "Berhasil!" : "Gagal!"}
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {toast.message}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setToast(null)}
                    aria-label="Tutup notifikasi"
                    className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                    <X size={18} />
                </button>
            </div>
        </div>
    );
}