import { useEffect, useState } from 'react';
import { api } from '../app/api';
import { useAuth } from '../context/AuthContext';
import { summarisePdf } from '../lib/ai/aiClient';

// Uses the AI service when the server has a key. Without it, or if it fails, the summary is made on this device.
export function useAiSummary(file, blob) {
  const { features } = useAuth();
  const [askServer] = api.useSummariseFileMutation();
  const [state, setState] = useState({ data: null, error: null });
  useEffect(() => {
    if (!blob) return undefined;
    let alive = true;
    const remote = features.ai ? () => askServer(file.key).unwrap() : null;
    summarisePdf(file.key, blob, remote)
      .then((data) => alive && setState({ data, error: null }), (error) => alive && setState({ data: null, error }));
    return () => { alive = false; };
  }, [file, blob, features.ai, askServer]);
  return state;
}
