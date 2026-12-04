
import { Link } from "@inertiajs/react";
import AppLayout from "../../layouts/AppLayout";
import {
    ArrowLeft,
    CalendarDays,
    UserRound,
    Pencil,
    Newspaper,
    Clock3,
} from "lucide-react";

interface Berita {
    id: number;
    judul: string;
    slug: string;
    kategori: string;
    ringkasan: string;
    konten: string;
    gambar?: string | null;
    penulis: string;
    created_at: string;
}

interface Props {
    berita: Berita;
}

export default function Show({ berita }: Props) {
    const date = new Date(berita.created_at);

    const tanggal = Number.isNaN(date.getTime())
        ? berita.created_at
        : date.toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
          });

    return (
        <AppLayout title="Detail Berita">
            <div className="mx-auto w-full max-w-5xl space-y-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <Link
                        href="/berita"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-700"
                    >
                        <ArrowLeft size={17} />
                        Kembali ke daftar berita
                    </Link>

                    <Link
                        href={`/berita/${berita.id}/edit`}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amber-600"
                    >
                        <Pencil size={16} />
                        Edit Berita
                    </Link>
                </div>

                <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    {berita.gambar ? (
                        <img
                            src={berita.gambar}
                            alt={berita.judul}
                            className="max-h-[480px] min-h-40 w-full bg-slate-100 object-cover sm:min-h-64"
                        />
                    ) : (
                        <div className="flex h-48 items-center justify-center bg-slate-100 text-slate-400 sm:h-72">
                            <Newspaper size={56} strokeWidth={1} />
                        </div>
                    )}

                    <div className="p-4 sm:p-6 md:p-10">
                        <span className="inline-flex max-w-full rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
                            {berita.kategori}
                        </span>

                        <h1 className="mt-4 break-words text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:mt-6 sm:text-3xl md:text-4xl">
                            {berita.judul}
                        </h1>

                        <div className="mt-5 flex flex-col gap-3 border-b border-slate-100 pb-5 text-sm text-slate-500 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3 sm:pb-6">
                            <span className="inline-flex items-center gap-2">
                                <UserRound size={16} className="shrink-0" />
                                {berita.penulis}
                            </span>

                            <span className="inline-flex items-center gap-2">
                                <CalendarDays size={16} className="shrink-0" />
                                {tanggal}
                            </span>

                            <span className="inline-flex items-center gap-2">
                                <Clock3 size={16} className="shrink-0" />
                                Portal Berita UMP
                            </span>
                        </div>

                        <div className="mt-6 rounded-xl border-l-4 border-blue-600 bg-blue-50/70 p-4 sm:mt-8 sm:p-5">
                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                                Ringkasan Berita
                            </p>
                            <p className="break-words text-sm leading-7 text-slate-700 sm:text-base">
                                {berita.ringkasan}
                            </p>
                        </div>

                        <div className="mt-6 whitespace-pre-line break-words text-sm leading-8 text-slate-700 sm:mt-8 sm:text-base">
                            {berita.konten}
                        </div>

                        <div className="mt-8 border-t border-slate-100 pt-6 sm:mt-12 sm:pt-7">
                            <div className="flex items-center gap-3">
                                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                                    <Newspaper size={22} />
                                </div>

                                <div className="min-w-0">
                                    <p className="font-bold text-slate-900">
                                        Universitas Merah Putih
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Portal Informasi dan Berita Kampus
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </AppLayout>
    );
}
