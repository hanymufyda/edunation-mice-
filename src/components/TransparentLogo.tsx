import { useEffect, useState } from 'react';

interface TransparentLogoProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Loads an image, removes pure/near-white background pixels using HTML5 Canvas,
 * crops excess transparent outer padding, and returns a crisp transparent PNG data URL.
 */
export function TransparentLogo({
  src,
  alt,
  className = 'h-10 w-auto',
}: TransparentLogoProps) {
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;
        if (!width || !height) return;

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, width, height);
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        let minX = width;
        let minY = height;
        let maxX = -1;
        let maxY = -1;

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];

            const maxChannel = Math.max(r, g, b);
            const minChannel = Math.min(r, g, b);
            const saturationSpan = maxChannel - minChannel;

            // Remove pure white and neutral near-white JPEG background pixels
            if (minChannel >= 242 && saturationSpan <= 14) {
              data[idx + 3] = 0;
            } else if (minChannel >= 225 && saturationSpan <= 16) {
              const alphaFactor = Math.max(
                0,
                Math.min(1, (242 - minChannel) / 17)
              );
              data[idx + 3] = Math.round(data[idx + 3] * alphaFactor);
            }

            if (data[idx + 3] > 12) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        let outputCanvas = canvas;
        if (maxX >= minX && maxY >= minY) {
          const pad = 2;
          const cropX = Math.max(0, minX - pad);
          const cropY = Math.max(0, minY - pad);
          const cropW = Math.min(width - cropX, maxX - minX + 1 + pad * 2);
          const cropH = Math.min(height - cropY, maxY - minY + 1 + pad * 2);

          const trimmedCanvas = document.createElement('canvas');
          trimmedCanvas.width = cropW;
          trimmedCanvas.height = cropH;
          const trimmedCtx = trimmedCanvas.getContext('2d');
          if (trimmedCtx) {
            trimmedCtx.drawImage(
              canvas,
              cropX,
              cropY,
              cropW,
              cropH,
              0,
              0,
              cropW,
              cropH
            );
            outputCanvas = trimmedCanvas;
          }
        }

        const pngDataUrl = outputCanvas.toDataURL('image/png');
        if (!cancelled) {
          setProcessedSrc(pngDataUrl);
        }
      } catch {
        // Fallback to raw image if canvas pixel manipulation is blocked
      }
    };

    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <img
      src={processedSrc || src}
      alt={alt}
      className={`${className} ${processedSrc ? '' : 'mix-blend-multiply'}`}
    />
  );
}
