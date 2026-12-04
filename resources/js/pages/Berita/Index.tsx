
import { Link, router } from "@inertiajs/react";
import { useMemo, useState } from "react";
import AppLayout from "../../layouts/AppLayout";
import {
    Plus,
    Search,
    Newspaper,
    Tags,
    FileSearch,
    Eye,
    Pencil,
    Trash2,
    CalendarDays,
    UserRound,
    Image as ImageIcon,
    Filter,
    X,
    Loader2,
    ChevronRight,
    AlertTriangle,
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
    berita: Berita[];
}

function formatDate(value: string) {
    if (!value) return "-";
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

export default function Index({ berita = [] }: Props) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("Semua");
    const [deleteModal, setDeleteModal] = useState<Berita | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const categories = useMemo(
        () => [
            "Semua",
            ...new Set(berita.map((item) => item.kategori).filter(Boolean)),
        ],
        [berita],
    );

    const filtered = useMemo(() => {
        const keyword = search.trim().toLowerCase();

        return berita.filter((item) => {
            const content =
                `${item.judul} ${item.penulis} ${item.kategori} ${item.ringkasan}`.toLowerCase();

            return (
                (!keyword || content.includes(keyword)) &&
                (category === "Semua" || item.kategori === category)
            );
        });
    }, [berita, search, category]);

    const removeBerita = () => {
        if (!deleteModal || deletingId !== null) return;

        const id = deleteModal.id;
        setDeletingId(id);

        router.delete(`/berita/${id}`, {
            preserveScroll: true,
            onSuccess: () => setDeleteModal(null),
            onFinish: () => setDeletingId(null),
        });
    };

    const stats = [
        {
            label: "Total Berita",
            value: berita.length,
            icon: Newspaper,
            color: "bg-blue-50 text-blue-700",
            description: "Seluruh berita terdaftar",
        },
        {
            label: "Kategori",
            value: categories.length - 1,
            icon: Tags,
            color: "bg-violet-50 text-violet-700",
            description: "Kategori berita tersedia",
        },
        {
            label: "Hasil Pencarian",
            value: filtered.length,
            icon: FileSearch,
            color: "bg-emerald-50 text-emerald-700",
            description: "Berita sesuai filter",
        },
    ];

    const resetFilters = () => {
        setSearch("");
        setCategory("Semua");
    };

    const ActionButtons = ({ item }: { item: Berita }) => (
        <div className="flex shrink-0 items-center gap-1.5">
            <Link
                href={`/berita/${item.id}`}
                title="Lihat detail"
                aria-label={`Detail ${item.judul}`}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
            >
                <Eye size={17} />
            </Link>

            <Link
                href={`/berita/${item.id}/edit`}
                title="Edit berita"
                aria-label={`Edit ${item.judul}`}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-700"
            >
                <Pencil size={17} />
            </Link>

            <button
                type="button"
                disabled={deletingId !== null}
                onClick={() => setDeleteModal(item)}
                title="Hapus berita"
                aria-label={`Hapus ${item.judul}`}
                className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {deletingId === item.id ? (
                    <Loader2 size={17} className="animate-spin" />
                ) : (
                    <Trash2 size={17} />
                )}
            </button>
        </div>
    );

    return (
        <AppLayout title="Dashboard Berita">
            <div className="min-w-0 space-y-6 sm:space-y-7">
                {/* HEADING */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="min-w-0">
                        <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-blue-700">
                            <Newspaper size={15} />
                            SISTEM INFORMASI BERITA
                        </div>

                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                            Manajemen Berita
                        </h1>

                        <p className="mt-2 text-sm leading-relaxed text-slate-500">
                            Kelola, pantau, dan perbarui informasi Universitas Merah Putih.
                        </p>
                    </div>

                    <Link
                        href="/berita/create"
                        className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-800 sm:w-auto"
                    >
                        <Plus size={19} />
                        Tambah Berita
                    </Link>
                </div>

                {/* STATISTICS */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-slate-500">
                                            {stat.label}
                                        </p>
                                        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                                            {stat.value.toLocaleString("id-ID")}
                                        </h2>
                                    </div>

                                    <div className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${stat.color}`}>
                                        <Icon size={22} />
                                    </div>
                                </div>

                                <p className="mt-3 text-xs text-slate-400">
                                    {stat.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* LIST */}
                <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-100 p-4 sm:p-5 md:px-6">
                        <div className="mb-4">
                            <h2 className="font-bold text-slate-900">Daftar Berita</h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Kelola seluruh publikasi berita kampus.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_200px]">
                            <div className="relative min-w-0">
                                <Search
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Cari judul, penulis, kategori..."
                                    aria-label="Cari berita"
                                    className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-10 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />

                                {search && (
                                    <button
                                        type="button"
                                        onClick={() => setSearch("")}
                                        aria-label="Hapus pencarian"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                    >
                                        <X size={16} />
                                    </button>
                                )}
                            </div>

                            <div className="relative min-w-0">
                                <Filter
                                    size={17}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    aria-label="Filter kategori"
                                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-9 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                >
                                    {categories.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* MOBILE CARDS */}
                    <div className="grid gap-3 p-3 sm:hidden">
                        {filtered.map((item) => (
                            <article
                                key={item.id}
                                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                            >
                                <div className="flex gap-3 p-3">
                                    {item.gambar ? (
                                        <img
                                            src={item.gambar}
                                            alt={item.judul}
                                            loading="lazy"
                                            className="size-20 shrink-0 rounded-lg border border-slate-100 object-cover"
                                        />
                                    ) : (
                                        <div className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                                            <ImageIcon size={25} />
                                        </div>
                                    )}

                                    <div className="min-w-0 flex-1">
                                        <span className="inline-flex max-w-full rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">
                                            <span className="truncate">{item.kategori}</span>
                                        </span>

                                        <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-5 text-slate-800">
                                            {item.judul}
                                        </h3>

                                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-400">
                                            {item.ringkasan}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-3 py-3">
                                    <div className="min-w-0 space-y-1">
                                        <p className="flex items-center gap-1.5 truncate text-xs text-slate-500">
                                            <UserRound size={13} />
                                            <span className="truncate">{item.penulis}</span>
                                        </p>
                                        <p className="flex items-center gap-1.5 text-xs text-slate-400">
                                            <CalendarDays size={13} />
                                            {formatDate(item.created_at)}
                                        </p>
                                    </div>

                                    <ActionButtons item={item} />
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* DESKTOP TABLE */}
                    <div className="hidden overflow-x-auto sm:block">
                        <table className="w-full min-w-[780px] text-left">
                            <thead className="bg-slate-50">
                                <tr className="border-b border-slate-100">
                                    {[
                                        "Informasi Berita",
                                        "Kategori",
                                        "Penulis",
                                        "Tanggal",
                                        "Aksi",
                                    ].map((label) => (
                                        <th
                                            key={label}
                                            className={`whitespace-nowrap px-4 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 md:px-5 ${label === "Aksi" ? "text-right" : ""}`}
                                        >
                                            {label}
                                        </th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {filtered.map((item) => (
                                    <tr key={item.id} className="transition hover:bg-slate-50/80">
                                        <td className="px-4 py-4 md:px-5">
                                            <div className="flex min-w-0 items-center gap-3">
                                                {item.gambar ? (
                                                    <img
                                                        src={item.gambar}
                                                        alt={item.judul}
                                                        loading="lazy"
                                                        className="size-14 shrink-0 rounded-lg border border-slate-100 object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                                                        <ImageIcon size={22} />
                                                    </div>
                                                )}

                                                <div className="max-w-sm min-w-0">
                                                    <p className="line-clamp-2 text-sm font-bold leading-5 text-slate-800">
                                                        {item.judul}
                                                    </p>
                                                    <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                                                        {item.ringkasan}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-4 py-4 md:px-5">
                                            <span className="inline-flex max-w-36 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                                                <span className="truncate">{item.kategori}</span>
                                            </span>
                                        </td>

                                        <td className="px-4 py-4 md:px-5">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <UserRound size={15} className="shrink-0 text-slate-400" />
                                                <span className="max-w-32 truncate">{item.penulis}</span>
                                            </div>
                                        </td>

                                        <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-500 md:px-5">
                                            <div className="flex items-center gap-2">
                                                <CalendarDays size={15} className="shrink-0 text-slate-400" />
                                                {formatDate(item.created_at)}
                                            </div>
                                        </td>

                                        <td className="px-4 py-4 md:px-5">
                                            <div className="flex justify-end">
                                                <ActionButtons item={item} />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* EMPTY STATE */}
                    {filtered.length === 0 && (
                        <div className="px-4 py-14 text-center sm:py-20">
                            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 sm:size-16">
                                <FileSearch size={28} />
                            </div>

                            <h3 className="mt-4 font-bold text-slate-800">
                                Berita tidak ditemukan
                            </h3>
                            <p className="mt-2 text-sm text-slate-500">
                                Coba gunakan kata kunci atau kategori lain.
                            </p>

                            {(search || category !== "Semua") && (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="mt-4 text-sm font-bold text-blue-700 hover:underline"
                                >
                                    Reset filter
                                </button>
                            )}
                        </div>
                    )}

                    {/* FOOTER */}
                    <div className="flex flex-col justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
                        <p>
                            Menampilkan{" "}
                            <strong className="text-slate-800">{filtered.length}</strong>
                            {" "}dari{" "}
                            <strong className="text-slate-800">{berita.length}</strong>
                            {" "}berita
                        </p>

                        <p className="inline-flex items-center gap-1">
                            Data Manajemen Berita UMP
                            <ChevronRight size={14} />
                        </p>
                    </div>
                </section>
            </div>

            {/* DELETE MODAL */}
            {deleteModal && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
                    onMouseDown={(e) => {
                        if (
                            e.target === e.currentTarget &&
                            deletingId === null
                        ) {
                            setDeleteModal(null);
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-modal-title"
                        className="my-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl shadow-slate-950/20 sm:rounded-3xl"
                    >
                        <div className="relative px-5 pb-5 pt-6 sm:px-7 sm:pt-7">
                            <button
                                type="button"
                                onClick={() => setDeleteModal(null)}
                                disabled={deletingId !== null}
                                aria-label="Tutup modal"
                                className="absolute right-4 top-4 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50 sm:right-5 sm:top-5"
                            >
                                <X size={19} />
                            </button>

                            <div className="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-4 ring-red-50/50 sm:size-14 sm:rounded-2xl">
                                <AlertTriangle size={26} />
                            </div>

                            <h2
                                id="delete-modal-title"
                                className="mt-5 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl"
                            >
                                Hapus Berita?
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Apakah Anda yakin ingin menghapus berita ini?
                                Tindakan ini tidak dapat dibatalkan.
                            </p>
                        </div>

                        <div className="mx-5 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:mx-7 sm:rounded-2xl sm:p-4">
                            <div className="flex min-w-0 items-start gap-3">
                                {deleteModal.gambar ? (
                                    <img
                                        src={deleteModal.gambar}
                                        alt={deleteModal.judul}
                                        className="size-14 shrink-0 rounded-lg border border-slate-200 object-cover sm:size-16"
                                    />
                                ) : (
                                    <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-400 sm:size-16">
                                        <ImageIcon size={24} />
                                    </div>
                                )}

                                <div className="min-w-0 flex-1">
                                    <h3 className="line-clamp-2 text-sm font-bold leading-5 text-slate-800">
                                        {deleteModal.judul}
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {deleteModal.kategori}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        ID Berita: #{deleteModal.id}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mx-5 mt-4 flex gap-3 rounded-xl border border-amber-100 bg-amber-50 p-3 sm:mx-7 sm:p-3.5">
                            <AlertTriangle size={17} className="mt-0.5 shrink-0 text-amber-600" />
                            <p className="text-xs leading-5 text-amber-800">
                                Data berita yang dihapus tidak dapat dipulihkan.
                                Pastikan Anda telah memilih berita yang benar.
                            </p>
                        </div>

                        <div className="mt-5 flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:justify-end sm:px-7 sm:py-5">
                            <button
                                type="button"
                                disabled={deletingId !== null}
                                onClick={() => setDeleteModal(null)}
                                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                            >
                                Batal
                            </button>

                            <button
                                type="button"
                                disabled={deletingId !== null}
                                onClick={removeBerita}
                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                {deletingId === deleteModal.id ? (
                                    <>
                                        <Loader2 size={17} className="animate-spin" />
                                        Menghapus...
                                    </>
                                ) : (
                                    <>
                                        <Trash2 size={17} />
                                        Ya, Hapus Berita
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
