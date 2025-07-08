"use client";

import { Footer } from "./ui/footer/footer";
import { Header } from "./ui/header/header";
import styles from "./page.module.css";
import { TopPromo } from "./ui/topPromo/topPromo";
import { Advantages } from "./ui/advantagesList/advantagesList";
import { LowerPromo } from "./ui/downPromo/lowerPromo";
import { ProductsList } from "./ui/productsList/productsList";
import { productsArray } from "./lib/placeholder-data";
import { SubscribeForm } from "./ui/subscribeForm/subscribeForm";

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <TopPromo />
				<div className={styles.wrap}>
					<Advantages />
					<ProductsList products={productsArray}/>
					<LowerPromo />
				</div>
				<SubscribeForm />
      </main>
      <Footer />
    </>
  );
}

/* в скринах посмотреть изображение, надо поправить косяки на большом экране,  */
