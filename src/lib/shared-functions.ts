import { createServerFn } from "@tanstack/react-start";
import type { SharedMessageItem, SharedPhotoItem, StorageMode } from "./shared-store";

export type { SharedPhotoItem, SharedMessageItem, StorageMode };

export interface SharedDataResponse {
  photos: SharedPhotoItem[];
  messages: SharedMessageItem[];
  storageMode: StorageMode;
  updatedAt: string;
}

export const getSharedDataFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<SharedDataResponse> => {
    const { readManifest } = await import("./shared-store");
    const { manifest, mode } = await readManifest();
    const sortedMessages = [...manifest.messages].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return {
      photos: manifest.photos,
      messages: sortedMessages,
      storageMode: mode,
      updatedAt: manifest.updatedAt,
    };
  },
);

export const uploadSharedPhotoFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (typeof input !== "object" || input === null || !("dataUrl" in input)) {
      throw new Error("Invalid photo upload payload.");
    }
    const obj = input as { dataUrl: unknown; caption?: unknown; uploadedBy?: unknown };
    return {
      dataUrl: String(obj.dataUrl),
      caption: typeof obj.caption === "string" ? obj.caption : "",
      uploadedBy: typeof obj.uploadedBy === "string" ? obj.uploadedBy : "",
    };
  })
  .handler(async ({ data }): Promise<{ photo: SharedPhotoItem; data: SharedDataResponse }> => {
    const { saveSharedPhoto } = await import("./shared-store");
    const { photo, manifest, mode } = await saveSharedPhoto(data);
    const sortedMessages = [...manifest.messages].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return {
      photo,
      data: {
        photos: manifest.photos,
        messages: sortedMessages,
        storageMode: mode,
        updatedAt: manifest.updatedAt,
      },
    };
  });

export const replaceSharedPhotoFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (
      typeof input !== "object" ||
      input === null ||
      !("id" in input) ||
      !("dataUrl" in input)
    ) {
      throw new Error("Invalid replace photo payload.");
    }
    const obj = input as { id: unknown; dataUrl: unknown; caption?: unknown };
    return {
      id: String(obj.id),
      dataUrl: String(obj.dataUrl),
      ...(typeof obj.caption === "string" ? { caption: obj.caption } : {}),
    };
  })
  .handler(async ({ data }): Promise<{ photo: SharedPhotoItem; data: SharedDataResponse }> => {
    const { replaceSharedPhoto } = await import("./shared-store");
    const { photo, manifest, mode } = await replaceSharedPhoto(data);
    const sortedMessages = [...manifest.messages].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return {
      photo,
      data: {
        photos: manifest.photos,
        messages: sortedMessages,
        storageMode: mode,
        updatedAt: manifest.updatedAt,
      },
    };
  });

export const deleteSharedPhotoFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (typeof input !== "object" || input === null || !("id" in input)) {
      throw new Error("Invalid delete photo payload.");
    }
    return { id: String((input as { id: unknown }).id) };
  })
  .handler(async ({ data }): Promise<SharedDataResponse> => {
    const { deleteSharedPhoto } = await import("./shared-store");
    const { manifest, mode } = await deleteSharedPhoto(data.id);
    const sortedMessages = [...manifest.messages].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return {
      photos: manifest.photos,
      messages: sortedMessages,
      storageMode: mode,
      updatedAt: manifest.updatedAt,
    };
  });

export const addSharedMessageFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (
      typeof input !== "object" ||
      input === null ||
      !("name" in input) ||
      !("message" in input)
    ) {
      throw new Error("Invalid message payload.");
    }
    const obj = input as { name: unknown; message: unknown };
    return {
      name: String(obj.name),
      message: String(obj.message),
    };
  })
  .handler(async ({ data }): Promise<{ item: SharedMessageItem; data: SharedDataResponse }> => {
    const { addSharedMessage } = await import("./shared-store");
    const { item, manifest, mode } = await addSharedMessage(data);
    const sortedMessages = [...manifest.messages].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return {
      item,
      data: {
        photos: manifest.photos,
        messages: sortedMessages,
        storageMode: mode,
        updatedAt: manifest.updatedAt,
      },
    };
  });

export const deleteSharedMessageFn = createServerFn({ method: "POST" })
  .validator((input: unknown) => {
    if (typeof input !== "object" || input === null || !("id" in input)) {
      throw new Error("Invalid delete message payload.");
    }
    return { id: String((input as { id: unknown }).id) };
  })
  .handler(async ({ data }): Promise<SharedDataResponse> => {
    const { deleteSharedMessage } = await import("./shared-store");
    const { manifest, mode } = await deleteSharedMessage(data.id);
    const sortedMessages = [...manifest.messages].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return {
      photos: manifest.photos,
      messages: sortedMessages,
      storageMode: mode,
      updatedAt: manifest.updatedAt,
    };
  });
