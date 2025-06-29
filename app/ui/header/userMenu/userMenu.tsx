import { Icon } from "./../../utils/icon";
import Link from "next/link";
import styles from "./userMenu.module.css";
import { UserNav } from "../../../lib/placeholder-data";

export const UserMenu = () => {

  return (
    <nav>
      <ul className={styles.list}>
        {UserNav.map((link) => {
          return (
            <li key={link.name} className={styles.item}>
              <Link href={link.href} aria-label={link.name} className="link-icon">
                <Icon name={link.nameIcon} size={16}></Icon>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
