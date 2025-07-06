export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
};

type Сategories =
  | "plant"
  | "pots"
  | "ceramics"
  | "tables"
  | "chairs"
  | "crockery"
  | "tableware"
  | "cutlery";

export type Product = {
    id: string;
    category: Сategories;
    name: string;
    description: string;
    advantages?: string[];
    sale: number;
    height?: string;
    width?: string;
    depth?: string;
		image: {
			mobile: {
				url: string,
				width: number,
				height: number,
			},
			desktop: {
				url: string,
				width: number,
				height: number,
			}
		}
}

export type CartStorageItem = {
    id: string;
    sale: number;
    quantity: number;
}
