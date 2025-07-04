import { AdvantagesList } from "../../lib/placeholder-data"
import { Icon } from "../utils/icon"
import styles from "./advantagesList.module.css"
import { inter } from "./../fonts";

export const Advantages = () => {
	return (
		<section className={styles.container}>
		<h4 className={`${styles.title} ${inter.className}`}>What makes our brand different</h4>
		<ul className={styles.list}>
			{AdvantagesList.map((item, index) => (
				<li key={index} className={styles.item}>
					<Icon name={item.nameIcon} />
					<h5 className={`${styles.titleItem} ${inter.className}`}>{item.title}</h5>
					<p className={styles.text}>{item.text}</p>
				</li>
			))}
		</ul>
		</section>
	)
}
