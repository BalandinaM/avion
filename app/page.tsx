"use client";

import { Footer } from "./ui/footer/footer";
import { Header } from "./ui/header/header";
import styles from "./page.module.css";
import { TopPromo } from "./ui/topPromo/topPromo";
import { Advantages } from "./ui/advantagesList/advantagesList";
import { LowerPromo } from "./ui/downPromo/lowerPromo";

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <TopPromo />
				<div className={styles.wrap}>
					<Advantages />
					<LowerPromo />
				</div>
      </main>
      <Footer />
    </>
  );
}

/* в скринах посмотреть изображение, надо поправить косяки на большом экране,  */
