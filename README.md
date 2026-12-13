<div align="center">

# ⚡ NexDL

### One link. Every platform. Zero hassle.

**TikTok · Instagram · Facebook · YouTube · Pinterest · CapCut · Google Drive · Direct MP4**

[![npm version](https://img.shields.io/npm/v/nexdl.svg?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@psycho.imran/nexdl)
[![npm downloads](https://img.shields.io/npm/dm/@psycho.imran/nexdl.svg?style=flat-square&color=brightgreen)](https://www.npmjs.com/package/@psycho.imran/nexdl)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-orange.svg?style=flat-square)](#)

</div>

---

## ✨ Why @psycho.imran/nexdl?

| | |
|---|---|
| 🚀 **One function** | `alldl(link)` — platform auto-detected, best quality returned |
| 🎚️ **3 formats** | `hd` · `low` · `mp3` — pick exactly what you need |
| 🪶 **Zero dependency** | Nothing to install, nothing to break |
| 🔗 **Share links welcome** | Instagram `/share/`, Facebook `/share/r/`, `fb.watch`, `pin.it`, `vt.tiktok` — all normalized |
| 🛡️ **Never throws** | Every failure returns a clean `{ success: false, error }` |
| 💾 **Save to disk** | Built-in `download()` with progress callback |

## 📦 Install

```bash
npm install @psycho.imran/nexdl
```

> Requires Node.js 18 or newer.

## 🚀 Quick Start

```js
const { alldl } = require("@psycho.imran/nexdl");

// HD video (default)
const res = await alldl("https://www.tiktok.com/@user/video/1234567890");
console.log(res.data.title);
console.log(res.data.url);

// Low quality / MP3
const low = await alldl("https://youtu.be/xxxxxxxxxxx", "low");
const mp3 = await alldl("https://www.facebook.com/share/r/xxxx", "mp3");
```

## 💾 Download to Disk

```js
const { download } = require("@psycho.imran/nexdl");

const r = await download(link, "./downloads", { format: "hd" });
console.log(r.file, r.size); // ./downloads/My Video.mp4  5242880
```

## 🧰 Full API

```js
const dl = require("@psycho.imran/nexdl");

await dl.alldl(link, "hd" | "low" | "mp3"); // main downloader
await dl.info(link);                        // metadata only
await dl.download(link, dir, { format });   // save file to disk
await dl.batch([link1, link2], "mp3");      // many links, never throws
await dl.health();                          // API status
await dl.platforms();                       // supported platform list
dl.detectPlatform(link);                    // "tiktok" — offline, instant
dl.isSupported(link);                       // true / false

// Platform shortcuts
dl.tiktok(link); dl.insta(link); dl.fb(link);
dl.youtube(link, "mp3"); dl.pinterest(link); dl.capcut(link); dl.gdrive(link);
```

## 📋 Response Format

```json
{
  "success": true,
  "author": "IMRAN",
  "platform": "tiktok",
  "format": "hd",
  "data": {
    "title": "Video title",
    "url": "https://.../video.mp4",
    "thumbnail": "https://.../cover.jpg",
    "author": "creator",
    "source": "tikwm"
  }
}
```

## 🌐 Supported Platforms

| Platform | HD | Low | MP3 | Share links |
|:---|:---:|:---:|:---:|:---:|
| TikTok | ✅ | ✅ | ✅ | ✅ |
| Instagram | ✅ | ✅ | ✅ | ✅ |
| Facebook | ✅ | ✅ | ✅ | ✅ |
| YouTube | ✅ | ✅ | ✅ | ✅ |
| Pinterest | ✅ | ✅ | — | ✅ |
| CapCut | ✅ | ✅ | — | ✅ |
| Google Drive | ✅ | ✅ | ✅ | ✅ |
| Direct MP4 | ✅ | ✅ | ✅ | — |

## ⚙️ Custom API Server

NexDL uses the official API by default. Running your own deployment?

```js
const dl = require("nexdl");
dl.setApiBase("https://your-api.vercel.app");
```

## ❓ FAQ

**Does it need an API key?** No — install and go.

**What if MP3 is unavailable?** You get the video with a `data.note` explaining why.

**Photo posts?** Image URL is returned; video is always preferred when both exist.

---

<div align="center">

Made with ❤️ by **IMRAN**

[GitHub](https://github.com/MR-IMRAN-60/Imran-dl) · [Live API](https://imran-all-downloader.vercel.app)

</div>
