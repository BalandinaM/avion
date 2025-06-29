"use client";

import { Footer } from "./ui/footer/footer";
import { Header } from "./ui/header/header";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}></main>
      <Footer />
    </>
  );
}
