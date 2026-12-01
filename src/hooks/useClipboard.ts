import { useCallback } from 'react';

export function useClipboard(onNotify: (message: string) => void) {
  const copyText = useCallback(
    async (text: string, successMessage: string) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          onNotify(successMessage);
          return true;
        }
      } catch {
        // Fall through to legacy textarea copy fallback
      }

      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();

      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        document.body.removeChild(textarea);
      }

      if (copied) {
        onNotify(successMessage);
      } else {
        onNotify(`Silakan salin secara manual: ${text}`);
      }
      return copied;
    },
    [onNotify]
  );

  return { copyText };
}
