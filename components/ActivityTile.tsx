export default function ActivityTile() {
  const activity = [
    20, 40, 60, 80, 30, 70, 90,
    50, 30, 60, 90, 20, 80, 40,
  ];

  return (
    <section className="glass rounded-3xl p-6">
      <h2 className="text-lg font-semibold mb-4">
        Learning Activity
      </h2>

      <div className="flex items-end gap-2 h-40">
        {activity.map((value, index) => (
          <div
            key={index}
            className="flex-1 rounded-t bg-gradient-to-t from-cyan-500 to-violet-500"
            style={{
              height: `${value}%`,
            }}
          />
        ))}
      </div>

      <p className="mt-4 text-sm text-zinc-400">
        Last 14 days activity
      </p>
    </section>
  );
}