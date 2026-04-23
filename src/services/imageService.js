/* ============================================
   IMAGE SERVICE - Foto compressie en verwerking
   ============================================ */

export const ImageService = (function() {
  const MAX_WIDTH = 800;
  const MAX_HEIGHT = 800;
  const JPEG_QUALITY = 0.6;

  /**
   * Compress an image file to a base64 string
   * @param {File} file - The image file from input
   * @returns {Promise<{base64: string, mimeType: string}>}
   */
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const img = new Image();

        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Calculate new dimensions maintaining aspect ratio
          if (width > height) {
            if (width > MAX_WIDTH) {
              height = Math.round(height * (MAX_WIDTH / width));
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width = Math.round(width * (MAX_HEIGHT / height));
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          const base64 = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
          resolve({
            base64,
            mimeType: 'image/jpeg'
          });
        };

        img.onerror = () => reject(new Error('Kon afbeelding niet laden'));
        img.src = e.target.result;
      };

      reader.onerror = () => reject(new Error('Kon bestand niet lezen'));
      reader.readAsDataURL(file);
    });
  }

  /**
   * Get approximate size of a base64 string in KB
   */
  function getBase64SizeKB(base64String) {
    // Remove data URL prefix
    const base64 = base64String.split(',')[1] || base64String;
    const bytes = Math.ceil(base64.length * 3 / 4);
    return Math.round(bytes / 1024);
  }

  /**
   * Create a thumbnail from a base64 image
   */
  function createThumbnail(base64, maxSize = 150) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxSize) {
            height = Math.round(height * (maxSize / width));
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width = Math.round(width * (maxSize / height));
            height = maxSize;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.5));
      };
      img.src = base64;
    });
  }

  return { compressImage, getBase64SizeKB, createThumbnail };
})();
