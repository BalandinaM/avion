import { IconName } from "../ui/utils/icon";
import { type Product } from "./definitions";

export const users = [
  {
    id: "j7df",
    name: "Alex",
    email: "alex@nextmail.com",
    password: "123456",
  },
];

export const productsArray: Product[] = [
  {
    id: "87fd",
    category: "pots",
    name: "The Dandy chair",
    description: "A timeless design, with premium materials features as one of our most popular and iconic pieces. The dandy chair is perfect for any stylish living space with beech legs and lambskin leather upholstery.",
    advantages: ["Premium material", "Handmade upholstery", "Quality timeless classic"],
    sale: 150,
    height: "110cm",
    width: "75cm",
    depth: "50cm",
    image: {
      mobile: {
        url: "/product/product_1_mobile.png",
       	width: 163,
        height: 201
      },
      desktop: {
        url: "/product/product_1_desktop.png",
        width: 305,
        height: 375
      }
    }
  },
  {
    id: "pkd5d",
    category: "chairs",
    name: "Rustic Vase Set",
    description: "A timeless design, with premium materials features as one of our most popular and iconic pieces. The dandy chair is perfect for any stylish living space with beech legs and lambskin leather upholstery.",
    advantages: ["Premium material", "Handmade upholstery", "Quality timeless classic"],
    sale: 155,
    height: "110cm",
    width: "75cm",
    depth: "50cm",
    image: {
      mobile: {
        url: "/product/product_2_mobile.png",
        width: 163,
        height: 201
      },
      desktop: {
        url: "/product/product_2_desktop.png",
        width: 305,
        height: 375
      }
    }
  },
  {
    id: "ee785d",
    category: "ceramics",
    name: "The Silky Vase",
    description: "A timeless design, with premium materials features as one of our most popular and iconic pieces. The dandy chair is perfect for any stylish living space with beech legs and lambskin leather upholstery.",
    advantages: ["Premium material", "Handmade upholstery", "Quality timeless classic"],
    sale: 125,
    height: "110cm",
    width: "75cm",
    depth: "50cm",
    image: {
      mobile: {
        url: "/product/product_3_mobile.png",
        width: 163,
        height: 201
      },
      desktop: {
        url: "/product/product_3_desktop.png",
        width: 305,
        height: 375
      }
    }
  },
  {
    id: "e87ds",
    category: "plant",
    name: "The Lucy Lamp",
    description: "A timeless design, with premium materials features as one of our most popular and iconic pieces. The dandy chair is perfect for any stylish living space with beech legs and lambskin leather upholstery.",
    advantages: ["Premium material", "Handmade upholstery", "Quality timeless classic"],
    sale: 399,
    height: "110cm",
    width: "75cm",
    depth: "50cm",
    image: {
      mobile: {
        url: "/product/product_4_mobile.png",
        width: 163,
        height: 201
      },
      desktop: {
        url: "/product/product_4_desktop.png",
        width: 305,
        height: 375
      }
    }
  }
];

// const navItems = [
//   "Plant",
//   "Pots",
//   "Ceramics",
//   "Tables",
//   "Chairs",
//   "Crockery",
//   "Tableware",
//   "Cutlery",
// ];

export interface itemNavMenu {
    name: string,
    href: string,
}

export interface itemNavMenuWithIcon {
    name: string,
    href: string,
    nameIcon: IconName;
}

export const CatalogCategories: itemNavMenu[] = [
    { name: "All products", href: "/catalog" },
    { name: "Plant pots", href: "/catalog" },
    { name: "Ceramics", href: "/catalog" },
    { name: "Tables", href: "/catalog" },
    { name: "Chairs", href: "/catalog" },
    { name: "Crockery", href: "/catalog" },
    { name: "Tableware", href: "/catalog" },
    { name: "Cutlery", href: "/catalog" },
  ];

export const ourCompany:itemNavMenu[]  = [
  {name: "About us", href: "/about"},
  {name: "Vacancies", href: "/about"},
  {name: "Contact us", href: "/about"},
  {name: "Privacy", href: "/about"},
  {name: "Returns policy", href: "/about"},
]

export const Menu:itemNavMenu[]  = [
  {name: "New arrivals", href: "/catalog"},
  {name: "Best sellers", href: "/catalog"},
  {name: "Recently viewed", href: "/catalog"},
  {name: "Popular this week", href: "/catalog"},
  {name: "All products", href: "/catalog"},
]

export const Social:itemNavMenuWithIcon[]  = [
  {name: "Linkedin", href: "/catalog", nameIcon: "linkedin_logo"},
  {name: "Facebook", href: "/catalog", nameIcon: "fb_logo"},
  {name: "Instagram", href: "/catalog", nameIcon: "inst_logo"},
  {name: "Skype", href: "/catalog", nameIcon: "skype_logo"},
  {name: "Twitter", href: "/catalog", nameIcon: "twitter_logo"},
  {name: "Pinterest", href: "/catalog", nameIcon: "pinterest_logo"},
]

export const TopNav: itemNavMenu[] = [
  { name: "About", href: "/about" },
  { name: "Contacts", href: "/contacts" },
  { name: "Blog", href: "/blog" },
];

export const UserNav: itemNavMenuWithIcon[] = [
  {
    name: "Cart",
    href: "/profile/cart",
    nameIcon: "cart",
  },
  { name: "Profile", href: "/profile", nameIcon: "user_avatar" },
];

export interface PromoBlock {
    title: string,
    text: string,
    href: string,
    theme?: "light" | "dark",
}

export const TopPromoBlock: PromoBlock = {
  title: "Luxury homeware for people who love timeless design quality",
  text: "With our new collection, view over 400 bespoke pieces from homeware through to furniture today",
  href: "/catalog",
  theme: "light",
};

export const LowerPromoBlock: PromoBlock = {
  title: "It started with a small idea",
  text: "A global brand with local beginnings, our story begain in a small studio in South London in early 2014",
  href: "/catalog",
  theme: "dark",
};

export interface Advantage {
	title: string,
	text: string,
	nameIcon: IconName,
}

export const AdvantagesList: Advantage[] = [
	{
		title: "Next day as standard",
		text: "Order before 3pm and get your order the next day as standard",
		nameIcon: "delivery"
	},
	{
		title: "Made by true artisans",
		text: "Handmade crafted goods made with real passion and craftmanship",
		nameIcon: "checkmark",
	},
	{
		title: "Unbeatable prices",
		text: "For our materials and quality you won’t find better prices",
		nameIcon: "purchase"
	},
	{
		title: "Recycled packaging",
		text: "We use 100% recycled to ensure our footprint is more manageable",
		nameIcon: "sprout",
	},
]



