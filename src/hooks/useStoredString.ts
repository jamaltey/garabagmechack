import { useEffect, useState } from 'react';

import { readStoredEmblem, writeStoredEmblem } from '../lib/storage';

export function useStoredString(fallback: string) {
  const [value, setValue] = useState(() => readStoredEmblem(fallback));

  useEffect(() => {
    writeStoredEmblem(value);
  }, [value]);

  return [value, setValue] as const;
}
