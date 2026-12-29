# website.md — Panduan Membangun Website dari Desain “Portofolio Masyrafiyah”

> **Cara pakai dokumen ini**
> 1. Baca [§0 Ringkasan cepat](#0-ringkasan-cepat) dan [§1 Sumber desain & kondisi proyek](#1-sumber-desain--kondisi-proyek) supaya tahu bahan yang sudah ada.
> 2. Salin token di [§2.7](#27-salinan-token-css-siap-pakai) ke CSS proyek, pasang font di [§2.5](#25-tipografi).
> 3. Ekspor aset dengan FigCraft ([§3.1](#31-gambar--foto), [§3.3](#33-ekspor-ikon-svg-dari-figcraft)), beri nama kanonis sesuai tabel.
> 4. Bangun 7 bagian halaman mengikuti [§4](#4-struktur--spesifikasi-layout-per-bagian); semua teks ada di [§5](#5-inventaris-copy-lengkap).
> 5. Ikuti [§10 Checklist implementasi](#10-checklist-implementasi) lalu verifikasi hasil dengan `compare_design` ([§9.3](#93-verifikasi-hasil-build-dengan-compare_design)).
>
> Semua angka di dokumen ini **diukur langsung** dari file `desain-portofolio.figcraft` (bukan perkiraan), kecuali bagian yang ditandai **“Rekomendasi”** — itu keputusan tambahan karena tidak ada di desain. Koordinat ditulis relatif terhadap section-nya (`x,y` dari kiri-atas section) kecuali disebut lain.

---

## 0. Ringkasan cepat

| Hal | Nilai |
|---|---|
| Sumber desain | `desain-portofolio.figcraft` — dokumen `desain-portofolio`, halaman `Portofolio` |
| Jenis situs | Satu halaman (one-page) portofolio pribadi + formulir kontak |
| Frame desain | **Desktop** `#1942` 1440×3972 · **Mobile** `#3684` 390×4830 |
| Bahasa konten | Indonesia (`<html lang="id">`) |
| Font | **Sentient** Light 300 / Light Italic 300 / Regular 400 (display, judul, nama) · **Hanken Grotesk** Regular 400 (UI & teks isi) |
| Palet inti | Kertas krem `#F6EFE3`, kartu `#FCF9F3`, tinta `#1F130B`, aksen biru `#2C5FA8`, pita warna 10 hue, pita gelap `#2A1A33` |
| Gaya visual | Editorial-craft: kartu “kertas kapas” bertepi tipis + bayangan halus, pita warna di tepi section/kartu, garis ombak tulisan tangan, stiker bulat, washi tape, latar “air” gradien radial |
| Urutan bagian | Navbar · Hero · Keahlian · Sedang dibangun (Proyek) · Pendidikan · Kontak · Footer |
| Grid | Desktop: konten 1200 px di tengah, margin 120 px · Mobile: konten 342 px, margin 24 px |
| Status desain | 2 frame statis, tanpa komponen, tanpa auto-layout, tanpa tautan prototipe; 1 gambar dipakai (`2020f849…jpg`, 1024×1280), 2 gambar lain tidak dipakai |
| Aset publik yang sudah ada | `public/foto/hero.jpg` (2268×4032, **tidak dipakai di desain**) dan `public/og-image.png` (1440×760, untuk meta OG/Twitter) |

**Rekomendasi stack:** desain ini murni HTML semantik + CSS (custom properties) + sedikit JavaScript vanilla; tidak ada state kompleks, jadi tidak wajib framework. Kalau ingin framework, Next.js (App Router) atau Astro + satu komponen `ContactForm` sudah lebih dari cukup.

---

## 1. Sumber desain & kondisi proyek

### 1.1 Isi file desain

`desain-portofolio.figcraft` adalah arsip zip (format `figcraft` v1) berisi `document.json` + folder `images/`.

| Item | Keterangan |
|---|---|
| Halaman | `Portofolio` (id `1`), latar kanvas `#1E1E1E` |
| Frame 1 | **Desktop** `#1942` — 1440×3972 di (0,0) |
| Frame 2 | **Mobile** `#3684` — 390×4830 di (1560,0) |
| Flow | `Portofolio Desktop` → frame 1942 · `Portofolio Mobile` → frame 3684 |
| Layer | Semua berupa frame/rectangle/ellipse/text/vector biasa. **0 komponen, 0 instance, 0 auto-layout** — semua posisi absolut |
| Prototipe | Tidak ada interaksi/tautan antar-layer di file |
| Rotation | 10 node berotasi kecil: frame Hero desktop −0.14°, washi tape 1 +4°/+5°, washi tape 2 −4°/−5°, ikon kopi hero −0.27° |
| Yang tidak diatur desain | Perilaku responsif (lebar di antara 390–1440 px), state hover/focus/error, isi halaman kebijakan, URL sosial & endpoint form |

### 1.2 Gambar di dalam file desain vs aset publik yang sudah ada

| Berkas | Ukuran | Dipakai di frame? | Catatan |
|---|---|---|---|
| `images/2020f8490fadc544…` (jpg) | 1024×1280 (4:5) | ✅ Ya — foto potret di Hero desktop & mobile | Diekspor FigCraft sebagai `2020f8490fadc544.jpg` (layer `#1965` + `#3707`) |
| `images/846657bf202cacb5…` (jpg) | 2268×4032 (9:16) | ❌ Tidak | Isinya sama dengan `public/foto/hero.jpg` yang sudah ada di proyek |
| `images/1a03c7b0a272e211…` (jpg) | 1024×1280 | ❌ Tidak | Tidak direferensikan layer mana pun |
| `public/foto/hero.jpg` | 2268×4032 | — | **Belum dipakai** di posisi mana pun; kandidat foto hero alternatif / gambar OG / foto About |
| `public/og-image.png` | 1440×760 | — | Tidak ada di desain; pakai untuk `og:image` / `twitter:image` |

> **Keputusan aset potret (Rekomendasi):** pakai hasil ekspor `2020f8490fadc544.jpg` → simpan sebagai `public/foto/masyrafiyah.jpg` agar Hero identik dengan desain (rasio 4:5). Jangan ganti dengan `hero.jpg` (9:16) karena crop-nya akan berbeda dari desain.

---

## 2. Design token

Sumber: variabel FigCraft (86 token: 68 warna, 6 spasi, 2 radius, 7 ukuran huruf, 3 tracking). Token yang tidak dipakai di frame mana pun ditandai *(cadangan)* — tetap disalin kalau ingin 1:1 dengan file desain.

### 2.1 Warna inti

| Token | Nilai | Deskripsi & pemakaian di desain |
|---|---|---|
| `ink` | `#1F130B` | Tinta umber gelap. Judul, nama, teks utama, wordmark |
| `ink-2` | `#46382E` | Teks isi, tautan navigasi, deskripsi, teks tautan |
| `accent` | `#2C5FA8` | Biru cornflower. Isi tombol primer, garis fokus, underline default (sama dengan `hue-blue`) |
| `paper` | `#F6EFE3` | Kertas krem. Latar halaman, Navbar, Hero, Proyek, Footer |
| `card` | `#FCF9F3` | Kertas kapas. Isi kartu, lingkaran ikon kontak, isi dalam ikon duotone, cincin stiker |
| `card-edge` | `#E1D6C9` | Garis tepi kartu 1 px, bingkai tipis dalam kartu formulir |
| `muted` | `#6E6259` | Caption, label sekunder, placeholder, penghitung, catatan kaki |
| `rule` | `#D6CBBD` | Garis rambut di atas kertas: bawah navbar, garis kaki kartu proyek, garis baris pendidikan, garis tulis 1–2 |
| `rule-2` | `#B3A496` | Garis lebih gelap: garis bawah field non-aktif, garis info kontak, garis tulis 3 |
| `paper-2` | `#F4E9DC` | Latar foto potret (placeholder sebelum gambar termuat) |
| `ink-band` | `#2A1A33` | Terong gelap. Latar section Pendidikan |
| `on-ink-muted` | `#D6C5DC` | Lila pucat. Subjudul di pita gelap |
| `butter` | `#F4DFA6` | Kuning mentega. Ombak judul Pendidikan, kelopak bunga, kilau di pita gelap |
| `band-butter` | `#FAEDD2` | Latar section Keahlian |
| `band-blush` | `#FAE3D9` | Latar section Kontak |
| `accent-ink` | `#FDF7EE` | Teks di atas tombol biru & judul Pendidikan |
| `focus` | `#2C5FA8` | Garis fokus field (nilai sama dengan `accent`) |
| `lit-edge` | `#FFFEFBE6` | Kilau inset `1px 1px 0` di kartu kertas |
| `shadow` | `#26160E` | Basis bayangan umber hangat (dipakai lewat alpha di bawah) |
| `shadow-key` | `#26160E14` | Bayangan dekat: `0 2px 4px` |
| `shadow-ambient` | `#26160E29` | Bayangan ambient: `0 14px 32px -12px`; juga bayangan washi tape `0 2px 4px` |
| `error` | `#8F3830` | *(cadangan)* Bata hangat untuk validasi form — **pakai untuk state error** |
| `success` | `#4A6D51` | *(cadangan)* Hijau redup untuk konfirmasi — **pakai untuk state sukses** |
| `paper-3` | `#E7DBCD` | *(cadangan)* Anak tangga kertas ketiga |
| `card-lit` / `card-shade` | `#FFFDF8` / `#F2EBE0` | *(cadangan)* Highlight/shade kartu |
| `pencil` | `#8A7A6E` | *(cadangan)* Angka/indeks pensil |
| `rule-on-ink` | `#F4EEE233` | *(cadangan)* Garis rambut di pita gelap |

### 2.2 Pasangan hue (base / soft)

Dipakai untuk plakat, chip, lingkaran ikon, pita, indeks, dan underline tautan.

| Hue | `hue-*` (base) | `hue-*-soft` (wash) | Dipakai di |
|---|---|---|---|
| blue | `#2C5FA8` | `#D7E4F6` | TypeScript (01), tombol primer, ikon pesan, underline LinkedIn |
| indigo | `#5457C4` | `#DEDFF9` | Svelte (09) |
| teal | `#23857F` | `#CFEAE5` | React (03), plakat/chip/ikon proyek 3, baris “Tahun”, underline Kebijakan Privasi |
| sage | `#4E8E55` | `#D7EBD3` | Node.js (06), underline GitHub, strip hijau pita Kontak |
| amber | `#C9851B` | `#FBE8C4` | AWS (02), plakat/chip/ikon proyek 2, chip “Sedang disusun”, washi tape 1, kilau & bintang di Pendidikan, ikon senyum, strip amber pita Kontak |
| tangerine | `#DE7524` | `#FCE1CB` *(cadangan)* | Hanya strip ke-2 pita Footer |
| coral | `#DD5C45` | `#FAD8CE` | HTML5 (04), ombak judul Proyek, ikon amplop, kupu-kupu |
| rose | `#CC4A72` | `#F9D5E0` | CSS (05), proyek 1, hati (hero & footer), bunga navbar, lingkaran bunga, ombak tagline, washi tape 2, underline Instagram & Kebijakan Cookie |
| mocha | `#9A5A3A` | `#EFDACD` | Java (07), ikon kopi |
| plum | `#7650A8` | `#E5DAF5` | MySQL (08), strip pertama pita Pendidikan, underline X |

### 2.3 Gradien “air” (Hero) & “malam” (Pendidikan)

Hero: 4 radial gradient di atas `paper`. Koordinat `from`/`to` adalah posisi ternormalisasi (0–1) pada kotak Hero.

| Lapisan | Warna awal → akhir | `from` | `to` | Radius efektif desktop (1440×852.8) | Radius efektif mobile (390×944) |
|---|---|---|---|---|---|
| `air-amber` | `#F1BD8AD6` → `#F5D2AC00` | (0.10, 0.08) | (0.62, 0.86) | ±1002 px | ±764 px |
| `air-rose` | `#F3ABB8B8` → `#F6C4CE00` | (0.93, 0.30) | (0.36, 0.95) | ±990 px | ±653 px |
| `air-sky` | `#A6CDEBC4` → `#C7E0F300` | (0.86, 0.92) | (0.40, 0.48) | ±761 px | ±453 px |
| `air-butter` | `#F6DA8A9E` → `#FAE7B000` | (0.04, 0.96) | (0.46, 0.60) | ±678 px | ±377 px |

Pendidikan: 2 radial gradient di atas `ink-band #2A1A33`.

| Lapisan | Warna awal → akhir | `from` desktop | `to` desktop | `from` mobile | `to` mobile | Radius desktop / mobile |
|---|---|---|---|---|---|---|
| `night-plum` | `#7A52B080` → `#7A52B000` | (0.90, 0.02) | (0.44, 0.74) | (0.98, 0.01) | (0.18, 0.58) | ±820 px / ±570 px |
| `night-rose` | `#C2567A73` → `#C2567A00` | (0.04, 1.00) | (0.46, 0.52) | (0.00, 0.99) | (0.72, 0.48) | ±686 px / ±511 px |

> Radius dihitung dari jarak `from→to` × ukuran kotak. Karena handle Figma tidak sejajar sumbu, hasil CSS `circle` ini **pendekatan** (selisih paling terasa di sudut). Untuk hasil piksel-per-piksel, ekspor latar Hero/Pendidikan sebagai satu gambar atau SVG dari FigCraft; efek visualnya tetap “sapuan air” lembut.

### 2.4 Bayangan, tepi, dan radius

| Dipakai pada | Resep lengkap |
|---|---|
| Kartu kertas (skill, proyek, pendidikan, formulir, kusen potret) | `background:#FCF9F3; border:1px solid #E1D6C9; border-radius:2px; box-shadow: 0 2px 4px #26160E14, 0 14px 32px -12px #26160E29, inset 1px 1px 0 0 #FFFEFBE6;` |
| Kusen potret desktop | Sama seperti kartu, tetapi `border-radius:6.58px` (mobile `2px`) |
| Stiker bulat (hati, kopi) | `border-radius:50%; box-shadow: 0 2px 4px #26160E14, 0 10px 22px -8px #26160E29, inset 0 0 0 2px #FCF9F3;` — mobile: `0 2px 4px #26160E14, 0 8px 18px -6px #26160E29, inset 0 0 0 2px #FCF9F3` |
| Lingkaran ikon kontak (pesan, amplop) | `background:#FCF9F3; border:1px solid #E1D6C9; border-radius:50%; box-shadow: 0 2px 4px #26160E14, 0 10px 22px -8px #26160E29;` — mobile `0 8px 18px -6px` untuk bayangan kedua |
| Tombol primer | `background:#2C5FA8; border-radius:3px;` (tanpa bayangan) |
| Chip / tag | `border-radius:3px; background: hue-soft; color: hue-base` |
| Checkbox | `20×20px; border-radius:2px; background:#FCF9F3; border:1px solid #1F130B` |
| Washi tape | `border-radius:1px; box-shadow: 0 2px 4px #26160E29; overflow:hidden` |
| Plakat proyek | `border-radius:2px 2px 0 0; background:hue-soft; border:1px solid hue-base` (pita 4 px di atasnya ikut terpotong radius) |
| Lingkaran ikon skill | `56px` desktop / `38px` mobile; latar `hue-soft`; ikon `34px` / `22px` di tengah |

Skala spasi yang didefinisikan: `space/4`, `8`, `16`, `24`, `32`, `48` (tidak di-bind ke layer; dipakai manual). Radius: `radius/card = 2`, `radius/control = 3`, plus kusen potret `6.58` dan tape `1`.

### 2.5 Tipografi

Font yang dipakai di dokumen: **Sentient Variable** (Light, Light Italic, Regular) dan **Hanken Grotesk Regular** (Google Fonts v3.013). Hanya ada tiga varian Sentient dan satu ketebalan Hanken — jangan tambah bold/semibold.

**Pemuatan font (Rekomendasi implementasi):**

```html
<link rel="preconnect" href="https://api.fontshare.com" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=sentient@300,301,400&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400&display=swap">
```

- `sentient@300,301,400` = Light 300 (normal), Light 300 (italic), Regular 400. Sudah diverifikasi: URL mengembalikan tiga `@font-face` untuk keluarga `'Sentient'`.
- Fallback: `--font-display: 'Sentient', Georgia, 'Times New Roman', serif;` dan `--font-body: 'Hanken Grotesk', system-ui, -apple-system, 'Segoe UI', sans-serif;`.
- Untuk performa produksi, self-host file `.woff2` (unduh dari Fontshare & Google Fonts) dan pakai `font-display: swap` + `size-adjust` seperlunya.

### 2.6 Gaya teks (15 text style) & override lokal

Tracking di desain disimpan dalam **persen**: judul pernyataan −2.2% (`-0.022em`), subjudul/entri −1.8% (`-0.018em`). Pengecualian: S:1 dan S:6 menyimpan px.

| Style | Nama | Font | Ukuran / line-height | Tracking | Dipakai untuk |
|---|---|---|---|---|---|
| S:1 | Display/Name | Sentient Light 300 | 112 / 100% | −2.02 px (−1.8%) | Nama “Masyrafiyah” di Hero desktop |
| S:2 | Section 64 | Sentient Light 300 | 64 / 108% | −1.41 px (−2.2%) | Judul section desktop (Keahlian, Sedang dibangun, Pendidikan, Hubungi saya) |
| S:3 | Section Mobile 44 | Sentient Light 300 | 44 / 108% | −0.97 px (−2.2%) | Judul section mobile |
| S:4 | Spoken 52 | Sentient Light Italic 300 | 52 / 116% | −1.14 px (−2.2%) | Tagline Hero desktop |
| S:5 | Spoken Mobile 34 | Sentient Light Italic 300 | 34 / 118% | −0.75 px (−2.2%) | Tagline Hero mobile |
| S:6 | Subhead 38 | Sentient Regular 400 | 38 / 112% | −0.68 px (−1.8%) | Judul kartu “Riwayat pendidikan” desktop |
| S:7 | Entry 32 | Sentient Regular 400 | 32 / 114% | −0.58 px (−1.8%) | **Tidak dipakai layer mana pun** (cadangan) |
| S:8 | Wordmark 26 | Sentient Regular 400 | 26 / 110% | −0.47 px (−1.8%) | Wordmark Navbar & Footer desktop |
| S:9 | Body/18 | Hanken Grotesk 400 | 18 / 165% | 0 | Intro Hero desktop, ajakan Kontak desktop |
| S:10 | Body/17 | Hanken Grotesk 400 | 17 / 165% | 0 | Catatan section desktop (Keahlian, Proyek, Pendidikan) |
| S:11 | Body/16 | Hanken Grotesk 400 | 16 / 160% | 0 | Placeholder form desktop, isi kartu pendidikan desktop, intro Hero mobile, ajakan Kontak mobile |
| S:12 | Body/15 | Hanken Grotesk 400 | 15 / 160% | 0 | Tautan navbar desktop, label tombol, tautan sosial, deskripsi proyek desktop, catatan & placeholder mobile, isi kartu pendidikan mobile |
| S:13 | Label/14 | Hanken Grotesk 400 | 14 / 150% | 0 | Kategori skill, status proyek desktop, label field, deskripsi baris pendidikan desktop, tautan footer, catatan kaki pendidikan |
| S:14 | Caption/13 | Hanken Grotesk 400 | 13 / 155% | 0 | Indeks skill desktop, “Media sosial”, label chip desktop, status proyek mobile, tautan navbar mobile, hak cipta |
| S:15 | Fine/12 | Hanken Grotesk 400 | 12 / 160% | 0 | Penghitung pesan, catatan reCAPTCHA, kategori skill mobile, label chip mobile, status baris pendidikan mobile |

**Override lokal (tidak terikat text style — salin persis):**

| Elemen | Font | Ukuran / LH | Tracking | Warna |
|---|---|---|---|---|
| Nama Hero mobile | Sentient Light | 56 / 100% | −1.8% | ink |
| Wordmark mobile (navbar & footer) | Sentient Regular | 22 / 110% | −1.8% | ink |
| Nama skill desktop | Sentient Regular | 30 / 112% | −1.8% | ink |
| Nama skill mobile | Sentient Regular | 17 / 112% | −1.8% | ink |
| Indeks skill desktop | Hanken | 13 / 150% | 0 | hue base, rata kanan |
| Indeks skill mobile | Hanken | 11 / 150% | 0 | hue base, rata kanan |
| Indeks proyek desktop | Sentient Light | 44 / 100% | −2.2% | ink, rata kanan |
| Indeks proyek mobile | Sentient Light | 36 / 100% | −2.2% | ink, rata kanan |
| Judul proyek desktop | Sentient Regular | 30 / 112% | −1.8% | ink |
| Judul proyek mobile | Sentient Regular | 24 / 112% | −1.8% | ink |
| Deskripsi proyek mobile | Hanken | 14 / 150% | 0 | ink-2 |
| Judul kartu pendidikan desktop | Sentient Regular (= S:6) | 38 / 112% | −0.68 px | ink |
| Judul kartu pendidikan mobile | Sentient Regular | 30 / 114% | −1.8% | ink |
| Judul baris pendidikan desktop | Sentient Regular | 22 / 114% | −1.8% | ink |
| Judul baris pendidikan mobile | Sentient Regular | 20 / 114% | −1.8% | ink |
| “Catatan Balasan” (Kontak) | Hanken | 14 / 160% desktop · 13 / 160% mobile | 0 | muted |
| Tautan footer | Hanken | 14 / 150% | 0 | ink-2, underline hue |

### 2.7 Salinan token CSS siap pakai

```css
:root {
  /* warna inti */
  --ink:#1F130B; --ink-2:#46382E; --accent:#2C5FA8; --paper:#F6EFE3; --card:#FCF9F3;
  --card-edge:#E1D6C9; --muted:#6E6259; --rule:#D6CBBD; --rule-2:#B3A496; --paper-2:#F4E9DC;
  --ink-band:#2A1A33; --on-ink-muted:#D6C5DC; --butter:#F4DFA6; --band-butter:#FAEDD2; --band-blush:#FAE3D9;
  --accent-ink:#FDF7EE; --focus:#2C5FA8; --lit-edge:#FFFEFBE6; --shadow:#26160E;
  --shadow-key:#26160E14; --shadow-ambient:#26160E29; --error:#8F3830; --success:#4A6D51;
  /* cadangan (tidak dipakai di frame) */
  --paper-3:#E7DBCD; --card-lit:#FFFDF8; --card-shade:#F2EBE0; --pencil:#8A7A6E; --rule-on-ink:#F4EEE233;
  --stain-rose:#D86C88; --stain-sage:#6FA673; --stain-clay:#E08A33; --stain-mist:#4F9FC4;
  --stain-rose-pale:#F8D3DD; --stain-sage-pale:#DAEBD3; --stain-clay-pale:#FBE2C2; --stain-mist-pale:#D2E8F4;

  /* hue */
  --blue:#2C5FA8; --blue-soft:#D7E4F6; --indigo:#5457C4; --indigo-soft:#DEDFF9;
  --teal:#23857F; --teal-soft:#CFEAE5; --sage:#4E8E55; --sage-soft:#D7EBD3;
  --amber:#C9851B; --amber-soft:#FBE8C4; --tangerine:#DE7524; --tangerine-soft:#FCE1CB;
  --coral:#DD5C45; --coral-soft:#FAD8CE; --rose:#CC4A72; --rose-soft:#F9D5E0;
  --mocha:#9A5A3A; --mocha-soft:#EFDACD; --plum:#7650A8; --plum-soft:#E5DAF5;

  /* gradien */
  --air-amber:#F1BD8AD6; --air-rose:#F3ABB8B8; --air-sky:#A6CDEBC4; --air-butter:#F6DA8A9E;
  --night-plum:#7A52B080; --night-rose:#C2567A73;

  /* bentuk & spasi */
  --r-card:2px; --r-control:3px; --r-portrait:6.58px;
  --s-4:4px; --s-8:8px; --s-16:16px; --s-24:24px; --s-32:32px; --s-48:48px;
  --shadow-card: 0 2px 4px var(--shadow-key), 0 14px 32px -12px var(--shadow-ambient), inset 1px 1px 0 0 var(--lit-edge);
  --shadow-sticker: 0 2px 4px var(--shadow-key), 0 10px 22px -8px var(--shadow-ambient);
  --shadow-sticker-m: 0 2px 4px var(--shadow-key), 0 8px 18px -6px var(--shadow-ambient);
  --shadow-circle: 0 2px 4px var(--shadow-key), 0 10px 22px -8px var(--shadow-ambient);
  --shadow-circle-m: 0 2px 4px var(--shadow-key), 0 8px 18px -6px var(--shadow-ambient);
  --shadow-tape: 0 2px 4px var(--shadow-ambient);

  /* font */
  --font-display:'Sentient', Georgia, 'Times New Roman', serif;
  --font-body:'Hanken Grotesk', system-ui, -apple-system, 'Segoe UI', sans-serif;

  /* layout */
  --container:1200px; --gutter:120px; --gutter-m:24px; --section-pad:120px;
}
```

---

## 3. Aset & ikon

### 3.1 Gambar & foto

| Kebutuhan | Sumber | Simpan sebagai | Perlakuan |
|---|---|---|---|
| Foto potret Hero | Ekspor FigCraft `2020f8490fadc544.jpg` (1024×1280, 4:5) | `public/foto/masyrafiyah.jpg` | `object-fit: cover; object-position: center top` (wajah di atas); latar `--paper-2`; **foto bersudut siku** (`border-radius: 0`) karena berada 20 px (desktop) / 18 px (mobile) di dalam kusen ber-radius 6.58 px / 2 px |
| Foto hero alternatif | `public/foto/hero.jpg` (2268×4032, 9:16) | sudah ada | **Jangan dipakai di Hero** bila ingin 1:1 dengan desain. Simpan untuk halaman About/kartu berbagi |
| OG/Twitter image | `public/og-image.png` (1440×760) | sudah ada | `<meta property="og:image" content="/og-image.png">` + `twitter:image` |
| Favicon | Belum ada di desain | **Rekomendasi:** `public/favicon.svg` | Lingkaran `--rose-soft` + ikon bunga navbar (`bunga.svg`) di tengah, atau pakai `bunga.svg` langsung |

### 3.2 Prinsip ikon

- Semua ikon adalah vektor duotone: bentuk utama berwarna hue base, bentuk dalam `card #FCF9F3` (kecuali ikon kirim: `accent-ink #FDF7EE`). Warnanya **sudah terbakar di dalam SVG hasil ekspor**, jadi cukup `<img src="/ikon/..." alt="" width height>`.
- Ekspor FigCraft dinamai berdasarkan hash konten, dan versi desktop vs mobile (ukuran berbeda) bisa menghasilkan file berbeda. Ganti nama ke nama kanonik di tabel 3.3 agar kode mudah dibaca. Bila dua sel berisi hash yang sama, file itu identik dan cukup satu.
- Jangan mewarnai ulang SVG dengan `filter`; kalau butuh varian warna lain, ekspor layer yang bersangkutan dari FigCraft.
- Semua ikon dekoratif diberi `alt=""` + `aria-hidden="true"`.

### 3.3 Ekspor ikon SVG dari FigCraft

Cara ekspor (satu kali jalan untuk desktop & mobile):

```js
// Di OpenCode, panggil lewat execute → tools["figcraft-app"].export_assets
const r = await tools["figcraft-app"].export_assets({
  dir: "D:\\AI\\project gabut\\figcraft-opencode-source-main\\.tmp-ekspor"
});
// 85 berkas: 84 SVG + 2020f8490fadc544.jpg (Foto Masyrafiyah), nama = hash konten.
// dryRun: true hanya menampilkan daftar tanpa menulis.
```

Ekspor ke folder sementara (`.tmp-ekspor`, di luar `public/`) agar file ber-hash tidak tercampur dengan nama kanonik. Lalu salin/rename menjadi nama kanonik (kolom pertama) ke `public/ikon/`, dan `2020f8490fadc544.jpg` ke `public/foto/masyrafiyah.jpg`. `→` memisahkan file **desktop** dan **mobile**.

| Nama kanonik (`public/ikon/…`) | Isi | File ekspor desktop → mobile | Layer (desktop / mobile) |
|---|---|---|---|
| `bunga.svg` | Bunga navbar (rose + card) | `3cb130df70e5d90b.svg` → `f688b528a2ef2fa3.svg` | #2170 (20px) / #3916 (16px) |
| `kilau-nama.svg` | Kilau amber di dekat nama | `697d607bc2de19d0.svg` → `cd61bc9c234ce40b.svg` | #2173 (48) / #3919 (24) |
| `kilau-kecil-rose.svg` | Kilau kecil rose (pojok kanan hero) | `3745928540b3c244.svg` → `19f3bec7fc16b420.svg` | #3592 (18) / #3922 (12) |
| `hati-hero.svg` | Hati dalam stiker (isian card) | `afe58b89ea22c524.svg` → `41998b951304e9ff.svg` | #2179 (26) / #3928 (22) |
| `hati-footer.svg` | Hati di samping wordmark footer (isian rose-soft) | `4aae15bd5ff693d5.svg` → `7f84560e87bbdd76.svg` | #2263 (22) / #4069 (18) |
| `kopi.svg` | Cangkir kopi mocha | `2b27bbf03df583f4.svg` → `cbad0b63ab6ca231.svg` | #2176 (34) / #3925 (28) |
| `lingkaran-stiker-kopi.svg` | Cakram stiker amber-soft + cincin card 2px + bayangan | `49808c614ee28b4b.svg` (dipakai keduanya) | #1966 (58) — mobile: CSS |
| `lingkaran-stiker-hati.svg` | Cakram stiker rose-soft + cincin card 2px + bayangan | `7db9ad2b11f901da.svg` (dipakai keduanya) | #1967 (46) — mobile: CSS |
| `skill-typescript.svg` | TypeScript, blue | `6870baf2d3ebc193.svg` → `42fa06e82d6adf30.svg` | #2185 (34) / #3931 (22) |
| `skill-aws.svg` | AWS, amber | `caed28020d5381c8.svg` → `f992841a461eac4a.svg` | #2188 / #3934 |
| `skill-react.svg` | React, teal | `e6333295b8b689d4.svg` → `ce014ebef8e5314e.svg` | #2191 / #3937 |
| `skill-html5.svg` | HTML5, coral | `06ffa3f365213d31.svg` → `d36003dbac795b30.svg` | #2194 / #3940 |
| `skill-css.svg` | CSS, rose | `2a414bd68285a465.svg` → `4f9c9282124bb258.svg` | #2197 / #3943 |
| `skill-nodejs.svg` | Node.js, sage | `25b33189f0dc1163.svg` → `d2db4036264e5d64.svg` | #2200 / #3946 |
| `skill-java.svg` | Java, mocha | `f79df06715dccc5c.svg` → `c3ac5ee87ded6df5.svg` | #2203 / #3949 |
| `skill-mysql.svg` | MySQL, plum | `4e0e6ddea6a1f6e6.svg` → `3edb2249da4a8da4.svg` | #2206 / #3952 |
| `skill-svelte.svg` | Svelte, indigo | `6a57cea14808445c.svg` → `b35d321c552ca005.svg` | #2209 / #3955 |
| `proyek-1.svg` | Ikon proyek 1, rose | `c56187c114d9b652.svg` → `7d6f3a75475d3ccf.svg` | #4293 (62) / #4325 (48) |
| `proyek-2.svg` | Ikon proyek 2, amber | `b02dca2d803ebb2e.svg` → `22b602c52322341c.svg` | #4302 (62) / #4334 (48) |
| `proyek-3.svg` | Ikon proyek 3, teal | `970b4a3434117b9f.svg` → `241b31312f71cc1a.svg` | #4311 (62) / #4343 (48) |
| `senyum.svg` | Senyum amber di catatan Proyek | `cf3103b39859818a.svg` → `89d3e6c356bc2855.svg` | #4288 (28) / #4320 (22) |
| `bunga-pendidikan.svg` | Bunga besar (kelopak butter, pusat rose) | `ed040daa99cf352d.svg` → `4b0f0ec881753ff4.svg` | #4632 (88) / #4689 (64) |
| `kupu-pendidikan.svg` | Kupu-kupu (coral + amber-soft) | `c47d6fb5882a2943.svg` → `4e074dab1ff20829.svg` | #4635 (56) / #4692 (42) |
| `pendidikan-baris-1.svg` | Ikon baris Institusi, amber | `2f0c3a8f027981fb.svg` → `c7318169bddde195.svg` | #4665 (24) / #4722 (21) |
| `pendidikan-baris-2.svg` | Ikon baris Program, rose | `6d1676493710bce4.svg` → `af4b8cf2cdfe2fbb.svg` | #4668 / #4725 |
| `pendidikan-baris-3.svg` | Ikon baris Tahun, teal | `916b6e22f5b817ee.svg` → `b7df0b577fb0760d.svg` | #4671 / #4728 |
| `pesan-kontak.svg` | Gelembung pesan (duotone biru) | `9277edf2d1038446.svg` → `6e2efeeb4d250731.svg` | #2257 (32) / #4057 (24) |
| `amplop.svg` | Amplop (coral + coral-soft) | `d0a572e5b3a9944b.svg` → `0650e0da4e18fde6.svg` | #2260 (24) / #4063 (22) |
| `kirim.svg` | Pesawat kertas (duotone accent-ink) | `2ac0061717c3e0fa.svg` → `697366b61a273c7e.svg` | #3671 (18) / #4066 (16) |
| `kilau-amber.svg` | Kilau 2 warna amber-soft + amber, 22 px (Kontak & kartu Pendidikan) | `2d17132449dfe8eb.svg` (dipakai keduanya) | #3668, #4659 (22) |
| `kilau-amber-kecil.svg` | Kilau amber 13 px (catatan kaki Pendidikan & status proyek 2 mobile) | `2eb680c4e9e29361.svg` (dipakai keduanya) | #4674 (13) / #4340 (13) |
| `kilau-rose-butter.svg` | Kilau/bintang pada pita gelap (rose + butter) | lihat daftar hash di bawah | banyak layer |

**Catatan kilau & bintang (hash yang dipakai berulang):** FigCraft menggabungkan layer dengan isi identik ke satu file. Pasangan hash berikut aman dipakai ulang lintas section:

- `2d17132449dfe8eb.svg` — “Ikon Kilau Kontak” #3668 (22) dan “Ikon Kilau Kartu Pendidikan” #4659 (22) → `kilau-amber.svg` (amber-soft + amber). Kontak versi mobile #4060 (16) diekspor terpisah: `b75928fb9dac43cb.svg` → `kilau-kontak-16.svg`.
- `78e83e579ae03bf0.svg` — “Ikon Bintang Pendidikan 1” #4650 (18) → `bintang-pendidikan-1.svg` (versi mobile #4707 (16) memakai `018de757173d4da8.svg`).
- `7e64f65097a744b2.svg` — “Ikon Kilau Pendidikan” #4638 (30) → `kilau-rose-butter-besar.svg` (rose + butter).
- `018de757173d4da8.svg` — #4641 (16) & #4707 (16) → `kilau-bintang-16.svg`.
- `d967ec4f08738db6.svg` — #4644 (11) → `kilau-bintang-11a.svg`.
- `8f24ef1e67b167e4.svg` — #4647 (13) & #4713 (11) → `kilau-bintang-kecil.svg`.
- `7350aa2ce1e84d7b.svg` — #4653 (10) & #4701 (10) → `bintang-10.svg`.
- `5782595fdefc8b71.svg` — #4656 (12) & #4698 (12) → `bintang-12.svg`.
- `4fb08147c3496860.svg` — #4662 (11) → `kilau-kartu-kecil.svg`.
- `de69709bf20a00a5.svg` — #4695 (24) → `kilau-pendidikan-24.svg`.
- `04d1e803f60e3b6e.svg` — #4704 (11) & #4713 (11) → `bintang-11.svg`.
- `e2da6f3dcbf4cc1a.svg` — #4710 (9) → `bintang-9.svg`.
- `59b1086a91f210f1.svg` — #4716 (18) → `kilau-kartu-18.svg`.
- `22d011f63494843f.svg` — #4719 (9) → `kilau-kartu-9.svg`.
- `769446471a45d45e.svg` — #4731 (12) → `kilau-catatan-12.svg`.
- `79b7f41bff255a6c.svg` — #4317 (14) → `kilau-status-proyek-3.svg`; versi mobile #4349 (13) → `190e8085f0e5bff0.svg` → `kilau-status-proyek-3-mobile.svg`.
- `cc3b128ef8c25664.svg` — #4331 (13) → `kilau-status-proyek-1.svg`; `009491f64ffdb3d5.svg` — #4299 (14) → `kilau-status-proyek-1-desktop.svg`.
- `08e3d9f42c1ef307.svg` — #4308 (14) → `kilau-status-proyek-2-desktop.svg`; versi mobile #4340 (13) memakai `2eb680c4e9e29361.svg`.
- Kilau proyek: #4296 `a6c07a7dd7ff2ba6.svg` (22) → #4328 `037665b7f0e5926a.svg` (18); #4305 `0b752259820c237e.svg` (22) → #4337 `6443faaf3c4edcf7.svg` (18); #4314 `5d12ec677b6fde6f.svg` (22) → #4346 `1d26ba8e34eb0def.svg` (18).
- Kilau nama (hero): lihat baris `kilau-nama.svg`.

> **Rekomendasi penyederhanaan:** daripada memelihara belasan file kilau/bintang yang isinya identik beda ukuran, ekspor **satu** SVG kilau 2-warna (misalnya `kilau-amber.svg`, `kilau-rose-butter.svg`, dan varian warna lain yang perlu) lalu atur ukuran lewat CSS (`width: 18px; height: auto`). Ukuran slot tetap mengikuti tabel layout §4 agar posisi persis desain. Untuk ikon yang tampil < 32 px, SVG hasil ekspor sudah cukup tajam.

### 3.4 Dekorasi yang dibuat dengan CSS (bukan aset ekspor)

**Pita warna (color ribbon).** Baris segmen sama lebar, tinggi `6px` (desktop) / `4px` (mobile); di dalam kartu tinggi `3–5px`:

| Lokasi | Tinggi (D/M) | Warna berurutan (kiri → kanan) |
|---|---|---|
| Atas section Keahlian | 6 / 4 | rose, amber, sage, teal, plum, coral (6 segmen) |
| Atas section Pendidikan | 6 / 4 | plum, teal, amber, rose, blue (5) |
| Atas kartu Riwayat Pendidikan | 6 / 4 | plum, teal, amber, rose, blue (5) |
| Atas bingkai dalam kartu Formulir | 6 / 5 | rose, amber, sage, blue (4) |
| Atas section Footer | 6 / 4 | rose, tangerine, amber, sage, teal, blue (6) |
| Atas kartu skill | 4 / 3 | hue base kartu (satu warna) |
| Atas plakat kartu proyek | 4 / 4 | hue base kartu (satu warna) |

```css
.ribbon { display:flex; height:6px; }
.ribbon > i { flex:1; }
@media (max-width: 760px) { .ribbon { height:4px; } }
/* contoh: .ribbon--keahlian > i:nth-child(1){background:var(--rose)} … */
```

**Ombak (squiggle tulisan tangan).** Semua ombak memakai satu kurva kubik master 4 gelombang (lebar 224.27, stroke 4.25, ujung bulat) yang diskalakan menurut lebar, dengan ketebalan sedikit disesuaikan per judul. SVG inline:

```html
<svg class="squiggle" viewBox="-2.5 -4 229.3 17" fill="none" aria-hidden="true">
  <path d="M0 4.35 C19.33 -1.45 38.67 10.15 61.87 4.35 C85.07 -1.45 104.4 -1.45 127.6 4.35 C150.8 10.15 170.13 10.15 193.33 4.35 C216.53 -1.45 216.53 1.45 224.27 4.35"
        stroke="currentColor" stroke-width="4.25" stroke-linecap="round"/>
</svg>
```

| Ombak | Posisi (x,y) D / M | Ukuran bingkai D / M | Lebar kurva D / M | Tebal stroke D / M | Warna |
|---|---|---|---|---|---|
| Tagline Hero | (116, 377) / (24, 190) | 232×17.4 / 216×16.2 | 224.27 / 208.8 | 4.25 / 3.96 | rose `#CC4A72` |
| Judul Keahlian | (122, 133) / (29, 92) | 232×17.4 / 150×11.25 | 224.27 / 145 | 4.45 / 2.87 | amber `#C9851B` |
| Judul Proyek | (378, 144) / (200, 92) | 224×16.8 / 156×11.7 | 216.53 / 150.8 | 4.29 / 2.99 | coral `#DD5C45` |
| Judul Pendidikan | (127, 176) / (33, 91) | 300×22.5 / 200×15 | 290 / 193.33 | 5.75 / 3.83 | butter `#F4DFA6` |
| Judul Kontak | (158, 170) / (34, 87) | 296×22.2 / 240×18 | 286.13 / 232 | 5.67 / 4.6 | accent `#2C5FA8` |

**Washi tape (pita kertas bergaris).** Kotak `border-radius:1px`, `box-shadow: 0 2px 4px #26160E29`, overflow hidden, diputar sesuai sudut, berisi 3 garis vertikal warna base hue di atas latar soft hue.

```css
.tape {
  position: absolute; overflow: hidden; border-radius: 1px;
  box-shadow: 0 2px 4px var(--shadow-ambient);
  background-color: var(--tape-bg, var(--amber-soft));
  background-image:
    linear-gradient(var(--tape-ink, var(--amber)), var(--tape-ink, var(--amber))),
    linear-gradient(var(--tape-ink, var(--amber)), var(--tape-ink, var(--amber))),
    linear-gradient(var(--tape-ink, var(--amber)), var(--tape-ink, var(--amber)));
  background-repeat: no-repeat;
  background-size: var(--tape-w, 2.5px) 100%;
  background-position: var(--tape-x1) 0, var(--tape-x2) 0, var(--tape-x3) 0;
}
/* Nilai per tape diisi lewat variabel lokal, contoh (Hero desktop): */
.tape--hero-1 { --tape-bg: var(--amber-soft); --tape-ink: var(--amber); --tape-w: 2.5px;
                --tape-x1: 25px; --tape-x2: 51px; --tape-x3: 77px;
                width: 104px; height: 26px; transform: rotate(5deg); }
.tape--hero-2 { --tape-bg: var(--rose-soft); --tape-ink: var(--rose); --tape-w: 2.5px;
                --tape-x1: 22px; --tape-x2: 46px; --tape-x3: 69px;
                width: 94px; height: 24px; transform: rotate(-5deg); }
```

| Tape | Posisi (x,y) | Ukuran | Rotasi | Latar / garis | Offset garis (x1/x2/x3) | Tebal garis |
|---|---|---|---|---|---|---|
| Kusen 1 (Hero D) | (861.3, 141.5) | 104×26 | +5° | amber-soft / amber | 25 / 51 / 77 | 2.5 |
| Kusen 2 (Hero D) | (1204.1, 778.1) | 94×24 | −5° | rose-soft / rose | 22 / 46 / 69 | 2.5 |
| Kusen 1 (Hero M) | (49.8, 448.4) | 74×20 | +4° | amber-soft / amber | 18 / 36 / 55 | 2 |
| Kusen 2 (Hero M) | (275.5, 871.4) | 68×18 | −4° | rose-soft / rose | 16 / 33 / 50 | 2 |
| Kartu Pendidikan 1 (D) | (20.95, −13.32)* | 96×24 | +4° | amber-soft / amber | 23 / 47 / 71 | 2.5 |
| Kartu Pendidikan 2 (D) | (610.34, −5.83)* | 90×22 | −4° | rose-soft / rose | 21 / 44 / 66 | 2.5 |
| Kartu Pendidikan 1 (M) | (1.63, −8)* | 58×16 | +4° | amber-soft / amber | 14 / 28 / 43 | 2 |
| Kartu Pendidikan 2 (M) | (284.54, −3.6)* | 54×15 | −4° | rose-soft / rose | 13 / 26 / 40 | 2 |

\* Relatif terhadap kartu Riwayat Pendidikan; tape menempel/melewati tepi atas kartu sehingga kartu tidak boleh `overflow:hidden` (atau tape diletakkan di luar elemen kartu).

**Stiker bulat** = `<span>` bulat dengan latar hue-soft, cincin dalam `2px #FCF9F3`, bayangan stiker (§2.4), lalu ikon SVG di tengah. **Lingkaran ikon kontak** = `span` bulat `card` bertepi `card-edge` dengan bayangan lingkaran.

---

## 4. Struktur & spesifikasi layout per bagian

### 4.0 Peta section, grid, dan anchor

| Section | `id` yang disarankan | Desktop y (tinggi) | Latar desktop | Mobile y (tinggi) | Latar mobile |
|---|---|---|---|---|---|
| Navbar | `<header>` | 0–88 (88) | paper + garis bawah `rule` | 0–100 (100) | paper + garis bawah `rule` |
| Hero | `#hero` (atau `#top`) | 88–941 (853) | paper + 4 gradien “air” | 100–1044 (944) | sama |
| Keahlian | `#keahlian` | 941–1704 (763) | `band-butter` + pita 6 warna | 1044–1648 (604) | `band-butter` + pita 6 warna |
| Proyek | `#proyek` | 1704–2368 (664) | paper | 1648–2918 (1270) | paper |
| Pendidikan | `#pendidikan` | 2368–3040 (672) | `ink-band` + 2 gradien “malam” + pita 5 warna | 2918–3754 (836) | sama |
| Kontak | `#kontak` | 3040–3804 (764) | `band-blush` | 3754–4678 (924) | `band-blush` |
| Footer | `<footer>` | 3804–3972 (168) | paper + pita 6 warna | 4678–4830 (152) | paper + pita 6 warna |
| **Total** | | **3972** | | **4830** | |

- **Container:** desktop `max-width: 1200px; margin-inline: auto` (margin 120 px pada 1440). Mobile `padding-inline: 24px` (konten 342 px pada 390).
- **Grid utama:** 12 kolom desktop / 4 kolom mobile, gutter 24 px desktop / 16 px mobile *(Rekomendasi — desain memakai koordinat absolut)*. Lebar kartu keahlian & proyek desktop 384 px = (1200 − 2×24)/3.
- **Breakpoint (Rekomendasi):** `≥1200px` pakai angka desktop apa adanya; `768–1199px` pakai layout desktop yang di-scale fluid (grid 3 kolom mengecil, hero 2 kolom dengan foto menyusut); `<768px` pakai layout mobile (desain 390). Uji utama di 1440 dan 390.
- **Anchor & scroll:** `html { scroll-behavior: smooth }`, `section[id] { scroll-margin-top: 88px }` (mobile `100px`) karena navbar memakan tinggi itu. Navbar sebaiknya `position: sticky; top: 0; z-index: 50` supaya tombol “Kontak” selalu tercapai *(Rekomendasi; di desain navbar hanya tampil di atas)*.
- Posisi di bawah adalah **relatif terhadap section** (x dari kiri, y dari atas section). Untuk anak kartu, dipakai **relatif terhadap kartu** dan ditandai “(kartu)”.

### 4.1 Navbar

**Desktop — 1440×88, latar `paper`, garis `rule` 1 px di y=87**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Lingkaran bunga | (120, 27) | 34×34 | `background: rose-soft; border-radius: 50%` |
| Ikon bunga | (127, 34) | 20×20 | `bunga.svg` |
| Wordmark — tautan ke `#top` | (166, 30) | 149×29 | Sentient Regular 26/110%, −0.47 px, `ink` |
| Tautan “Keahlian” | (819, 32) | 58×24 | Hanken 15/160, `ink-2` |
| Tautan “Sedang dibangun” | (907, 32) | 115×24 | idem |
| Tautan “Pendidikan” | (1052, 32) | 73×24 | idem |
| Tombol “Kontak” | (1198, 24) | 122×40 | bg `accent`, radius 3, label Hanken 15/160 `accent-ink` di tengah |

Jarak antar tautan 30 px (box teks); celah tautan terakhir ke tombol 73 px. Tinggi baris tautan 24 px, sejajar tengah dengan tombol (pusat y ≈ 44).

**Mobile — 390×100, latar `paper`, garis `rule` 1 px di y=99**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Lingkaran bunga | (24, 18) | 28×28 | `rose-soft` |
| Ikon bunga | (30, 24) | 16×16 | `bunga.svg` |
| Wordmark | (60, 20) | 126×24 | Sentient Regular 22/110%, −1.8%, `ink` |
| Tombol “Kontak” | (282, 14) | 84×36 | bg `accent`, radius 3, label 15/160 `accent-ink` |
| Baris tautan | y = 63 | tinggi 20 | Hanken 13/155, `ink-2`; “Keahlian” x=24 (w50), “Sedang dibangun” x=94 (w100), “Pendidikan” x=214 (w64); jarak 20 px |

Tidak ada menu hamburger — ketiga tautan selalu tampil di baris kedua.

### 4.2 Hero

**Desktop — 1440×853 (`#hero`), latar `paper` + 4 gradien “air” (§2.3).** Teks di kolom kiri mulai x=120, potret di kanan.

| Elemen | Posisi | Ukuran | Tipografi / gaya |
|---|---|---|---|
| Nama “Masyrafiyah” | (120, 102) | 627×112 | Sentient Light 112/100%, −2.02 px, `ink` |
| Tagline “Hi! Saya mengubah kopi jadi kode.” | (120, 246) | 600×120 | Sentient Light Italic 52/116%, −1.14 px, `ink`; biarkan wrap alami menjadi 2 baris |
| Ombak tagline | (116, 377) | 232×17.4 | SVG ombak, `rose`, stroke 4.25 |
| Intro | (120, 402) | 470×60 | Hanken 18/165, `ink-2`; 2 baris |
| Tombol “Hubungi saya” | (120, 506) | 190×52 | bg `accent`, radius 3; label 15/160 `accent-ink` di tengah → tautan `#kontak` |
| Tautan “Lihat proyek” | (338, 520) | 83×24 | Hanken 15/160 `ink-2`, underline warna `rose` → `#proyek` |
| Label “Media sosial” | (120, 654) | 72×20 | Hanken 13/155 `muted` |
| X | (226, 652) | 10×24 | Hanken 15/160 `ink-2`, underline `plum` |
| Instagram | (262, 652) | 67×24 | underline `rose` |
| LinkedIn | (354, 652) | 56×24 | underline `blue` |
| GitHub | (438, 652) | 47×24 | underline `sage` |
| Kusen potret | (824, 158) | 508×629 | kartu kertas, radius 6.58, `padding: 20px` (bayangan kartu §2.4) |
| Foto Masyrafiyah | di dalam kusen, offset (20,20) | 468×586 | `<img>` `object-fit: cover`, latar `paper-2`, **sudut siku** (tanpa radius) |
| Kilau nama | (752, 128) | 48×48 | kilau amber-soft + amber |
| Kilau kecil | (805, 175) | 18×18 | kilau rose-soft + rose |
| Stiker hati | (1302, 140) | 46×46 | lingkaran `rose-soft`, cincin 2 px `card`, bayangan stiker; menimpa sudut kanan-atas kusen |
| Ikon hati | (1312, 152) | 26×26 | `hati-hero.svg` (isian `card`) |
| Stiker kopi | (804, 749) | 58×58 | lingkaran `amber-soft`, cincin 2 px `card`, bayangan stiker; menimpa sudut kiri-bawah kusen |
| Ikon kopi | (816, 759) | 34×34 | `kopi.svg`, rotasi −0.27° (boleh diabaikan) |
| Washi tape 1 | (861, 141.5) | 104×26, +5° | amber-soft / garis amber, 3 garis 2.5 px di x=25/51/77 |
| Washi tape 2 | (1204, 778) | 94×24, −5° | rose-soft / garis rose, 3 garis 2.5 px di x=22/46/69 |

Catatan: di file desain frame Hero desktop berotasi −0.14° dan mulai di y=89.73 (menumpuk 1.7 px di bawah navbar). **Rekomendasi:** abaikan rotasi −0.14° dan mulai Hero tepat di y=88; koordinat di atas sudah bebas rotasi.

**Mobile — 390×944, latar sama (gradien “air” diskalakan ke kotak 390×944)**

| Elemen | Posisi | Ukuran | Tipografi / gaya |
|---|---|---|---|
| Nama | (24, 26) | 314×56 | Sentient Light 56/100%, −1.8%, `ink` |
| Tagline | (24, 108) | 342×80 | Sentient Light Italic 34/118%, −0.75 px, `ink`; 2 baris |
| Ombak tagline | (24, 190) | 216×16.2 | `rose`, stroke 3.96 (lebar kurva 208.8) |
| Intro | (24, 214) | 342×78 | Hanken 16/160, `ink-2` (3 baris) |
| Tombol “Hubungi saya” | (24, 316) | 164×48 | bg `accent`, radius 3, label 15/160 `accent-ink` |
| Tautan “Lihat proyek” | (206, 328) | 83×24 | 15/160 `ink-2`, underline `rose`; celah 18 px dari tombol |
| Label “Media sosial” | (24, 396) | 72×20 | Hanken 13/155 `muted` |
| X / Instagram / LinkedIn / GitHub | y = 394; x = 124 / 152 / 232 / 300 | 10 / 67 / 56 / 47 × 24 | 15/160 `ink-2`, underline `plum` / `rose` / `blue` / `sage` |
| Kusen potret | (24, 460) | 342×419 | kartu kertas, radius 2, `padding: 18px` |
| Foto | di dalam kusen, offset (18,18) | 306×383 | `object-fit: cover`, latar `paper-2`, sudut siku |
| Stiker hati | (340, 446) | 40×40 | lingkaran `rose-soft` + cincin 2 px `card`, bayangan stiker mobile |
| Ikon hati | (349, 455) | 22×22 | `hati-hero.svg` |
| Stiker kopi | (8, 847) | 48×48 | lingkaran `amber-soft` + cincin 2 px `card`, bayangan stiker mobile |
| Ikon kopi | (18, 857) | 28×28 | `kopi.svg` |
| Kilau nama | (345, 42) | 24×24 | kilau amber |
| Kilau kecil | (371, 66) | 12×12 | kilau rose |
| Washi tape 1 | (49.8, 448.4) | 74×20, +4° | amber-soft / amber; garis 2 px di x=18/36/55 |
| Washi tape 2 | (275.5, 871.4) | 68×18, −4° | rose-soft / rose; garis 2 px di x=16/33/50 |

Konten berakhir di y≈895 (stiker kopi); sisa ruang bawah 49 px. Di layar < 390 px, foto ikut menyusut (`width: 100%`) dan dekorasi yang menempel tepi kanan (kilau, stiker) sebaiknya diberi `right` relatif kusen, bukan `left` tetap, agar tidak terpotong.

### 4.3 Keahlian (`#keahlian`)

**Desktop — 1440×763, latar `band-butter #FAEDD2`, pita warna 6 px di y=0 (6×240 px: rose, amber, sage, teal, plum, coral)**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Judul “Keahlian” | (120, 62) | 253×69 | S:2 Sentient Light 64/108%, −1.41 px, `ink` |
| Ombak judul | (122, 133) | 232×17.4 | `amber`, stroke 4.45 (lebar 224.27) |
| Catatan | (780, 86) | 540×28 | Hanken 17/165, `ink-2`, rata kanan: “Sembilan keahlian, dari antarmuka sampai infrastruktur.” |
| Grid kartu | kolom x = 120, 528, 936; baris y = 180, 348, 516 | kartu 384×150 | 3×3; jarak kolom 24 px, jarak baris 18 px; grid berakhir y=666 |

**Anatomi kartu skill (384×150, relatif kartu):** kartu kertas (§2.4) + pita hue 4 px di tepi atas + lingkaran 56 px `hue-soft` di (24,28) + ikon 34 px di (35,39) (tengah lingkaran: 24+11, 28+11) + nama di (98,30) Sentient Regular 30/112%, −1.8%, `ink` + kategori di (98,76) Hanken 14/150 `muted` + indeks di (320,30) kotak 40 px rata kanan, S:14 (13/155) warna `hue base`. *(Tinggi kotak teks: nama 34 px, kategori 21 px, indeks 20 px.)*

| # | Nama | Kategori | Hue base / soft | Ikon |
|---|---|---|---|---|
| 01 | TypeScript | Bahasa | blue `#2C5FA8` / `#D7E4F6` | `skill-typescript.svg` |
| 02 | AWS | Cloud | amber `#C9851B` / `#FBE8C4` | `skill-aws.svg` |
| 03 | React | Pustaka | teal `#23857F` / `#CFEAE5` | `skill-react.svg` |
| 04 | HTML5 | Markup | coral `#DD5C45` / `#FAD8CE` | `skill-html5.svg` |
| 05 | CSS | Stylesheet | rose `#CC4A72` / `#F9D5E0` | `skill-css.svg` |
| 06 | Node.js | Runtime | sage `#4E8E55` / `#D7EBD3` | `skill-nodejs.svg` |
| 07 | Java | Bahasa | mocha `#9A5A3A` / `#EFDACD` | `skill-java.svg` |
| 08 | MySQL | Basis data | plum `#7650A8` / `#E5DAF5` | `skill-mysql.svg` |
| 09 | Svelte | Framework | indigo `#5457C4` / `#DEDFF9` | `skill-svelte.svg` |

**Mobile — 390×604, latar `band-butter`, pita 4 px (6×65 px: rose, amber, sage, teal, plum, coral)**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Judul “Keahlian” | (24, 40) | 174×48 | S:3 Sentient Light 44/108%, −0.97 px, `ink` |
| Ombak judul | (29, 92) | 150×11.25 | `amber`, stroke 2.87 (lebar 145) |
| Catatan | (24, 120) | 342×48 | Hanken 15/160, `ink-2` (2 baris) |
| Grid kartu | kolom x = 24, 141, 258; baris y = 188, 315, 442 | kartu 108×124 | 3×3; jarak kolom 9 px, jarak baris 3 px |

**Anatomi kartu skill mobile (108×124, relatif kartu):** kartu kertas + pita hue 3 px + lingkaran 38 px `hue-soft` di (10,16) + ikon 22 px di (18,24) + nama di (10,62) Sentient Regular 17/112%, −1.8%, `ink` + kategori di (10,88) Hanken 12/160 `muted` + indeks kotak 32 px rata kanan di (66,16) Hanken 11/150 warna hue base.

### 4.4 Proyek — “Sedang dibangun” (`#proyek`)

**Desktop — 1440×664, latar `paper`**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Judul “Sedang dibangun” | (120, 72) | 504×69 | S:2 64/108%, −1.41 px, `ink` |
| Ombak judul | (378, 144) | 224×16.8 | `coral`, stroke 4.29 (lebar 216.53) |
| Catatan | (984, 96) | 300×28 | Hanken 17/165 `ink-2`, rata kanan: “Tiga hal yang sedang saya bangun.” |
| Ikon senyum | (1292, 96) | 28×28 | `senyum.svg` |
| Grid kartu | kolom x = 120, 528, 936; y = 180 | kartu 384×400 | 3 kolom, jarak 24 px; berakhir y=580 |

**Anatomi kartu proyek desktop (384×400, relatif kartu):**

| Bagian | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Kartu | (0,0) | 384×400 | kartu kertas (§2.4), radius 2 |
| Plakat | (0,0) | 384×148 | latar `hue-soft`, border 1 px `hue-base`, radius `2px 2px 0 0` |
| Pita atas | (0,0) | 384×4 | `hue-base`, radius atas 2 |
| Indeks (“01”) | (300, 82) | 60×44 | Sentient Light 44/100%, −2.2%, `ink`, rata kanan |
| Ikon proyek | (45, 45) | 62×62 | `proyek-1.svg` dst. |
| Kilau plakat | (327, 27) | 22×22 | kilau sesuai hue (mis. `a6c07a7dd7ff2ba6.svg` untuk proyek 1) |
| Chip tag | (24, 172) | 112×28 | latar `hue-soft`, radius 3, label S:14 13/155 `hue-base` di tengah |
| Judul proyek | (24, 212) | 336×34 | Sentient Regular 30/112%, −1.8%, `ink` |
| Deskripsi | (24, 254) | 336×48 | Hanken 15/160 `ink-2` |
| Garis kaki | (24, 338) | 336×1 | `rule` |
| Kilau status | (24, 353) | 14×14 | kilau `hue-soft` + `hue-base` |
| Teks status | (42, 349) | 108×21 | Hanken 14/150 `ink` — “Sedang dibangun” |

**Mobile — 390×1270, latar `paper`**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Judul “Sedang dibangun” | (24, 40) | 346×48 | S:3 44/108%, −0.97 px, `ink` |
| Ombak judul | (200, 92) | 156×11.7 | `coral`, stroke 2.99 (lebar 150.8) |
| Catatan | (24, 116) | 290×24 | Hanken 15/160 `ink-2` |
| Ikon senyum | (329, 117) | 22×22 | `senyum.svg` |
| Kartu | x=24; y = 164, 518, 872 | 342×334 | jarak antar kartu 20 px; berakhir y=1206 |

**Anatomi kartu proyek mobile (342×334, relatif kartu):** plakat 342×112 `hue-soft` + border 1 px `hue-base` + pita atas 4 px; indeks kotak 50 px rata kanan di (272,60) Sentient Light 36/100%, −2.2%; ikon 48 px di (26,34); kilau 18 px di (303,21); chip 104×26 di (20,130) radius 3, label 12/160 `hue-base`; judul di (20,168) lebar 302, Sentient Regular 24/112%, −1.8%; deskripsi di (20,202) 302×42, Hanken 14/150 `ink-2`; garis kaki di (20,284) 302×1 `rule`; kilau status 13 px di (22,299); teks status di (38,295) kotak 100 px, Hanken 13/155 `ink`.

**Data 3 proyek (sama untuk desktop & mobile):**

| # | Hue | Tag chip | Judul | Deskripsi | Status | Ikon (D → M) |
|---|---|---|---|---|---|---|
| 01 | rose | Situs ini | Portofolio pribadi | Situs yang sedang Anda lihat, dibangun bertahap sambil belajar. | Sedang dibangun | `c56187c114d9b652.svg` → `7d6f3a75475d3ccf.svg` |
| 02 | amber | Latihan | Komponen UI pertama | Latihan merancang tombol, kartu, dan formulir yang konsisten dan mudah dipakai. | Sedang dibangun | `b02dca2d803ebb2e.svg` → `22b602c52322341c.svg` |
| 03 | teal | Catatan | Catatan TypeScript | Catatan belajar tipe dan antarmuka TypeScript, dirapikan sedikit demi sedikit. | Sedang dibangun | `970b4a3434117b9f.svg` → `241b31312f71cc1a.svg` |

Kartu proyek tidak berupa tautan di desain (belum ada halaman tujuan) — jangan tambahkan `href="#"`; jika nanti ada studi kasus, bungkus dengan tautan dan tambahkan state hover.

### 4.5 Pendidikan (`#pendidikan`)

**Desktop — 1440×672, latar `ink-band #2A1A33` + gradien `night-plum` & `night-rose`, pita 5 warna 6 px di y=0 (5×288 px: plum, teal, amber, rose, blue)**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Judul “Pendidikan” | (120, 104) | 330×69 | S:2 64/108%, −1.41 px, `accent-ink #FDF7EE` |
| Ombak judul | (127, 176) | 300×22.5 | `butter #F4DFA6`, stroke 5.75 (lebar 290) |
| Subjudul | (120, 204) | 440×28 | Hanken 17/165, `on-ink-muted #D6C5DC`: “Riwayat pendidikan sedang disusun.” |
| Kartu riwayat | (596, 96) | 724×492 | latar `card`, radius 2, **tanpa border**, bayangan kartu + inset lit-edge; `overflow: visible` untuk tape |

**Anatomi kartu pendidikan desktop (724×492, relatif kartu; padding 48 px):**

| Bagian | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Pita atas kartu | (0,0) | 724×6 | 5 segmen 144.8 px: plum, teal, amber, rose, blue |
| Chip status | (48, 44) | 142×30 | latar `amber-soft`, radius 3, label S:14 13/155 `amber` di tengah: “Sedang disusun” |
| Judul kartu | (48, 88) | 560×43 | S:6 Sentient Regular 38/112%, −0.68 px, `ink`: “Riwayat pendidikan” |
| Isi pengantar | (48, 146) | 600×26 | Hanken 16/160 `ink-2` (1 baris) |
| Garis baris 1 / 2 / 3 | y = 206 / 274 / 342, x=48 | 628×1 | `rule` |
| Garis bawah baris | y = 410, x=48 | 628×1 | `rule` |
| Lingkaran baris | (48, line+13) | 42×42 | latar `hue-soft` (baris 1 amber-soft, 2 rose-soft, 3 teal-soft) |
| Ikon baris | (57, line+22) | 24×24 | `pendidikan-baris-1/2/3.svg` |
| Judul baris | (102, line+9) | — | Sentient Regular 22/114%, −1.8%, `ink` |
| Deskripsi baris | (102, line+40) | 360×21 | Hanken 14/150 `ink-2` |
| Status baris | (540, line+12) | 136×20 | S:14 13/155, rata kanan, warna hue base: “Menyusul” |
| Kilau catatan kaki | (50, 440) | 13×13 | kilau amber |
| Catatan kaki | (68, 436) | 480×21 | Hanken 14/150 `muted`: “Akan diperbarui saat datanya tersedia.” |
| Washi tape 1 | (20.95, −13.32) | 96×24, +4° | amber-soft / amber, garis 2.5 px di x=23/47/71 |
| Washi tape 2 | (610.34, −5.83) | 90×22, −4° | rose-soft / rose, garis 2.5 px di x=21/44/66 |

**Data 3 baris pendidikan:**

| Baris (line) | Judul | Deskripsi | Hue | Status | Ikon (D → M) |
|---|---|---|---|---|---|
| 1 (y=206) | Institusi | Nama sekolah atau kampus. | amber | Menyusul | `2f0c3a8f027981fb.svg` → `c7318169bddde195.svg` |
| 2 (y=274) | Program | Jurusan atau bidang studi. | rose | Menyusul | `6d1676493710bce4.svg` → `af4b8cf2cdfe2fbb.svg` |
| 3 (y=342) | Tahun | Periode atau status studi. | teal | Menyusul | `916b6e22f5b817ee.svg` → `b7df0b577fb0760d.svg` |

**Dekorasi desktop (relatif section Pendidikan):** bunga 88 px di (136,422) · kupu-kupu 56 px di (258,508) · kilau 30 px di (239,401) · kilau 16 px di (201,378) · kilau 11 px di (121,401) · kilau 13 px di (316,474) · bintang 18 px di (1343,67) · bintang 10 px di (1381,105) · bintang 12 px di (1306,106) · kilau amber 22 px di (1237,145) [kartu: (641,49)] · kilau rose 11 px di (1269,177) [kartu: (673,81)]. Catatan: bunga & kilau besar berada **di belakang/sekitar** kartu di area kiri-bawah section; bintang di kanan-atas.

**Mobile — 390×836, latar `ink-band` + 2 gradien malam versi mobile, pita 4 px (5×78 px: plum, teal, amber, rose, blue)**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Judul “Pendidikan” | (24, 40) | 227×48 | S:3 44/108%, −0.97 px, `accent-ink` |
| Ombak judul | (33, 91) | 200×15 | `butter`, stroke 3.83 (lebar 193.33) |
| Subjudul | (24, 120) | 320×24 | Hanken 15/160 `on-ink-muted` |
| Kartu riwayat | (24, 300) | 342×464 | kartu kertas, radius 2, tanpa border, bayangan kartu |

**Anatomi kartu pendidikan mobile (342×464, relatif kartu; padding 22 px):** pita atas 4 px (5×68.4: plum, teal, amber, rose, blue) · chip (22,26) 110×26 `amber-soft`, label 12/160 `amber` · judul (22,64) lebar 306, Sentient Regular 30/114%, −1.8%, `ink` · pengantar (22,110) 306×48, Hanken 15/160 `ink-2` (2 baris) · garis baris di y=184, 256, 328 dan garis bawah di y=400, x=22, lebar 298, `rule` · tiap baris (tinggi 72): lingkaran 38 px di (22, line+16), ikon 21 px di (31, line+25), judul di (70, line+11) Sentient Regular 20/114%, −1.8%, `ink`, deskripsi di (70, line+37) lebar 240, Hanken 13/155 `ink-2`, status kotak 96 px rata kanan di (224, line+13), Hanken 12/160 hue base · kilau catatan kaki 12 px di (24,422) · catatan kaki di (42,418) lebar 280, Hanken 12/160 `muted` · washi tape 1 di (1.63,−8) 58×16 +4° (garis 2 px di x=14/28/43) · washi tape 2 di (284.54,−3.6) 54×15 −4° (garis 2 px di x=13/26/40).

**Dekorasi mobile (relatif section):** bunga 64 px di (133,204) · kupu-kupu 42 px di (206,247) · kilau 24 px di (213,200) · kilau 12 px di (185,192) · kilau 10 px di (134,203) · kilau 11 px di (246,231) · bintang 16 px di (344,44) · bintang 9 px di (370,74) · bintang 11 px di (323,69) · kilau kartu 18 px di (319,335) [kartu: (295,35)] · kilau kartu 9 px di (342,358) [kartu: (318,58)].

### 4.6 Kontak (`#kontak`)

**Desktop — 1440×764, latar `band-blush #FAE3D9`** — dua kolom: info di kiri (x=120, lebar 380), kartu formulir di kanan (x=584, lebar 736).

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Judul “Hubungi saya” | (120, 100) | 397×69 | S:2 64/108%, −1.41 px, `ink` |
| Ombak judul | (158, 170) | 296×22.2 | `accent`, stroke 5.67 (lebar 286.13) |
| Lingkaran pesan | (540, 104) | 54×54 | `card`, border 1 px `card-edge`, radius 50%, bayangan lingkaran |
| Ikon pesan | (551, 115) | 32×32 | `pesan-kontak.svg` |
| Kilau kontak | (545, 77) | 22×22 | kilau amber |
| Ajakan | (120, 194) | 380×60 | Hanken 18/165 `ink-2` (2 baris) |
| Garis info | (120, 304) | 380×1 | `rule-2` |
| Lingkaran amplop | (120, 326) | 42×42 | `card`, border 1 px `card-edge`, bayangan lingkaran |
| Ikon amplop | (129, 335) | 24×24 | `amplop.svg` |
| Label “Formulir kontak” | (176, 336) | — | Hanken 14/150 `ink` |
| Catatan balasan | (120, 384) | 360×22 | Hanken 14/160 `muted` |
| Kartu formulir | (584, 80) | 736×608 | kartu kertas, radius 2, bayangan kartu + inset lit-edge |

**Anatomi kartu formulir desktop (736×608, relatif kartu):**

| Bagian | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Bingkai tipis dalam | (14, 14) | 708×580 | border 1 px `card-edge` (tanpa latar), radius 2 |
| Pita 4 warna | (14, 14) | 4×177×6 | rose, amber, sage, blue — menutupi sisi atas bingkai |
| Label “Nama” | (44, 52) | 37×21 | S:13 14/150 `ink` |
| Input Nama | (44, 80) | 312×26 | teks 16/160 — placeholder `muted`, isi `ink` |
| Garis Nama | (44, 112) | 312×2 | `accent` (state fokus pada desain) |
| Label “Email” | (380, 52) | 35×21 | S:13 |
| Input Email | (380, 80) | 312×26 | S:11 16/160 |
| Garis Email | (380, 112) | 312×1 | `rule-2` |
| Label “Subjek” | (44, 136) | 42×21 | S:13 |
| Input Subjek | (44, 164) | 648×26 | S:11 |
| Garis Subjek | (44, 196) | 648×1 | `rule-2` |
| Label “Pesan” | (44, 220) | 37×21 | S:13 |
| Area Pesan (teks) | (44, 248) | 648×92 | S:11 16/160, 3 baris; garis tulis 648×1 di y = 272, 306, 340 (jarak 34 px; dua pertama `rule`, terakhir `rule-2`) |
| Penghitung “0/500” | (632, 352) | 60×19 | S:15 12/160 `muted`, rata kanan |
| Checkbox persetujuan | (44, 412) | 20×20 | `card`, border 1 px `ink`, radius 2 |
| Teks persetujuan | (76, 412) | 580×21 | S:13 14/150 `ink-2`: “Saya setuju untuk dihubungi melalui email.” |
| Tombol “Kirim” | (44, 464) | 160×50 | bg `accent`, radius 3, label 15/160 `accent-ink` di tengah; ikon kirim 18 px di (167,480) kartu = (123,16) tombol |
| Catatan reCAPTCHA | (44, 538) | 648×19 | S:15 12/160 `muted` |

**Mobile — 390×924, latar `band-blush` (satu kolom)**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Judul “Hubungi saya” | (24, 40) | 273×48 | S:3 44/108%, −0.97 px, `ink` |
| Ombak judul | (34, 87) | 240×18 | `accent`, stroke 4.6 (lebar 232) |
| Lingkaran pesan | (313, 46) | 40×40 | `card` + border `card-edge`, bayangan lingkaran mobile |
| Ikon pesan | (321, 54) | 24×24 | `pesan-kontak.svg` |
| Kilau kontak | (316, 26) | 16×16 | kilau amber |
| Ajakan | (24, 112) | 342×52 | Hanken 16/160 `ink-2` (2 baris) |
| Garis info | (24, 184) | 342×1 | `rule-2` |
| Lingkaran amplop | (24, 202) | 38×38 | `card` + border `card-edge`, bayangan lingkaran mobile |
| Ikon amplop | (32, 210) | 22×22 | `amplop.svg` |
| Label “Formulir kontak” | (74, 211) | — | Hanken 14/150 `ink` |
| Catatan balasan | (24, 254) | 342×21 | Hanken 13/160 `muted` |
| Kartu formulir | (24, 300) | 342×578 | kartu kertas, radius 2 |

**Anatomi kartu formulir mobile (342×578, relatif kartu):** bingkai tipis dalam (10,10) 322×558 border 1 px `card-edge` · pita 4 warna (10,10) 4×80.5×5: rose, amber, sage, blue · label Nama (22,40), input (22,62) lebar 298, garis (22,92) 298×2 `accent` · label Email (22,108), input (22,130), garis (22,160) 298×1 `rule-2` · label Subjek (22,176), input (22,198), garis (22,228) 298×1 `rule-2` · label Pesan (22,244), area pesan mulai (22,266) lebar 298, garis tulis di y=312, 344, 376 (jarak 32 px; dua `rule`, terakhir `rule-2`) · penghitung (260,348) kotak 60 rata kanan · checkbox (22,398) 20×20 + teks (54,398) lebar 266, 13/155 `ink-2` (boleh 2 baris) · tombol Kirim (22,452) 298×48, label 15/160 `accent-ink`, ikon 16 px di (282,468) kartu = (260,16) tombol · catatan reCAPTCHA (22,516) 298×38 (2 baris), 12/160 `muted`. Semua input mobile: teks 15/160 (S:12), placeholder `muted`.

### 4.7 Footer

**Desktop — 1440×168, latar `paper`, pita 6 warna 6 px di y=0 (6×240 px: rose, tangerine, amber, sage, teal, blue)**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Wordmark “Masyrafiyah” | (120, 42) | 149×29 | S:8 Sentient Regular 26/110%, −0.47 px, `ink` |
| Ikon hati | (271, 45) | 22×22 | `hati-footer.svg` (rose + rose-soft) |
| Hak cipta | (120, 88) | 287×20 | S:14 Hanken 13/155 `muted`: “© 2026 Masyrafiyah. Seluruh hak cipta dilindungi.” |
| Tautan “Kebijakan Privasi” | (1059, 77.5) | 126×21 | Hanken 14/150 `ink-2`, underline `teal #23857F`, rata kanan |
| Tautan “Kebijakan Cookie” | (1185, 77.5) | 148×21 | Hanken 14/150 `ink-2`, underline `rose #CC4A72`, rata kanan |

> **Rekomendasi koreksi:** di desain tepi kanan tautan “Kebijakan Cookie” jatuh di x≈1333, melewati tepi container (1320) sekitar 13 px. Sejajarkan tepi kanan tautan ke 1320 (`justify-content: space-between` pada baris footer atau `right: 120px`), sehingga “Kebijakan Privasi” bergeser ke x≈1046.

**Mobile — 390×152, latar `paper`, pita 6 warna 4 px di y=0 (6×65 px: rose, tangerine, amber, sage, teal, blue)**

| Elemen | Posisi | Ukuran | Gaya |
|---|---|---|---|
| Wordmark | (24, 30) | 126×24 | Sentient Regular 22/110%, −1.8%, `ink` |
| Ikon hati | (154, 34) | 18×18 | `hati-footer.svg` versi mobile |
| Hak cipta | (24, 68) | 287×20 | Hanken 13/155 `muted` |
| “Kebijakan Privasi” | (76, 100) | 126×21 | Hanken 14/150 `ink-2`, underline `teal`, rata kanan |
| “Kebijakan Cookie” | (218, 100) | 148×21 | Hanken 14/150 `ink-2`, underline `rose`, rata kanan — tepi kanan 366 = margin 24 |

---

## 5. Inventaris copy lengkap

Semua teks di bawah **verbatim** dari desain dan identik di desktop & mobile (kecuali disebut lain). Jangan mengubah tanda baca, kapitalisasi, atau ejaan.

### 5.1 Navbar & Hero

| Lokasi | Teks |
|---|---|
| Wordmark | `Masyrafiyah` |
| Tautan nav (3) | `Keahlian` · `Sedang dibangun` · `Pendidikan` |
| Tombol nav | `Kontak` |
| Nama besar | `Masyrafiyah` |
| Tagline (italic) | `Hi! Saya mengubah kopi jadi kode.` |
| Intro | `Software Engineer asal Indonesia yang menyukai design system dan pengembangan frontend.` |
| Tombol utama | `Hubungi saya` |
| Tautan sekunder | `Lihat proyek` |
| Label sosial | `Media sosial` |
| Tautan sosial (4) | `X` · `Instagram` · `LinkedIn` · `GitHub` |

### 5.2 Keahlian

Judul: `Keahlian` · Catatan: `Sembilan keahlian, dari antarmuka sampai infrastruktur.`

| Indeks | Nama | Kategori |
|---|---|---|
| `01` | `TypeScript` | `Bahasa` |
| `02` | `AWS` | `Cloud` |
| `03` | `React` | `Pustaka` |
| `04` | `HTML5` | `Markup` |
| `05` | `CSS` | `Stylesheet` |
| `06` | `Node.js` | `Runtime` |
| `07` | `Java` | `Bahasa` |
| `08` | `MySQL` | `Basis data` |
| `09` | `Svelte` | `Framework` |

### 5.3 Proyek — “Sedang dibangun”

Judul: `Sedang dibangun` · Catatan: `Tiga hal yang sedang saya bangun.` · Status semua kartu: `Sedang dibangun`

| # | Tag chip | Judul | Deskripsi |
|---|---|---|---|
| `01` | `Situs ini` | `Portofolio pribadi` | `Situs yang sedang Anda lihat, dibangun bertahap sambil belajar.` |
| `02` | `Latihan` | `Komponen UI pertama` | `Latihan merancang tombol, kartu, dan formulir yang konsisten dan mudah dipakai.` |
| `03` | `Catatan` | `Catatan TypeScript` | `Catatan belajar tipe dan antarmuka TypeScript, dirapikan sedikit demi sedikit.` |

### 5.4 Pendidikan

Judul: `Pendidikan` · Subjudul: `Riwayat pendidikan sedang disusun.`
Kartu — chip: `Sedang disusun` · judul: `Riwayat pendidikan` · pengantar: `Catatan ini masih kosong. Saat detailnya siap, tiga bagian berikut akan terisi:`

| Baris | Judul | Deskripsi | Status |
|---|---|---|---|
| 1 | `Institusi` | `Nama sekolah atau kampus.` | `Menyusul` |
| 2 | `Program` | `Jurusan atau bidang studi.` | `Menyusul` |
| 3 | `Tahun` | `Periode atau status studi.` | `Menyusul` |

Catatan kaki: `Akan diperbarui saat datanya tersedia.`

### 5.5 Kontak

Judul: `Hubungi saya` · Ajakan: `Punya pertanyaan atau ide? Kirim pesan, mari berdiskusi.` · Label info: `Formulir kontak` · Catatan balasan: `Balasan dikirim ke alamat email yang Anda cantumkan.`

| Field | Label | Placeholder | Catatan |
|---|---|---|---|
| Nama | `Nama` | `Nama lengkap` | Desain menampilkan garis fokus biru 2 px (state fokus) |
| Email | `Email` | `nama@email.com` | Garis 1 px `rule-2` |
| Subjek | `Subjek` | `Topik yang ingin dibahas` | Garis 1 px `rule-2` |
| Pesan | `Pesan` | `Tulis pesan Anda di sini...` | Area 3 baris, penghitung `0/500` |

Checkbox: `Saya setuju untuk dihubungi melalui email.` · Tombol: `Kirim` · Catatan kecil: `Situs ini dilindungi oleh reCAPTCHA dan berlaku Kebijakan Privasi serta Ketentuan Layanan.`

### 5.6 Footer

Wordmark: `Masyrafiyah` · Hak cipta: `© 2026 Masyrafiyah. Seluruh hak cipta dilindungi.` · Tautan: `Kebijakan Privasi` · `Kebijakan Cookie`

### 5.7 Metadata & teks tambahan (Rekomendasi — tidak ada di desain)

| Tempat | Isi yang disarankan |
|---|---|
| `<html lang="id">` | Bahasa Indonesia |
| `<title>` | `Masyrafiyah — Software Engineer & Frontend Developer` |
| `<meta name="description">` | `Portofolio Masyrafiyah, Software Engineer asal Indonesia yang menyukai design system dan pengembangan frontend.` |
| `og:title` / `og:description` | Sama dengan title/description di atas |
| `og:type`, `og:url`, `og:image` | `website`, URL produksi (isi setelah domain ada), `/og-image.png` (1440×760) |
| `twitter:card` / `twitter:image` | `summary_large_image`, `/og-image.png` |
| Alt foto hero | `Foto Masyrafiyah` (atau deskripsi singkat penampilan) |
| Pesan sukses form | `Terima kasih! Pesan Anda sudah terkirim. Balasan akan dikirim ke email yang Anda cantumkan.` |
| Pesan gagal form | `Maaf, pesan belum terkirim. Periksa koneksi Anda lalu coba lagi.` |
| Validasi | Nama wajib (2–80 karakter) · Email wajib & format valid · Subjek wajib (3–120 karakter) · Pesan wajib (10–500 karakter) · Persetujuan wajib dicentang |
| Halaman kebijakan | `/kebijakan-privasi` dan `/kebijakan-cookie` (buat versi minimal) |
| `noscript` | `Formulir ini memerlukan JavaScript. Silakan hubungi lewat email.` (opsional) |

---

## 6. Pecahan komponen & state

Desain tidak punya komponen Figma; daftar ini adalah dekomposisi yang disarankan untuk kode (React/Vue/Astro component atau partial HTML + CSS).

| Komponen | Varian | Ukuran kunci | Catatan implementasi |
|---|---|---|---|
| `Button` | primary (`Hubungi saya`, `Kontak`, `Kirim`) | 190×52 · 122×40 · 160×50 (D); 164×48 · 84×36 · 298×48 (M) | `background: var(--accent); color: var(--accent-ink); border-radius: 3px; font: 15px/160% Hanken`; tombol “Kirim” punya ikon `kirim.svg` absolut kanan 19 px (D) / 22 px (M) |
| `NavLink` | desktop 15/160 · mobile 13/155 | tinggi 20–24 | `ink-2`; hover: underline 2 px `accent`; mobile ada di baris kedua |
| `UnderlineLink` | `Lihat proyek` (rose), sosial (plum/rose/blue/sage), footer (teal/rose) | 15/160; footer 14/150 | `text-decoration: underline; text-decoration-color: var(--hue); text-underline-offset: 3px; text-decoration-thickness: 1px`; hover: `2px` |
| `Wordmark` | desktop 26/110%, mobile 22/110% | 149×29 / 126×24 | Sentient Regular 400, `ink`, dengan lingkaran bunga di kiri (34/28 px) — satu blok brand |
| `SectionHeader` | light (Keahlian, Proyek, Kontak) · dark (Pendidikan) | judul 64/108% D, 44/108% M | Terdiri dari judul + ombak + catatan (catatan rata kanan atau di bawah judul, lihat §4) |
| `ColorRibbon` | 6 warna, 5 warna, 4 warna, hue tunggal | tinggi 6/4 px; di kartu 3–6 px | Lihat §3.4 |
| `Squiggle` | 5 varian warna & skala | lihat tabel ombak §3.4 | Satu `<svg>` + `currentColor`, `vector-effect: non-scaling-stroke` jangan dipakai (stroke ikut skala) |
| `WashiTape` | amber +4°/+5°, rose −4°/−5° | 4 ukuran | Lihat §3.4 |
| `Sticker` | `heart` (rose-soft), `coffee` (amber-soft) | 46/58 D, 40/48 M | Lingkaran + cincin dalam 2 px + bayangan stiker + ikon di tengah; `position: absolute` di atas kusen foto |
| `IconCircle` | `message` (54/40), `envelope` (42/38) | D / M | Lingkaran `card` + border `card-edge` + bayangan lingkaran + ikon SVG |
| `SkillCard` | 9 hue; D 384×150 · M 108×124 | lihat §4.3 | `overflow: hidden` (pita menempel di sudut radius); grid 3 kolom |
| `ProjectCard` | 3 hue; D 384×400 · M 342×334 | lihat §4.4 | Plakat atas `hue-soft` + border 1 px `hue-base`; bukan tautan |
| `EducationCard` | 1 kartu + 3 baris hue | 724×492 · 342×464 | `overflow: visible` (washi tape keluar dari tepi atas); tanpa border; pita 5 warna |
| `Chip` | amber-soft, rose-soft, teal-soft | D 112×28 / 104×26 / 142×30 / 110×26; M 104×26 / 110×26 | `border-radius: 3px`, label 1 baris di tengah |
| `Field` | text, email, textarea; state default/fokus/isi/error/disabled | D 312 atau 648 lebar; M 298 | Gaya “garis bawah”: tanpa kotak, latar transparan, label di atas, garis bawah 1 px `rule-2`; fokus: garis 2 px `accent` (seperti field Nama di desain); error: garis 2 px `error` + pesan 13/155 `error`; isi: warna `ink` |
| `Textarea` | 3 baris tulis | D 648×92 (garis y=272/306/340); M 298×110 (garis y=312/344/376) | Garis latar `repeating-linear-gradient` setiap 34 px (D) / 32 px (M); `resize: none`; penghitung `n/500` di kanan bawah |
| `Checkbox` | unchecked / checked / error / focus | 20×20 | `accent-color: var(--accent)` atau custom SVG centang `accent-ink`; label 14/150 (D) / 13/155 (M) |
| `Counter` | `0/500` | 60 lebar, rata kanan | Diperbarui saat mengetik (`input` event) |
| `FormCard` | desktop 736×608 · mobile 342×578 | lihat §4.6 | Kartu + bingkai tipis dalam + pita 4 warna |
| `Footer` | — | 1440×168 · 390×152 | Pita 6 warna, wordmark + hati, hak cipta, 2 tautan kebijakan |
| `MetaBar`/`FooterLinks` | — | — | Tautan kanan: pakai `display:flex; gap:16px` (M) dan rata kanan container 1320 (D, rekomendasi koreksi) |

### 6.1 State interaktif (Rekomendasi — tidak digambar di desain)

| Elemen | Default | Hover | Active | Focus-visible | Disabled |
|---|---|---|---|---|---|
| Tombol primer | `accent` / `accent-ink` | `filter: brightness(0.92)` | `filter: brightness(0.85)` | `outline: 2px solid var(--focus); outline-offset: 3px` (di atas pita gelap: `outline-color: var(--butter)`) | `background:#9DB3D2; color:#FDF7EE; cursor:not-allowed` |
| Tautan teks | underline tipis hue | underline 2 px, `color: var(--ink)` | underline 2 px | outline 2 px `accent`, offset 3 px, radius 2 | — |
| Nav link | `ink-2` tanpa garis | underline 2 px `accent`, offset 4 px | — | outline 2 px | — |
| Field | garis 1 px `rule-2` (Nama 2 px `accent` hanya saat fokus) | garis `ink-2` | garis 2 px `accent` | garis 2 px `accent` + `outline: none` (indikator = garis) | teks & garis `rule`, latar `paper-2`, `cursor:not-allowed` |
| Field error | — | — | — | garis 2 px `error` | pesan error 13/155 `error` di bawah field + `aria-invalid="true"` |
| Checkbox | border `ink`, latar `card` | border `accent` | — | `outline: 2px solid var(--focus); outline-offset: 2px` | — |
| Kartu skill/proyek | seperti desain | opsional: `transform: translateY(-2px)` + bayangan kartu lebih dalam, `transition: 160ms ease` | — | — | — |

**Transisi & gerak:** `transition: background-color .15s, color .15s, box-shadow .2s, transform .2s`. Hormati `@media (prefers-reduced-motion: reduce)` → matikan transisi, smooth scroll, dan transform hover.

---

## 7. Interaksi & perilaku

### 7.1 Peta tautan & aksi

| Elemen | Aksi |
|---|---|
| Wordmark (navbar & footer) | Gulir ke atas (`#top` / `#hero`) |
| Nav “Keahlian” · “Sedang dibangun” · “Pendidikan” | `#keahlian` · `#proyek` · `#pendidikan` |
| Tombol “Kontak” (navbar) | `#kontak` |
| Tombol “Hubungi saya” (hero) | `#kontak` |
| Tautan “Lihat proyek” (hero) | `#proyek` |
| “X” · “Instagram” · “LinkedIn” · “GitHub” | URL eksternal dari konfigurasi; `target="_blank" rel="noopener noreferrer"` |
| “Kebijakan Privasi” · “Kebijakan Cookie” | `/kebijakan-privasi` · `/kebijakan-cookie` |
| Form kontak | Submit via JavaScript ke endpoint (lihat §7.3) |

**Konfigurasi terpusat (Rekomendasi):** jangan menebak username/URL sosial yang tidak ada di desain. Simpan di satu tempat, misalnya `src/data/site.js`:

```js
export const site = {
  name: "Masyrafiyah",
  email: "",                      // isi email asli bila ingin ditampilkan
  social: {
    x: "", instagram: "", linkedin: "", github: "" // isi URL profil asli
  },
  formEndpoint: "/api/kontak",    // atau URL Formspree/Web3Forms
  policies: { privacy: "/kebijakan-privasi", cookies: "/kebijakan-cookie" }
};
```

Jika salah satu URL sosial masih kosong, render sebagai teks biasa (tanpa `<a>`) daripada tautan mati.

### 7.2 Navigasi & scroll

- Semua navigasi antar-section memakai tautan anchor asli `<a href="#keahlian">` — tetap berfungsi tanpa JavaScript.
- `html { scroll-behavior: smooth }` + `section[id] { scroll-margin-top: 88px }` (mobile `100px`) agar judul section tidak tertutup navbar sticky.
- Navbar: `position: sticky; top: 0; z-index: 50; background: var(--paper); border-bottom: 1px solid var(--rule)`. Di desain navbar tidak sticky; ini peningkatan yang disarankan dan tidak mengubah tampilan saat halaman di posisi atas.
- **Opsional:** sorot tautan aktif dengan `IntersectionObserver` (tambahkan underline 2 px `accent` pada tautan yang section-nya sedang terlihat).
- Fokus setelah klik anchor: browser memindahkan fokus ke target; pastikan target section punya `tabindex="-1"` dan `outline: none` agar tidak muncul kotak fokus di seluruh section.

### 7.3 Formulir kontak

**Markup & atribut yang disarankan**

| Field | `name` | `type` | Atribut |
|---|---|---|---|
| Nama | `name` | `text` | `required`, `minlength="2"`, `maxlength="80"`, `autocomplete="name"` |
| Email | `email` | `email` | `required`, `maxlength="254"`, `autocomplete="email"`, `inputmode="email"` |
| Subjek | `subject` | `text` | `required`, `minlength="3"`, `maxlength="120"` |
| Pesan | `message` | `textarea` | `required`, `minlength="10"`, `maxlength="500"`, `rows="3"` |
| Persetujuan | `consent` | `checkbox` | `required` |
| Honeypot | `company` | `text` | tersembunyi (`.sr-only`/off-screen), `tabindex="-1"`, `autocomplete="off"` |

**Alur & state**

1. **Awal:** semua field kosong; garis Nama 2 px `accent` (default desain) — *(Rekomendasi: jadikan garis fokus untuk semua field saat fokus, dan garis Nama di desain dianggap sebagai contoh state fokus)*.
2. **Mengetik:** garis bawah berubah `accent` 2 px pada field aktif; penghitung pesan diperbarui `0/500` → `{jumlah}/500`.
3. **Blur/Submit (validasi):** validasi HTML + pesan kustom berbahasa Indonesia di bawah field:
   - “Nama minimal 2 karakter.” · “Masukkan alamat email yang valid.” · “Subjek minimal 3 karakter.” · “Pesan minimal 10 karakter.” · “Centang persetujuan untuk melanjutkan.”
   - Field error: garis 2 px `error #8F3830`, `aria-invalid="true"`, `aria-describedby` menunjuk pesan error; fokus pindah ke field error pertama.
4. **Submit valid:** tombol `disabled`, label sementara `Mengirim…` (Rekomendasi), kirim `POST` JSON/FormData ke `formEndpoint` berisi `name, email, subject, message, consent, company`.
5. **Sukses (2xx):** reset form + penghitung ke `0/500`; tampilkan pesan sukses di region `role="status"` di dalam kartu formulir (di atas tombol atau menggantikan isi kartu); fokus ke pesan sukses.
6. **Gagal (jaringan/4xx/5xx):** aktifkan kembali tombol; tampilkan pesan error di region `role="alert"`; jangan hapus isian pengguna.
7. **Double submit dicegah** dengan flag in-flight + tombol disabled.

**Anti-spam & privasi**

- Honeypot + cek waktu buka halaman (tolak jika < 3 detik).
- Catatan reCAPTCHA di desain adalah teks statis. Bila memakai reCAPTCHA v3, muat skrip hanya setelah interaksi pertama/consent, jangan letakkan kunci rahasia di klien, dan verifikasi token di server. Alternatif tanpa Google: Cloudflare Turnstile.
- Backend minimal (pilih salah satu): fungsi serverless `POST /api/kontak` (Resend/Postmark/SMTP), atau layanan tanpa server seperti Formspree/Web3Forms/Basin. Validasi ulang semua aturan di server, batasi panjang, kirim email dengan `reply-to` = email pengirim, rate-limit per IP.
- Jangan menyimpan data form di `localStorage`/`sessionStorage`; jangan mencatat isi pesan di log.
- Ubah frasa “Kebijakan Privasi” dan “Ketentuan Layanan” pada catatan reCAPTCHA menjadi tautan (ke halaman kebijakan Anda dan https://policies.google.com/privacy).

**Tanpa JavaScript:** form tetap bisa dikirim dengan `action` ke endpoint (mis. Formspree) dan `method="post"`; penghitung dan validasi kustom menjadi peningkatan.

---

## 8. Responsif & aksesibilitas

### 8.1 Breakpoint & perilaku antar-lebar (Rekomendasi)

| Rentang | Layout | Catatan |
|---|---|---|
| `≥ 1440px` | Sesuai frame Desktop, konten 1200 px di tengah; latar section melebar penuh | Referensi piksel: 1440 |
| `1200–1439px` | Sama dengan desktop; margin samping menyusut mengikuti `(100vw − 1200)/2` | Tidak perlu diubah |
| `1024–1199px` | Desktop cair: hero 2 kolom (teks `1fr`, foto ±40%), grid skill/proyek 3 kolom menyusut, kartu pendidikan tetap di kanan judul | Gunakan `clamp()` (§8.2) dan `grid-template-columns: repeat(3, minmax(0,1fr))` |
| `768–1023px` | Tablet: hero 2 kolom dengan nama mengecil; Keahlian & Proyek tetap 3 kolom (kartu ramping) atau 2 kolom; Pendidikan: judul di atas, kartu penuh; Kontak: info di atas, kartu formulir penuh; Footer satu baris | Uji tidak ada teks terpotong |
| `< 768px` | Layout Mobile sesuai frame 390 (acuan utama 390×4830) | Margin 24 px; kartu skill 3 kolom cair; kartu proyek bertumpuk; kartu pendidikan penuh; form satu kolom |
| `≤ 360px` | Mobile menyusut: padding 20 px, nama `clamp(44px, 14vw, 56px)`, kartu skill tetap 3 kolom (lebar ±98 px), teks skill 15–16 px | Wajib tidak ada overflow horizontal |

**Teknik:** karena desain berupa koordinat absolut, implementasikan dengan **flow layout + grid/flex** dan pakai angka posisi §4 sebagai target jarak/padding, bukan `position:absolute` untuk blok utama. Posisi absolut hanya untuk dekorasi (stiker, tape, kilau, ombak, senyum, bunga, kupu, bintang) yang di-anchor ke pembungkus ber-`position: relative` (section atau kartu).

### 8.2 Skala teks cair (opsional, untuk 361–1439 px)

| Elemen | Rekomendasi CSS | Nilai di 390 / 1440 |
|---|---|---|
| Nama hero | `font-size: clamp(56px, 7.8vw, 112px)` (di bawah 768: `clamp(44px, 14vw, 56px)`) | 56 / 112 px |
| Tagline hero | `font-size: clamp(34px, 3.6vw, 52px)` | 34 / 52 px |
| Judul section | `font-size: clamp(44px, 4.45vw, 64px)` | 44 / 64 px |
| Wordmark | `font-size: clamp(22px, 1.8vw, 26px)` | 22 / 26 px |
| Intro hero | `font-size: clamp(16px, 1.25vw, 18px)` | 16 / 18 px |

Jangan pernah mengubah `letter-spacing` persen saat ukuran berubah — nilainya relatif (`em`) sehingga ikut berskala. Untuk nilai px di S:1 (−2.02 px) dan S:6 (−0.68 px), konversi ke `em` (−0.018em) agar konsisten saat mengecil.

### 8.3 Aksesibilitas

**Struktur & semantik**

- `<html lang="id">`; urutan landmark: `<header>` → `<main>` (Hero `#hero`, Keahlian, Proyek, Pendidikan, Kontak) → `<footer>`.
- Heading: `<h1>` = “Masyrafiyah” di Hero; `<h2>` = Keahlian, Sedang dibangun, Pendidikan, Hubungi saya; `<h3>` = nama skill / judul proyek / “Riwayat pendidikan”; `<h4>` = judul baris pendidikan (Institusi, Program, Tahun). Wordmark navbar bukan heading.
- Tombol “Kontak”, “Hubungi saya”, “Kirim” adalah `<a>`/`<button>` asli. Tautan sosial memakai teks yang terlihat (tidak ada ikon-saja).
- Skip link: `<a class="skip" href="#hero">Lewati ke konten utama</a>` (terlihat saat fokus).
- Semua SVG dekoratif: `aria-hidden="true" focusable="false"` dan `alt=""` untuk `<img>` dekoratif; ikon duotone adalah dekorasi karena teks di sebelahnya sudah menjelaskan.
- Foto potret: `alt="Foto Masyrafiyah"` (deskriptif, bukan sekadar nama file).
- Form: setiap input punya `<label for>`; pesan error terhubung `aria-describedby`; status sukses `role="status"`; error `role="alert"`.

**Kontras warna (dihitung dengan rumus WCAG 2.x)**

| Pasangan | Rasio | Status |
|---|---|---|
| `ink #1F130B` di `paper #F6EFE3` | 15.89:1 | ✅ AAA |
| `ink-2 #46382E` di `paper` | 9.85:1 | ✅ AAA |
| `muted #6E6259` di `paper` / `card` / `band-butter` / `band-blush` | 5.17 / 5.62 / 5.09 / 4.80 | ✅ AA (teks normal) |
| `accent-ink #FDF7EE` di `accent #2C5FA8` | 5.96:1 | ✅ AA |
| `on-ink-muted #D6C5DC` di `ink-band #2A1A33` | 9.95:1 | ✅ AAA |
| `accent-ink #FDF7EE` di `ink-band` | 15.24:1 | ✅ AAA |
| `butter #F4DFA6` di `ink-band` | 12.33:1 | ✅ AAA |
| `blue #2C5FA8` di `blue-soft #D7E4F6` (label/indeks) | 4.93:1 | ✅ AA |
| `plum #7650A8` di `plum-soft #E5DAF5` | 4.50:1 | ⚠️ pas di ambang (hindari < 13 px) |
| `indigo #5457C4` di `indigo-soft #DEDFF9` | 4.53:1 | ⚠️ pas di ambang |
| `amber #C9851B` di `amber-soft #FBE8C4` · di `card` | 2.54:1 · 2.92:1 | ❌ label chip/status kecil |
| `rose #CC4A72` di `rose-soft #F9D5E0` · di `card` | 3.26:1 · 4.17:1 | ❌ / ⚠️ |
| `teal #23857F` di `teal-soft #CFEAE5` · di `card` | 3.50:1 · 4.22:1 | ❌ / ⚠️ |
| `sage #4E8E55` di `sage-soft #D7EBD3` · di `card` | 3.14:1 · 3.75:1 | ❌ |
| `coral #DD5C45` di `coral-soft #FAD8CE` · di `card` | 2.77:1 · 3.51:1 | ❌ |
| `mocha #9A5A3A` di `mocha-soft #EFDACD` | 4.00:1 | ❌ |

**Rekomendasi perbaikan kontras (deviasi kecil dari desain):** untuk **teks** kecil (label chip, “Menyusul”, indeks skill 11–13 px) di atas `hue-soft` atau `card`, gelapkan warna teks hue dengan mencampurnya ke `ink`:

```css
/* --hue dan --hue-soft di-set per kartu, mis. .skill--blue { --hue: var(--blue); --hue-soft: var(--blue-soft); } */
.chip, .status, .skill__index { color: color-mix(in srgb, var(--hue) 62%, var(--ink)); }
```

Hasil campuran 62% hue + 38% ink (mis. amber → `#845615`, rose → `#8A354B`, teal → `#225A53`, sage → `#3C5F39`, coral → `#95402F`) mencapai ±5–7:1 di atas `hue-soft` dan ≥5:1 di atas `card`. Latar `hue-soft`, ikon, dan pita tetap memakai hue asli sehingga tampilan hampir tidak berubah. Bila mengutamakan fidelity 100%, catat sebagai utang aksesibilitas yang disetujui; jangan diterapkan pada `blue` yang sudah lolos.

**Fokus, keyboard, gerak, zoom**

- `:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; border-radius: 2px; }`; di atas `ink-band`/`accent`: `outline-color: var(--butter)` / `#fff`.
- Field: indikator fokus = garis bawah 2 px `accent` (bukan outline browser) — pastikan tetap jelas saat zoom.
- Target sentuh mobile: tautan teks sosial (24 px) dan tautan footer (21 px) diberi `padding-block: 10px` agar area sentuh ≥ 44 px tanpa mengubah posisi visual (gunakan margin negatif).
- `@media (prefers-reduced-motion: reduce)` → matikan `scroll-behavior`, transisi, dan transform hover.
- Uji zoom browser 200% dan lebar 320 px: tidak boleh ada scroll horizontal; teks boleh membungkus ulang.
- Semua tautan eksternal `rel="noopener noreferrer"`; teks tautan deskriptif (sudah: “Instagram”, “LinkedIn”, dst.).

---

## 9. Alur kerja FigCraft MCP untuk ekspor & verifikasi

FigCraft terlampir di `127.0.0.1:7979` (MCP-over-HTTP; tidak bisa diakses dengan `curl` biasa) dan file `desain-portofolio.figcraft` sudah terbuka dalam keadaan read-only. **Jangan pernah mengubah file desain** — semua operasi di bawah hanya membaca atau menulis ke folder proyek.

### 9.1 Fungsi yang relevan

| Fungsi | Kegunaan |
|---|---|
| `design_context({ ids, depth })` | Membaca pohon desain + token + style + font + aset + `missing` untuk layer tertentu (`1942` desktop, `3684` mobile) |
| `screenshot({ ids, maxSize })` | Merender layer menjadi PNG (dikembalikan inline di hasil tool) untuk pembanding visual |
| `export_assets({ ids?, dir, dryRun? })` | Menulis gambar & vektor sebagai file bernama hash konten; `dryRun:true` hanya daftar; hasil berisi `layers`, `format`, `bytes`, `reused`, `skipped`, `adjustments` |
| `compare_design({ id, image, tolerance?, density? })` | Membandingkan tangkapan layar build dengan frame desain (`id` harus frame/komponen/instance; `tolerance` default 24 dari 255) |
| `inspect_document` / `get_node` | Inspeksi cepat layer & dokumen |

Panggil dari OpenCode lewat `execute`, contoh:

```js
const s = await tools["figcraft-app"].screenshot({ ids: [1942], maxSize: 1600 });
return { w: s.width, h: s.height, scale: s.scale }; // gambar ikut dikembalikan inline
```

### 9.2 Langkah ekspor aset (sekali jalan)

1. Ekspor semua ke folder sementara di luar `public/` agar hasil hash tidak tercampur dengan nama kanonik:
   ```js
   const r = await tools["figcraft-app"].export_assets({
     dir: "D:\\AI\\project gabut\\figcraft-opencode-source-main\\.tmp-ekspor"
   });
   // r.assets.length === 85 (84 svg + 1 jpg); r.skipped berisi layer yang dilewati (bila ada)
   ```
2. Salin `2020f8490fadc544.jpg` → `public/foto/masyrafiyah.jpg`, lalu hapus `.tmp-ekspor` setelah semua ikon dipetakan.
3. Salin tiap SVG ke `public/ikon/<nama-kanonik>.svg` mengikuti tabel §3.3. File dengan hash sama cukup disalin sekali.
4. Cek kelengkapan: dari 85 aset, 1 jpg + 84 svg. Bila ada ikon yang tampil beda dari desain, buka `r.assets[i].adjustments` (efek layer yang tidak ikut ke file vektor).
5. Hapus/abaikan `.tmp-ekspor` sebelum commit.

### 9.3 Verifikasi hasil build dengan `compare_design`

1. Jalankan build lokal (mis. `http://localhost:3000`) dengan aset & font sudah termuat.
2. Ambil tangkapan layar full-page dengan Playwright/Puppeteer pada lebar frame persis:

   ```js
   // scripts/capture.mjs — contoh, sesuaikan selector/port
   import { chromium } from "playwright";
   const browser = await chromium.launch();
   for (const [name, width, height] of [["desktop", 1440, 900], ["mobile", 390, 844]]) {
     const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
     await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
     await page.evaluate(() => document.fonts.ready);
     await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}" });
     await page.screenshot({ path: `shots/${name}.png`, fullPage: true });
     await page.close();
   }
   await browser.close();
   ```
   Tinggi hasil harus 3972 px (desktop) dan 4830 px (mobile). Jika berbeda, cari section yang tingginya meleset sebelum membandingkan.
3. Bandingkan lewat FigCraft:

   ```js
   const d = await tools["figcraft-app"].compare_design({ id: 1942, image: "D:\\...\\shots\\desktop.png", tolerance: 24 });
   const m = await tools["figcraft-app"].compare_design({ id: 3684, image: "D:\\...\\shots\\mobile.png", tolerance: 24 });
   return { desktop: d, mobile: m };
   ```

4. **Selisih yang wajar diharapkan** (bukan bug): rasterisasi font & anti-aliasing OS; penyederhanaan gradien radial CSS (§2.3); penghilangan rotasi −0.14° pada Hero desktop; perataan kanan tautan footer ke x=1320 (desain 1333); navbar sticky (saat di-scroll); warna teks label kecil yang digelapkan untuk kontras (§8.3) bila Anda memilih opsi itu.
5. Untuk pemeriksaan per bagian, potong tangkapan layar build per section (berdasarkan peta tinggi §4.0) dan bandingkan dengan `screenshot({ ids: [1942] })` atau layer section terkait; `compare_design` sendiri hanya menerima frame/komponen/instance.
6. Iterasi sampai selisih tersisa hanya faktor render font/gradien. Catat selisih yang disengaja di PR/commit message.

---

## 10. Checklist implementasi

### Tahap 0 — Persiapan
- [ ] Inisialisasi proyek (static: `index.html`, `styles.css`, `main.js`, folder `public/`; atau framework pilihan) + dev server lokal.
- [ ] Pastikan `desain-portofolio.figcraft`, `public/foto/hero.jpg`, `public/og-image.png` tidak diubah.

### Tahap 1 — Aset
- [ ] Ekspor 85 aset dengan `export_assets` (§9.2) ke `.tmp-ekspor`.
- [ ] Salin `2020f8490fadc544.jpg` → `public/foto/masyrafiyah.jpg`.
- [ ] Salin & ganti nama seluruh ikon ke `public/ikon/` sesuai tabel §3.3; buat `public/favicon.svg` dari bunga navbar.
- [ ] Verifikasi tidak ada ikon yang hilang (daftar layer di §4 vs file di `public/ikon`).
- [ ] (Opsional) kompresi foto potret: buat versi 468 px & 936 px lebar (AVIF/WebP + fallback JPG) untuk `srcset`.

### Tahap 2 — Token & font
- [ ] Tempel token CSS §2.7 di `:root`.
- [ ] Muat font: `<link>` Fontshare + Google Fonts (atau self-host `.woff2`), `--font-display`, `--font-body`.
- [ ] Base style: `body { background: var(--paper); color: var(--ink-2); font-family: var(--font-body); font-size: 16px; line-height: 1.6; }`, `box-sizing: border-box`, `img { max-width: 100%; display: block }`.
- [ ] Utility kelas kartu kertas (`.card`), bayangan stiker, pita, ombak, tape (§2.4, §3.4).

### Tahap 3 — Kerangka halaman
- [ ] `<header>` sticky + `<main>` berisi 5 section ber-id + `<footer>`.
- [ ] Latar section: paper, band-butter, paper, ink-band + night glows, band-blush, paper; pita warna di Keahlian, Pendidikan (section + kartu), kartu form, Footer.
- [ ] Anchor & `scroll-margin-top` 88/100 px; skip link.
- [ ] Container `max-width:1200px` + margin 120 (desktop, ≥1200 px) dan padding 24 (mobile/tablet).

### Tahap 4 — Section (desktop 1440 dulu, lalu mobile 390)
- [ ] **Navbar** — lingkaran + bunga, wordmark, 3 tautan (desktop satu baris; mobile baris kedua), tombol Kontak; garis bawah `rule`.
- [ ] **Hero** — gradien “air”, nama, tagline italic 2 baris, ombak, intro, tombol + tautan, blok media sosial, kusen potret + foto + 2 stiker + 2 tape + 2 kilau.
- [ ] **Keahlian** — judul + ombak + catatan kanan; grid 3×3 kartu skill dengan hue & ikon sesuai tabel.
- [ ] **Proyek** — judul + ombak + catatan + senyum; grid 3 kartu proyek (plakat, indeks, ikon, chip, judul, deskripsi, garis, status).
- [ ] **Pendidikan** — glow “malam”, judul + ombak + subjudul, kartu riwayat + 2 tape + chip + 3 baris + catatan kaki, bunga/kupu/kilau/bintang.
- [ ] **Kontak** — kolom kiri (judul, ombak, lingkaran pesan, ajakan, garis, amplop, label, catatan) + kartu formulir dengan bingkai dalam & pita 4 warna; semua field, garis, counter, checkbox, tombol + ikon kirim, catatan reCAPTCHA.
- [ ] **Footer** — pita 6 warna, wordmark + hati, hak cipta, 2 tautan kebijakan (rata kanan; desktop disejajarkan ke 1320).

### Tahap 5 — Komponen & dekorasi
- [ ] Cek setiap dekorasi memakai `aria-hidden`, `pointer-events: none`, dan tidak menangkap klik.
- [ ] Review posisi ±2 px terhadap tabel §4 di 1440 & 390.
- [ ] Terapkan state hover/focus/active/disabled (§6.1) minimal `:focus-visible`.

### Tahap 6 — Fungsionalitas
- [ ] Anchor & smooth scroll; tautan sosial dari `site.js` (target blank + rel).
- [ ] Form: validasi, counter `n/500`, checkbox wajib, honeypot, submit async, state loading/sukses/error, reset.
- [ ] Endpoint form berfungsi (uji kirim sungguhan ke email pemilik).
- [ ] Halaman `/kebijakan-privasi` dan `/kebijakan-cookie` tersedia; tautan di catatan reCAPTCHA.

### Tahap 7 — Responsif
- [ ] Uji 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 px; tidak ada scroll horizontal; tinggi section di 1440 = 3972 dan di 390 = 4830 (±2 px saat konten persis).
- [ ] Tautan sosial & footer punya area sentuh ≥ 44 px di mobile.

### Tahap 8 — Aksesibilitas, SEO, performa
- [ ] Landmark, hierarki heading, skip link, `alt` foto, `aria-hidden` dekorasi.
- [ ] Meta: title, description, `lang="id"`, canonical, OG/Twitter + `og-image.png`, favicon.
- [ ] Keputusan kontras dicatat (§8.3): pakai warna desain atau warna gelap 62% campuran.
- [ ] `prefers-reduced-motion`; uji keyboard penuh; uji screen reader ringan (heading & form).
- [ ] Optimasi gambar & font; target Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100.
- [ ] Jalankan `compare_design` untuk 1942 & 3684; dokumentasikan selisih yang tersisa.

---

## 11. Checklist QA akhir

| # | Pemeriksaan | Kriteria lulus |
|---|---|---|
| 1 | Dimensi & posisi 1440 | Tinggi total 3972 px; batas section di y = 88, 941, 1704, 2368, 3040, 3804, 3972 (±2 px); semua elemen §4 berada dalam toleransi ±2 px |
| 2 | Dimensi & posisi 390 | Tinggi total 4830 px; batas section di y = 100, 1044, 1648, 2918, 3754, 4678, 4830 (±2 px) |
| 3 | Waran | Semua hex diambil dari token §2; tidak ada warna “kira-kira” baru (kecuali state rekomendasi yang didokumentasikan) |
| 4 | Font | Sentient Light/Italic/Regular dan Hanken Grotesk Regular termuat; tidak ada faux-bold/italic sintetis; tracking −2.2% / −1.8% sesuai |
| 5 | Copy | Semua string di §5 sama persis (kapitalisasi, tanda baca, “©”, elipsis tiga titik, “sedang Anda lihat” tanpa huruf kapital di “Anda” setelah “yang”) |
| 6 | Aset | Foto potret = `2020f849…jpg` (4:5); seluruh ikon dari `public/ikon`; tidak ada ikon pecah; `hero.jpg` tidak dipakai di Hero |
| 7 | Dekorasi | Ombak, tape, pita, stiker, kilau, bunga, kupu, bintang tampil sesuai posisi & warna; tidak memblokir klik |
| 8 | Navigasi | Semua anchor mendarat dengan judul tidak tertutup navbar; wordmark kembali ke atas; tautan sosial membuka tab baru dengan `rel` aman |
| 9 | Form | Validasi kelima aturan; counter 0/500 → n/500; checkbox wajib; sukses & gagal tampil; tidak bisa double-submit; `Enter` di field teks mengirim form sesuai perilaku browser |
| 10 | Keyboard | Seluruh tautan, field, checkbox, tombol dapat dijangkau Tab; fokus selalu terlihat; urutan logis (kiri→kanan, atas→bawah) |
| 11 | Screen reader | Heading hierarkis; landmark benar; error & sukses diumumkan; dekorasi tidak terbaca |
| 12 | Kontras | Pasangan teks lolos AA (lihat §8.3) atau keputusan deviasi dicatat |
| 13 | Responsif | 320/360/390/430/768/1024/1280/1440/1920 px tanpa scroll horizontal & tanpa teks terpotong |
| 14 | Gerak | `prefers-reduced-motion` menonaktifkan animasi & smooth scroll |
| 15 | SEO | `lang="id"`, title, description, canonical, OG/Twitter + `og-image.png`, favicon, struktur bersih |
| 16 | Performa | Gambar punya width/height (tanpa CLS); font `display=swap`; LCP image diprioritaskan; Lighthouse mobile sesuai target §10 |
| 17 | FigCraft | `compare_design` untuk `#1942` dan `#3684` dijalankan; selisih yang tersisa sesuai daftar §9.3 |
| 18 | Kebersihan | Folder `.tmp-ekspor` dihapus; `desain-portofolio.figcraft` tidak berubah; tidak ada file sisa debug |

---

## 12. Lampiran — catatan teknis file desain & keputusan

### 12.1 Token yang tidak dipakai di layer (35 dari 86 variabel)

Dari 86 variabel (68 warna, 6 spasi, 2 radius, 7 tipe, 3 tracking), **51 terikat** ke layer/stop dan **35 tidak terikat**:

- **Warna tidak terpakai (17):** `error #8F3830`, `success #4A6D51`, `rule-on-ink #F4EEE233`, `paper-3 #E7DBCD`, `shadow #26160E`, `card-lit #FFFDF8`, `card-shade #F2EBE0`, `pencil #8A7A6E`, `hue-tangerine-soft #FCE1CB`, dan delapan `stain-*` (`stain-rose #D86C88`, `stain-sage #6FA673`, `stain-clay #E08A33`, `stain-mist #4F9FC4`, `stain-rose-pale #F8D3DD`, `stain-sage-pale #DAEBD3`, `stain-clay-pale #FBE2C2`, `stain-mist-pale #D2E8F4`). Catatan: `color/shadow` termasuk 17 ini karena tidak terikat langsung ke layer — nilainya dipakai lewat token turunan `shadow-key` / `shadow-ambient`. `rule-on-ink` dan `hue-tangerine-soft` tidak muncul di frame mana pun (`hue-tangerine` sendiri dipakai di pita Footer); `error`, `success`, `paper-3`, `card-lit`, `card-shade`, `pencil`, dan `stain-*` hanya didefinisikan.
- **Spasi (6):** `space/4`, `space/8`, `space/16`, `space/24`, `space/32`, `space/48` — nilai dipakai manual, tidak di-bind.
- **Radius (2):** `radius/card 2`, `radius/control 3` — dipakai manual di layer.
- **Tipe (7):** `type/micro 12`, `type/label 14`, `type/body 17`, `type/h3 32`, `type/h2 64`, `type/wordmark 26`, `type/display 112` — nilai numerik, tidak di-bind.
- **Tracking (3):** `tracking/display −2.2%`, `tracking/body 0`, `tracking/label 0`.

Semua warna gradien (`air-*`, `air-*-clear`, `night-*`, `night-*-clear`) **terpakai** sebagai stop gradien. `hue-tangerine #DE7524` hanya dipakai di strip kedua pita Footer; `hue-tangerine-soft` tidak terpakai.

### 12.2 Hal yang mudah terlewat

- **Text style S:7 “Entry 32”** ada di dokumen tetapi tidak dipakai layer mana pun (nama skill memakai override lokal 30/112%). Jangan tergoda memakainya untuk nama skill desktop.
- **Rotasi kecil** di file: Hero desktop −0.14°, washi tape 1 +5° (desktop) / +4° (mobile), washi tape 2 −5° / −4°, ikon kopi −0.27°. Tape pada kartu pendidikan +4° / −4°. Terapkan rotasi tape; rotasi hero & kopi boleh diabaikan.
- **Posisi tape kartu pendidikan** berada **di luar** kotak kartu (y negatif). Jangan letakkan tape di dalam elemen ber-`overflow: hidden`.
- **Kartu pendidikan tanpa border** — hanya bayangan + inset lit-edge. Kartu lain memakai border 1 px `card-edge`.
- **Kartu formulir** memiliki bingkai tipis dalam (14 px desktop / 10 px mobile) ber-border `card-edge`; pita 4 warna berada di atas garis bingkai itu, bukan di tepi kartu terluar.
- **Garis “Nama” 2 px `accent`** di desain adalah ilustrasi state fokus; field lain 1 px `rule-2`.
- **Tinggi baris teks** di CSS harus memakai `line-height` persen dari style (mis. 160% × 16 px = 25.6 px), bukan px bulat, agar kotak teks sedekat mungkin.
- **Font**: dokumen menyebut “Sentient Variable” (Light, Light Italic, Regular) dan “Hanken Grotesk Regular”. Fontshare mempublikasikannya sebagai keluarga `'Sentient'` dengan weight 300/300 italic/400; Hanken Grotesk Regular dari Google Fonts.
- **Ekspor FigCraft**: 85 aset (84 SVG + 1 JPG). Ombak, washi tape, pita warna, dan lingkaran stiker mobile **tidak** diekspor — buat dengan CSS/SVG (§3.4). Nama file = hash konten SHA-256 (16 karakter pertama); dua layer identik berbagi satu file.
- **Gambar tidak terpakai**: `images/846657bf…` (sama dengan `public/foto/hero.jpg`, 9:16) dan `images/1a03c7b0…` (1024×1280) tidak ditempatkan di frame mana pun.
- **Selisih kecil desain** yang sengaja dikoreksi di rekomendasi: tautan footer desktop melewati tepi kanan container ±13 px; frame Hero desktop menumpuk navbar 1.7 px dengan rotasi −0.14°.
- **Token deskripsi** menyebut pita gelap sebagai “experience band” / “Pengalaman”; di file, section tersebut bernama **Pendidikan**. Ikuti nama section di file.

### 12.3 Ringkasan keputusan (Rekomendasi) yang perlu disetujui

1. Foto potret memakai `2020f849…jpg` → `public/foto/masyrafiyah.jpg`; `public/foto/hero.jpg` tidak dipakai di Hero.
2. Gradien “air” & “malam” diimplementasikan sebagai `radial-gradient(circle …)` pendekatan; alternatif: ekspor latar sebagai gambar.
3. Navbar sticky, anchor smooth scroll, `scroll-margin-top`.
4. Rotasi −0.14° Hero desktop & −0.27° ikon kopi diabaikan.
5. Tautan footer desktop disejajarkan ke container 1320 px.
6. Warna teks label kecil (chip, status, indeks skill) digelapkan `color-mix(… 62% hue, 38% ink)` untuk memenuhi AA; jika tidak, catat sebagai deviasi.
7. URL sosial, endpoint form, halaman kebijakan, dan teks pesan sukses/gagal diisi kemudian lewat konfigurasi.
8. Breakpoint & skala teks cair untuk rentang 361–1439 px mengikuti §8.

---

*Dokumen ini dibuat dari analisis langsung `desain-portofolio.figcraft` (tidak ada angka yang ditebak). Bila desain diperbarui, ulangi §9.2–§9.3 dan perbarui bagian yang terdampak.*

