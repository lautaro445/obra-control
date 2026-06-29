const bgColors = {
  amber: "bg-amber-500",
  emerald: "bg-emerald-500",
  sky: "bg-sky-500",
  red: "bg-red-500",
};

/**
 * ProgressBar component - shows progress percentage visually
 */
export const ProgressBar = ({ value, color = "amber" }) => {
  return (
    <div className="w-full bg-zinc-800 rounded-full h-2">
      <div
        className={`${bgColors[color] || bgColors.amber} h-2 rounded-full transition-all duration-500`}
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );
};