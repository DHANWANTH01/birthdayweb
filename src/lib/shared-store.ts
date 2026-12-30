import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

export interface SharedPhotoItem {
  id: string;
  filename: string;
  caption: string;
  uploadedBy: string;
  mimeType: string;
  size: number;
  createdAt: string;
  updatedAt: string;
  url: string;
}

export interface SharedMessageItem {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

export interface SharedManifest {
  photos: SharedPhotoItem[];
  messages: SharedMessageItem[];
  updatedAt: string;
}

export type StorageMode = "github" | "local";

const MANIFEST_PATH = "manifest.json";
const PHOTOS_DIR = "photos";
const SAFE_FILENAME_RE = /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|gif)$/i;
const MAX_IMAGE_BYTES = 3 * 1024 * 1024; // 3 MB

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

const EXT_BY_MIME: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

// Short-lived in-memory binary cache for GitHub-backed images
const photoBinaryCache = new Map<string, { bytes: Buffer; mimeType: string }>();

function getGitHubConfig() {
  const token = process.env["GITHUB_TOKEN"]?.trim();
  const repo = (process.env["GITHUB_REPO"]?.trim() || "DHANWANTH01/pixel-perfect-pagecraft-837").replace(
    /^https?:\/\/github\.com\//i,
    "",
  ).replace(/\.git$/i, "");
  const branch = process.env["GITHUB_DATA_BRANCH"]?.trim() || "shared-data";
  const parts = repo.split("/");
  const owner = parts[0] || "";
  const repoName = parts[1] || "";

  return { token, owner, repoName, branch };
}

export function getStorageMode(): StorageMode {
  const { token } = getGitHubConfig();
  if (token) return "github";
  const isProd = process.env["NODE_ENV"] === "production" || Boolean(process.env["VERCEL"]);
  if (isProd) {
    throw new Error(
      "Shared storage is not configured on the server. Please add GITHUB_TOKEN (and optionally GITHUB_REPO / GITHUB_DATA_BRANCH) in Vercel Environment Variables."
    );
  }
  return "local";
}

export function isValidFilename(filename: string): boolean {
  return SAFE_FILENAME_RE.test(filename) && !filename.includes("..");
}

export function getMimeFromFilename(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  return MIME_BY_EXT[ext] || "application/octet-stream";
}

function detectImageMime(bytes: Buffer): string | null {
  if (bytes.length < 12) return null;
  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "image/png";
  }
  // GIF: GIF87a / GIF89a
  if (
    bytes[0] === 0x47 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x38
  ) {
    return "image/gif";
  }
  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }
  return null;
}

export function parseAndValidateImageDataUrl(dataUrl: string): {
  bytes: Buffer;
  mimeType: string;
  ext: string;
} {
  if (!dataUrl || typeof dataUrl !== "string") {
    throw new Error("Missing image data.");
  }
  const match = /^data:(image\/[a-zA-Z0-9+.-]+);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl.trim());
  if (!match || !match[1] || !match[2]) {
    throw new Error("Invalid image format. Please upload a JPG, PNG, WebP, or GIF image.");
  }
  const declaredMime = match[1].toLowerCase();
  const base64Data = match[2];
  const bytes = Buffer.from(base64Data, "base64");

  if (bytes.length === 0) {
    throw new Error("Image file is empty.");
  }
  if (bytes.length > MAX_IMAGE_BYTES) {
    throw new Error("Image is too large. Please keep each photo under 3 MB.");
  }

  const detectedMime = detectImageMime(bytes);
  if (!detectedMime) {
    throw new Error("Unsupported or invalid image file. Only real JPG, PNG, WebP, and GIF images are allowed.");
  }

  const ext = EXT_BY_MIME[detectedMime] || EXT_BY_MIME[declaredMime] || ".jpg";
  return { bytes, mimeType: detectedMime, ext };
}

function generatePhotoFilename(ext: string): { id: string; filename: string } {
  const rand = crypto.randomBytes(6).toString("hex");
  const id = `mem-${Date.now()}-${rand}`;
  const cleanExt = ext.startsWith(".") ? ext.toLowerCase() : `.${ext.toLowerCase()}`;
  return { id, filename: `${id}${cleanExt}` };
}

