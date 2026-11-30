# Stitch — eksik ekranlar için tamamlama promptları

Her prompt kendi başına tam. Stitch'te aynı projede çalış (mevcut ekranlarla stil tutarlı kalsın). W = cihaz Web 1440, M = cihaz Mobil 390.

## 1. [W] Stil rehberi

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Stil rehberi. One-page visual style guide: color swatches with hex codes (light and the dark theme Midnight Letters), type specimens with Turkish sample text, buttons, inputs, toggles, chips, dialog, toast, avatar, date label, polaroid frame, notebook covers in leather/linen/kraft, sticker card, special-day counter.
```

## 2. [W] Giriş

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Giriş. Login page: closed leather notebook as hero plus login card (e-posta, şifre with show/hide, Giriş yap). Show states: normal, wrong password ("E-posta veya şifre hatalı."), locked after 5 attempts ("Çok fazla deneme. 15 dakika sonra tekrar dene."), loading. Invite-only app, no signup link. Tagline "Hayat geçer, hatıralar kalır."
```

## 3. [W] Davet kabul

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Davet kabul. Invitation acceptance: an envelope opening with a letter "Ayşe seni Bizim Alanımız defterlerine davet etti." Form: ad, e-posta, şifre, şifre tekrar, Daveti kabul et. States: valid, loading, invalid or expired invite (torn envelope, button to login), submit error.
```

## 4. [W] Defterlerim (raf)

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Defterlerim (raf). Virtual bookshelf of notebooks as physical objects (leather, linen, kraft, velvet; spines, bookmarks, cover stickers), each with theme, title, subtitle, last edited date, badge Ortak or Kişisel. Header with search, sort (Son düzenlenen, Ada göre, Oluşturulma), view switch (Raf / Kapak ızgarası / Liste), primary Yeni defter. Also show empty state ("Henüz defterin yok. İlk hatıranı başlat.") and loading skeleton.
```

## 5. [W] Yeni defter diyaloğu

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Yeni defter diyaloğu. Modal over the shelf: Defter adı, Alt başlık, Tür (Kişisel / Ortak), six theme cards with live cover preview (Romantik, Arkadaşlar, Seyahat, Büyülü, Cadılar Bayramı, Yılbaşı), large cover preview beside the form, buttons Vazgeç and Defteri oluştur. States: validation error, creating.
```

## 6. [W] Alan paneli

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Alan paneli. Side drawer: space name Bizim Alanımız, members (avatar, name, role Sahip/Üye), calm thin storage bar "212 GB / 400 GB", Davet bağlantısı oluştur, generated link with Kopyala and expiry, Bağlantıyı iptal et. Include remove-member confirmation explaining consequences, pending invite state, link copied toast, and single-member personal mode with no pressure to add a partner.
```

## 7. [W] Fotoğraf görüntüleyici (açık tema)

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Fotoğraf görüntüleyici (açık tema). Lightbox: large photo on dimmed warm backdrop, floating glass toolbar (kapat, önceki/sonraki, bilgi, menü), Caveat caption and date. Menu open: İndir, Kapak yap, Açıklamayı düzenle, Sil. Variants: long caption, video, live photo, loading, failed to load with retry, delete confirmation.
```

## 8. [W] Defter ayarları ve müzik

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Defter ayarları ve müzik. Notebook settings panel: Ad, Alt başlık, Tema swatches, Kapak malzemesi (deri, keten, kraft, kadife), Albüm müziği (file name, preview play, Müziği kaldır, Müzik yükle), danger zone Defteri sil with confirmation that states exactly what is deleted. States: saving, saved toast, upload progress, error.
```

