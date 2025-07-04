import Image from "next/image"
import { type  Product } from "./../../lib/definitions"

type CardProductProps = Pick<
	Product,
	"id" | "name" | "sale" | "imageMobile" | "imageDesktop"
>

export const CardProduct = ({id,imageMobile, imageDesktop, name, sale}: CardProductProps) => {
	return (
		<li key={id} id={id}>
			{/* mobile */}
			<Image src={imageMobile} alt={name} width={163} height={201}></Image>
			{/* desktop */}
			<Image src={imageDesktop} alt={name} width={305} height={375}></Image>
			<h4>{name}</h4>
			<p>{sale}€</p>
		</li>
	)
}
