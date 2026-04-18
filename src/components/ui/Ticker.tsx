"use client";

interface TickerProps {
  children: React.ReactNode;
  speed?: "normal" | "slow";
  className?: string;
  pauseOnHover?: boolean;
}

export default function Ticker({
  children,
  speed = "normal",
  className = "",
  pauseOnHover = true,
}: TickerProps) {
  const animClass = speed === "slow" ? "animate-ticker-slow" : "animate-ticker";

  return (
    <div
      className={`overflow-hidden ${className}`}
    >
      <div
        className={`flex w-max ${animClass} ${
          pauseOnHover ? "hover:[animation-play-state:paused]" : ""
        }`}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