## 9. [W] Yükleme paneli

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Yükleme paneli. Upload: drag-and-drop paper tray "Fotoğraf ve videoları buraya bırak", file list with thumbnails and per-file progress, queue summary "12 dosya yükleniyor", states success, failed with Tekrar dene, rejected file type, offline. Show the "banyo ediliyor" developing-polaroid placeholder "Fotoğraf hazırlanıyor…" and the upload setup dialog (Otomatik yerleştir / Sonra yerleştireceğim, "Orijinal fotoğraflar değiştirilmez").
```

## 10. [W] Tema seçici

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Tema seçici. Theme selection with three separated layers: Uygulama teması (Cozy Vanilla, Vintage Romance, Lavender Dreams, Forest Memories, Midnight Letters), Defter teması (Romantik, Arkadaşlar, Seyahat, Büyülü, Cadılar Bayramı, Yılbaşı, plus Yakında: Botanik, Kış Anıları, Analog 90lar, Ay ve Yıldızlar), Sayfa teması (kağıt rengi, doku, kenarlık, mürekkep). Rich preview cards. Note: changing a theme never moves or deletes photos and stickers. Uygula and Vazgeç.
```

## 11. [W] Yönetici

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Yönetici. Admin page, calm not corporate: Alanlar (name, members, used/limit GB, edit limit), Davetler, Yedekleme with two rows (Medya yedeği, Veritabanı yedeği: last run, status chip Başarılı/Hata, object count and size, error message), buttons Şimdi yedekle and Tümünü yeniden işle with confirmation. States: backup off, running, failed.
```

## 12. [W] 404, hata, açılış, boş durumlar

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: 404, hata, açılış, boş durumlar. Four calm status screens: 404 "Bu sayfa defterde yok" (torn page, Ana sayfaya dön), unexpected error "Bir şeyler ters gitti" (Yeniden dene), boot screen "Defter açılıyor…" with static reduced-motion alternative, empty states (empty album page "Bu sayfa henüz boş. İlk fotoğrafı ekle." and empty search).
```

## 13. [W] Hatıra takvimi

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Hatıra takvimi. Memory calendar, a window to the past. Month grid; day states: empty, photo (tiny polaroid), note, shared, special day, multiple memories (+3), today, selected. Header month/year, prev/next, Bugüne git, year picker. Side panel previewing the selected day with Hatıra ekle.
```

## 14. [W] Günlük hatıra görünümü

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Günlük hatıra görünümü. Daily memory view for "14 Temmuz 2024, Pazar": scrapbook chronological composition with tilted polaroids, Caveat notes, partner notes with small avatar and name, shared memories, special-day banner, related albums and notebook pages, Bu güne hatıra ekle, prev/next day, empty day state.
```

## 15. [W] Özel günler ve sayaçlar

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Özel günler ve sayaçlar. Special days: cards for Tanışma yıldönümü, İlk buluşma, Doğum günü, Yıldönümü, Özel seyahat with serif numerals and clearly distinct wording ("3 yıl önce" vs "12 gün kaldı"). Counter variants time together, days since, days until. Özel gün ekle dialog (ad, tarih, tür, optional bildirim). Gentle optional celebration and its off state.
```

## 16. [W] Sticker ve süs kütüphanesi

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Sticker ve süs kütüphanesi. Sticker and decoration library: category nav (Romantik, Arkadaşlık, Cadılar Bayramı, Seyahat, Botanik, Kış, Doğum günü, Retro, Gök cisimleri, Günlük hayat), collection cards, search, Son kullanılanlar, Favoriler, asset detail, washi tapes, photo frames, date stamps, ribbons. One consistent art style per collection.
```

## 17. [W] Ayarlar ve profil (açık + koyu)

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Ayarlar ve profil (açık + koyu). Settings and profile: Profil, Görünüm (Cozy Vanilla / Midnight Letters preview, note that notebooks keep their own look), Hareketi azalt, Ses, Okunabilir yazı tipi seçeneği, Bildirimler (özel gün hatırlatmaları, optional), Gizlilik, Oturum / Çıkış yap, Dil. Show light and dark versions.
```

## 18. [W] Ortak alan durumları

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Ortak alan durumları. Shared-space states as cards and banners: davet gönderildi, davet kabul edildi, ortak içerik eklendi ("Ayşe sayfa 12ye 3 fotoğraf ekledi"), eşitleniyor, eşitlendi, çakışan düzenleme with clear choices, çevrimdışı, bağlantı kesildi with explicit consequences for ownership and access. Contributor identity is a small avatar and name, never a ranking. Badges Sadece sen and Ortak.
```

