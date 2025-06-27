import { CategoryNavigation } from "./categoryNavigation/categoryNavigation";
import { Logo } from "./logo/logo";
import { TopNavigation } from "./topNavigation/topNavigation";
import { UserMenu } from "./userMenu/userMenu";
import { useState, useEffect } from "react";
import styles from './header.module.css';
import { MobileButton } from "./mobileButton/mobileButton";

export const Header = () => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
    useEffect(() => {
      setIsMobile(window.innerWidth < 992);
    }, []);

  return (
    <header className={styles.header}>
      <div className={styles.wrap_topMenu}>
        <Logo />
        <TopNavigation isOpenMenu={isOpenMenu}/>
        <UserMenu />
        <MobileButton isMobile={isMobile} isOpenMenu={isOpenMenu} setIsOpenMenu={setIsOpenMenu}></MobileButton>
      </div>
      <CategoryNavigation />
    </header>
  );
};
