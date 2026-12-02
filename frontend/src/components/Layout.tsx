import { useEffect, useRef } from "react";
import { Link, Outlet, useLocation } from "react-router";
import styles from "./Layout.module.css";

export default function Layout() {
  const mainRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          Pictogame
        </Link>
      </header>
      <main className={styles.main}>
        {/* The current page is rendered here */}
        <Outlet />
      </main>
    </div>
  );
}
