import type { AnchorHTMLAttributes } from "react";
import { nav, toHash } from "../router";

export default function Link({ href = "/", onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const [path, query = ""] = href.split("?");
  return <a href={`#${toHash(path)}`} onClick={(e) => { nav.query = query; onClick?.(e); }} {...rest} />;
}
