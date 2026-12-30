import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import {
  addSharedMessageFn,
  deleteSharedMessageFn,
  deleteSharedPhotoFn,
  getSharedDataFn,
  replaceSharedPhotoFn,
  uploadSharedPhotoFn,
  type SharedDataResponse,
  type SharedMessageItem,
  type SharedPhotoItem,
  type StorageMode,
} from "./shared-functions";

interface SharedDataContextValue {
  photos: SharedPhotoItem[];
  messages: SharedMessageItem[];
  storageMode: StorageMode | null;
  updatedAt: string | null;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  refresh: (silent?: boolean) => Promise<void>;
  uploadPhoto: (input: {
    dataUrl: string;
    caption: string;
    uploadedBy: string;
  }) => Promise<SharedPhotoItem>;
  replacePhoto: (input: {
    id: string;
    dataUrl: string;
    caption?: string;
  }) => Promise<SharedPhotoItem>;
  deletePhoto: (id: string) => Promise<void>;
  addMessage: (input: { name: string; message: string }) => Promise<SharedMessageItem>;
  deleteMessage: (id: string) => Promise<void>;
}

const SharedDataContext = createContext<SharedDataContextValue | null>(null);

const POLL_INTERVAL_MS = 15_000;

export function SharedDataProvider({ children }: { children: ReactNode }) {
  const [photos, setPhotos] = useState<SharedPhotoItem[]>([]);
  const [messages, setMessages] = useState<SharedMessageItem[]>([]);
  const [storageMode, setStorageMode] = useState<StorageMode | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const applyData = useCallback((res: SharedDataResponse) => {
    setPhotos(res.photos);
    setMessages(res.messages);
    setStorageMode(res.storageMode);
    setUpdatedAt(res.updatedAt);
    setError(null);
  }, []);

  const refresh = useCallback(
    async (silent = false) => {
      if (!silent) setIsRefreshing(true);
      try {
        const res = await getSharedDataFn();
        applyData(res);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Could not load shared memories.";
        if (!silent) setError(msg);
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [applyData],
  );

  // Initial fetch + live polling while tab is visible
  useEffect(() => {
    void refresh(false);

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void refresh(true);
      }
    }, POLL_INTERVAL_MS);

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void refresh(true);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [refresh]);

  const uploadPhoto = useCallback(
    async (input: { dataUrl: string; caption: string; uploadedBy: string }) => {
      const result = await uploadSharedPhotoFn({ data: input });
      applyData(result.data);
      return result.photo;
    },
    [applyData],
  );

  const replacePhoto = useCallback(
    async (input: { id: string; dataUrl: string; caption?: string }) => {
      const result = await replaceSharedPhotoFn({ data: input });
      applyData(result.data);
      return result.photo;
    },
    [applyData],
  );

  const deletePhoto = useCallback(
    async (id: string) => {
      const res = await deleteSharedPhotoFn({ data: { id } });
      applyData(res);
    },
    [applyData],
  );

  const addMessage = useCallback(
    async (input: { name: string; message: string }) => {
      const result = await addSharedMessageFn({ data: input });
      applyData(result.data);
      return result.item;
    },
    [applyData],
  );

  const deleteMessage = useCallback(
    async (id: string) => {
      const res = await deleteSharedMessageFn({ data: { id } });
      applyData(res);
    },
    [applyData],
  );

  return (
    <SharedDataContext.Provider
      value={{
        photos,
        messages,
        storageMode,
        updatedAt,
        isLoading,
        isRefreshing,
        error,
        refresh,
        uploadPhoto,
        replacePhoto,
        deletePhoto,
        addMessage,
        deleteMessage,
      }}
    >
      {children}
    </SharedDataContext.Provider>
  );
}

export function useSharedData(): SharedDataContextValue {
  const ctx = useContext(SharedDataContext);
  if (!ctx) {
    throw new Error("useSharedData must be used inside SharedDataProvider");
  }
  return ctx;
}
