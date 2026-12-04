# UMP News Management System

Aplikasi manajemen berita berbasis web untuk mengelola publikasi informasi Universitas Merah Putih.

Dibangun menggunakan Laravel Rust, React, TypeScript, Inertia.js, dan Tailwind CSS dengan desain responsif untuk desktop, tablet, dan perangkat mobile.

## Fitur Utama

### Dashboard
- Ringkasan statistik.
- Informasi aktivitas dan data pengguna.
- Tampilan dashboard responsif.

### Manajemen Berita (CRUD)
- Menampilkan daftar berita.
- Menambahkan berita baru.
- Mengedit informasi berita.
- Melihat detail berita.
- Menghapus berita dengan modal konfirmasi.
- Pencarian berita berdasarkan judul, penulis, dan kategori.
- Filter berita berdasarkan kategori.
- Preview gambar berita.
- Informasi penulis dan tanggal publikasi.

### Antarmuka
- Responsive sidebar dengan hamburger menu.
- Responsive header dan breadcrumb.
- Tampilan tabel desktop.
- Tampilan card untuk perangkat mobile.
- Form input responsif.
- Modal konfirmasi hapus.
- Loading indicator dan notifikasi.

## Teknologi

| Teknologi | Kegunaan |
|---|---|
| Laravel Rust | Backend aplikasi |
| Rust | Bahasa pemrograman backend |
| React | Frontend |
| TypeScript | Type safety |
| Inertia.js | Integrasi backend dan frontend |
| Tailwind CSS | Styling dan responsive layout |
| Lucide React | Icon |
| MySQL | Database |

## Persyaratan Sistem

Pastikan perangkat sudah memiliki:

- Rust dan Cargo.
- Node.js dan npm.
- MySQL atau MariaDB.
- Git.
- Browser modern.

## Instalasi

### 1. Clone Repository

```bash
git clone <repository-url>
cd <nama-project>
```

### 2. Install Dependency Rust

```bash
cargo build
```

### 3. Install Dependency Frontend

```bash
npm install
```

### 4. Konfigurasi Database

Buat database MySQL, misalnya:

```sql
CREATE DATABASE ump_news;
```

Sesuaikan konfigurasi koneksi database dengan mekanisme konfigurasi yang digunakan project.

Contoh konfigurasi:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ump_news
DB_USERNAME=root
DB_PASSWORD=
```

> Nama variabel environment harus disesuaikan dengan konfigurasi database yang digunakan oleh aplikasi.

### 5. Jalankan Migrasi

Jalankan perintah migrasi sesuai sistem migrasi yang digunakan project.

### 6. Jalankan Backend

```bash
cargo run
```

### 7. Jalankan Frontend

Buka terminal baru:

```bash
npm run dev
```

Buka alamat aplikasi yang ditampilkan oleh server backend.

## Struktur Folder

Contoh struktur folder frontend:

```text
resources/
└── js/
    ├── components/
    │   ├── ui/
    │   └── ToastNotification.tsx
    │
    ├── hooks/
    │   ├── useCan.ts
    │   └── usePageNavigation.ts
    │
    ├── layouts/
    │   └── AppLayout.tsx
    │
    ├── pages/
    │   ├── Dashboard.tsx
    │   └── Berita/
    │       ├── Index.tsx
    │       ├── Create.tsx
    │       ├── Edit.tsx
    │       └── Show.tsx
    │
    └── lib/
        └── utils.ts
```

Struktur backend mengikuti pembagian module, model, controller, route, dan konfigurasi yang digunakan project.

## CRUD Berita

### Daftar Berita

```text
GET /berita
```

Menampilkan daftar berita, statistik, pencarian, dan filter kategori.

### Tambah Berita

```text
GET  /berita/create
POST /berita
```

### Detail Berita

```text
GET /berita/{id}
```

### Edit Berita

```text
GET /berita/{id}/edit
PUT /berita/{id}
```

### Hapus Berita

```text
DELETE /berita/{id}
```

Pastikan route backend menggunakan endpoint yang sesuai dengan frontend.

## Struktur Data Berita

Contoh field berita yang digunakan frontend:

| Field | Tipe Data | Keterangan |
|---|---|---|
| id | Integer | ID berita |
| judul | String | Judul berita |
| slug | String | URL berita |
| kategori | String | Kategori berita |
| ringkasan | Text | Ringkasan berita |
| konten | Text | Isi berita |
| gambar | String / Nullable | URL gambar |
| penulis | String | Nama penulis |
| created_at | DateTime | Tanggal dibuat |

## Kategori Berita

Kategori yang tersedia pada form:

- Akademik
- Kemahasiswaan
- Penelitian
- Pengabdian
- Prestasi
- Kegiatan Kampus
- Pengumuman
- Umum

## Responsive Design

Aplikasi dirancang dengan pendekatan mobile-first.

| Perangkat | Tampilan |
|---|---|
| Mobile (320px–639px) | Sidebar hamburger dan daftar berita berbentuk card |
| Tablet (640px–1023px) | Grid menyesuaikan lebar layar |
| Desktop (1024px ke atas) | Sidebar permanen dan tabel berita |

## Perintah Development

Menjalankan backend:

```bash
cargo run
```

Menjalankan frontend:

```bash
npm run dev
```

Build frontend:

```bash
npm run build
```

Memeriksa kode Rust:

```bash
cargo check
```

Format kode Rust:

```bash
cargo fmt
```

## Kontribusi

Kontribusi pengembangan aplikasi dapat dilakukan melalui:

1. Fork repository.
2. Buat branch fitur baru.
3. Implementasikan perubahan.
4. Lakukan pengujian.
5. Buat Pull Request.

## Lisensi

Project ini dikembangkan untuk kebutuhan pengelolaan informasi dan publikasi berita Universitas Merah Putih.

---

**UMP News Management System**

*Modern · Responsive · Efficient*
