"use client";

import type { ReactNode } from "react";

type Props = {
  kicker?: string;
  title: string;
  subtitle?: string;
  description?: string;
  rightClassName?: string;
  kickerDataI18n?: string;
  titleDataI18n?: string;
  children?: ReactNode;
};

export default function ModelPageHeader({
  kicker, title, subtitle, description, rightClassName = "model-page-badges",
  kickerDataI18n, titleDataI18n, children,
}: Props) {
  return (
    <header className="topbar model-page-header">
      <div className="title-block">
        {kicker ? <p className="source-label" data-i18n={kickerDataI18n}>{kicker}</p> : null}
        <h1 data-i18n={titleDataI18n}>{title}</h1>
        {subtitle ? <p className="model-page-subtitle">{subtitle}</p> : null}
        {description ? <p className="model-page-description">{description}</p> : null}
      </div>
      {children ? <div className={rightClassName}>{children}</div> : null}
    </header>
  );
}
