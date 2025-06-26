"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./page.module.css";
import { Icon, IconName } from "./ui/utils/icon";
import { inter } from "./ui/fonts";
import { useState, useEffect } from "react";
import clsx from "clsx";

const primaryNavLinks = [
  { name: "About", href: "/about" },
  {
    name: "Contacts",
    href: "/contacts",
  },
  { name: "Blog", href: "/blog" },
];

interface UserLinks {
  name: string;
  href: string;
  nameIcon: IconName;
}

const userLinks: UserLinks[] = [
  {
    name: "Cart",
    href: "/profile/cart",
    nameIcon: "cart",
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
];

export default function Home() {
  const pathname = usePathname(); //нужно для создания активной ссылки, когда будут прописаны css-классы, подключить библиотеку clsx и она будет автоматически подставлять нужный класс
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 992);
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.wrap_topMenu}>
          <div className={styles.wrap_logo}>
            <Link key="Home" href="/">
              <h1 className={`${inter.className} ${styles.logo}`}>
                Avion{" "}
                <span className={styles.visually_hidden}>
                  Online Interior Items Store
                </span>
              </h1>
            </Link>
          </div>
          <nav
            className={clsx(
              styles.wrap_primaryMenu,
              !isOpenMenu && styles.wrap_primaryMenu__hidden
            )}
            id="mobile-menu"
          >
            <ul className={styles.primaryMenu}>
              {primaryNavLinks.map((link) => {
                return (
                  <li key={link.name} className={styles.itemPrimaryMenu}>
                    <Link href={link.href}>
                      <p>{link.name}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <nav>
            <ul className={styles.userMenu}>
              {userLinks.map((link) => {
                return (
                  <li key={link.name} className={styles.itemMenu}>
                    <Link href={link.href} aria-label={link.name}>
                      <Icon name={link.nameIcon} size={16}></Icon>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          {isMobile ? 
          <button
            className={styles.button_openMenu}
            type="button"
            aria-expanded={isOpenMenu}
            aria-controls="mobile-menu"
            aria-label={isOpenMenu ? "Close menu" : "Open menu"}
            onClick={() => setIsOpenMenu(!isOpenMenu)}
          >
            {!isOpenMenu ? 
            <Icon name="menu_mobile" size={16}></Icon> :
            <Icon name="close" size={16}></Icon>
          }
            
          </button> : 
          null
        }
          
        </div>
        <div className={styles.menuContainer}>
          <nav className={styles.scrollableNav}>
            <ul className={styles.productCategoriesMenu}>
              {productCategories.map((link) => {
                return (
                  <li key={link.name} className={styles.productCategoriesItem}>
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
