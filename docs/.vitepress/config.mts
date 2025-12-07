import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Dynamic Dashboard",
  description:
    "Dashboard yang fleksibel dan dapat disesuaikan dengan drag-and-drop widgets",
  base: "/",
  lang: "id-ID",

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Beranda", link: "/" },
      { text: "Panduan", link: "/PANDUAN" },
      { text: "API", link: "/API" },
    ],

    sidebar: [
      {
        text: "Memulai",
        items: [
          { text: "Pengenalan", link: "/README" },
          { text: "Panduan Lengkap", link: "/PANDUAN" },
          { text: "Panduan Demo", link: "/DEMO" },
        ],
      },
      {
        text: "Fitur",
        items: [
          { text: "Ringkasan Fitur", link: "/FITUR" },
          { text: "Sistem Layout", link: "/LAYOUT" },
          { text: "Resize Widget", link: "/RESIZE" },
          { text: "Tipe Widget", link: "/WIDGETS" },
          { text: "Fitur Terbaru", link: "/FITUR_BARU" },
        ],
      },
      {
        text: "Pengembangan",
        items: [
          { text: "Referensi API", link: "/API" },
          { text: "Kustomisasi", link: "/KUSTOMISASI" },
          { text: "Sistem Dokumentasi", link: "/DOKUMENTASI" },
        ],
      },
      {
        text: "Referensi",
        items: [
          { text: "Changelog", link: "/CHANGELOG" },
          { text: "Perubahan UI/UX", link: "/PERUBAHAN_UI" },
          { text: "Ringkasan Perubahan", link: "/RINGKASAN_PERUBAHAN" },
          { text: "Migrasi VitePress", link: "/VITEPRESS_MIGRATION" },
          { text: "Perbaikan Bug", link: "/FIXES_SUMMARY" },
        ],
      },
    ],

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/yourusername/dynamic-dashboard",
      },
    ],

    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "Cari",
            buttonAriaLabel: "Cari dokumentasi",
          },
          modal: {
            displayDetails: "Tampilkan detail",
            resetButtonTitle: "Reset pencarian",
            backButtonTitle: "Tutup pencarian",
            noResultsText: "Tidak ada hasil untuk",
            footer: {
              selectText: "untuk memilih",
              selectKeyAriaLabel: "enter",
              navigateText: "untuk navigasi",
              navigateUpKeyAriaLabel: "panah atas",
              navigateDownKeyAriaLabel: "panah bawah",
              closeText: "untuk menutup",
              closeKeyAriaLabel: "escape",
            },
          },
        },
      },
    },

    outline: {
      label: "Pada Halaman Ini",
      level: [2, 3],
    },

    docFooter: {
      prev: "Sebelumnya",
      next: "Selanjutnya",
    },

    darkModeSwitchLabel: "Tampilan",
    sidebarMenuLabel: "Menu",
    returnToTopLabel: "Kembali ke atas",
    langMenuLabel: "Ubah bahasa",

    footer: {
      message: "Dibuat dengan VitePress",
      copyright: "Copyright © 2024",
    },
  },

  markdown: {
    lineNumbers: true,
  },
});
