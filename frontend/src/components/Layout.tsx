import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "./Header";
import styles from "./Layout.module.css";

export default function Layout() {
  const mainRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        {/* The current page is rendered here */}
        <Outlet />
      </main>
    </div>
  );
}
