import { CardProduct } from "../cardProduct/cardProduct";
import { type Product } from "../../lib/definitions";

interface ProductsListProps {
	products: Product[],
}

export const ProductsList = ({products}: ProductsListProps) => {
	return (
		<section>
			<h3>Take a look at the product catalog</h3>
			<ul>
				{products.map((item) => (
					<CardProduct
						id={item.id}
						key={item.id}
						imageMobile={item.imageMobile}
						imageDesktop={item.imageDesktop}
						name={item.name}
						sale={item.sale}
					/>
				))}
			</ul>
		</section>
	)
}
