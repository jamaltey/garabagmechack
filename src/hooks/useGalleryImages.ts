import { useState } from 'react';

import { readStoredGalleryImages, writeStoredGalleryImage } from '../lib/storage';

export function useGalleryImages(slotIds: readonly number[]) {
  const [images, setImages] = useState(() => readStoredGalleryImages(slotIds));

  const setGalleryImage = (slotId: number, src: string) => {
    const saved = writeStoredGalleryImage(slotId, src);

    if (!saved) {
      return false;
    }

    setImages(current => ({
      ...current,
      [slotId]: src,
    }));

    return true;
  };

  return { images, setGalleryImage };
}
