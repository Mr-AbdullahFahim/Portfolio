import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icons } from "./icons";

export default function Icon({ name, ...props }) {
  const icon = icons[name];
  if (!icon) return null;
  return <FontAwesomeIcon icon={icon} {...props} />;
}
