import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL("..", import.meta.url));
const contentPath = path.join(rootDir, "content.js");
const overridesPath = path.join(rootDir, "release-overrides.json");
const assetsDir = path.join(rootDir, "assets");
const maxReleases = 4;

const fallbackAppleArtistUrl = "https://music.apple.com/de/artist/e-zy/1868003146";
const fallbackSpotifyArtistUrl = "https://open.spotify.com/intl-de/artist/6CkOtnPf9n5ciXPGrTkqbN";

async function readCurrentContent() {
  const source = await fs.readFile(contentPath, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { filename: "content.js" });
  return sandbox.window.EZY_BIO_CONTENT;
}

async function readOverrides() {
  try {
    return JSON.parse(await fs.readFile(overridesPath, "utf8"));
  } catch {
    return {};
  }
}

function findPlatformUrl(content, label, fallback) {
  return content.platformLinks.find((item) => item.label === label)?.url || fallback;
}

function extractJsonLd(html) {
  const blocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim());

  for (const block of blocks) {
    const data = JSON.parse(block);
    const items = Array.isArray(data) ? data : [data];
    const artist = items.find((item) => item?.["@type"] === "MusicGroup" && Array.isArray(item.tracks));
    if (artist) return artist;
  }

  throw new Error("No Apple Music MusicGroup JSON-LD with tracks found.");
}

function normalizeArtworkUrl(url) {
  return url.replace(/\/\d+x\d+[^/]*\.[a-z]+$/i, "/600x600bb.jpg");
}

function slugify(text) {
  const transliterated = text
    .replaceAll("ı", "i")
    .replaceAll("İ", "I")
    .replaceAll("ğ", "g")
    .replaceAll("Ğ", "G")
    .replaceAll("ş", "s")
    .replaceAll("Ş", "S")
    .replaceAll("ç", "c")
    .replaceAll("Ç", "C")
    .replaceAll("ö", "o")
    .replaceAll("Ö", "O")
    .replaceAll("ü", "u")
    .replaceAll("Ü", "U");

  return transliterated
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function downloadArtwork(track) {
  const imageUrl = normalizeArtworkUrl(track.thumbnailUrl);
  const filename = `release-${slugify(track.name)}.jpg`;
  const relativePath = `./assets/${filename}`;
  const outputPath = path.join(assetsDir, filename);

  const response = await fetch(imageUrl);
  if (!response.ok) {
    throw new Error(`Artwork download failed for ${track.name}: ${response.status}`);
  }

  await fs.writeFile(outputPath, Buffer.from(await response.arrayBuffer()));
  return relativePath;
}

function renderContent(content) {
  return `window.EZY_BIO_CONTENT = ${JSON.stringify(content, null, 2)};\n`;
}

function normalizeTrack(track) {
  return {
    name: track?.name,
    url: track?.url,
    uploadDate: track?.uploadDate || track?.audio?.uploadDate,
    thumbnailUrl: track?.thumbnailUrl || track?.audio?.thumbnailUrl
  };
}

const content = await readCurrentContent();
const overrides = await readOverrides();
const appleArtistUrl = findPlatformUrl(content, "Apple Music", fallbackAppleArtistUrl);
const spotifyArtistUrl = findPlatformUrl(content, "Spotify", fallbackSpotifyArtistUrl);

const response = await fetch(appleArtistUrl, {
  headers: {
    "user-agent": "Mozilla/5.0"
  }
});

if (!response.ok) {
  throw new Error(`Apple Music request failed: ${response.status}`);
}

const artist = extractJsonLd(await response.text());
const tracks = artist.tracks
  .map(normalizeTrack)
  .filter((track) => track.name && track.url && track.uploadDate && track.thumbnailUrl)
  .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
  .slice(0, maxReleases);

if (tracks.length === 0) {
  throw new Error("No usable tracks found on Apple Music.");
}

content.releases = await Promise.all(tracks.map(async (track) => {
  const spotifyUrl = overrides[track.name]?.spotify || spotifyArtistUrl;

  return {
    title: track.name,
    subtitle: `Single | ${new Date(track.uploadDate).getFullYear()}`,
    cover: await downloadArtwork(track),
    primaryUrl: track.url,
    links: [
      { label: "Spotify", icon: "spotify", url: spotifyUrl },
      { label: "Apple Music", icon: "appleMusic", url: track.url }
    ]
  };
}));

await fs.writeFile(contentPath, renderContent(content));

console.log(`Updated ${content.releases.length} releases from Apple Music.`);
