const textColors = {
  amber: "text-amber-400",
  emerald: "text-emerald-400",
  sky: "text-sky-400",
  red: "text-red-400",
};

/**
 * Stat component - displays a statistic with label, value and optional subtitle
 */
export const Stat = ({ label, value, sub, icon: Icon, color = "amber" }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-start gap-4">
      <div className={`mt-1 ${textColors[color]}`}>
        {Icon && <Icon size={22} />}
      </div>
      <div>
        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-0.5">
          {label}
        </div>
        <div className={`text-2xl font-black ${textColors[color]}`}>{value}</div>
        {sub && <div className="text-xs text-zinc-500 mt-0.5">{sub}</div>}
      </div>
    </div>
  );
};