# 📚 Look Scanned Community Edition

![License](https://img.shields.io/github/license/lookscanned/lookscanned.io)

个人部署：[https://asnfohsdgfbkxcv.github.io/lookscanned.io/](https://asnfohsdgfbkxcv.github.io/lookscanned.io/)

原站：[lookscanned.io](https://lookscanned.io)

本仓库 fork 自 [lookscanned/lookscanned.io](https://github.com/lookscanned/lookscanned.io)。感谢原作者 seedgou 以及 Look Scanned 的维护者，把这个纯前端的 PDF 扫描效果工具开源出来。本分支只用于我自己的页面部署，功能与实现均来自原项目。

Look Scanned is a pure frontend site that makes your PDFs look scanned! No need for printers and scanners anymore - everything you need to do is just a few clicks. Inspired by [baicunko/scanyourpdf](https://github.com/baicunko/scanyourpdf).

## ✨ Features

* Everything is processed in your browser. No privacy risk.
* Works without network connection using PWA.
* See scanned PDF side-by-side in real time.
* Works on all modern browsers and devices.
* All files are static. No backend servers needed.
* Tweak the settings to make your PDF look better.

## 📸 Screenshots

| Origin | Processed |
|---|---|
| <img src="https://raw.githubusercontent.com/lookscanned/lookscanned.io/main/.github/images/ScreenshotOrigin.png" width="300px"> | <img src="https://raw.githubusercontent.com/lookscanned/lookscanned.io/main/.github/images/ScreenshotProcessed.png" width="300px"> |

## 🧑‍💻 Develop

```sh
$ pnpm install
$ pnpm run dev # Run Dev Server
$ pnpm run build # Build to dist/
```

GitHub Pages 部署在 `https://asnfohsdgfbkxcv.github.io/lookscanned.io/`，构建时使用子路径 `/lookscanned.io/`。

## ♥ Credits

* [lookscanned/lookscanned.io](https://github.com/lookscanned/lookscanned.io): original project, thanks to seedgou and the maintainers
* [baicunko/scanyourpdf: Repository for the Scan Your Pdf community](https://github.com/baicunko/scanyourpdf)
* [cancerberoSgx/magica: ImageMagick for browser and Node.js, easy setup, high level API and Command Line Interface](https://github.com/cancerberoSgx/magica)
* [mozilla/pdf.js: PDF Reader in JavaScript](https://github.com/mozilla/pdf.js)
* [Scanner icons created by Freepik - Flaticon](https://www.flaticon.com/free-icons/scanner)

## 📝 License

MIT License. Copyright (c) 2022 seedgou.