function emptyManifest(): SharedManifest {
  return {
    photos: [],
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

function sanitizeManifest(raw: unknown): SharedManifest {
  if (!raw || typeof raw !== "object") return emptyManifest();
  const obj = raw as Partial<SharedManifest>;
  const photos = Array.isArray(obj.photos)
    ? obj.photos.filter(
        (p): p is SharedPhotoItem =>
          Boolean(p) &&
          typeof p.id === "string" &&
          typeof p.filename === "string" &&
          isValidFilename(p.filename),
      )
    : [];
  const messages = Array.isArray(obj.messages)
    ? obj.messages.filter(
        (m): m is SharedMessageItem =>
          Boolean(m) &&
          typeof m.id === "string" &&
          typeof m.name === "string" &&
          typeof m.message === "string",
      )
    : [];
  return {
    photos,
    messages,
    updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------
// GitHub Repository Contents API Backend (Dedicated Branch: `shared-data`)
// ---------------------------------------------------------------------------

async function githubRequest(endpoint: string, init: RequestInit = {}): Promise<Response> {
  const { token } = getGitHubConfig();
  if (!token) {
    throw new Error("GITHUB_TOKEN is not configured.");
  }
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${token}`);
  headers.set("Accept", "application/vnd.github+json");
  headers.set("X-GitHub-Api-Version", "2022-11-28");
  headers.set("User-Agent", "birthday-scrapbook-app");
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  return fetch(`https://api.github.com${endpoint}`, {
    ...init,
    headers,
  });
}

let branchEnsured = false;

async function ensureDataBranch(): Promise<void> {
  if (branchEnsured) return;
  const { owner, repoName, branch } = getGitHubConfig();
  if (!owner || !repoName) {
    throw new Error("Invalid GITHUB_REPO configuration. Expected 'owner/repo'.");
  }

  const refRes = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/ref/heads/${encodeURIComponent(branch)}`,
  );
  if (refRes.ok) {
    branchEnsured = true;
    return;
  }
  if (refRes.status !== 404) {
    const text = await refRes.text();
    throw new Error(`GitHub storage check failed (${refRes.status}): ${text}`);
  }

  // Create the dedicated data branch from the repository's default branch so
  // uploads/messages never trigger Vercel production rebuilds on `main`.
  const repoRes = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}`,
  );
  if (!repoRes.ok) {
    const text = await repoRes.text();
    throw new Error(`Unable to inspect GitHub repository (${repoRes.status}): ${text}`);
  }
  const repoJson = (await repoRes.json()) as { default_branch?: string };
  const baseBranch = repoJson.default_branch || "main";

  const baseRefRes = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/ref/heads/${encodeURIComponent(baseBranch)}`,
  );
  if (!baseRefRes.ok) {
    const text = await baseRefRes.text();
    throw new Error(`Unable to read base branch '${baseBranch}' (${baseRefRes.status}): ${text}`);
  }
  const baseRefJson = (await baseRefRes.json()) as { object?: { sha?: string } };
  const baseSha = baseRefJson.object?.sha;
  if (!baseSha) {
    throw new Error(`Could not resolve SHA for base branch '${baseBranch}'.`);
  }

  const createRes = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/git/refs`,
    {
      method: "POST",
      body: JSON.stringify({
        ref: `refs/heads/${branch}`,
        sha: baseSha,
      }),
    },
  );
  // 422 means branch was concurrently created — safe to proceed
  if (!createRes.ok && createRes.status !== 422) {
    const text = await createRes.text();
    throw new Error(`Failed to create GitHub data branch '${branch}' (${createRes.status}): ${text}`);
  }

  branchEnsured = true;
}

interface GitHubFileResult {
  bytes: Buffer;
  sha: string;
}

