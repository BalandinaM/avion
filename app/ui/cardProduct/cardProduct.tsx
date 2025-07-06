import Image from "next/image"
import { type  Product } from "./../../lib/definitions"

type CardProductProps = Pick<
	Product,
	"id" | "name" | "sale" | "image"
>

export const CardProduct = ({id, image, name, sale}: CardProductProps) => {
	return (
		<li key={id} id={id}>
			{/* mobile */}
			<Image src={image.mobile.url} alt={name} width={image.mobile.width} height={image.mobile.height}></Image>
			{/* desktop */}
			<Image src={image.desktop.url} alt={name} width={image.desktop.width} height={image.desktop.height}></Image>
			<h4>{name}</h4>
			<p>{sale}€</p>
		</li>
	)
}
