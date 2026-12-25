# Stitch promptları — Hatıra Defterim

Kullanım: Sıra numarasına göre git. Her prompt kendi başına tam (stil bloğu içinde), başka yerden bir şey eklemen gerekmez.
Her ekranı iki kez üret: önce Stitch'te cihaz = Web (1440) ile, sonra aynı prompt'u cihaz = Mobil (390) seçip "MOBİL" satırıyla birlikte. Beğendiklerini aynı proje içinde tut, tutarlılık için Prompt 0'ı ilk üret.

---
## STİL BLOĞU (her prompt'un başında zaten var, referans için burada)

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
```

---
## PROMPT 0 — Tasarım sistemi (stil rehberi ekranı)

```
Design a one-page visual style guide for a Turkish memory notebook app called "Hatıra Defterim" (Digital Memory Atelier: the app is digital, the memories feel physical).
Show: color palette swatches with hex codes (light Cozy Vanilla: primary #A47764, hover #8C6252, subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, paper #FFFAF2; semantic success #527A5B, warning #A8752B, error #B94A48, info #547A9A) and the dark theme "Midnight Letters" (primary #D6A0A8, secondary #A69AC4, accent #C8AA76, background #1C1822, surface #2D2633, elevated #39313F, border #493D50, text #F2E7E4).
Typography specimens: Cormorant Garamond (brand and headings), Nunito Sans (UI), Caveat (handwritten notes only) with Turkish sample text "Hayat geçer, hatıralar kalır." Type scale from caption 11px to display 56px.
Components: primary/secondary/ghost buttons, input fields, toggle, chips, dialog, toast, avatar, date label, a polaroid photo frame with handwritten caption and washi tape, a notebook cover in leather, linen and kraft, a sticker preview card, a special-day counter with elegant typography.
Style: cozy minimalism for UI, skeuomorphic paper craft only for notebook/photo/sticker elements, subtle glass only on a floating toolbar sample. Radius 16-24 cards, 12-16 buttons, 4/8px spacing, soft warm shadows, WCAG AA. No heavy gradients, no excess pink or hearts.
MOBİL: same guide in a single column at 390px.
```

---
## PROMPT 1 — Giriş

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Giriş (login) for "Hatıra Defterim". A closed leather notebook with an embossed title sits as the hero; beside or below it a calm login card on warm vanilla background: e-posta, şifre (show/hide), "Giriş yap" primary button. Brand line in Cormorant Garamond: "Hayat geçer, hatıralar kalır." Include the states: normal, wrong password inline error ("E-posta veya şifre hatalı."), account locked after 5 failed attempts ("Çok fazla deneme. 15 dakika sonra tekrar dene."), loading button. No signup link (invite-only app). Quiet, intimate, not corporate.
MOBİL: 390px, notebook cover on top, form below, thumb-reachable button.
```

## PROMPT 2 — Davet kabul

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Davet kabul (invitation). An envelope opening with a letter inside: "Ayşe seni 'Bizim Alanımız' defterlerine davet etti." Below: ad, e-posta, şifre, şifre tekrar, "Daveti kabul et" button. States: valid invite, loading, invalid or expired invite (envelope torn, message "Bu davet geçersiz ya da süresi dolmuş.", button to go to login), error on submit. Warm paper craft envelope, calm layout.
MOBİL: 390px, envelope on top, form below.
```

## PROMPT 3 — Defterlerim (raf)

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Defterlerim — virtual bookshelf. Notebooks as physical objects with natural depth: leather, linen, kraft paper, velvet covers, spines, bookmarks, small cover stickers; each notebook has a different theme (Romantik, Arkadaşlar, Seyahat, Büyülü, Cadılar Bayramı, Yılbaşı), title, subtitle, last-edited date, small badge "Ortak" or "Kişisel". Header: "Defterlerim", search field, sort dropdown (Son düzenlenen, Ada göre, Oluşturulma), view switch (Raf / Kapak ızgarası / Liste), primary button "Yeni defter". Wooden-free, soft warm shelf lines, not a decorative scene that hides navigation. Show also empty state (empty shelf, "Henüz defterin yok. İlk hatıranı başlat.") and loading skeleton shelf.
MOBİL: 390px, 2-column cover grid, bottom navigation, floating "+" action.
```

## PROMPT 4 — Yeni defter diyaloğu

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Yeni defter dialog over the shelf (radius 24 modal). Fields: Defter adı, Alt başlık, Tür (Kişisel / Ortak). Theme picker with 6 theme pack cards showing a live cover preview: Romantik (dusty rose, cream, lace), Arkadaşlar (playful pastel, doodles), Seyahat (kraft, olive, stamps), Büyülü (midnight, stars, moon), Cadılar Bayramı (burnt orange, purple), Yılbaşı (warm red, pine). Large cover preview updates beside the form. Buttons "Vazgeç" and "Defteri oluştur". States: validation error, creating.
MOBİL: full-height bottom sheet, preview on top, theme cards horizontally scrollable.
```

## PROMPT 5 — Alan paneli (üyeler, depolama, davet)

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Alan paneli (space panel) as a side drawer on desktop: space name "Bizim Alanımız", members list with avatar, name, role (Sahip / Üye), storage usage as an elegant thin bar "212 GB / 400 GB" with calm wording (no alarming gamification), "Davet bağlantısı oluştur" button, generated link with "Kopyala" and expiry note, "Bağlantıyı iptal et". Include the disconnect-member confirmation dialog that clearly explains consequences: "Bu kişinin kendi hatıraları kendisinde kalır, ortak defterler ... " and states: pending invite, link copied toast, only-one-member (personal mode, no pressure to add a partner).
MOBİL: bottom sheet.
```

## PROMPT 6 — Defter okuma (açık defter)

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Defter okuma (reading mode). Focused full-screen open notebook, double-page spread on desktop: paper texture kept subtle behind content so text stays readable, polaroid photos with slight tilt and washi tape, handwritten Caveat captions, date stamps, stickers, one live-photo badge, one video with play icon. Page numbers, bookmark ribbon, previous/next arrows, page selector slider at the bottom, small top-left back to shelf and top-right "Düzenle" button. App chrome recedes to minimum. Theme shown: Romantik. Include a second variant frame with Seyahat theme (kraft paper, tickets, stamps).
MOBİL: single page view, swipe hint, page selector as bottom mini-strip, no tiny double spread.
```

## PROMPT 7 — Fotoğraf görüntüleyici (lightbox)

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Fotoğraf görüntüleyici (lightbox). Large photo centered on a dimmed warm-dark backdrop, floating glassmorphism toolbar (kapat, önceki/sonraki, bilgi, menü). Below the photo a handwritten caption in Caveat and date "14 Temmuz 2024". Menu open: İndir, Kapak yap, Açıklamayı düzenle, Sil. Variants: long caption wrapping gracefully, video with controls, live photo playing, loading, failed-to-load photo ("Fotoğraf yüklenemedi" with retry), delete confirmation "Bu fotoğraf çöp kutusuna taşınacak."
MOBİL: full-bleed photo, swipe left/right, bottom action row, 44px touch targets.
```

## PROMPT 8 — Defter ayarları ve müzik

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Defter ayarları (notebook settings) panel: Ad, Alt başlık, Tema (swatch row), Kapak malzemesi (deri, keten, kraft, kadife), Albüm müziği (uploaded file name, play preview, "Müziği kaldır", "Müzik yükle"), danger zone "Defteri sil" with a confirmation dialog stating exactly what will be deleted and that it can be recovered for 30 days if applicable. States: saving, saved toast, music upload progress, error.
MOBİL: full-screen sheet with sections.
```

## PROMPT 9 — Yükleme paneli ve işleniyor durumu

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Yükleme (upload). Drag-and-drop zone styled as a paper tray "Fotoğraf ve videoları buraya bırak", file list with thumbnails, per-file progress, queue summary "12 dosya yükleniyor", states: success, failed with "Tekrar dene", rejected unsupported file, offline. After upload: "banyo ediliyor" placeholder — a photo slowly developing like a Polaroid with text "Fotoğraf hazırlanıyor…". Also the upload setup dialog: choose target page layout (Otomatik yerleştir / Sonra yerleştireceğim) and "Orijinal fotoğraflar değiştirilmez" reassurance.
MOBİL: bottom sheet with "Galeriden seç" and "Kamera" buttons.
```

## PROMPT 10 — Düzenleme modu (editör)

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Defter düzenleme (creative editor). Canvas-style editor: central open page with selected polaroid showing rotate/resize handles and a snap-guide, a right panel (tray) with tabs Fotoğraflar / Sticker / Bant / Metin / Arka plan, an object properties panel (konum, boyut, döndür, saydamlık, katman: öne getir / arkaya gönder, kopyala, kilitle, sil), page bar at the bottom with thumbnails and add/delete page, undo/redo, zoom, "Düzenlemeyi bitir" button that is NOT covered by any panel. Floating toolbar uses subtle glass. Keep scrapbook composition natural (tilted, asymmetric), no forced grid. Provide alternative non-drag controls (arrow buttons, numeric fields).
MOBİL: single-page focused canvas, bottom editing toolbar, contextual bottom sheets for properties, expandable sticker/photo tray.
```

## PROMPT 11 — Tema seçici

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Tema seçici (theme selection) with three clearly separated layers: "Uygulama teması" (Cozy Vanilla, Vintage Romance, Lavender Dreams, Forest Memories, Midnight Letters), "Defter teması" (Romantik, Arkadaşlar, Seyahat, Büyülü, Cadılar Bayramı, Yılbaşı, plus upcoming: Botanik, Kış Anıları, Analog 90'lar, Ay ve Yıldızlar marked "Yakında"), and "Sayfa teması" (paper color, texture, border, ink). Each theme as a rich preview card (cover + sample page + sticker sample). Short note that changing a theme never moves or deletes photos and stickers. Apply and Cancel buttons.
MOBİL: segmented tabs for three layers, vertical card list.
```

## PROMPT 12 — Yönetici sayfası

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Yönetici (admin) page, warm and calm, not a corporate dashboard. Sections: Alanlar (list of spaces with name, members, used / limit GB, edit limit), Davetler, Yedekleme (two rows: Medya yedeği and Veritabanı yedeği each with last run time, status chip Başarılı/Hata, object count and size, error message area) with buttons "Şimdi yedekle" and "Tümünü yeniden işle" (with confirmation explaining the effect). States: backup off ("Yedekleme kapalı"), running, failed.
MOBİL: stacked cards.
```

## PROMPT 13 — 404, hata, açılış, boş durumlar

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Design a set of four calm status screens: (1) 404 "Bu sayfa defterde yok" — a torn page, button "Ana sayfaya dön"; (2) unexpected error "Bir şeyler ters gitti" — spilled ink, button "Yeniden dene"; (3) boot screen "Defter açılıyor…" — a notebook slowly opening, with a reduced-motion static alternative; (4) empty states: empty album page "Bu sayfa henüz boş. İlk fotoğrafı ekle." and empty search result. Friendly, warm, no cartoon excess.
MOBİL: 390px versions.
```

## PROMPT 14 — Hatıraların Evi (ana sayfa)  [YENİ]

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Hatıraların Evi (Memory Home), the main landing page. Organic bento grid, photos and personal content first, no KPI cards or charts. Tiles: "Kaldığın yerden devam et" (cover of last notebook with page number), "Geçmişte bugün" (polaroid from one year ago), "Yaklaşan özel gün" (elegant big typographic countdown "12 gün kaldı — Yıldönümümüz"), "Birlikte geçen zaman" (serif numerals "3 yıl 2 ay 14 gün", warm and quiet), "Son eklenen hatıralar" (scrapbook cluster), "Favori defterler", "Bu ayın hatıraları" timeline strip, and a gentle "Yeni hatıra" button. Variant frame for a user with no partner: personal memory mode, no empty partner profile, no pressure to invite.
MOBİL: single column, vertical bento, bottom navigation with center "+".
```

## PROMPT 15 — Hatıra takvimi  [YENİ]

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Hatıra takvimi — a window to the past, not a work calendar. Month grid; day states: empty, photo memory (tiny polaroid thumbnail), note memory (small handwritten mark), shared memory (purple dot #9474B5), special day (rose accent #B76E79), multiple memories (compact stack indicator "+3"), today, selected. Header with month/year in Cormorant Garamond, previous/next, "Bugüne git", year picker. Side panel preview of the selected day with its memories and "Hatıra ekle".
MOBİL: month grid compact, selected-day preview as a bottom sheet.
```

## PROMPT 16 — Günlük hatıra görünümü  [YENİ]

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Günlük hatıra görünümü for one date, e.g. "14 Temmuz 2024, Pazar". Scrapbook-style chronological composition: the day's photos as tilted polaroids, personal notes in Caveat, partner's notes marked with small avatar and name, shared memories, special-day banner if any, related albums and related notebook pages as small book thumbnails linking to the page, button "Bu güne hatıra ekle". Previous/next day arrows. Empty day state: "Bu gün için henüz hatıra yok."
MOBİL: vertical timeline, sticky date header.
```

## PROMPT 17 — Özel günler ve sayaçlar  [YENİ]

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Özel günler (special days). List/grid of cards for user-defined dates: Tanışma yıldönümü, İlk buluşma, Doğum günü, Yıldönümü, Özel seyahat. Each card has theme-matching paper decoration, elegant serif numerals (36-56px) and clearly different wording for elapsed vs remaining: "3 yıl önce" vs "12 gün kaldı". Counter variants: time together, days since, days until, anniversary countdown. "Özel gün ekle" dialog: ad, tarih, tür, bildirim tercihi (isteğe bağlı), emoji-free. Optional short celebration moment (confetti-free, gentle paper petals) and its off state. No scoring or pressure.
MOBİL: single column cards, add button floating.
```

## PROMPT 18 — Sticker ve süs kütüphanesi  [YENİ]

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Sticker ve süs kütüphanesi. Category navigation (Romantik, Arkadaşlık, Cadılar Bayramı, Seyahat, Botanik, Kış, Doğum günü, Retro, Gök cisimleri, Günlük hayat), collection preview cards with consistent art direction per collection, search, "Son kullanılanlar", "Favoriler", asset detail preview, washi tape collection, photo frames (Klasik Polaroid, Film şeridi, Kartpostal, Yırtık kâğıt), date stamps, ribbons. Stickers have transparent backgrounds, die-cut white borders; claymorphism only on the sticker art itself. Each collection keeps one style (do not mix hand-drawn with 3D clay in one collection).
MOBİL: horizontal category chips, 3-column asset grid, bottom sheet detail.
```

## PROMPT 19 — Ayarlar ve profil  [YENİ]

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Ayarlar (settings) and profile. Sections: Profil (avatar, ad, e-posta), Görünüm (uygulama teması: Cozy Vanilla / Midnight Letters preview; note "Defterlerin kendi görünümü değişmez"), Hareket (Hareketi azalt toggle), Ses (sayfa sesi aç/kapat), Okunabilirlik (el yazısı yerine okunabilir yazı tipi), Bildirimler (özel gün hatırlatmaları, sakin ve isteğe bağlı), Gizlilik (kişisel ve ortak içerik açıklaması), Oturum (Çıkış yap), Dil (Türkçe). Show both light and dark versions of the same screen.
MOBİL: grouped list with detail sub-screens.
```

## PROMPT 20 — Ortak alan durumları  [YENİ]

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen set: Ortak alan (shared space) states, each as a small card or banner in the same layout: davet gönderildi (beklemede), davet kabul edildi ("Artık birlikte yazıyorsunuz"), ortak içerik eklendi ("Ayşe sayfa 12'ye 3 fotoğraf ekledi"), eşitleniyor, eşitlendi, çakışan düzenleme (editing conflict with clear choices), çevrimdışı, bağlantı kesildi (with explicit consequences about ownership and access). Contributor identity is a subtle small avatar+name, never a ranking or score. Personal vs shared clearly labeled with "Sadece sen" and "Ortak" badges; personal items are never shown to partner automatically.
MOBİL: banners and bottom sheets.
```

## PROMPT 21 — Genel arama  [YENİ]

```
PRODUCT: "Hatıra Defterim", a Turkish-language private memory notebook app for two people (or one person). Concept: Digital Memory Atelier — the app is digital, the memories feel physical. NOT a SaaS dashboard, NOT a social feed, NOT a plain photo gallery.
STYLE: App chrome = Cozy Minimalism (warm neutrals, soft surfaces, calm spacing, high readability). Notebooks, pages, photos, stickers = modern skeuomorphism + scrapbook + paper craft (layered paper, polaroids with slight tilt, washi tape, paper shadows, leather/linen/kraft covers). Glassmorphism ONLY on floating toolbars and photo viewer overlays. Claymorphism ONLY on sticker art. No heavy gradients, no excess pink or hearts, nothing childish. User memories matter more than decoration.
COLORS (light, "Cozy Vanilla"): primary #A47764, primary hover #8C6252, primary subtle #F0E3D9, secondary #C9AE91, romantic accent #B76E79, natural accent #829478, gold #C5A572, background #F5EFE6, surface #FFFCF7, surface muted #EDE5D9, border #DED2C3, text #493C33, text secondary #756459, ink #4B3733, paper #FFFAF2. Success #527A5B, warning #A8752B, error #B94A48, info #547A9A.
FONTS: Cormorant Garamond for headings and brand, Nunito Sans for all UI, Caveat only for handwritten notes and photo captions. Turkish characters (ç ğ ı ö ş ü İ) must render.
LAYOUT: 4/8px spacing, card radius 16-24, button radius 12-16, input radius 10-12, min touch target 44px, soft warm natural shadows, WCAG AA contrast. Realistic Turkish sample content, no lorem ipsum. No scores, streaks, rankings or guilt-inducing elements.
NAV: Desktop = slim soft sidebar (Ana Sayfa, Defterlerim, Albümlerim, Takvim, Özel Günler, Sticker Kütüphanesi, Temalar, Ayarlar) + topbar with search and profile. Mobile = bottom bar (Ana Sayfa, Defterler, + Yeni, Takvim, Profil).
Screen: Genel arama (global search) as a command-palette style overlay with subtle glass. Query "Kapadokya", grouped results: Defterler, Sayfalar, Fotoğraflar (with captions), Günler (dates), Özel günler. Filters: tarih aralığı, defter, kişisel/ortak. Recent searches, empty result state "Sonuç yok. Başka bir kelime dene.", loading skeleton.
MOBİL: full-screen search with keyboard open.
```
