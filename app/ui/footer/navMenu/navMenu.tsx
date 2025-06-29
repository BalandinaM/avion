import Link from "next/link";
import { type itemNavMenu } from "./../../../lib/placeholder-data";
import { Icon } from "../../utils/icon";
import styles from "./navMenu.module.css";

interface navMenuProps {
  title: string;
  list: itemNavMenu[];
}

export const NavMenu = ({ title, list }: navMenuProps) => {
  return (
    <nav>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list}>
        {list.map((item) => (
          <li key={item.name}>
            <Link href={item.href} className="footer-nav">{item.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