async function githubGetFile(filePath: string): Promise<GitHubFileResult | null> {
  await ensureDataBranch();
  const { owner, repoName, branch } = getGitHubConfig();
  const res = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/contents/${filePath}?ref=${encodeURIComponent(branch)}`,
  );
  if (res.status === 404) return null;
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub read failed for ${filePath} (${res.status}): ${text}`);
  }
  const json = (await res.json()) as { content?: string; encoding?: string; sha?: string; download_url?: string };
  if (!json.sha) {
    throw new Error(`Missing SHA from GitHub response for ${filePath}`);
  }
  if (typeof json.content === "string" && json.content.length > 0) {
    return {
      bytes: Buffer.from(json.content.replace(/\s+/g, ""), "base64"),
      sha: json.sha,
    };
  }
  // Larger files (>1 MB) may omit inline base64 content; fetch raw blob using token
  const rawRes = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/contents/${filePath}?ref=${encodeURIComponent(branch)}`,
    { headers: { Accept: "application/vnd.github.raw" } },
  );
  if (!rawRes.ok) {
    const text = await rawRes.text();
    throw new Error(`GitHub raw read failed for ${filePath} (${rawRes.status}): ${text}`);
  }
  return {
    bytes: Buffer.from(await rawRes.arrayBuffer()),
    sha: json.sha,
  };
}

async function githubPutFile(
  filePath: string,
  bytes: Buffer,
  commitMessage: string,
  sha?: string,
): Promise<Response> {
  await ensureDataBranch();
  const { owner, repoName, branch } = getGitHubConfig();
  return githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/contents/${filePath}`,
    {
      method: "PUT",
      body: JSON.stringify({
        message: commitMessage,
        content: bytes.toString("base64"),
        branch,
        ...(sha ? { sha } : {}),
      }),
    },
  );
}

