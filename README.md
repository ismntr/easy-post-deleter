# Easy Tweet Deleter

[![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue.svg)](https://developer.chrome.com/docs/extensions/mv3/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Languages: 10](https://img.shields.io/badge/Languages-10-orange.svg)](i18n/languages.json)

🇬🇧 **[English below](#english)**

[![İndir (ZIP)](https://img.shields.io/badge/%E2%AC%87%EF%B8%8F_%C4%B0ND%C4%B0R_(ZIP)-Tek_T%C4%B1kla_%C4%B0ndir-f4212e?style=for-the-badge)](https://github.com/ismntr/easy-tweet-deleter/archive/refs/heads/main.zip)
[![Görsel Rehber & Demo](https://img.shields.io/badge/%F0%9F%8C%90_WEB_S%C4%B0TES%C4%B0-G%C3%B6rsel_Kurulum_%26_Demo-00ba7c?style=for-the-badge)](https://ismntr.github.io/easy-tweet-deleter/)

**X (Twitter)** gönderilerinizi **tek tıkla** veya **hız limitine uygun şekilde toplu** silmenizi sağlayan, silinmesini istemediğiniz gönderileri **korumaya (kilitlemeye)** izin veren, gizlilik odaklı ve ücretsiz tarayıcı eklentisi.

---

## Hızlı Kurulum (Yazılım Bilgisi Gerektirmez — 1 Dakika)

Chrome, Edge, Brave, Opera, Arc ve Vivaldi tarayıcılarının tamamında çalışır.

1. **İndirin ve klasöre çıkarın**
   - Yukarıdaki kırmızı **İNDİR (ZIP)** butonuna tıklayın.
   - İnen `easy-tweet-deleter-main.zip` dosyasına sağ tıklayıp **Tümünü Ayıkla / Çıkar** deyin (macOS'ta çift tıklamanız yeterli).
   - **Önemli:** Tarayıcıya `.zip` dosyasını değil, çıkardığınız **klasörü** seçeceğiz.

2. **Tarayıcınızın Eklentiler sayfasını açın**
   - Tarayıcılar güvenlik nedeniyle eklenti ayar linklerine doğrudan tıklamaya izin vermez. Aşağıdaki adresi kopyalayıp yeni bir sekmenin adres çubuğuna yapıştırın ve **Enter**'a basın:
     - **Chrome / Arc / Vivaldi:** `chrome://extensions`
     - **Microsoft Edge:** `edge://extensions`
     - **Brave:** `brave://extensions`
     - **Opera:** `opera://extensions`

3. **Geliştirici modunu açın**
   - Sağ üst köşedeki **Geliştirici modu (Developer mode)** anahtarını açık konuma getirin.

4. **Eklentiyi yükleyin**
   - Sol üstte beliren **Paketlenmemiş öğe yükle (Load unpacked)** butonuna tıklayın.
   - 1. adımda ZIP'ten çıkardığınız `easy-tweet-deleter-main` klasörünü seçin.

5. **İzinleri onaylayın ve sabitleyin (isteğe bağlı)**
   - Tarayıcı izin sorarsa onaylayın (eklenti yalnızca `x.com` / `twitter.com` sayfalarında ve kendi yerel depolamasında çalışır).
   - Sağ üstteki yapboz (🧩) simgesine tıklayıp **Easy Tweet Deleter** yanındaki iğneye basarak araç çubuğuna sabitleyebilirsiniz.

6. **X'i açın veya yenileyin**
   - [x.com](https://x.com) adresine gidin. Zaten açıksa sayfayı yenileyin (`F5` veya `Cmd+R`).
   - Sağ alt köşede küçük kontrol panelini, her gönderinin sağ üstündeki `···` menüsünün yanında da **seçim / kilit / çöp kutusu** ikonlarını göreceksiniz.

---

## Nasıl Kullanılır?

- **Gönderiyi Koru (Asla Silinmesin) 🔒**
  - Silmek istemediğiniz bir gönderinin üzerindeki **kilit ikonuna** (veya o gönderiyi açtığınızda sağ alt paneldeki kilit ikonuna) tıklayın.
  - Kilit turuncuya döner ve o gönderideki silme/seçim butonları **otomatik olarak pasifleşir**. Başka bir gönderiye geçtiğinizde tekrar aktif olur.
- **Tek Tıkla Hızlı Sil 🗑️**
  - Korumalı olmayan herhangi bir gönderinin sağ üstündeki kırmızı çöp kutusu ikonuna tıklayın.
  - İsterseniz bir gönderinin detay sayfasını açıp sağ alt paneldeki çöp kutusu butonuna da basabilirsiniz.
- **Çoklu Seç ve Toplu Sil ☑️**
  1. Profilinizde veya akışta gezerken silmek istediğiniz gönderilerin **seçim kutusunu** işaretleyin.
  2. Sağ alt panelde çıkan kırmızı **çöp kutusu + sayı** butonuna tıklayın.
  3. Eklenti, **önce durum çubuğunu doldurarak** güvenli aralıklarla gönderileri tek tek siler.
  4. İstediğiniz an **Durdur (Stop)** butonuna basıp işlemi güvenle iptal edebilirsiniz.
- **Dil Değiştir 🌐**
  - Sağ alt paneldeki dil kodu butonuna (`TR`, `EN` vb.) tıklayarak 10 dil arasından seçim yapabilir veya **Otomatik** bırakabilirsiniz.
- **Paneli Gizle / Göster**
  - Paneldeki `×` butonuyla paneli gizleyebilir, araç çubuğundaki **Easy Tweet Deleter** simgesine tıklayarak tekrar açabilirsiniz.

> **Uyarı:** X, silinen bir gönderiyi geri alma seçeneği sunmaz. Toplu silme yapmadan önce saklamak istediğiniz gönderileri kilit ikonuyla korumaya alın.

---

## Özellikler

- **Gönderi bazlı koruma:** Önemli gönderilerinizi işaretleyip yerel hafızada saklar; yanlışlıkla silinmelerini engeller.
- **Çoklu seçim & toplu silme:** Gezerken seçtiğiniz gönderileri durum çubuğuyla sırayla siler.
- **X hız limitine uyumlu tempo:** Otomatik bekleme süresi ve 15 dakikalık soğuma molalarıyla hesabınızı korur.
- **10 dilde arayüz + kolay çeviri (i18n):** SAPUI5/Fiori tarzında düz metin `anahtar=değer` (`.properties`) dosyaları sayesinde kod yazmadan yeni dil eklenebilir.
- **Modern X arayüz uyumu:** Hem klasik X (`data-testid`) hem de yeni `x-web` arayüzünde çalışır; X arayüz dilini 25+ dilde tanır.
- **Sıfır takip:** Dış sunucuya hiçbir veri gönderilmez, hesap şifresi istenmez.

## X Hız Limiti Güvenlik Kuralları

X'in geçici hız limitlerine (`~50 silme / 15 dakika`) takılma riskini azaltmak için toplu silme şu kurallarla çalışır:

| Kural | Değer |
| --- | --- |
| İlk silme öncesi başlangıç çubuğu | `2.5 sn` (iptal etmek için zaman tanır) |
| Silmeler arası bekleme | Rastgele `4.5 – 7.5 sn` |
| Otomatik soğuma molası | Her `40` silmede `15 dakika` |
| Hata durumunda otomatik durdurma | Art arda `3` hatada duraklar |

## İzinler ve Gizlilik

| İzin / Anahtar | Amaç |
| --- | --- |
| `storage` | Tercihlerinizi yalnızca tarayıcınızda (`chrome.storage.local`) saklar. |
| `etdProtectedIds` | Koruduğunuz (asla silinmeyecek) gönderilerin ID listesi. |
| `etdSelectedIds` | Toplu silme için seçtiğiniz gönderilerin ID listesi. |
| `etdBulkJob` | Aktif toplu silme işleminin ilerleme durumu (tamamlanınca silinir). |
| `etdVisible` | Kontrol panelinin görünürlük durumu. |
| `etdLanguage` | Seçili arayüz dili (`auto` veya dil kodu). |
| `etdDisclaimerAccepted` | İlk kullanım sorumluluk reddi onay durumu. |
| `https://x.com/*`, `https://twitter.com/*` | Arayüz butonlarını yalnızca X/Twitter sayfalarında gösterir. |

Detaylar için [PRIVACY.md](PRIVACY.md) dosyasına bakabilirsiniz.

## Proje Yapısı

```text
easy-tweet-deleter/
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── docs/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── i18n/
│   ├── languages.json
│   ├── i18n.properties
│   └── i18n_*.properties
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── background.js
├── content.js
├── i18n.js
├── manifest.json
├── styles.css
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── DISCLAIMER.md
├── LICENSE
├── PRIVACY.md
└── README.md
```

## Yasal Uyarı ve Sorumluluk Reddi

> [!WARNING]
> **Resmi Olmayan Araç & Yalnızca Kişisel Kullanım**
> - Bu proje **X Corp.**, **X** veya **Twitter** ile bağlantılı değildir ve onlar tarafından onaylanmaz/sponsorluk almaz. Tüm ticari markalar X Corp.'a aittir.
> - Yalnızca bireysel kullanıcıların **kendi hesaplarındaki kendi gönderilerini** kişisel amaçla yönetmesi için tasarlanmıştır. Ticari kullanım, scraping, spam veya başkalarının hesaplarına erişim amaç dışı kullanımdır.
> - **X Hizmet Şartları'na (ToS)** uyum ve doğabilecek her türlü risk (hız limiti, doğrulama, hesap kısıtlaması) **tamamen kullanıcıya aittir**.
> - Silinen gönderiler **kalıcıdır ve geri alınamaz**. Toplu silmeden önce X Veri Arşivinizi yedeklemeniz önerilir.
> - Yazılım [MIT Lisansı](LICENSE) kapsamında **"OLDUĞU GİBİ" (AS IS)** ve garantisiz sunulmaktadır.

Tam metin için [DISCLAIMER.md](DISCLAIMER.md) dosyasına bakın.

## Katkıda Bulunma ve Yeni Dil Ekleme

Katkılarınız ve hata bildirimleriniz memnuniyetle karşılanır. Kod değişikliği yapmadan yeni dil ekleme adımları ve geliştirme rehberi için [CONTRIBUTING.md](CONTRIBUTING.md) ve [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) dosyalarını inceleyebilirsiniz.

## Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.

---

<a id="english"></a>

## English

[![Download (ZIP)](https://img.shields.io/badge/%E2%AC%87%EF%B8%8F_DOWNLOAD_(ZIP)-One--Click_Download-f4212e?style=for-the-badge)](https://github.com/ismntr/easy-tweet-deleter/archive/refs/heads/main.zip)
[![Visual Guide & Demo](https://img.shields.io/badge/%F0%9F%8C%90_WEBSITE-Visual_Guide_%26_Demo-00ba7c?style=for-the-badge)](https://ismntr.github.io/easy-tweet-deleter/)

A lightweight, privacy-first browser extension for **X (Twitter)** featuring **per-post protection**, **multi-select**, and **rate-limit-safe bulk deletion** with **10 built-in languages**.

### Quick Install (No Coding Required — 1 Minute)

Works on Chrome, Edge, Brave, Opera, Arc, and Vivaldi.

1. **Download and unzip**
   - Click the red **DOWNLOAD (ZIP)** button above.
   - Right-click `easy-tweet-deleter-main.zip` and choose **Extract All** (on macOS, just double-click it).
   - **Important:** You will select the **extracted folder**, not the `.zip` file.

2. **Open your browser's Extensions page**
   - Browsers block clicking `chrome://` links directly for security. Copy and paste the right address into a new tab's address bar and press **Enter**:
     - **Chrome / Arc / Vivaldi:** `chrome://extensions`
     - **Microsoft Edge:** `edge://extensions`
     - **Brave:** `brave://extensions`
     - **Opera:** `opera://extensions`

3. **Turn on Developer mode**
   - Toggle **Developer mode** ON (usually in the top-right corner).

4. **Load the extension**
   - Click **Load unpacked** (top-left).
   - Select the unzipped `easy-tweet-deleter-main` folder.

5. **Approve permissions & pin (optional)**
   - Confirm any browser permission prompt (the extension only accesses `x.com` / `twitter.com` and local browser storage).
   - Click the puzzle icon (🧩) in the toolbar and pin **Easy Tweet Deleter** for quick access.

6. **Open or refresh X**
   - Go to [x.com](https://x.com) (or refresh with `F5` / `Cmd+R`).
   - You will see the floating panel in the bottom-right corner and small **select / lock / trash** icons next to each post's `···` menu.

### How to Use

- **Protect a post (never delete) 🔒:** Click the lock icon on a post card (or in the floating panel while viewing that post). Protected posts show an amber lock and automatically disable selection and delete buttons. Moving to an unprotected post re-enables them.
- **Quick Delete 🗑️:** Click the red trash icon next to the `···` menu on any unprotected post, or open a post detail page and click the trash button in the floating panel.
- **Multi-Select & Bulk Delete ☑️:**
  1. Click the checkbox icon on each post you want to remove while browsing.
  2. Click the red **trash + count** button in the floating panel.
  3. Watch the step bar fill before each deletion while the overall bar tracks the batch.
  4. Click **Stop** at any time to cancel safely.
- **Switch Language 🌐:** Click the language code button (`EN`, `TR`, etc.) in the panel to pick any of the 10 built-in languages or **Auto**.
- **Hide / Show Panel:** Click `×` to hide the panel, and click the **Easy Tweet Deleter** toolbar icon to show it again.

> **Note:** X does not provide an undo option after deleting a post. Protect important posts with the lock icon before running bulk deletions.

### Features

- **Per-post protection:** Keep important posts safe forever in local storage.
- **Multi-select & safe bulk deletion:** Queue posts while scrolling and delete them smoothly with a live progress bar.
- **Rate-limit-safe pacing:** Built-in randomized delays and automatic 15-minute cooldowns.
- **Zero-code i18n (`.properties`):** SAPUI5/Fiori-style plain-text `key=value` bundles with **10 built-in languages** (English, Türkçe, Español, Français, Deutsch, Português, Русский, العربية [RTL], 日本語, 中文).
- **Resilient selectors:** Supports both classic X (`data-testid`) and the newer `x-web` layout across 25+ X interface languages.
- **Zero tracking:** No external network requests, no analytics, no account credentials required.

### Rate-Limit Safety Rules

| Rule | Value |
| --- | --- |
| Initial lead bar before first delete | `2.5s` (gives you time to cancel) |
| Delay between deletions | Randomized `4.5s – 7.5s` |
| Automatic cooldown | `15 minutes` after every `40` deletions |
| Auto-pause on errors | Stops after `3` consecutive failures |

### Permissions & Privacy

| Permission / Key | Purpose |
| --- | --- |
| `storage` | Saves local UI state in `chrome.storage.local` only. |
| `etdProtectedIds` | List of post IDs you marked as protected (never delete). |
| `etdSelectedIds` | List of post IDs queued for bulk deletion. |
| `etdBulkJob` | Temporary active bulk-delete progress (cleared when finished). |
| `etdVisible` | Floating panel visibility state. |
| `etdLanguage` | Selected UI language (`auto` or language code). |
| `etdDisclaimerAccepted` | Whether the first-use legal disclaimer was acknowledged. |
| `https://x.com/*`, `https://twitter.com/*` | Injects controls only on X/Twitter pages. |

See [PRIVACY.md](PRIVACY.md) for the full privacy policy.

### Legal Disclaimer & Personal Use

> [!WARNING]
> **Unofficial Tool & Personal Use Only**
> - This project is **not affiliated with, endorsed by, or sponsored by X Corp., X, or Twitter**. All trademarks belong to X Corp.
> - Intended strictly for individuals managing **their own posts on their own personal account**. Commercial resale, scraping, spam, or unauthorized third-party use is strictly outside its intended scope.
> - Compliance with **X's Terms of Service** and all associated risks (rate limits, verification challenges, account restrictions) are **solely the user's responsibility**.
> - Post deletion is **permanent and irreversible**. Consider exporting your X Data Archive before running bulk deletions.
> - Provided **"AS IS"** without warranty under the [MIT License](LICENSE).

See [DISCLAIMER.md](DISCLAIMER.md) for the full notice.

### Contributing & Adding a Language

Contributions, bug reports, and new translations are welcome! Adding a new language requires **no JavaScript changes** — see [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

### License

This project is licensed under the [MIT License](LICENSE).
