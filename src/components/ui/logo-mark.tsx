import Image from "next/image";
import mark from "../../../public/images/dawn-mark.png";

/** The gold D mark (transparent PNG cropped from the brand PDF). */
export function LogoMark({
  height,
  className,
  alt = "",
  priority,
  fluid,
}: {
  /** Rendered height in px (or intrinsic height when `fluid`). */
  height: number;
  /** Let className control the size (e.g. "w-16 h-auto"). */
  fluid?: boolean;
  className?: string;
  alt?: string;
  priority?: boolean;
}) {
  const width = Math.round((mark.width / mark.height) * height);
  return <Image src={mark} alt={alt} width={width} height={height} priority={priority} className={className} style={fluid ? undefined : { height, width: "auto" }} />;
}

export { mark as logoMarkImage };
