import styles from "./subscribeForm.module.css"
import { inter } from "../fonts";

export const SubscribeForm = () => {
	const itemList: string[] = ["Exclusive offers", "Free events", "Large discounts"];

	return (
		<section className={styles.container}>
				<h4 className={`${styles.title} ${inter.className}`}>Join the club and get the benefits</h4>
				<p className={styles.text}>Sign up for our newsletter and receive exclusive offers on new ranges, sales, pop up stores and more</p>
				<form className={styles.form}>
					<label htmlFor="email"><input className={styles.input} id="email" name="email" type="email" placeholder="your@email.com"/></label>
					<button type="submit" className="button">Sign up</button>
				</form>
		</section>
	)
}
