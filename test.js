const dl = require("./index.js");
(async () => {
  console.log("detect:", dl.detectPlatform("https://youtu.be/abc"), dl.isSupported("https://pin.it/abc"));
  const h = await dl.health(); console.log("health:", h.success, h.platforms.join(","));
  const yt = await dl.alldl("https://youtube.com/watch?v=d8wDCPs68jc", "mp3");
  console.log("youtube mp3:", yt.success, yt.platform, yt.data && yt.data.source, !!(yt.data && yt.data.url));
  const bad = await dl.alldl("");
  console.log("empty url guard:", bad.success === false);
})();
