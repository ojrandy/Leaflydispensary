import Image from "next/image";
import logo from "../../public/logo-light.png";
import { store } from "@/config/store";

/** The logo with white lettering, for the dark header and footer. */
export function Wordmark() {
  return <Image src={logo} alt={store.name} sizes="200px" preload className="h-11 w-auto sm:h-13" />;
}
