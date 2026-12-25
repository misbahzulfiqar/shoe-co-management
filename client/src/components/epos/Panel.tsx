import Image from "next/image";
import { PanelChromeTools } from "./EposChrome";

export function Panel({
  title,
  icon,
  children,
  className = "",
  titleVariant = "default",
}: {
  title: string;
  icon?: string;
  children: React.ReactNode;
  className?: string;
  titleVariant?: "default" | "sale";
}) {
  const titleClass =
    titleVariant === "sale" ? "epos-panel-title epos-panel-title-sale" : "epos-panel-title";

  return (
    <section className={`epos-panel ${className}`}>
      <div className={titleClass}>
        <span className="epos-panel-title-text">
          {icon ? <Image src={icon} alt="" width={16} height={16} unoptimized /> : null}
          {title}
        </span>
        <PanelChromeTools tone={titleVariant === "sale" ? "on-dark" : "default"} />
      </div>
      <div className="epos-panel-body">{children}</div>
    </section>
  );
}
