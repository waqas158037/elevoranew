import type { ImgHTMLAttributes } from "react";

export default function Image({ src = "", fill, sizes, style, ...rest }: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src?: string; fill?: boolean }) {
  return <img src={src.replace(/^\//, "")} style={{ ...(fill && { position: "absolute", inset: 0, width: "100%", height: "100%" }), ...style }} {...rest} />;
}
