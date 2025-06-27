import { Icon, IconName } from "./../../utils/icon";
import Link from "next/link";
import styles from "./userMenu.module.css";

export const UserMenu = () => {
  interface UserLink {
    name: string;
    href: string;
    nameIcon: IconName;
  }

  const userLinks: UserLink[] = [
    {
      name: "Cart",
      href: "/profile/cart",
      nameIcon: "cart",
    },
    { name: "Profile", href: "/profile", nameIcon: "user_avatar" },
  ];

  return (
    <nav>
      <ul className={styles.list}>
        {userLinks.map((link) => {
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
