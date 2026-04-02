import type { GalleryImageMap, StoredMessage } from '../types/site';

export const STORAGE_KEYS = {
  emblem: 'mh9030_emblem',
  messages: 'mh9030_messages',
  gallery: (slotId: number) => `mh9030_gallery_${slotId}`,
} as const;

function readString(key: string) {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeString(key: string, value: string) {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function readJson<T>(key: string, fallback: T) {
  const raw = readString(key);

  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  return writeString(key, JSON.stringify(value));
}

export function readStoredEmblem(fallback: string) {
  return readString(STORAGE_KEYS.emblem) ?? fallback;
}

export function writeStoredEmblem(src: string) {
  return writeString(STORAGE_KEYS.emblem, src);
}

export function readStoredGalleryImages(slotIds: readonly number[]): GalleryImageMap {
  return slotIds.reduce<GalleryImageMap>((accumulator, slotId) => {
    const image = readString(STORAGE_KEYS.gallery(slotId));

    if (image) {
      accumulator[slotId] = image;
    }

    return accumulator;
  }, {});
}

export function writeStoredGalleryImage(slotId: number, src: string) {
  return writeString(STORAGE_KEYS.gallery(slotId), src);
}

export function readStoredMessages() {
  return readJson<StoredMessage[]>(STORAGE_KEYS.messages, []);
}

export function prependStoredMessage(message: StoredMessage) {
  const current = readStoredMessages();
  return writeJson(STORAGE_KEYS.messages, [message, ...current]);
}
