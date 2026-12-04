export default function StatsCard({ label, value, icon, color = "coffee" }) {
  const colors = {
    coffee:  { bg: "bg-coffee-500",  text: "text-coffee-500",  light: "bg-coffee-500/10"  },
    caramel: { bg: "bg-caramel",     text: "text-caramel",     light: "bg-caramel/10"     },
    green:   { bg: "bg-green-600",   text: "text-green-600",   light: "bg-green-50"       },
    red:     { bg: "bg-red-500",     text: "text-red-500",     light: "bg-red-50"         },
  };
  const c = colors[color] || colors.coffee;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100
                    hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${c.light} ${c.text} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      <p className="font-playfair font-bold text-3xl text-coffee-500">{value ?? "—"}</p>
      <p className="font-poppins text-sm text-gray-400 mt-1 font-medium">{label}</p>
    </div>
  );
}
