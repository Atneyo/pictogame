import type { Word } from "./word";

// Mirrors the backend WordPageResponse DTO
export interface WordPage {
  nbOfPages: number;
  pageNb: number;
  nbOfWords: number;
  words: Word[];
}
