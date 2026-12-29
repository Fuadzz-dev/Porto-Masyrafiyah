/* ==========================================================================
   site.js — konfigurasi terpusat (ubah di sini, jangan di index.html)
   ========================================================================== */
window.SITE_CONFIG = {
  name: "Masyrafiyahh",

  /* URL profil media sosial. Kosongkan ("") bila belum ada:
     tautan akan dirender sebagai teks biasa (tanpa <a> mati). */
  social: {
    x: "",
    instagram: "",
    linkedin: "",
    github: ""
  },

  /* Endpoint formulir kontak.
     - "/api/kontak" memakai stub bawaan server.mjs (validasi + balas 200, TIDAK mengirim email).
     - Untuk produksi isi dengan URL layanan (mis. https://formspree.io/f/xxxx) atau API sendiri. */
  formEndpoint: "",

  /* Halaman kebijakan */
  policies: {
    privacy: "./kebijakan-privasi.html",
    cookies: "./kebijakan-cookie.html"
  }
};
