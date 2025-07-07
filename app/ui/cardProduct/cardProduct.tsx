import Image from "next/image";
import { type Product } from "./../../lib/definitions";
import styles from "./cardProduct.module.css";

type CardProductProps = Pick<Product, "id" | "name" | "sale" | "image">;

export const CardProduct = ({ id, image, name, sale }: CardProductProps) => {
	return (
		<li key={id} id={id} className={styles.item}>
			<Image
				className={styles.mobile_image}
				src={image.mobile.url}
				alt={name}
				width={image.mobile.width}
				height={image.mobile.height}
			/>
			<Image
				className={styles.desktop_image}
				src={image.desktop.url}
				alt={name}
				width={image.desktop.width}
				height={image.desktop.height}
			/>
			<div>
				<h4 className={styles.title}>{name}</h4>
				<p className={styles.sale}>{sale}€</p>
			</div>
		</li>
	);
};
