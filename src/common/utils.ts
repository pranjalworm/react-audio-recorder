export function formatTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");

  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function audioBlobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onloadend = () => {
      const arrayBuffer = reader.result;

      const bytes = new Uint8Array(arrayBuffer as ArrayBuffer);
      const binaryStr = Array.from(bytes, (b) => String.fromCharCode(b)).join(
        "",
      );
      const base64Str = btoa(binaryStr);
      resolve(base64Str);
    };

    reader.onerror = () => {
      reject(new Error("Error reading the file"));
    };

    reader.readAsArrayBuffer(blob);
  });
}