async function githubDeleteFile(filePath: string, commitMessage: string): Promise<void> {
  const existing = await githubGetFile(filePath);
  if (!existing) return;
  const { owner, repoName, branch } = getGitHubConfig();
  const res = await githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repoName)}/contents/${filePath}`,
    {
      method: "DELETE",
      body: JSON.stringify({
        message: commitMessage,
        sha: existing.sha,
        branch,
      }),
    },
  );
  if (!res.ok && res.status !== 404) {
    const text = await res.text();
    throw new Error(`GitHub delete failed for ${filePath} (${res.status}): ${text}`);
  }
}

// ---------------------------------------------------------------------------
// Local Dev File Store Backend (ONLY used locally when GITHUB_TOKEN is unset)
// ---------------------------------------------------------------------------

function getLocalRoot(): string {
  return path.resolve(process.cwd(), ".shared-data");
}

function getLocalManifestPath(): string {
  return path.join(getLocalRoot(), MANIFEST_PATH);
}

function getLocalPhotoPath(filename: string): string {
  if (!isValidFilename(filename)) {
    throw new Error("Invalid filename.");
  }
  const photosDir = path.join(getLocalRoot(), PHOTOS_DIR);
  const target = path.resolve(photosDir, filename);
  if (!target.startsWith(photosDir + path.sep)) {
    throw new Error("Invalid file path.");
  }
  return target;
}

async function localReadManifest(): Promise<SharedManifest> {
  try {
    const content = await fs.readFile(getLocalManifestPath(), "utf8");
    return sanitizeManifest(JSON.parse(content));
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") return emptyManifest();
    throw err;
  }
}

async function localWriteManifest(manifest: SharedManifest): Promise<void> {
  await fs.mkdir(getLocalRoot(), { recursive: true });
  await fs.writeFile(getLocalManifestPath(), JSON.stringify(manifest, null, 2), "utf8");
}

// ---------------------------------------------------------------------------
// Public Unified Operations
// ---------------------------------------------------------------------------

export async function readManifest(): Promise<{ manifest: SharedManifest; mode: StorageMode }> {
  const mode = getStorageMode();
  if (mode === "local") {
    return { manifest: await localReadManifest(), mode };
  }
  const file = await githubGetFile(MANIFEST_PATH);
  if (!file) {
    return { manifest: emptyManifest(), mode };
  }
  try {
    return { manifest: sanitizeManifest(JSON.parse(file.bytes.toString("utf8"))), mode };
  } catch {
    return { manifest: emptyManifest(), mode };
  }
}

async function mutateManifest(
  commitMessage: string,
  updater: (manifest: SharedManifest) => SharedManifest,
): Promise<{ manifest: SharedManifest; mode: StorageMode }> {
  const mode = getStorageMode();
  if (mode === "local") {
    const current = await localReadManifest();
    const next = updater(current);
    next.updatedAt = new Date().toISOString();
    await localWriteManifest(next);
    return { manifest: next, mode };
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    const existing = await githubGetFile(MANIFEST_PATH);
    let current = emptyManifest();
    if (existing) {
      try {
        current = sanitizeManifest(JSON.parse(existing.bytes.toString("utf8")));
      } catch {
        current = emptyManifest();
      }
    }
    const next = updater(current);
    next.updatedAt = new Date().toISOString();
    const res = await githubPutFile(
      MANIFEST_PATH,
      Buffer.from(JSON.stringify(next, null, 2), "utf8"),
      commitMessage,
      existing?.sha,
    );
    if (res.ok) {
      return { manifest: next, mode };
    }
    if (res.status !== 409) {
      const text = await res.text();
      throw new Error(`Failed to update shared manifest on GitHub (${res.status}): ${text}`);
    }
    // 409 conflict: retry with fresh SHA
  }

  throw new Error("Could not save changes because another update happened at the same time. Please try again.");
}

export async function saveSharedPhoto(input: {
  dataUrl: string;
  caption?: string;
  uploadedBy?: string;
}): Promise<{ photo: SharedPhotoItem; manifest: SharedManifest; mode: StorageMode }> {
  const { bytes, mimeType, ext } = parseAndValidateImageDataUrl(input.dataUrl);
  const { id, filename } = generatePhotoFilename(ext);
  const now = new Date().toISOString();
  const mode = getStorageMode();

  if (mode === "local") {
    const target = getLocalPhotoPath(filename);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, bytes);
  } else {
    const res = await githubPutFile(
      `${PHOTOS_DIR}/${filename}`,
      bytes,
      `Add shared birthday photo ${filename}`,
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Failed to upload photo to GitHub (${res.status}): ${text}`);
    }
    photoBinaryCache.set(filename, { bytes, mimeType });
  }

  const photo: SharedPhotoItem = {
    id,
    filename,
    caption: (input.caption || "").trim().slice(0, 120) || "New Memory ♡",
    uploadedBy: (input.uploadedBy || "").trim().slice(0, 60) || "Friend",
    mimeType,
    size: bytes.length,
    createdAt: now,
    updatedAt: now,
    url: `/api/shared-photo/${filename}`,
  };

  const { manifest } = await mutateManifest(`Update manifest: add ${filename}`, (current) => ({
    ...current,
    photos: [...current.photos, photo],
  }));

  return { photo, manifest, mode };
}