## 19. [W] Genel arama

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: WEB 1440px.
Screen: Genel arama. Command-palette style search overlay with subtle glass. Query "Kapadokya", grouped results: Defterler, Sayfalar, Fotoğraflar with captions, Günler, Özel günler. Filters tarih aralığı, defter, kişisel/ortak. Recent searches, empty result "Sonuç yok. Başka bir kelime dene.", loading skeleton.
```

## 20. [M] Defter ayarları ve müzik

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: MOBILE 390px, bottom navigation (Ana Sayfa, Defterler, + Yeni, Takvim, Profil) where relevant.
Screen: Defter ayarları ve müzik. Full-screen sheet with sections: Ad, Alt başlık, Tema, Kapak malzemesi, Albüm müziği (preview, remove, upload), danger zone Defteri sil with explicit confirmation. States: saving, saved toast, upload progress, error.
```

## 21. [M] Yükleme paneli

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: MOBILE 390px, bottom navigation (Ana Sayfa, Defterler, + Yeni, Takvim, Profil) where relevant.
Screen: Yükleme paneli. Bottom sheet with Galeriden seç and Kamera buttons, per-file progress list, queue summary, states success, failed with Tekrar dene, rejected file, offline, and the "Fotoğraf hazırlanıyor…" developing-polaroid placeholder. Include the upload setup choice (Otomatik yerleştir / Sonra yerleştireceğim).
```

## 22. [M] Tema seçici

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: MOBILE 390px, bottom navigation (Ana Sayfa, Defterler, + Yeni, Takvim, Profil) where relevant.
Screen: Tema seçici. Segmented tabs for the three layers (Uygulama, Defter, Sayfa), vertical list of rich theme preview cards, note that changing a theme never moves or deletes photos and stickers, Uygula and Vazgeç.
```

## 23. [M] Yönetici

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: MOBILE 390px, bottom navigation (Ana Sayfa, Defterler, + Yeni, Takvim, Profil) where relevant.
Screen: Yönetici. Stacked cards: Alanlar (used/limit GB), Davetler, Yedekleme (medya and veritabanı: last run, status chip, size, error), Şimdi yedekle and Tümünü yeniden işle with confirmation. States: backup off, running, failed.
```

## 24. [M] 404, hata, açılış, boş durumlar

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: MOBILE 390px, bottom navigation (Ana Sayfa, Defterler, + Yeni, Takvim, Profil) where relevant.
Screen: 404, hata, açılış, boş durumlar. Four calm status screens for mobile: 404 "Bu sayfa defterde yok", error "Bir şeyler ters gitti" with Yeniden dene, boot "Defter açılıyor…" with reduced-motion static version, empty album page and empty search.
```

## 25. [M] Ortak alan durumları

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: MOBILE 390px, bottom navigation (Ana Sayfa, Defterler, + Yeni, Takvim, Profil) where relevant.
Screen: Ortak alan durumları. Banners and bottom sheets for shared-space states: davet beklemede, kabul edildi, ortak içerik eklendi, eşitleniyor/eşitlendi, çakışan düzenleme with choices, çevrimdışı, bağlantı kesildi with explicit consequences. Small avatar+name contributor identity, badges Sadece sen and Ortak, no rankings.
```

## 26. [M] Genel arama

```
Use the exact same design system, colors, fonts, paper-craft skeuomorphic style and Turkish UI language as the existing 'Hatıra Defterim' screens in this project. Keep: cozy minimalism app chrome; scrapbook, polaroid and paper details only on notebooks, photos and stickers; glass only on floating toolbars and overlays; no scores, streaks or rankings; WCAG AA; 44px touch targets; realistic Turkish sample text, no lorem ipsum.
Device: MOBILE 390px, bottom navigation (Ana Sayfa, Defterler, + Yeni, Takvim, Profil) where relevant.
Screen: Genel arama. Full-screen search with keyboard open: query "Kapadokya", grouped results (Defterler, Sayfalar, Fotoğraflar, Günler, Özel günler), filters, recent searches, empty result, loading skeleton.
```

