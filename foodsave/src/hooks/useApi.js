import { useState, useEffect, useCallback } from 'react';
import API from '../utils/api';

const useApi = (endpoint, { method = 'GET', immediate = true, fallback = null } = {}) => {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(async (body) => {
    setLoading(true); setError(null);
    try {
      let res;
      if (method === 'GET') res = await API.get(endpoint);
      else if (method === 'POST') res = await API.post(endpoint, body);
      else if (method === 'PUT') res = await API.put(endpoint, body);
      else if (method === 'DELETE') res = await API.delete(endpoint);
      setData(res.data); return res.data;
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Request failed'); return null;
    } finally { setLoading(false); }
  }, [endpoint, method]);

  useEffect(() => { if (immediate) execute(); }, [immediate, execute]);
  return { data, loading, error, refetch: execute };
};

export default useApi;
