"use client";

export default function AdminPaymentsTabs({
  activeTab,
  onTabChange,
  counts,
}) {
  const tabs = [
    { id: "all", label: "All Transactions", count: counts.all },
    { id: "Successful", label: "Successful", count: counts.successful },
    { id: "Pending", label: "Pending", count: counts.pending },
    { id: "Failed", label: "Failed", count: counts.failed },
    { id: "Refunded", label: "Refunded", count: counts.refunded },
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
                    : "bg-slate-100 text-slate-600"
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
