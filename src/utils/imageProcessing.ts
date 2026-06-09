export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to convert file to base64'));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function validateImageDimensions(base64: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const isValid = img.width >= 224 && img.height >= 224;
      resolve(isValid);
    };
    img.onerror = () => resolve(false);
    img.src = base64;
  });
}

export function cleanBase64Image(base64Image: string): string {
  return base64Image.replace(/^data:image\/[a-z]+;base64,/, '');
}