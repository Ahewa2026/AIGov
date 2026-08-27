import Icon from "./Icon";
import { guardrails } from "@/lib/guardrails";

export default function Guardrails() {
  return (
    <section id="guardrails" className="border-y border-black/5 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            <Icon name="shield" className="h-3.5 w-3.5" />
            The 10 guardrails at a glance
          </span>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            The framework Sentinel AI is built around
          </h2>
          <p className="mt-4 text-ink/60">
            Ten guardrails for the safe and responsible use of AI across the
            full lifecycle — from accountability and risk management through
            to stakeholder engagement. Sentinel AI maps directly onto each
            one.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {guardrails.map((g) => (
            <div
              key={g.number}
              className="group rounded-2xl border border-black/5 bg-paper p-6 transition hover:border-brand-100 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
                  {g.number}
                </div>
                <h3 className="text-base font-semibold leading-snug text-ink">
                  {g.title}
                </h3>
              </div>
              <p className="mt-4 text-sm text-ink/60">{g.summary}</p>
              <ul className="mt-4 space-y-2">
                {g.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-ink/70">
                    <Icon
                      name="check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
