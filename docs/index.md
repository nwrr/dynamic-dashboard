---
layout: home

hero:
  name: "Dynamic Dashboard"
  text: "Dashboard Fleksibel & Dapat Disesuaikan"
  tagline: Buat dashboard yang indah dan interaktif dengan drag-and-drop widgets, komponen yang dapat di-resize, dan opsi layout yang powerful
  actions:
    - theme: brand
      text: Mulai
      link: /PANDUAN
    - theme: alt
      text: Lihat Demo
      link: /DEMO
    - theme: alt
      text: Referensi API
      link: /API

features:
  - icon: 🎨
    title: Drag & Drop
    details: Interface drag-and-drop yang intuitif untuk mengatur widget. Pindahkan komponen dengan bebas dengan feedback visual dan animasi yang smooth.

  - icon: 📏
    title: Widget yang Dapat Di-resize
    details: Kustomisasi dimensi widget dengan presisi. Atur lebar dan tinggi custom untuk setiap komponen sesuai kebutuhan layout Anda.

  - icon: 📱
    title: Layout Responsif
    details: Pilih antara layout Grid dan Flex. Otomatis menyesuaikan dengan berbagai ukuran layar untuk pengalaman viewing yang optimal.

  - icon: 📊
    title: Library Widget Lengkap
    details: Multiple tipe widget termasuk charts, stats, tables, dan lainnya. Mudah untuk di-extend dengan widget custom.

  - icon: 💾
    title: Simpan & Restore
    details: Persist konfigurasi dashboard Anda ke backend. Simpan layout, posisi widget, dan pengaturan dengan satu klik.

  - icon: 🎯
    title: Support TypeScript
    details: Fully typed dengan TypeScript untuk pengalaman development yang lebih baik. Autocomplete dan type safety out of the box.

  - icon: 🌓
    title: Dark Mode
    details: Support dark mode yang indah dengan transisi tema yang smooth. Menghormati preferensi sistem secara otomatis.

  - icon: 🚀
    title: Performa Tinggi
    details: Dibuat dengan React, Vite, dan tools modern. Dioptimalkan untuk kecepatan dengan rendering yang efisien dan ukuran bundle minimal.

  - icon: 🔧
    title: Sangat Extensible
    details: Mudah untuk dikustomisasi dan di-extend. Tambahkan widget custom, tema, dan integrasikan dengan backend API Anda sendiri.
---

## Contoh Cepat

```typescript
import { DashboardPage } from './components/DashboardPage'

function App() {
  return <DashboardPage />
}
```

## Instalasi

```bash
# Clone repository
git clone https://github.com/yourusername/dynamic-dashboard.git

# Install dependencies
cd dynamic-dashboard
npm install

# Start development server
npm run dev
```

## Yang Termasuk

- **Tech Stack Modern**: React 18, TypeScript, Vite, TailwindCSS
- **Komponen UI**: Shadcn UI dengan Radix primitives
- **Drag & Drop**: DnD Kit untuk interaksi yang smooth
- **Charts**: Recharts untuk visualisasi data yang indah
- **Icons**: Lucide React icon library
- **State Management**: React hooks dan context
- **Integrasi API**: Axios untuk komunikasi backend

## Panduan Populer

- [**Panduan Lengkap**](/PANDUAN) - Semua yang perlu Anda ketahui
- [**Sistem Layout**](/LAYOUT) - Layout Grid vs Flex
- [**Tipe Widget**](/WIDGETS) - Semua widget yang tersedia
- [**Integrasi API**](/API) - Setup dan penggunaan backend
- [**Kustomisasi**](/KUSTOMISASI) - Customize dan extend functionality

## Komunitas & Support

- 📖 [Baca Dokumentasi](/PANDUAN)
- 🐛 [Laporkan Issues](https://github.com/yourusername/dynamic-dashboard/issues)
- 💬 [Diskusi](https://github.com/yourusername/dynamic-dashboard/discussions)
- ⭐ [Star di GitHub](https://github.com/yourusername/dynamic-dashboard)

---

<div style="text-align: center; margin-top: 2rem; color: var(--vp-c-text-2);">
  Dibuat dengan ❤️ menggunakan VitePress
</div>