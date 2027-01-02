# Easy Post Deleter

[![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue.svg)](https://developer.chrome.com/docs/extensions/mv3/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Languages: 10](https://img.shields.io/badge/Languages-10-orange.svg)](i18n/languages.json)

🇬🇧 **[English below](#english)**

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Taray%C4%B1c%C4%B1ya_Ekle-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/easy-post-deleter/ejhghdffnbgmnofbpdehmibndbpcheom)
[![İndir (ZIP)](https://img.shields.io/badge/%E2%AC%87%EF%B8%8F_%C4%B0ND%C4%B0R_(ZIP)-Tek_T%C4%B1kla_%C4%B0ndir-f4212e?style=for-the-badge)](https://github.com/ismntr/easy-post-deleter/archive/refs/heads/main.zip)
[![Görsel Rehber & Demo](https://img.shields.io/badge/%F0%9F%8C%90_WEB_S%C4%B0TES%C4%B0-G%C3%B6rsel_Kurulum_%26_Demo-00ba7c?style=for-the-badge)](https://ismntr.github.io/easy-post-deleter/)

X gönderilerini koru, tek tıkla veya toplu sil. %100 yerel, açık kaynak.

---

## Kurulum (4 Adım)

1. **İndir & Çıkar:** **İNDİR (ZIP)**'e bas, ZIP'i klasöre çıkar.
2. **Eklentileri Aç:** Kopyalayıp adres çubuğuna yapıştır:
   ```text
   chrome://extensions
   ```
   *(Edge: `edge://extensions` · Brave: `brave://extensions` · Opera: `opera://extensions`)*
3. **Yükle:** **Geliştirici modu** → **Paketlenmemiş öğe yükle** → çıkardığın klasörü seç.
4. **Kullan:** [x.com](https://x.com) sayfasını yenile (`F5` / `Cmd+R`).

## Kullanım

- **🔒 Koru:** Kilitli gönderide silme/seçim pasif olur, yerel hafızada saklanır.
- **🗑️ Hızlı Sil:** Korumasız gönderide çöp kutusuna bas.
- **☑️ Toplu Sil:** Gönderileri işaretle → paneldeki **çöp kutusu + sayı** butonuna bas → durum çubuğu doldukça siler (**Stop** ile durdur).
- **🌐 Arşiv / Panel / İstatistik:** Eklenti ikonuna tıkla → **Arşiv (`.zip`/`tweets.js`) filtre & Dry-Run**, **İstatistik grafikleri**, **Korunanlar tablosu** (link + JSON yedek) ve **Ayarlar** (Sil / Unrepost / Unlike, otomatik yedek, tanılama).

## Hız Limiti Güvenliği

`2.5 sn` başlangıç · `4.5–7.5 sn` rastgele aralık · `40` silmede `15 dk` mola · `3` ardışık hatada duraklama

## Gizlilik & Yasal Uyarı

> [!WARNING]
> **Resmi Olmayan Açık Kaynak Araç — Sorumluluk Reddi**
> - **X Corp.** ile bağlantılı/onaylı/sponsorlu değildir. Tüm X Corp. marka ve ad hakları ilgili hak sahibine aittir (yalnızca tanımlayıcı amaçla anılır; X logosu içermez).
> - **Scraper, crawler veya bot değildir;** veri kazımaz, dış sunucuya hiçbir veri göndermez.
> - Ücretsiz, ticari olmayan, eğitim ve **yalnızca kendi hesabınızda kişisel kullanım** içindir.
> - X Hizmet Şartları resmi API dışındaki tarayıcı otomasyonunu kısıtlayabilir; hız limiti, doğrulama veya hesap kısıtlaması dahil **tüm risk kullanıcıya aittir**. Silmeler geri alınamaz.
> - [MIT Lisansı](LICENSE) ile **"OLDUĞU GİBİ"** sunulur. Hak sahibi bildirimlerinde (GitHub Issues) derhal düzenleme/isim değişikliği/kaldırma yapılır.

[DISCLAIMER.md](DISCLAIMER.md) · [PRIVACY.md](PRIVACY.md) · [DEVELOPMENT.md](DEVELOPMENT.md) · [CONTRIBUTING.md](CONTRIBUTING.md) · [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

---

<a id="english"></a>

## English

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Add_to_Chrome-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/easy-post-deleter/ejhghdffnbgmnofbpdehmibndbpcheom)
[![Download (ZIP)](https://img.shields.io/badge/%E2%AC%87%EF%B8%8F_DOWNLOAD_(ZIP)-One--Click_Download-f4212e?style=for-the-badge)](https://github.com/ismntr/easy-post-deleter/archive/refs/heads/main.zip)
[![Visual Guide & Demo](https://img.shields.io/badge/%F0%9F%8C%90_WEBSITE-Visual_Guide_%26_Demo-00ba7c?style=for-the-badge)](https://ismntr.github.io/easy-post-deleter/en/)

Protect important X posts, delete in one click or safely in bulk. 100% local, open source.

### Install (4 Steps)

1. **Download & Unzip:** Click **DOWNLOAD (ZIP)** and extract the folder.
2. **Open Extensions:** Copy and paste into the address bar:
   ```text
   chrome://extensions
   ```
   *(Edge: `edge://extensions` · Brave: `brave://extensions` · Opera: `opera://extensions`)*
3. **Load:** **Developer mode** → **Load unpacked** → pick the extracted folder.
4. **Use:** Refresh [x.com](https://x.com) (`F5` / `Cmd+R`).

### Usage

- **🔒 Protect:** Locked posts disable select & delete and stay saved locally.
- **🗑️ Quick Delete:** Click the trash icon on any unprotected post.
- **☑️ Bulk Delete:** Check posts → click **trash + count** in the panel → deletes after each pacing bar fills (**Stop** anytime).
- **🌐 Archive / Dashboard / Settings:** Click the toolbar icon for **local `.zip`/`tweets.js` filters & Dry-Run**, **stats & charts**, **protected posts table**, and **settings** (Delete / Unrepost / Unlike, auto-backup, diagnostics).

### Rate-Limit Safety

`2.5s` lead · `4.5–7.5s` random delay · `15m` cooldown per `40` deletions · auto-pause after `3` errors

### Privacy & Disclaimer

> [!WARNING]
> **Unofficial Open-Source Tool — Legal Disclaimer**
> - Not affiliated with, endorsed by, or sponsored by **X Corp.** All X Corp. trademarks belong to their respective owner (descriptive reference only; no X logos used).
> - **Not a scraper, crawler, or bot;** zero data harvesting and zero external network requests.
> - Free, non-commercial tool strictly for educational and **personal own-account use only**.
> - X's Terms of Service restrict automated website interaction outside official APIs; **all risks** (rate limits, verification, account restriction) belong solely to the user. Deletions are irreversible.
> - Provided **"AS IS"** under the [MIT License](LICENSE). Prompt good-faith rename/modification/removal on rights-holder notice via GitHub Issues.

[DISCLAIMER.md](DISCLAIMER.md) · [PRIVACY.md](PRIVACY.md) · [DEVELOPMENT.md](DEVELOPMENT.md) · [CONTRIBUTING.md](CONTRIBUTING.md) · [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
