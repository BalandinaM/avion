"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./page.module.css";
import { Icon, IconName } from "./ui/utils/icon";

const primaryNavLinks = [
  { name: "About", href: "/about" },
  {
    name: "Contacts",
    href: "/contacts",
  },
  { name: "Blog", href: "/blog" },
];

interface UserLinks {
  name: string,
  href: string,
  nameIcon: IconName,
}

const userLinks: UserLinks[] = [
  {
    name: "Cart",
    href: "/profile/cart",
    nameIcon: "cart"
  },
  { name: "Profile", href: "/profile", nameIcon: "user_avatar" },
];

const productCategories = [
  { name: "All products", href: "/catalog" },
  { name: "Plant pots", href: "/catalog" },
  { name: "Ceramics", href: "/catalog" },
  { name: "Tables", href: "/catalog" },
  { name: "Chairs", href: "/catalog" },
  { name: "Crockery", href: "/catalog" },
  { name: "Tableware", href: "/catalog" },
  { name: "Cutlery", href: "/catalog" },
]

export default function Home() {
  const pathname = usePathname(); //нужно для создания активной ссылки, когда будут прописаны css-классы, подключить библиотеку clsx и она будет автоматически подставлять нужный класс

  return (
    <div className={styles.page}>
      <header>
        <div>
          <div>
            <Link key="Home" href="/">
              <h1>Avion <span className={styles.visually_hidden}>Online Interior Items Store</span></h1>
            </Link>
          </div>
          <nav>
            <ul>
              {primaryNavLinks.map((link) => {
                return (
                  <li key={link.name}>
                    <Link href={link.href}>
                      <p>{link.name}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <nav>
            <ul>
              {userLinks.map((link) => {
                return (
                  <li key={link.name}>
                    <Link href={link.href} aria-label={link.name}>
                      <Icon name={link.nameIcon}></Icon>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        <div>
          <nav>
            <ul>
              {productCategories.map((link) => {
                return (
                  <li key={link.name}>
                    <Link href={link.href}>
                      <p>{link.name}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>
    </div>
  );
}
