// Illustrative UI mockups (not live data) used next to the product photos.
import { T } from "../i18n.jsx";

function Meter({ label, value, color }) {
  return (
    <div className="rounded-2xl bg-mist p-4">
      <div className="flex items-baseline justify-between text-[13px] text-graphite">
        <span>
          <T>{label}</T>
        </span>
        <span className="text-[22px] font-semibold tracking-[-0.02em] text-ink">{value}%</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/[0.07]">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

/** Phone-style card standing in for the Blynk dashboard. */
export function DashboardMock({ className = "" }) {
  return (
    <figure
      aria-hidden="true"
      className={`w-[300px] rounded-[34px] bg-white p-5 text-left shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)] ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/brand/wastewise-mark.svg" alt="" className="h-6 w-6" />
          <span className="text-[13px] font-semibold text-ink">WasteWise</span>
        </div>
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-leaf">
          <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
          <T>{(d) => d.dashboard.connected}</T>
        </span>
      </div>
      <p className="mt-6 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink">
        <T>{(d) => d.dashboard.title}</T>
      </p>
      <div className="mt-4 grid gap-2.5">
        <Meter label={(d) => d.common.organic} value={82} color="bg-leaf" />
        <Meter label={(d) => d.common.nonOrganic} value={37} color="bg-[#8a9a90]" />
      </div>
      <div className="mt-2.5 flex items-center gap-3 rounded-2xl bg-[#eef6e3] p-3.5">
        <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-lime text-sm font-bold text-forest">
          !
        </span>
        <span className="text-[13px] font-medium text-ink">
          <T>{(d) => d.dashboard.alert}</T>
        </span>
      </div>
      <p className="mt-4 text-center text-[10px] text-graphite">
        <T>{(d) => d.dashboard.note}</T>
      </p>
    </figure>
  );
}

/** Two vertical "compartments" filling up. */
export function FullnessMock({ className = "" }) {
  const bars = [
    { label: (d) => d.common.organic, value: 82, color: "bg-leaf" },
    { label: (d) => d.common.nonOrganic, value: 37, color: "bg-[#8a9a90]" },
  ];
  return (
    <div aria-hidden="true" className={`flex items-end justify-center gap-6 ${className}`}>
      {bars.map((bar, index) => (
        <div key={index} className="flex flex-col items-center gap-3">
          <span className="text-[34px] font-semibold tracking-[-0.03em] text-ink">{bar.value}%</span>
          <div className="relative h-[220px] w-[96px] overflow-hidden rounded-[22px] bg-white shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)] mobile:h-[180px] mobile:w-[84px]">
            <div
              className={`absolute inset-x-0 bottom-0 rounded-b-[22px] ${bar.color}`}
              style={{ height: `${bar.value}%` }}
            />
          </div>
          <span className="text-[13px] text-graphite">
            <T>{bar.label}</T>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Stacked notification banners. */
export function NotificationMock({ className = "" }) {
  const items = [(d) => d.features.notification.first, (d) => d.features.notification.second];
  return (
    <div aria-hidden="true" className={`grid w-full max-w-[360px] gap-2.5 ${className}`}>
      {items.map((message, index) => (
        <div
          key={index}
          className={`flex items-start gap-3 rounded-[20px] bg-white/90 p-3.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur ${
            index === 1 ? "scale-[0.96] opacity-70" : ""
          }`}
        >
          <img src="/brand/wastewise-mark.svg" alt="" className="h-9 w-9 flex-none rounded-[9px]" />
          <div className="min-w-0 flex-1">
            <div className="flex justify-between gap-2 text-[12px] text-graphite">
              <span className="font-semibold text-ink">
                <T>{(d) => d.features.notification.app}</T>
              </span>
              <span>
                <T>{(d) => d.features.notification.time}</T>
              </span>
            </div>
            <p className="mt-0.5 text-[14px] leading-snug text-ink">
              <T>{message}</T>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
