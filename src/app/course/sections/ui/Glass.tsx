//ui/Glass.tsx
import React from "react";

const Glass = ({
  className = "",
  children,
  onClick,
}: React.PropsWithChildren<{
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}>) => (
  <div
    className={
      "relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.06)] " +
      className
    }
    onClick={onClick}
  >
    <div className="pointer-events-none absolute inset-0 rounded-2xl [mask:linear-gradient(white,transparent)]">
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-blue-500/20 via-cyan-400/10 to-fuchsia-500/20 blur-[14px]" />
    </div>
    {children}
  </div>
);

export default Glass;