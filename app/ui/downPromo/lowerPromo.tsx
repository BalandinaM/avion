import Image from "next/image";
import { Promo } from "../utils/promo/promo";
import { LowerPromoBlock } from "../../lib/placeholder-data";
import styles from "./lowerPromo.module.css";

export const LowerPromo = () => {
	return (
		<div className={styles.lowerPromo_container}>
      <Promo {...LowerPromoBlock} theme="dark" variant="lower"/>
      <div className={styles.wrap_image}>
        <Image
          src="/promo_lower_desktop.png"
          alt="Interior"
          width={630}
          height={478}
          className={styles.desktop_image}
        />
        <Image
          src="/promo_lower_mobile.png"
          alt="Interior"
          width={342}
          height={259}
          className={styles.mobile_image}
        />
      </div>
    </div>
	)
}
