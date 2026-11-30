# Tasarım kararları (LS-1)

## Karar 1 — Palet: Cozy Vanilla
Stitch ekranları gül/bordo ana renk (#8A4853), Libre Caslon Text ve Plus Jakarta Sans kullanıyor. **Uygulamada kullanılmaz.** Ekranlardan yalnızca yerleşim, bileşen yapısı ve etkileşim alınır; renk ve yazı tipi tasarım belgesindeki değerlerle değiştirilir:
- Ana #A47764 (hover #8C6252, subtle #F0E3D9), arka plan #F5EFE6, yüzey #FFFCF7, kenarlık #DED2C3, metin #493C33.
- Koyu tema Midnight Letters: arka plan #1C1822, yüzey #2D2633, ana #D6A0A8.
- Yazı tipleri: Cormorant Garamond (başlık), Nunito Sans (arayüz), Caveat (yalnız el yazısı).
- Marka paketi (`brand/`) ana rengi #B76E79 veriyor; bu belgedeki "Romantic Accent" ile aynı, vurgu rengi olarak kalır, ana renk olmaz.
- Çok kalp ikonu kullanılmaz; yalnız özel anlam taşıyan yerlerde.

## Karar 2 — Baskı atölyesi ayrı iş
Aşağıdaki ekranlar bu kapsamda **uygulanmaz** (ödeme, sipariş ve yeni backend gerektirir; ayrı karar):
`fiziksel_*`, `matbaa_*`, `sipari_takibi_*`, `sayfa_payla_m_pdf_*`, `st_dyo_edit_r_ses_m_hr_qr_*`, `sesli_hat_ra_*`, `*lightbox_gece_sesli*`, `defter_sayfalar_*` (48 sayfa genel bakış / sürükle-bırak sıralama), `defter_i_i_y_ll_k_*`, `genel_ekosistem_*` (yalnız referans), kaligrafi / metin tipografi ekranları (editör iyileştirmesi olarak ayrıca değerlendirilir).

## Ekran → proje eşlemesi
| Stitch | Projedeki karşılığı |
|---|---|
| giri_*, davet_kabul_* | `LoginPage`, `InvitePage` |
| defterlerim_kitapl_k, yeni_defter_olu_tur | `AlbumsPage`, `NewAlbumDialog` |
| alan_paneli_* | `SpacePanel` |
| defter_okuma_* | `AlbumPage`, `Book` (açık + gece) |
| foto_raf_*lightbox* | `Lightbox` |
| defter_d_zenleme_*, st_dyo_edit_r_ift_sayfa_* | editör: `PageBar`, `PagePanel`, `Tray`, `ItemEditor` |
| ayarlar_ve_profil | yeni (uygulama teması, hareket, ses) |
| hat_ralar_n_evi_*, ana_sayfa_* | yeni (Hatıraların Evi) |
| hat_ra_takvimi, g_nl_k_hat_ra_* | yeni (veri doğrulaması gerekir) |
| zel_g_nler_* | yeni (backend migration gerekir) |
| sticker_ve_s_s_*, s_s_sticker_detay | yeni sayfa, tema varlıklarından |
| g_rsel_stil_rehberi_* | referans |

## Eksik ekranlar
`eksik-promptlar.md` (26 prompt). Stitch'ten gelince bu klasöre eklenir.
