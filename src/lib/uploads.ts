const allowedImageTypes = new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp']);

const maxImageSize = 5 * 1024 * 1024;

export function validateImageFile(file: File) {
  if (!allowedImageTypes.has(file.type)) {
    throw new Error('Please upload a valid image file (JPEG, PNG, GIF, or WebP).');
  }

  if (file.size > maxImageSize) {
    throw new Error('Image size must be less than 5MB.');
  }
}

export function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
        return;
      }

      reject(new Error('Unexpected file result.'));
    };

    reader.onerror = () => reject(new Error('Error loading image. Please try again.'));
    reader.readAsDataURL(file);
  });
}
