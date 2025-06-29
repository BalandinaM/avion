import Link from "next/link";
import styles from "./categoryNavigation.module.css";
import { CatalogCategories } from "../../../lib/placeholder-data";

export const CategoryNavigation = () => {
  
  return (
    <div className={styles.wrap}>
      <nav className={styles.nav}>
        <ul className={styles.list}>
          {CatalogCategories.map((category) => (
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
