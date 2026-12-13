/**
 * imran-all-downloader
 * All in one media downloader by IMRAN
 * TikTok, Instagram, Facebook, YouTube, Pinterest, CapCut, Google Drive, direct MP4
 * Formats: hd | low | mp3
 */
"use strict";
const DEFAULT_BASE = "https://imran-all-downloader.vercel.app";
let apiBase = process.env.IMRAN_DOWNLOADER_API || DEFAULT_BASE;

function setApiBase(url) { apiBase = String(url || DEFAULT_BASE).replace(/\/+$/, ""); return apiBase; }
function getApiBase() { return apiBase; }

async function request(path, params) {
  const qs = new URLSearchParams(params || {}).toString();
  const url = apiBase + path + (qs ? "?" + qs : "");
  let res;
  try {
    res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(90000) });
  } catch (e) {
    return { success: false, author: "IMRAN", error: "Network error: " + e.message };
  }
  let data;
  try { data = await res.json(); } catch { return { success: false, author: "IMRAN", error: "Invalid API response (HTTP " + res.status + ")" }; }
  return data;
}

/**
 * Download info for any supported link. Format auto hd.
 * @param {string} url - media link
 * @param {("hd"|"low"|"mp3"|{format?:string})} [format] - hd (default), low or mp3
 * @returns {Promise<{success:boolean,author:string,platform?:string,format?:string,data?:object,error?:string}>}
 */
async function alldl(url, format) {
  if (!url || typeof url !== "string") return { success: false, author: "IMRAN", error: "url is required" };
  const fmt = typeof format === "object" && format ? (format.format || "hd") : (format || "hd");
  return request("/api/download", { url, format: fmt });
}

/** Same as alldl but only metadata (no format choice). */
async function info(url) {
  if (!url) return { success: false, author: "IMRAN", error: "url is required" };
  return request("/api/info", { url });
}

/** API health + supported platforms. */
async function health() { return request("/api/health"); }
async function platforms() { const h = await health(); return h.platforms || []; }

/** Detect platform from link (offline, no API call). */
function detectPlatform(url) {
  const u = String(url || "").toLowerCase();
  if (/tiktok\.com|vt\.tiktok|vm\.tiktok/.test(u)) return "tiktok";
  if (/instagram\.com|instagr\.am/.test(u)) return "instagram";
  if (/facebook\.com|fb\.watch|fb\.com/.test(u)) return "facebook";
  if (/youtube\.com|youtu\.be/.test(u)) return "youtube";
  if (/pinterest\.|pin\.it/.test(u)) return "pinterest";
  if (/capcut\.com/.test(u)) return "capcut";
  if (/drive\.google\.com/.test(u)) return "gdrive";
  if (/\.mp4(\?|$)/.test(u)) return "generic";
  return "unknown";
}
function isSupported(url) { return detectPlatform(url) !== "unknown"; }

/**
 * Download the file to disk.
 * @param {string} url media link
 * @param {string} dir output folder
 * @param {{format?:string,onProgress?:Function}} [opts]
 */
async function download(url, dir, opts) {
  const fs = require("fs"), path = require("path");
  opts = opts || {};
  const result = await alldl(url, opts.format || "hd");
  if (!result.success || !result.data || !result.data.url) return result;
  const ext = (result.data.url.match(/\.(mp4|mp3|jpg|jpeg|png|webp)(\?|$)/i) || [null, opts.format === "mp3" ? "mp3" : "mp4"])[1];
  const name = String(result.data.title || "download").replace(/[\\/:*?"<>|]/g, "").slice(0, 60).trim() || "download";
  const file = path.join(dir || ".", name + "." + ext.toLowerCase());
  const res = await fetch(result.data.url, { signal: AbortSignal.timeout(180000) });
  if (!res.ok) return { success: false, author: "IMRAN", error: "File download failed HTTP " + res.status };
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buf);
  if (typeof opts.onProgress === "function") opts.onProgress({ downloaded: buf.length, total: buf.length, file });
  return { ...result, file, size: buf.length };
}

/** Batch: never throws, returns array of results. */
async function batch(urls, format) {
  const out = [];
  for (const u of urls || []) { try { out.push(await alldl(u, format)); } catch (e) { out.push({ success: false, author: "IMRAN", error: e.message }); } }
  return out;
}

const shortcut = (platform) => (url, format) => alldl(url, format);
module.exports = {
  alldl, info, health, platforms, download, batch,
  detectPlatform, isSupported, setApiBase, getApiBase,
  tiktok: shortcut("tiktok"), insta: shortcut("instagram"), instagram: shortcut("instagram"),
  fb: shortcut("facebook"), facebook: shortcut("facebook"), youtube: shortcut("youtube"),
  pinterest: shortcut("pinterest"), capcut: shortcut("capcut"), gdrive: shortcut("gdrive"),
  author: "IMRAN", version: "1.0.0"
};