export async function replaceSharedPhoto(input: {
  id: string;
  dataUrl: string;
  caption?: string;
}): Promise<{ photo: SharedPhotoItem; manifest: SharedManifest; mode: StorageMode }> {
  const { bytes, mimeType, ext } = parseAndValidateImageDataUrl(input.dataUrl);
  const { filename: newFilename } = generatePhotoFilename(ext);
  const now = new Date().toISOString();
  const mode = getStorageMode();

  const { manifest: current } = await readManifest();
  const existing = current.photos.find((p) => p.id === input.id);
  if (!existing) {
    throw new Error("Photo not found. It may have already been deleted.");
  }

  if (mode === "local") {
    const target = getLocalPhotoPath(newFilename);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, bytes);
  } else {
    const res = await githubPutFile(
      `${PHOTOS_DIR}/${newFilename}`,
      bytes,
      `Replace shared birthday photo ${existing.id}`,
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Failed to upload replacement photo to GitHub (${res.status}): ${text}`);
    }
    photoBinaryCache.set(newFilename, { bytes, mimeType });
  }

  const updatedPhoto: SharedPhotoItem = {
    ...existing,
    filename: newFilename,
    caption:
      typeof input.caption === "string" && input.caption.trim().length > 0
        ? input.caption.trim().slice(0, 120)
        : existing.caption,
    mimeType,
    size: bytes.length,
    updatedAt: now,
    url: `/api/shared-photo/${newFilename}`,
  };

  const { manifest } = await mutateManifest(`Update manifest: replace ${existing.id}`, (curr) => ({
    ...curr,
    photos: curr.photos.map((p) => (p.id === input.id ? updatedPhoto : p)),
  }));

  // Clean up old image file after manifest points to the new one
  const oldFilename = existing.filename;
  if (oldFilename && oldFilename !== newFilename) {
    photoBinaryCache.delete(oldFilename);
    try {
      if (mode === "local") {
        await fs.unlink(getLocalPhotoPath(oldFilename));
      } else {
        await githubDeleteFile(`${PHOTOS_DIR}/${oldFilename}`, `Remove replaced photo ${oldFilename}`);
      }
    } catch {
      // Non-fatal cleanup error
    }
  }

  return { photo: updatedPhoto, manifest, mode };
}

export async function deleteSharedPhoto(photoId: string): Promise<{
  manifest: SharedManifest;
  mode: StorageMode;
}> {
  let removedFilename: string | null = null;

  const { manifest, mode } = await mutateManifest(`Update manifest: delete ${photoId}`, (current) => {
    const found = current.photos.find((p) => p.id === photoId);
    if (found) {
      removedFilename = found.filename;
    }
    return {
      ...current,
      photos: current.photos.filter((p) => p.id !== photoId),
    };
  });

  if (removedFilename) {
    photoBinaryCache.delete(removedFilename);
    try {
      if (mode === "local") {
        await fs.unlink(getLocalPhotoPath(removedFilename));
      } else {
        await githubDeleteFile(
          `${PHOTOS_DIR}/${removedFilename}`,
          `Delete shared birthday photo ${removedFilename}`,
        );
      }
    } catch {
      // Non-fatal cleanup error
    }
  }

  return { manifest, mode };
}

export async function readSharedPhotoBinary(
  filename: string,
): Promise<{ bytes: Buffer; mimeType: string } | null> {
  if (!isValidFilename(filename)) return null;

  const mode = getStorageMode();
  if (mode === "local") {
    try {
      const target = getLocalPhotoPath(filename);
      const bytes = await fs.readFile(target);
      const mimeType = detectImageMime(bytes) || getMimeFromFilename(filename);
      return { bytes, mimeType };
    } catch (err) {
      const code = (err as NodeJS.ErrnoException)?.code;
      if (code === "ENOENT") return null;
      throw err;
    }
  }

  const cached = photoBinaryCache.get(filename);
  if (cached) return cached;

  const file = await githubGetFile(`${PHOTOS_DIR}/${filename}`);
  if (!file) return null;
  const mimeType = detectImageMime(file.bytes) || getMimeFromFilename(filename);
  const entry = { bytes: file.bytes, mimeType };
  if (photoBinaryCache.size > 50) {
    const firstKey = photoBinaryCache.keys().next().value;
    if (firstKey) photoBinaryCache.delete(firstKey);
  }
  photoBinaryCache.set(filename, entry);
  return entry;
}

export async function addSharedMessage(input: {
  name: string;
  message: string;
}): Promise<{ item: SharedMessageItem; manifest: SharedManifest; mode: StorageMode }> {
  const name = input.name.trim().slice(0, 80);
  const message = input.message.trim().slice(0, 1000);
  if (!name) throw new Error("Please enter your name.");
  if (!message) throw new Error("Please write a birthday message.");

  const item: SharedMessageItem = {
    id: `msg-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`,
    name,
    message,
    createdAt: new Date().toISOString(),
  };

  const { manifest, mode } = await mutateManifest(`Add birthday message from ${name}`, (current) => ({
    ...current,
    messages: [item, ...current.messages],
  }));

  return { item, manifest, mode };
}

export async function deleteSharedMessage(messageId: string): Promise<{
  manifest: SharedManifest;
  mode: StorageMode;
}> {
  return mutateManifest(`Delete birthday message ${messageId}`, (current) => ({
    ...current,
    messages: current.messages.filter((m) => m.id !== messageId),
  }));
}
