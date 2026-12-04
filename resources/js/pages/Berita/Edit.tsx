
import { Link, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";
import AppLayout from "../../layouts/AppLayout";
import {
    ArrowLeft,
    Save,
    FileText,
    Image,
    User,
    Tag,
    AlignLeft,
    Loader2,
    Link2,
    Eye,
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
}

interface Props {
    berita: Berita;
}

const categories = [
    "Akademik",
    "Kemahasiswaan",
    "Penelitian",
    "Pengabdian",
    "Prestasi",
    "Kegiatan Kampus",
    "Pengumuman",
    "Umum",
];

const inputClass =
    "w-full min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

export default function Edit({ berita }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        judul: berita.judul,
        slug: berita.slug,
        kategori: berita.kategori,
        ringkasan: berita.ringkasan,
        konten: berita.konten,
        gambar: berita.gambar ?? "",
        penulis: berita.penulis,
    });

    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        put(`/berita/${berita.id}`);
    };

    return (
        <AppLayout title="Edit Berita">
            <div className="mx-auto w-full max-w-5xl space-y-6">
                <div>
                    <Link
                        href="/berita"
                        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-700"
                    >
                        <ArrowLeft size={17} />
                        Kembali ke daftar berita
                    </Link>

                    <div className="flex items-start gap-3 sm:gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 sm:size-14 sm:rounded-2xl">
                            <FileText size={25} />
                        </div>
                        <div className="min-w-0">
                            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">
                                Edit Berita
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Perbarui informasi berita Universitas Merah Putih.
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-5 sm:space-y-6">
                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
                            <FileText className="shrink-0 text-blue-700" size={20} />
                            <div>
                                <h2 className="font-bold text-slate-900">Informasi Berita</h2>
                                <p className="text-xs text-slate-500">Perbarui judul dan kategori.</p>
                            </div>
                        </div>

                        <div className="grid gap-5 p-4 sm:p-6 md:grid-cols-2">
                            <div className="md:col-span-2">
                                <label className={labelClass}>Judul Berita *</label>
                                <input
                                    required
                                    value={data.judul}
                                    onChange={(e) => setData("judul", e.target.value)}
                                    className={inputClass}
                                />
                                {errors.judul && <p className="mt-2 text-xs text-red-600">{errors.judul}</p>}
                            </div>

                            <div className="min-w-0">
                                <label className={labelClass}>Slug *</label>
                                <div className="relative">
                                    <Link2 size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        required
                                        value={data.slug}
                                        onChange={(e) => setData("slug", e.target.value)}
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                                {errors.slug && <p className="mt-2 text-xs text-red-600">{errors.slug}</p>}
                            </div>

                            <div className="min-w-0">
                                <label className={labelClass}>Kategori *</label>
                                <div className="relative">
                                    <Tag size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <select
                                        required
                                        value={data.kategori}
                                        onChange={(e) => setData("kategori", e.target.value)}
                                        className={`${inputClass} appearance-none pl-11`}
                                    >
                                        {categories.map((item) => (
                                            <option key={item} value={item}>{item}</option>
                                        ))}
                                    </select>
                                </div>
                                {errors.kategori && <p className="mt-2 text-xs text-red-600">{errors.kategori}</p>}
                            </div>
                        </div>
                    </section>

                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
                            <AlignLeft className="shrink-0 text-blue-700" size={20} />
                            <div>
                                <h2 className="font-bold text-slate-900">Konten Berita</h2>
                                <p className="text-xs text-slate-500">Perbarui ringkasan dan isi berita.</p>
                            </div>
                        </div>

                        <div className="space-y-5 p-4 sm:p-6">
                            <div>
                                <label className={labelClass}>Ringkasan *</label>
                                <textarea
                                    required
                                    rows={4}
                                    value={data.ringkasan}
                                    onChange={(e) => setData("ringkasan", e.target.value)}
                                    className={`${inputClass} resize-y`}
                                />
                                {errors.ringkasan && <p className="mt-2 text-xs text-red-600">{errors.ringkasan}</p>}
                            </div>

                            <div>
                                <label className={labelClass}>Isi Berita *</label>
                                <textarea
                                    required
                                    rows={12}
                                    value={data.konten}
                                    onChange={(e) => setData("konten", e.target.value)}
                                    className={`${inputClass} resize-y leading-7`}
                                />
                                {errors.konten && <p className="mt-2 text-xs text-red-600">{errors.konten}</p>}
                            </div>
                        </div>
                    </section>

                    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center gap-3 border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
                            <Image className="shrink-0 text-blue-700" size={20} />
                            <div>
                                <h2 className="font-bold text-slate-900">Media dan Penulis</h2>
                                <p className="text-xs text-slate-500">Perbarui gambar dan identitas penulis.</p>
                            </div>
                        </div>

                        <div className="space-y-5 p-4 sm:p-6">
                            <div>
                                <label className={labelClass}>URL Gambar</label>
                                <input
                                    type="url"
                                    value={data.gambar}
                                    onChange={(e) => setData("gambar", e.target.value)}
                                    placeholder="https://example.com/gambar.jpg"
                                    className={inputClass}
                                />
                                {errors.gambar && <p className="mt-2 text-xs text-red-600">{errors.gambar}</p>}

                                {data.gambar && (
                                    <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                                        <div className="flex items-center gap-2 border-b bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600">
                                            <Eye size={15} />
                                            Preview gambar
                                        </div>
                                        <img
                                            src={data.gambar}
                                            alt="Preview berita"
                                            className="max-h-72 w-full bg-slate-50 object-contain"
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                            }}
                                            onLoad={(e) => {
                                                e.currentTarget.style.display = "block";
                                            }}
                                        />
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>Penulis *</label>
                                <div className="relative">
                                    <User size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                    <input
                                        required
                                        value={data.penulis}
                                        onChange={(e) => setData("penulis", e.target.value)}
                                        className={`${inputClass} pl-11`}
                                    />
                                </div>
                                {errors.penulis && <p className="mt-2 text-xs text-red-600">{errors.penulis}</p>}
                            </div>
                        </div>
                    </section>

                    <div className="flex flex-col-reverse gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:justify-end sm:p-5">
                        <Link
                            href="/berita"
                            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                        >
                            Batal
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-700 px-7 py-3 text-sm font-bold text-white transition hover:bg-blue-800 disabled:opacity-60"
                        >
                            {processing ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <Save size={18} />
                            )}
                            {processing ? "Memperbarui..." : "Simpan Perubahan"}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
