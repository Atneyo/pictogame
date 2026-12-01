import type { Word } from "../types/word";
import Button from "./Button";
import { useRef, useEffect } from "react";
import styles from "./WordTable.module.css"

interface WordTableProps {
    page: number;
    nbOfPages: number;
    words: Word[];
    isLoading: boolean;
    changePage: (page: number) => void;
}

export default function WordTable({page, nbOfPages, words, isLoading, changePage} : WordTableProps) {

    const tbodyRef = useRef<HTMLTableSectionElement>(null);

    useEffect(() => {
        tbodyRef.current?.scrollTo({
            top: 0,
            behavior: "instant"
        });
    }, [page]);

  return (
    <div className={styles.listPage}>
        <div className={styles.tableContainer}>
            <table>
                <thead>
                    <tr>
                        <th className={styles.headLabel}>Mot</th>
                    </tr>
                </thead>
                <tbody ref={tbodyRef}>
                    {words.map((w) => ( 
                        <tr key={w.id}>
                            <td>{w.label}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <div className={styles.changePageInformation}>
            <Button size="small" disabled={page <= 0 || isLoading} onClick={() => changePage(page-1)}>{"<"}</Button>
            <p>page {page+1} sur {nbOfPages}</p>
            <Button size="small" disabled={page >= nbOfPages-1 || isLoading} onClick={() => changePage(page+1)}>{">"}</Button>
        </div>
    </div>
  )
}