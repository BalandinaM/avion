import Link from "next/link";
import { type itemNavMenuWithIcon } from "./../../../lib/placeholder-data";
import { Icon } from "../../utils/icon";
import styles from "./socialLinks.module.css";
import { inter } from "../../fonts"; 

interface navMenuProps {
  title: string;
  list: itemNavMenuWithIcon[];
}

export const SocialLinks = ({ title, list }: navMenuProps) => {
  return (
    <nav>
      <h3 className={`${inter.className} ${styles.title}`}>{title}</h3>
      <ul className={styles.list}>
        {list.map((item) => (
          <li key={item.name} className={styles.itemIcon}>
            <Link
              href={item.href}
              aria-label={item.name}
              className="link-icon--white"
            >
              <Icon name={item.nameIcon} size={24}></Icon>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};