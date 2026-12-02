import { useEffect, useState } from "react";
import { getWords } from "../services/api.ts";
import { getErrorMessage } from "../services/errorMessages.ts";
import type { Word } from "../types/word.ts";

export function useWordsPage(page: number, size: number) {
  const [words, setWords] = useState<Word[]>([]);
  const [nbOfPages, setNbOfPages] = useState(0);
  const [nbOfWords, setNbOfWords] = useState(0);
  const [errorWordsPage, setErrorWordsPage] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);
  const [settledKey, setSettledKey] = useState<string | null>(null);

  const key = `${page}:${size}:${reloadCount}`;
  const isLoading = key !== settledKey;

  useEffect(() => {
    const controller = new AbortController();

    getWords(page, size, controller.signal)
      .then((result) => {
        setErrorWordsPage(null);
        setWords(result.words);
        setNbOfPages(result.nbOfPages);
        setNbOfWords(result.nbOfWords);
        setSettledKey(key);
      })
      .catch((error: unknown) => {
        // A cancelled request is expected, not an error to display
        if (error instanceof DOMException && error.name === "AbortError") return;
        setErrorWordsPage(getErrorMessage(error));
      });

    // Cleanup
    return () => {
      controller.abort();
    };
  }, [page, size, key]);

  return {
    words,
    nbOfPages,
    nbOfWords,
    errorWordsPage,
    isLoading,
    reload: () => setReloadCount((n) => n + 1),
  };
}
