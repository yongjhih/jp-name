# jp-name

中文姓名轉換成日文姓名工具（GitHub Pages `/docs`、Node.js CLI、`.devcontainer`、`docker-wrapper`、`skills`）。

即時並排顯示 **國語式音讀**（台灣旅客日本訂房／訂餐廳常用）與 **日文漢字音讀**（日本漢字音読み／正式表單常見），輸出完整四列：

- `日文漢字`（支援繁／簡轉日文新字體）
- `平假名（ひらがな）`
- `片假名（カタカナ）`（支援全形／半形切換）
- `日文羅馬字（ローマ字）`

## 網頁版（GitHub Pages `/docs`）

- 100% 離線運算，無需後端 API
- **多語系介面**：內建繁體中文（`zh-TW`）、简体中文（`zh-CN`）、日本語（`ja`）、English（`en`），自動偵測瀏覽器語言並支援手動切換與 `?lang=` 參數
- **亮暗色佈景**：自動跟隨系統深淺色偏好並支援一鍵切換（設計年鑑無塗層紙面／深炭黑檔案底色）
- **自動偵測單姓與複姓**（支援 `歐陽`、`司馬`、`諸葛`、`范姜`、`張簡` 等繁簡體複姓與台灣雙姓），若辨認有誤可直接點擊字元間的 `|` 分隔點或手動微調「姓／名」欄位
- 支援一鍵複製（單格與完整片假名）、全形／半形切換、日文語音朗讀（Web Speech API `ja-JP`）、以及 URL 參數分享（`?name=歐陽國榮` 或 `?last=林&first=明軒&width=full`）
- 開發者指令參考（CLI / Docker / Agent Skill）預設收合於頁尾，維持一般大眾與國際旅客清爽直覺的操作畫面
- 支援兩種 GitHub Pages 部署方式：
  - **GitHub Actions（推薦）**：在 Repository **Settings → Pages** 將 Source 設為 `GitHub Actions`，推送至 `main` 即由 [.github/workflows/pages.yml](.github/workflows/pages.yml) 自動執行測試、建置並部署 `/docs`
  - **Deploy from a branch**：在 **Settings → Pages** 選擇 Branch `main`、資料夾 `/docs` 亦可直接上線

## 開發與建置

```bash
npm install
npm run dev      # 啟動 Vite 開發伺服器
npm test         # 執行單元測試
npm run build    # 建置 GitHub Pages (/docs) 與 CLI (dist/cli.mjs)
```

## CLI 指令列

```bash
./bin/jp-name 林明軒                 # 自動偵測單姓
./bin/jp-name 歐陽國榮 --markdown    # 自動偵測複姓並輸出 Markdown 表格
./bin/jp-name 林王美惠 --split 2     # 手動指定姓氏字數
./bin/jp-name 陳 怡君 --half --json  # 手動以空白分隔、半形片假名、JSON 輸出
./bin/jp-name -i                     # 互動模式（支援自動偵測與手動調整）
```

## Docker Wrapper

無需在本機安裝 Node.js，直接使用 Docker 或 Podman 執行 CLI：

```bash
./docker-wrapper 林 明軒
./docker-wrapper 林 明軒 --markdown
./docker-wrapper --rebuild 林 明軒 --json
```

## DevContainer

本專案內建 [.devcontainer/devcontainer.json](.devcontainer/devcontainer.json)，可直接於 VS Code Dev Containers 或 GitHub Codespaces 開啟並自動安裝依賴與建置。

## Agent Skill

內建 [skills/jp-name/SKILL.md](skills/jp-name/SKILL.md)，可供 AI Agent 直接呼叫本工具進行中文姓名日文化轉換。
