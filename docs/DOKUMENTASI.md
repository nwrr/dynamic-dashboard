---
layout: doc
---

# Sistem Dokumentasi

Informasi tentang sistem dokumentasi Dynamic Dashboard menggunakan VitePress.

## 🚀 Mengapa VitePress?

### Keunggulan
- ✅ **Zero Custom Code** - Tidak perlu maintain HTML/CSS/JS custom
- ✅ **Built-in Search** - Pencarian otomatis dengan Ctrl+K
- ✅ **Auto Navigation** - Sidebar generate otomatis dari markdown
- ✅ **Dark Mode** - Support tema gelap built-in
- ✅ **Hot Reload** - Preview instant saat development
- ✅ **Production Ready** - Digunakan oleh Vue.js, Vite, dll

## 📁 Struktur

```
docs/
├── .vitepress/
│   └── config.mts        # Konfigurasi VitePress
├── index.md              # Home page
├── PANDUAN.md            # Panduan lengkap
├── API.md                # Referensi API
├── LAYOUT.md             # Sistem layout
├── WIDGETS.md            # Referensi widget
├── FITUR.md              # Daftar fitur
├── RESIZE.md             # Panduan resize
├── DEMO.md               # Walkthrough demo
├── KUSTOMISASI.md        # Panduan kustomisasi
├── DOKUMENTASI.md        # File ini
└── CHANGELOG.md          # Riwayat perubahan
```

## 🎯 Menambah Halaman Baru

### 1. Buat File Markdown

```bash
touch docs/HALAMAN_BARU.md
```

### 2. Tulis Konten

```markdown
---
layout: doc
---

# Judul Halaman

Konten di sini...
```

### 3. Update Config (Opsional)

```typescript
// docs/.vitepress/config.mts
sidebar: [
  {
    text: 'Bagian',
    items: [
      { text: 'Halaman Baru', link: '/HALAMAN_BARU' }
    ]
  }
]
```

**Selesai!** Halaman otomatis tersedia.

## 💻 Perintah

```bash
# Development dengan hot reload
npm run docs:dev

# Build untuk production
npm run docs:build

# Preview build
npm run docs:preview
```

## 🎨 Fitur

### Pencarian
- Tekan **Ctrl+K** (Cmd+K di Mac)
- Search fuzzy matching
- Navigasi keyboard
- Context preview

### Navigation
- Sidebar otomatis
- Table of contents
- Breadcrumbs
- Prev/Next links

### Theme
- Dark/Light mode
- Smooth transitions
- System preference aware

## 📚 Resources

- [VitePress Docs](https://vitepress.dev/)
- [Markdown Guide](https://www.markdownguide.org/)

---

**Powered by**: VitePress  
**Versi**: 1.2.0
