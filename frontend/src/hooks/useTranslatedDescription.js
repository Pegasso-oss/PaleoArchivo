// src/hooks/useTranslatedDescription.js
import { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';

// Cache global para no repetir llamadas entre navegaciones
const cache = {};

// Devuelve el texto traducido. En español o con el texto ya en caché responde al momento;
// si no, muestra el original mientras llega la traducción del backend.
const useTranslatedDescription = (text, language) => {
  const cacheKey = text && language !== 'es' ? `${language}::${text.slice(0, 40)}` : null;
  const [result, setResult] = useState({ key: null, value: '' });

  useEffect(() => {
    if (!cacheKey || cache[cacheKey]) return;

    const controller = new AbortController();
    apiClient.post('/translate', { text, target: language }, { signal: controller.signal })
      .then(res => {
        cache[cacheKey] = res.data.translated;
        setResult({ key: cacheKey, value: res.data.translated });
      })
      .catch(err => {
        if (err.name !== 'CanceledError' && err.name !== 'AbortError') {
          setResult({ key: cacheKey, value: text });
        }
      });

    return () => controller.abort();
  }, [cacheKey, text, language]);

  if (!cacheKey) return { translated: text || '', loading: false };
  if (cache[cacheKey]) return { translated: cache[cacheKey], loading: false };
  if (result.key === cacheKey) return { translated: result.value, loading: false };
  return { translated: text, loading: true };
};

export default useTranslatedDescription;
