# Dynamic Dashboard

> Dashboard modern dan fleksibel dengan drag & drop, multiple layouts, dan integrasi API real-time

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

## ✨ Fitur Utama

- 🎨 **Dual Layout Mode** - Grid (1-3 kolom) dan Flex (full-width)
- 🎯 **Drag & Drop** - Reorganisasi widget dengan drag di semua arah
- 📐 **Resizable Widgets** - Custom width dan height untuk setiap widget
- 💾 **Integrasi API** - Simpan/load konfigurasi dengan Axios
- 🔔 **Toast Notifications** - Feedback visual untuk semua aksi
- 📱 **Fully Responsive** - Optimal untuk mobile, tablet, dan desktop
- 🎭 **7 Tipe Widget** - Charts, Tables, Forms, Buttons, Dialogs, Text, Stats
- 🌙 **Dark Mode** - Support tema gelap built-in
- 🔒 **TypeScript** - Full type safety

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev
# → Buka http://localhost:5173

# 3. (Opsional) Jalankan backend API
node backend-example.js
# → API berjalan di http://localhost:3000
```

## 📖 Dokumentasi Lengkap

Dokumentasi lengkap tersedia dengan interface web modern menggunakan VitePress:

```bash
# Buka dokumentasi dengan hot reload
npm run docs:dev
# → Akses di http://localhost:5173
```

**Fitur Dokumentasi:**
- ✅ Pencarian built-in (Ctrl/Cmd + K)
- ✅ Navigasi otomatis
- ✅ Dark mode
- ✅ Syntax highlighting
- ✅ Mobile responsive

### Dokumentasi Cepat

Semua dokumentasi dalam Bahasa Indonesia tersedia di folder `docs/`:

- **[PANDUAN.md](docs/PANDUAN.md)** - Panduan lengkap penggunaan
- **[API.md](docs/API.md)** - Integrasi backend API
- **[LAYOUT.md](docs/LAYOUT.md)** - Sistem layout & drag-drop
- **[WIDGETS.md](docs/WIDGETS.md)** - Semua tipe widget
- **[FITUR.md](docs/FITUR.md)** - Daftar fitur lengkap

## 🎯 Penggunaan Dasar

### Pertama Kali Menggunakan

1. **Buka aplikasi** → Navigasi ke halaman "Dashboard"
2. **Pilih layout** → Klik tombol `[Grid]` atau `[Flex]`
3. **Tambah widget** → Klik `+ Tambah Widget` → Pilih tipe
4. **Resize widget** → Hover widget → Klik icon ⤢ → Set ukuran
5. **Atur ulang widget** → Hover → Drag handle ⋮⋮
6. **Simpan perubahan** → Klik tombol `Simpan Dashboard`

## 📦 Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **UI Components:** Shadcn UI, Radix UI
- **Styling:** Tailwind CSS
- **Drag & Drop:** DnD Kit
- **Charts:** Recharts
- **HTTP Client:** Axios

## 🔧 Perintah NPM

```bash
# Aplikasi utama
npm run dev          # Development server
npm run build        # Build production
npm run preview      # Preview production build

# Dokumentasi
npm run docs:dev     # Dokumentasi dengan hot reload
npm run docs:build   # Build dokumentasi statis
npm run docs:preview # Preview dokumentasi yang sudah di-build
```

## 🎨 Tipe Widget

1. **Charts** - Line, Bar, Pie, Area (Recharts)
2. **Tables** - Multi-tab tables dengan data dinamis
3. **Forms** - Text, email, select, checkbox, switch, slider, radio
4. **Buttons** - Multiple variants dan sizes
5. **Dialogs** - Modal popup dengan konten custom
6. **Text** - Rich content dengan variants success/warning/error
7. **Stats** - Metrics cards dengan trends dan icons

## 📁 Struktur Project

```
dynamic-dashboard/
├── src/
│   ├── components/         # Komponen React
│   ├── services/          # API services (Axios)
│   ├── hooks/             # Custom React hooks
│   ├── types/             # TypeScript types
│   └── data/              # Data sampel
├── docs/                  # Dokumentasi lengkap (Bahasa Indonesia)
├── backend-example.js     # Contoh backend Express
└── README.md             # File ini
```

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## 📄 Lisensi

MIT License - Bebas digunakan untuk project Anda!

## 🙏 Credits

Dibuat dengan:
- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn UI](https://ui.shadcn.com/)
- [DnD Kit](https://dndkit.com/)
- [Recharts](https://recharts.org/)
- [VitePress](https://vitepress.dev/) - Dokumentasi

## 📞 Support

- 📖 [Dokumentasi Lengkap](docs/)
- 🐛 [Laporkan Issue](https://github.com/your-repo/issues)
- 💬 [Diskusi](https://github.com/your-repo/discussions)

---

**Versi:** 1.2.0 | **Status:** Production Ready ✅

Dibuat dengan ❤️ menggunakan React + TypeScript