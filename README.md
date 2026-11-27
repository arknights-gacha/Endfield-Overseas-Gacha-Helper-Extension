# Endfield Overseas Gacha Helper Extension / 明日方舟：終末地海外服尋訪紀錄截取擴充功能

A Chromium extension to assist in extracting authentication tokens (`account_token`) from the official Gryphline website and safely sending them to the [Endfield Gacha Analyze](https://github.com/arknights-gacha/Endfield-Overseas-Gacha-Analyze) web application for generating statistical dashboards.

終末地海外服的登入輔助擴充功能，能夠協助您「一鍵」安全地由官方網站擷取登入 Token，並傳送至統計分析網頁。

## Get it on Chrome Web Store / 從擴充功能商店安裝

This extension has been published and is available for install from the Chrome Web Store.
您可以直接於 Chrome 線上應用程式商店安裝目前的最新正式版：

🔗 [Endfield Gacha Helper (Chrome Web Store)](https://chromewebstore.google.com/detail/endfield-overseas-gacha-h/dlejhceokghejckkkcenmkgpjikfdged)

## Building / 如何安裝開發版

If you wish to load the unpacked extension manually:
如果您想自行匯入未打包的擴充功能：

1. Download or clone this repository.（下載或複製本專案）
2. Open Chrome and go to `chrome://extensions/`.（開啟瀏覽器並進入chrome://extensions/）
3. Enable "Developer mode" (開啟「開發人員模式」，位於右上角).
4. Click "Load unpacked" (點擊「載入未封裝項目」), and select the `extension/` directory.（選擇 `extension/` 資料夾）

## Privacy & Data Collection / 隱私權規範

The extension requires specific permissions to fetch your authentication status on the official domain. We DO NOT persistently store your tokens on any third-party databases, and we DO NOT share your data with advertisers. For details, please review our full Privacy Policy at the related web repository.
本擴充功能需要讀取您於官方網域下的驗證狀態（Account Token）。我們絕不會將您的 Token 明文儲存於任何資料庫，亦不作其他無關用途或販售給第三方。詳細規範請參考主專案綁定的隱私權政策。

---

## Disclaimer & Copyright / 免責與版權聲明

1. This extension and its author are not affiliated with, endorsed by, or authorized by the game's developers or publishers (including Hypergryph, Longcheng, Ariel, Yostar, or Studio Montagne).
1. 本擴充功能與遊戲開發商或發行商無任何關聯，也未經其授權。

2. The original source code of this extension is licensed under the MIT License. However, all in-game assets, concepts, and intellectual properties associated with "Endfield" are strictly for personal and academic research. Any commercial use or resale utilizing the IP is strictly prohibited. Users engaging in such infringing behavior will bear full legal responsibility.
2. 本擴充功能的原創底層程式碼採 MIT 授權開源。但任何與「終末地」相關的介面設計與美術素材，僅供學術與個人研究，**嚴禁將本開發套件基於終末地的型態進行任何商業用途或轉售**。任何侵犯版權的商業行為須由使用者自行負擔完全之法律責任。
