# Veri ihlali müdahale planı (taslak)

Durum: taslak, LS-25 denetiminde önerildi. Hukuki metin değildir; bildirim içeriği ve süreleri hukukçuyla teyit edilmeli.

## Roller

| Rol | Kim | Yedek |
|---|---|---|
| Olay sorumlusu (karar verir, saati başlatır) | Buğra | — (tek kişi; yedek belirlenmeli) |
| Teknik müdahale (sunucu, anahtar, kayıt) | Buğra | — |
| Bildirim (Kurul, kullanıcılar) | Buğra | — |

Saat, ihlalin **öğrenildiği an** başlar ve `docs/olaylar/<tarih>.md` dosyasına ilk satır olarak yazılır.

## Nerede veri var

| Yer | Kişisel veri |
|---|---|
| Postgres `app_user` | e-posta, görünen ad, şifre özeti (hash) |
| Postgres `SPRING_SESSION*` | açık oturumlar |
| Postgres `album`, `media`, `page_item`, `day_note`, `special_day` | alt yazılar, notlar, tarihler |
| Postgres `invitation`, `deleted_account` | davet edilen e-posta, silinen hesap kaydı |
| Garage bucket | fotoğraf, video (EXIF konum verisi içerebilir), müzik |
| Yedek bucket (`BACKUP_S3_*`, ör. Cloudflare R2) | gece yedeği: orijinaller + veritabanı dökümü |
| Docker logları (Dozzle, `json-file` 3×20 MB) | e-posta, kullanıcı kimliği, hata izleri |

## Adımlar

### 0–4 saat: tespit ve durdurma
1. Olay dosyasını aç: ne görüldü, nereden (Dozzle, disk uyarısı, kullanıcı bildirimi), saat.
2. Kanıtı koru: `docker compose logs --no-color > /root/olay-<tarih>.log` (loglar 60 MB'ta döner, hemen al).
3. Sızan yola göre anahtarları değiştir:
   - Veritabanı: `POSTGRES_PASSWORD` ve uygulama kullanıcısının şifresi.
   - Depolama: Garage erişim anahtarı (`S3_ACCESS_KEY_ID/SECRET`), yedek bucket anahtarı.
   - Log sayfası: `LOGS_PASSWORD_HASH`.
   - GitHub Actions deploy SSH anahtarı.
4. Tüm oturumları kapat: `delete from SPRING_SESSION;` (kullanıcılar yeniden giriş yapar).
5. Gerekirse kaydı kapat: `SIGNUP_ENABLED=false`, yeniden başlat.

### 4–24 saat: kapsam
6. Hangi tablolar / dosyalar, kaç kişi, hangi tarih aralığı: sorgu ve sonuçları olay dosyasına yaz.
7. Şifre özetleri sızdıysa: etkilenen kullanıcılara şifre değiştirme zorunluluğu (şu an "şifre sıfırlama" akışı yok; elle yapılacak).

### 24–72 saat: bildirim
8. Kurul'a ihlal bildirimi (KVKK'nın çevrim içi ihlal bildirim formu). Bilinmeyen kalemler "inceleniyor" diye geçilir, sonra tamamlanır.
9. Etkilenen kullanıcılara bildirim: uygulamada e-posta altyapısı yok; elle, kişisel posta kutusundan BCC ile ya da uygulamaya duyuru bandı eklenerek.

### Sonra
10. Kök neden, alınan önlemler, kapanış tarihi olay dosyasına; bu plan güncellenir.

## Bu planı zayıflatan teknik eksikler (LS-25 denetimi)
- Caddy erişim kaydı kapalı: kim, ne zaman, hangi IP'den bilgisi yok.
- Loglar en çok 60 MB / konteyner; yoğun günde birkaç saatte silinir. Olay incelemesi için yetersiz.
- Kullanıcıya toplu bildirim gönderecek bir kanal yok.
