# LS-2 — "Hatıraların Evi" ana sayfası `/` adresinde, raf `/defterler`'de
Durum: bitti (reviewer bulguları ve PR kontrolü aşağıda)
PR'lar: bkz. PR bağlantısı (taban `master`, merge edilmedi)
Merge zinciri: yok (tek PR)
Değişenler:
- `pages/HomePage.tsx` + `home/homeModel.ts` + `home/memoryHome.css`: saate göre karşılama ("İyi akşamlar, Ayşe & Can"; partner yoksa yalnız kendi adı), "N defter · M anı", **Yeni albüm** (mevcut `NewAlbumDialog`), "2 yıl önce bugün" (mevcut `on-this-day`, yoksa gizli), **Defterlerin** (en çok 4 kısa yol, `updatedAt`'e göre sıralı), boş/yükleniyor/hata (Tekrar dene) durumları.
- Rota: `/` = ana sayfa, `/defterler` = eski raf (kod değişmedi). Alt sekmeler 4'e çıktı (Ana sayfa, Raf, Takvim, Profil); üst menüye "Ana sayfa" eklendi; `tabOf`, `navTransition` sekme kökleri, "‹ Raf" geri bağlantısı `/defterler`; 404 ve davet ekranlarında düğme "Ana sayfaya dön".
- Palet: Cozy Vanilla `--ui-*` değişkenleri yalnız `.memhome` kapsamında (gece: Midnight Letters). Ana renk metin/düğme için #8C6252 (hover tonu): #A47764 açık zeminde ~3,8:1, AA'yı geçmez. Odak halkası opak.
- Yazı: Cormorant Garamond 600 eklendi (paketi zaten vardı); Nunito Sans pakette yok, yeni bağımlılık yasak: yığın `'Nunito Sans', 'Plus Jakarta Sans', system-ui` (şu an Plus Jakarta görünür).
- `e2e/smoke.py`: "Raf" bağlantısı sonrası `/defterler`; albüm oluşturma adımı önce `/defterler`e gider.
- Ekran görüntüleri: `docs/screenshots/ls2-home-390.jpg`, `ls2-home-1440.jpg` (sahte API ile; gerçek veriyle değil).
API/Migration: yok (backend ve `api/*` dosyalarına dokunulmadı).
Testler: vitest 249/249 (yeni: homeModel, palet kontrastı AA light+dark, tabOf). `npm run build` yeşil. e2e (Docker + Playwright) bu makinede koşulmadı. CI tanımı: PR kontrolleri aşağıda.
Brief'ten sapmalar:
- "Kaldığın yerden devam et" YAPILMADI: API'de son-açılan/son-düzenlenen alanı yok; `Album.updatedAt` yalnız yeniden adlandırma, tema, müzik ve geri alma ile değişir (yükleme ve sayfa düzenleme değiştirmez). Bu yüzden bölüm adı nötr: "Defterlerin" (reviewer bulgusu).
- Bilinçli kabul: ana sayfadan açılan albümde "‹ Raf" `/defterler`e gider (iOS'ta geri kaydırma ana sayfaya döner); `AppHeader`/`BottomTabs` yalnız ana sayfada vanilya renginde (palet `.memhome` kapsamında).
- Özel gün sayacı, favoriler, bildirim, sesli hatıra, baskı: yapılmadı. Not: özel günler ve takvim API'de VAR (`/api/special-days`, `on-this-day`); sayaç ucuz bir sonraki iş olur.
- "Son eklenen hatıralar" atlandı: tüm albümler için tek bir "son medya" ucu yok (albüm başına `listMedia` LS-23'ün kaldırdığı N+1'i geri getirir).
- Yeni defter etiketi "Yeni albüm": uygulamanın her yerinde ve e2e'de bu ad geçiyor.
- STATUS.md'de LS-2 kimliği CORS işiyle çakışıyor; ayrı satır eklendi.
Açık sorular:
1. Uygulamanın geri kalanı hâlâ bordo "Romantik Kırtasiye" paletinde, ana sayfa vanilya: geçiş görünür. Tüm `--ui-*` değerlerini vanilyaya taşıyan ayrı iş açılsın mı? (öneri: evet, LS-8 jetonları tek yerde değişir)
2. "Devam et" için `GET /api/albums` yanıtına `lastActivityAt` (medya yükleme/sayfa kaydı) eklensin mi? (öneri: evet, küçük backend işi)
3. Nunito Sans paketi (`@fontsource/nunito-sans`) eklensin mi? (öneri: evet, tek paket)
