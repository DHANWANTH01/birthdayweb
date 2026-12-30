import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  addSharedMessage,
  deleteSharedMessage,
  deleteSharedPhoto,
  isValidFilename,
  parseAndValidateImageDataUrl,
  readManifest,
  readSharedPhotoBinary,
  replaceSharedPhoto,
  saveSharedPhoto,
} from "../lib/shared-store";

// Minimal valid 1x1 PNG
const TINY_PNG_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";

// Minimal valid JPEG header bytes
const TINY_JPG_BYTES = Buffer.from([
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x00,
]);
const TINY_JPG_DATA_URL = `data:image/jpeg;base64,${TINY_JPG_BYTES.toString("base64")}`;

describe("Shared Photo & Message Store", () => {
  const originalCwd = process.cwd();
  const originalToken = process.env["GITHUB_TOKEN"];
  const originalVercel = process.env["VERCEL"];
  let tempDir = "";

  beforeEach(async () => {
    delete process.env["GITHUB_TOKEN"];
    delete process.env["VERCEL"];
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "bdy-shared-test-"));
    process.chdir(tempDir);
  });

  afterEach(async () => {
    process.chdir(originalCwd);
    if (originalToken !== undefined) process.env["GITHUB_TOKEN"] = originalToken;
    else delete process.env["GITHUB_TOKEN"];
    if (originalVercel !== undefined) process.env["VERCEL"] = originalVercel;
    else delete process.env["VERCEL"];
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it("validates safe filenames and blocks path traversal", () => {
    expect(isValidFilename("mem-123-abcd.jpg")).toBe(true);
    expect(isValidFilename("photo_1.png")).toBe(true);
    expect(isValidFilename("../secret.jpg")).toBe(false);
    expect(isValidFilename("a/b.jpg")).toBe(false);
    expect(isValidFilename("evil.html")).toBe(false);
    expect(isValidFilename("script.svg")).toBe(false);
  });

  it("validates real image magic bytes and rejects disguised files", () => {
    const png = parseAndValidateImageDataUrl(TINY_PNG_DATA_URL);
    expect(png.mimeType).toBe("image/png");
    expect(png.ext).toBe(".png");

    const jpg = parseAndValidateImageDataUrl(TINY_JPG_DATA_URL);
    expect(jpg.mimeType).toBe("image/jpeg");
    expect(jpg.ext).toBe(".jpg");

    const fakeHtml = `data:image/png;base64,${Buffer.from("<html><script>alert(1)</script></html>").toString("base64")}`;
    expect(() => parseAndValidateImageDataUrl(fakeHtml)).toThrow();
  });

  it("uploads, reads, replaces, and deletes shared photos permanently", async () => {
    const saved = await saveSharedPhoto({
      dataUrl: TINY_PNG_DATA_URL,
      caption: "First Memory",
      uploadedBy: "Alex",
    });
    expect(saved.mode).toBe("local");
    expect(saved.photo.caption).toBe("First Memory");
    expect(saved.photo.url).toBe(`/api/shared-photo/${saved.photo.filename}`);

    const bin = await readSharedPhotoBinary(saved.photo.filename);
    expect(bin).not.toBeNull();
    expect(bin?.mimeType).toBe("image/png");

    const replaced = await replaceSharedPhoto({
      id: saved.photo.id,
      dataUrl: TINY_JPG_DATA_URL,
      caption: "Updated Memory",
    });
    expect(replaced.photo.id).toBe(saved.photo.id);
    expect(replaced.photo.caption).toBe("Updated Memory");
    expect(replaced.photo.filename).not.toBe(saved.photo.filename);
    expect(await readSharedPhotoBinary(saved.photo.filename)).toBeNull();
    expect((await readSharedPhotoBinary(replaced.photo.filename))?.mimeType).toBe("image/jpeg");

    await deleteSharedPhoto(saved.photo.id);
    const afterDelete = await readManifest();
    expect(afterDelete.manifest.photos.length).toBe(0);
    expect(await readSharedPhotoBinary(replaced.photo.filename)).toBeNull();
  });

  it("saves and deletes shared birthday messages newest-first", async () => {
    const first = await addSharedMessage({ name: "Friend A", message: "Happy birthday!" });
    await new Promise((r) => setTimeout(r, 15));
    const second = await addSharedMessage({ name: "Friend B", message: "Have the best day!" });

    const { manifest } = await readManifest();
    expect(manifest.messages.length).toBe(2);
    expect(manifest.messages[0]?.id).toBe(second.item.id);
    expect(manifest.messages[1]?.id).toBe(first.item.id);

    await deleteSharedMessage(second.item.id);
    const after = await readManifest();
    expect(after.manifest.messages.length).toBe(1);
    expect(after.manifest.messages[0]?.id).toBe(first.item.id);
  });

  it("requires GITHUB_TOKEN in production/Vercel instead of silently using local disk", async () => {
    process.env["VERCEL"] = "1";
    await expect(readManifest()).rejects.toThrow(/GITHUB_TOKEN/);
  });
});
