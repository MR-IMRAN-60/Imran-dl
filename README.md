# imran-all-downloader

All in one media downloader by **IMRAN** — TikTok, Instagram, Facebook, YouTube, Pinterest, CapCut, Google Drive, direct MP4.

Formats: `hd` · `low` · `mp3` — zero dependency, Node 18+.

## Install
```bash
npm install imran-all-downloader
```

## Usage
```js
const { alldl } = require("imran-all-downloader");

const res = await alldl("https://www.tiktok.com/@user/video/123");       // hd
const low = await alldl("https://youtu.be/xxxx", "low");
const mp3 = await alldl("https://www.facebook.com/share/r/xxxx", "mp3");

console.log(res.success, res.platform, res.data.title, res.data.url);
```

## Download file to disk
```js
const { download } = require("imran-all-downloader");
const r = await download(link, "./downloads", { format: "hd" });
console.log(r.file, r.size);
```

## More
```js
const dl = require("imran-all-downloader");
await dl.info(link);            // metadata only
await dl.health();              // API status + platforms
await dl.platforms();           // ["tiktok","instagram",...]
dl.detectPlatform(link);        // "tiktok" (offline)
dl.isSupported(link);           // true/false
await dl.batch([link1, link2], "mp3");
dl.tiktok(link); dl.insta(link); dl.fb(link); dl.youtube(link, "mp3");
dl.setApiBase("https://your-own-api.vercel.app"); // nijer API use korte chaile
```

Response:
```json
{ "success": true, "author": "IMRAN", "platform": "tiktok", "format": "hd",
  "data": { "title": "...", "url": "https://...", "thumbnail": "...", "author": "...", "source": "tikwm" } }
```

Made by **IMRAN** · API: https://imran-all-downloader.vercel.app
