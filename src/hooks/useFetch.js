import { useEffect, useState, useCallback } from 'react';

/**
 * Generic data-fetching hook.
 *
 * @param {Function} fetcher  - async function that returns data
 * @param {any}      fallback - value to use when fetch fails or while loading
 *
 * Returns { data, loading, error, refetch }
 * - While loading:  data === fallback
 * - On success:     data === API result, error === null
 * - On failure:     data === fallback,   error === Error object
 */
export function useFetch(fetcher, fallback = []) {
    const [data, setData] = useState(fallback);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const run = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetcher();
            setData(result?.data ?? result);
        } catch (err) {
            console.warn('[useFetch] fetch failed, using fallback:', err.message);
            setError(err);
            setData(fallback);
        } finally {
            setLoading(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => { run(); }, [run]);

    return { data, loading, error, refetch: run };
}
