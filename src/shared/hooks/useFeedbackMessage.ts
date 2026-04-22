import { useEffect, useState } from 'react';

export function useFeedbackMessage(timeoutMs = 1800) {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!message) {
      return undefined;
    }

    const timeoutId = setTimeout(() => {
      setMessage(null);
    }, timeoutMs);

    return () => clearTimeout(timeoutId);
  }, [message, timeoutMs]);

  return {
    message,
    showMessage: setMessage,
  };
}
