import { useId, useState, type SyntheticEvent } from "react";
import { addWord } from "../services/api";
import Button from "./../components/Button";
import styles from "./AddWordPage.module.css";
import { getErrorMessage } from "../services/errorMessages";
import WordTable from "../components/WordTable";
import { useWordsPage } from "../hooks/useWordsPage";

export const WORD_PAGE_SIZE = 20;

export default function AddWordPage() {
  const [word, setWord] = useState("");
  const [lastWordAdded, setLastWordAdded] = useState("");
  const [errorAddWord, setErrorAddWord] = useState("");
  const wordId = useId();

  const [page, setPage] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { words, nbOfPages, nbOfWords, errorWordsPage, isLoading, reload } = useWordsPage(
    page,
    WORD_PAGE_SIZE,
  );

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event?.preventDefault();
    setErrorAddWord("");
    setIsSubmitting(true);
    try {
      const wordAdded = await addWord(word);
      setLastWordAdded(wordAdded.label);
      setWord("");
      reload();
    } catch (e) {
      setErrorAddWord(getErrorMessage(e));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className={styles.page}>
      <div className={styles.addWordPart}>
        <h1>Ajouter un mot</h1>
        <p className={styles.intro}>
          Ecrivez un mot puis ajoutez le à la liste de mots disponibles pour les dictées. Visualisez
          la liste des mots disponibles sur la droite.
        </p>
        <form onSubmit={handleSubmit} className={styles.addWordBox}>
          <div>
            <label className={styles.wordLabel} htmlFor={wordId}>
              Mot à ajouter
            </label>
            <input
              className={styles.wordInput}
              id={wordId}
              value={word}
              placeholder="écrivez le mot à ajouter"
              onChange={(e) => setWord(e.target.value)}
            />
          </div>
          {errorAddWord && (
            <p className={styles.error} role="alert">
              {errorAddWord}
            </p>
          )}
          <Button type="submit" disabled={isSubmitting}>
            Ajouter
          </Button>
        </form>
        {lastWordAdded && <p>Dernier mot ajouté : {lastWordAdded}.</p>}
        {/* // ajouter les trois derniers mots ? */}
      </div>
      <div className={styles.wordListPart}>
        <h2>Liste des mots</h2>
        <p>Nombre de mots : {nbOfWords}.</p>
        <div>
          {words.length != 0 && (
            <WordTable
              nbOfPages={nbOfPages}
              page={page}
              words={words}
              isLoading={isLoading}
              changePage={setPage}
            ></WordTable>
          )}
        </div>
        {errorWordsPage && (
          <p className={styles.error} role="alert">
            {errorWordsPage}
          </p>
        )}
      </div>
    </section>
  );
}
