import type { PropsWithChildren } from "react";

type FormNoticeProps = PropsWithChildren<{
  tone: "danger" | "warning" | "success";
}>;

export function FormNotice({ tone, children }: FormNoticeProps) {
  return <div className={`notice notice-${tone}`}>{children}</div>;
}
