import { useEffect, useState } from 'react';

export default function useRequest(load) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setState({ loading: true, data: null, error: null });
    async function run() {
      try {
        const data = await load(signal);
        if (!signal.aborted) setState({ loading: false, data, error: null });
      } catch (error) {
        if (!signal.aborted) {
          setState({ loading: false, data: null, error: error?.message || 'Please try again.' });
        }
      }
    }
    run();
    return () => controller.abort();
  }, [load, attempt]);

  return { ...state, retry: () => setAttempt(value => value + 1) };
}
