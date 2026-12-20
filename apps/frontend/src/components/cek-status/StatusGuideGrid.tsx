import { AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { STATUS_GUIDE_ITEMS } from "./data/demo-registrations";

function renderStatusGuideIcon(icon: "clock" | "alert" | "check") {
  if (icon === "clock") return <Clock className="h-5 w-5" strokeWidth={1.9} />;
  if (icon === "alert") {
    return <AlertTriangle className="h-5 w-5" strokeWidth={1.9} />;
  }
  return <CheckCircle2 className="h-5 w-5" strokeWidth={1.9} />;
}

export function StatusGuideGrid() {
  return (
    <div className="mt-6 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
      {STATUS_GUIDE_ITEMS.map((item, idx) => (
        <ScrollReveal
          key={item.title}
          variant="fade-up"
          delay={120 + idx * 80}
          duration={550}
          className="h-full"
        >
          <div
            className={`flex h-full flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition-all duration-200 hover:shadow-sm sm:p-6 ${item.borderAccent}`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg} ${item.iconText}`}
                >
                  {renderStatusGuideIcon(item.icon)}
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${item.pillBg} ${item.pillText}`}
                >
                  Status {idx + 1}
                </span>
              </div>

              <h2 className="mt-4 text-base font-bold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                {item.description}
              </p>
            </div>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
