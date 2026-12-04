import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import styles from "./Header.module.css";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.menu} ref={menuRef}>
        <button
          ref={buttonRef}
          type="button"
          className={styles.menuButton}
          aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isMenuOpen}
          aria-controls="header-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          id="header-navigation"
          className={styles.dropdown}
          aria-label="Navigation principale"
          hidden={!isMenuOpen}
        >
          <Link to="/" className={styles.menuLink} onClick={closeMenu}>
            Accueil
          </Link>
          <Link to="/dictation" className={styles.menuLink} onClick={closeMenu}>
            Jouer
          </Link>
          <Link to="/add" className={styles.menuLink} onClick={closeMenu}>
            Ajouter des mots
          </Link>
        </nav>
      </div>
      <Link to="/" className={styles.brand}>
        DictationGame
      </Link>
    </header>
  );
}
