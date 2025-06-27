import styles from "./mobileButton.module.css";
import { Icon } from "../../utils/icon";

interface MobileButtonProps {
  isMobile: boolean;
  isOpenMenu: boolean;
  setIsOpenMenu: (value: boolean) => void;
}

export const MobileButton = ({isMobile, isOpenMenu, setIsOpenMenu}: MobileButtonProps) => {
  if (!isMobile) return null;

  return (
    <button
      className={styles.button}
      type="button"
      aria-expanded={isOpenMenu}
      aria-controls="mobile-menu"
      aria-label={isOpenMenu ? "Close menu" : "Open menu"}
      onClick={() => setIsOpenMenu(!isOpenMenu)}
    >
      <Icon name={isOpenMenu ? "close" : "menu_mobile"} size={16} />
    </button>
  );
};
