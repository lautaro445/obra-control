const colors = {
  green: "bg-emerald-900/60 text-emerald-300 border border-emerald-700",
  amber: "bg-amber-900/60 text-amber-300 border border-amber-700",
  red: "bg-red-900/60 text-red-300 border border-red-700",
  blue: "bg-sky-900/60 text-sky-300 border border-sky-700",
  gray: "bg-zinc-800 text-zinc-400 border border-zinc-700",
};

/**
 * Badge component for status labels
 */
export const Badge = ({ color = "gray", children }) => {
  return (
    <span
      className={`text-xs font-bold px-2 py-0.5 rounded-full ${
        colors[color] || colors.gray
      }`}
    >
      {children}
    </span>
  );
};