import Link from "next/link";
import styles from "./categoryNavigation.module.css";

export const CategoryNavigation = () => {
    const categories = [
    { name: "All products", href: "/catalog" },
    { name: "Plant pots", href: "/catalog" },
    { name: "Ceramics", href: "/catalog" },
    { name: "Tables", href: "/catalog" },
    { name: "Chairs", href: "/catalog" },
    { name: "Crockery", href: "/catalog" },
    { name: "Tableware", href: "/catalog" },
    { name: "Cutlery", href: "/catalog" },
  ];

  return (
    <div className={styles.wrap}>
      <nav className={styles.nav}>
        <ul className={styles.list}>
          {categories.map((category) => (
            <li key={category.name} className={styles.item}>
              <Link href={category.href} className={`${styles.link} nav-category-link`}>
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
