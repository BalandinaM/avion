import { NavMenu } from "./navMenu/navMenu";
import { ourCompany, Menu, Social } from "../../lib/placeholder-data";
import styles from "./footer.module.css";
import { Contacts } from "./contacts/contacts";
import { SocialLinks } from "./socialLinks/socialLinks";
import { CatalogCategories } from "../../lib/placeholder-data";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
          <Contacts />
          <SocialLinks title="Social links" list={Social} />
          <NavMenu title="Our Company" list={ourCompany} />
          <div className={styles.hiddenMobile}><NavMenu title="Catalog" list={CatalogCategories}/></div>
          <NavMenu title="Menu" list={Menu} />
      </div>
      <div className={styles.copyright}><p>Copyright 2022 Avion LTD</p></div>
    </footer>
  );
};
