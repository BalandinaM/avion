import styles from "./contacts.module.css"

export const Contacts = () => {
  return (
    <div>
      <h3 className={styles.title}>Avion</h3>
      <div className={styles.adress}>
        <span>21 New York Street</span>
        <span>New York City</span>
        <span>United States of America</span>
        <span>432 34</span>
      </div>
    </div>
  );
};
