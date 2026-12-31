import { useEffect, useState } from 'react';
import { fileUrl } from '../lib/format';

// Loads a PDF from the server once, for both the page view and the summary.
export function useDocumentBlob(file) {
  const [state, setState] = useState({ blob: null, failed: false });
  useEffect(() => {
    const stop = new AbortController();
    fetch(fileUrl(file), { signal: stop.signal })
      .then((res) => (res.ok ? res.blob() : Promise.reject(new Error(res.status))))
      .then((blob) => setState({ blob, failed: false }))
      .catch(() => !stop.signal.aborted && setState({ blob: null, failed: true }));
    return () => stop.abort();
  }, [file]);
  return state;
}
