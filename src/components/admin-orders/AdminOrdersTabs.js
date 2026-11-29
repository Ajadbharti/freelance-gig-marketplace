"use client";

export default function AdminOrdersTabs({
  activeTab,
  onTabChange,
  counts,
}) {
  const tabs = [
    { id: "all", label: "All Orders", count: counts.all },
    { id: "Pending", label: "Pending", count: counts.pending },
    { id: "In Progress", label: "In Progress", count: counts.inProgress },
    { id: "Delivered", label: "Delivered", count: counts.delivered },
    { id: "Revision Requested", label: "Revision Requested", count: counts.revision },
    { id: "Completed", label: "Completed", count: counts.completed },
    { id: "Cancelled", label: "Cancelled", count: counts.cancelled },
  ];

  return (
    <div className="border-b border-slate-200/90 overflow-x-auto scrollbar-none">
      <div className="flex items-center gap-1 min-w-max pb-0.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 py-3 px-3.5 text-xs font-bold transition-all border-b-2 cursor-pointer ${
                isActive
                  ? "border-violet-600 text-violet-700 bg-violet-50/50 rounded-t-xl"
                  : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/60 rounded-t-xl"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition ${
                  isActive
                    ? "bg-violet-600 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
