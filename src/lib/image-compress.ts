/**
 * Compresses and resizes an image file in the browser before uploading so
 * photos stay crisp (up to 1280px) while remaining fast & well under serverless
 * and GitHub API payload limits.
 */
export async function compressImageFile(
  file: File,
  maxDimension = 1280,
  quality = 0.82,
): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error(`"${file.name}" is not a supported image file.`);
  }

  // Keep GIFs intact (unless oversized) to preserve animation
  if (file.type === "image/gif" && file.size <= 2.5 * 1024 * 1024) {
    return fileToDataUrl(file);
  }

  const dataUrl = await fileToDataUrl(file);
  if (file.size <= 350 * 1024 && (file.type === "image/jpeg" || file.type === "image/webp")) {
    return dataUrl;
  }

  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDimension || height > maxDimension) {
        if (width >= height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      // Prefer JPEG for compact cross-browser compatibility
      const compressed = canvas.toDataURL("image/jpeg", quality);
      resolve(compressed);
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error(`Could not read "${file.name}".`));
      }
    };
    reader.onerror = () => reject(new Error(`Could not read "${file.name}".`));
    reader.readAsDataURL(file);
  });
}
