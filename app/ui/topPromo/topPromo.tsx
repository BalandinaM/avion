import Image from "next/image";
import { Promo } from "../utils/promo/promo";
import { TopPromoBlock } from "../../lib/placeholder-data";
import styles from "./topPromo.module.css";

export const TopPromo = () => {
	return (
		<div className={styles.topPromo_container}>
      <Promo {...TopPromoBlock} variant="top"/>
      <div className={styles.wrap_image}>
        <Image
          src="/promo_desktop.png"
          alt="Interior"
          width={1440}
          height={704}
          className={styles.desktop_image}
        />
        <Image
          src="/promo_mobile.png"
          alt="Interior"
          width={390}
          height={304}
          className={styles.mobile_image}
        />
      </div>
    </div>
	)
}
