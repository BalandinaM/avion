export type IconName =  "arrow-down"
    | "checkmark"
    | "close"
    | "delivery"
    | "fb_logo"
    | "inst_logo"
    | "linkedin_logo"
    | "pinterest_logo"
    | "skype_logo"
    | "twitter_logo"
    | "menu_mobile"
    | "purchase"
    | "search"
    | "cart"
    | "sprout"
    | "user_avatar";

interface IconProps {
//   name:
//     | "arrow-down"
//     | "checkmark"
//     | "close"
//     | "delivery"
//     | "fb_logo"
//     | "inst_logo"
//     | "linkedin_logo"
//     | "pinterest_logo"
//     | "skype_logo"
//     | "twitter_logo"
//     | "menu_mobile"
//     | "purchase"
//     | "search"
//     | "cart"
//     | "sprout"
//     | "user_avatar";
  name: IconName;
  className?: string;
  size?: number;
  color?: string;
}

export const Icon = ({ name, className, size = 24, color }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    width={size}
    height={size}
    style={color ? { fill: color } : undefined}
  >
    <use href={`/sprite.svg#${name}`} />
  </svg>
);
