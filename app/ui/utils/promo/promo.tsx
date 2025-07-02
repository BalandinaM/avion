import Link from "next/link";
import { inter } from "../../fonts";
import styles from "./promo.module.css";
// import Image from "next/image";

interface PromoProps {
  title: string;
  text: string;
  href: string;
  theme?: "light" | "dark";
	variant: "top" | "lower"
}

export const Promo = ({ title, text, href, theme = "light", variant }: PromoProps) => {
	const wrapClass = `${styles.promo} ${styles[`promo--${theme}`]} ${styles[`promo--${variant}`]}`;
	const titleClass = `${inter.className} ${styles.title} ${styles[`title--${theme}`]}`;
	const textClass = `${styles.text} ${styles[`text--${theme}`]}`;
	const buttonClass = theme === "dark" ? "link-button--dark" : "link-button--light";

	return (
		<div className={wrapClass}>
			<h3 className={titleClass}>{title}</h3>
			<p className={textClass}>{text}</p>
			<Link href={href} className={buttonClass}>
				View collection
			</Link>
		</div>
	);
};

