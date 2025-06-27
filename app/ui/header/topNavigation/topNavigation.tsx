import styles from "./topNavigation.module.css";
import clsx from "clsx";
import Link from "next/link";

interface TopNavigationProps {
  isOpenMenu: boolean;
}

export const TopNavigation = ({ isOpenMenu }: TopNavigationProps) => {
    const links = [
    { name: "About", href: "/about" },
    { name: "Contacts", href: "/contacts" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <nav
      className={clsx(
        styles.nav,
        !isOpenMenu && styles.navHidden
      )}
      id="mobile-menu"
    >
      <ul className={styles.list}>
        {links.map((link) => (
          <li key={link.name} className={styles.item}>
            <Link href={link.href} className={`${styles.link} nav-category-link`}>
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};