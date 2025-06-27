import Link from "next/link";
import { inter } from "./../../fonts";
import styles from "./logo.module.css";

export const Logo = () => {
  return (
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
  );
};
