import { CardProduct } from "../cardProduct/cardProduct";
import { type Product } from "../../lib/definitions";
import styles from "./productsList.module.css";
import Link from "next/link";

interface ProductsListProps {
	products: Product[];
}

export const ProductsList = ({ products }: ProductsListProps) => {
	return (
		<div className={styles.wrap}>
			<section className={styles.container}>
				<h3 className={styles.visually_hidden}>Take a look at the product catalog</h3>
				<ul className={styles.list}>
					{products.map((item) => (
						<CardProduct
							id={item.id}
							key={item.id}
							image={item.image}
							name={item.name}
							sale={item.sale}
						/>
					))}
				</ul>
			</section>
			<Link href="/catalog" className={"link-button--light"}>
				View collection
			</Link>
		</div>
	);
};
