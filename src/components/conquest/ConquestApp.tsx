import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  Archive,
  ArrowLeft,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  CheckSquare,
  Compass,
  Crown,
  Flame,
  HeartHandshake,
  Home,
  LogOut,
  Plus,
  Repeat,
  Shield,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { AuthScreen } from "@/components/conquest/AuthScreen";
import { Sos } from "@/components/conquest/Sos";
import { askCoach } from "@/lib/coach";
import { supabase } from "@/lib/supabase";
import {
  EMPTY,
  REWARDS,
  amountOf,
  clearLocalState,
  dayKey,
  doneToday,
  loadState,
  periodOf,
  saveState,
  streakCount,
  totals,
  uid,
  type Item,
  type Kind,
  type State,
} from "@/lib/conquest/model";
import { FREE_INCLUDES, PLANS, PRO_INCLUDES } from "@/lib/conquest/pricing";

type Tab = "Home" | "Goals" | "Recovery" | "Community" | "Progress";
type Screen = "" | "sos" | "new" | "item" | "notebook" | "pro" | "coach";

export function ConquestApp() {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(!supabase);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [data, setData] = useState<State>(EMPTY);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [name, setName] = useState("");
  const [tab, setTab] = useState<Tab>("Home");
  const [screen, setScreen] = useState<Screen>("");
  const [kind, setKind] = useState<Kind>("Goal");
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("1");
  const [selected, setSelected] = useState("");
  const [value, setValue] = useState("");
  const [entry, setEntry] = useState("");
  const [urge, setUrge] = useState(3);
  const [now, setNow] = useState(() => Date.now());
  const [draft, setDraft] = useState("");
  const [coachBusy, setCoachBusy] = useState(false);
  const [coachError, setCoachError] = useState("");

  function clearInMemoryState() {
    setData(EMPTY);
    setLoadError("");
    setName("");
    setTab("Home");
    setScreen("");
    setKind("Goal");
    setTitle("");
    setTarget("1");
    setSelected("");
    setValue("");
    setEntry("");
    setUrge(3);
    setDraft("");
    setCoachBusy(false);
    setCoachError("");
    clearLocalState();
  }

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;
    void supabase.auth
      .getSession()
      .then(({ data: sessionData }) => {
        if (!mounted) return;
        setSession(sessionData.session);
        setAuthReady(true);
      })
      .catch(() => {
        if (!mounted) return;
        setSession(null);
        setAuthReady(true);
      });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!mounted) return;
      if (event === "PASSWORD_RECOVERY") {
        setRecoveryMode(true);
      } else if (event === "SIGNED_OUT" || !nextSession) {
        setRecoveryMode(false);
        clearInMemoryState();
      }
      setSession(nextSession);
      setAuthReady(true);
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const activeUserId = session?.user.id;

  useEffect(() => {
    if (!authReady) return;
    let cancelled = false;
    if (supabase && !activeUserId) {
      clearInMemoryState();
      setReady(true);
      return;
    }

    setReady(false);
    setLoadError("");
    const displayName =
      typeof session?.user.user_metadata?.display_name === "string"
        ? session.user.user_metadata.display_name
        : "";
    void loadState(activeUserId, displayName)
      .then((loaded) => {
        if (cancelled) return;
        setData(loaded);
        setReady(true);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLoadError(
          err instanceof Error ? err.message : "Could not load your account data.",
        );
        setData(EMPTY);
        setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, activeUserId]);

  function update(fn: (d: State) => State) {
    setData((prev) => {
      const next = fn(prev);
      void saveState(next, activeUserId);
      return next;
    });
  }

  async function handleSignOut() {
    setRecoveryMode(false);
    setSession(null);
    clearInMemoryState();
    if (supabase) {
      await supabase.auth.signOut();
    }
  }

  useEffect(() => {
    if (tab !== "Recovery" || !data.since || screen) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [tab, data.since, screen]);

  const { xp, coins, level } = useMemo(() => totals(data.items), [data.items]);
  const streak = useMemo(() => streakCount(data.items), [data.items]);
  const active = data.items.filter((i) => !i.archived);
  const item = data.items.find((i) => i.id === selected);
  const today = active.filter((i) => i.kind === "Habit" || (i.kind === "Task" && amountOf(i) < i.target));

  function create() {
    const n = Number(target);
    if (!title.trim() || !Number.isFinite(n) || n <= 0) return;
    update((d) => ({
      ...d,
      items: [
        ...d.items,
        { id: uid(), kind, title: title.trim(), target: n, logs: {}, archived: false },
      ],
    }));
    setTitle("");
    setTarget("1");
    setTab("Goals");
    setScreen("");
  }

  function log(it: Item, n: number) {
    if (!Number.isFinite(n) || n < 0) return;
    const key = periodOf(it);
    update((d) => ({
      ...d,
      items: d.items.map((i) => {
        if (i.id !== it.id || i.archived) return i;
        if ((i.logs[key] || 0) >= i.target) return i;
        return { ...i, logs: { ...i.logs, [key]: Math.min(i.target, n) } };
      }),
    }));
  }

  async function sendCoach() {
    const message = draft.trim();
    if (!message || coachBusy) return;
    setCoachBusy(true);
    setCoachError("");
    const context = active
      .slice(0, 12)
      .map((i) => `${i.kind}: ${i.title} (${amountOf(i)}/${i.target})`)
      .join("\n");
    update((d) => ({
      ...d,
      messages: [...d.messages, { role: "user", text: message, at: Date.now() }],
    }));
    setDraft("");
    try {
      const res = await askCoach({ data: { message, context } });
      if (!res.ok) setCoachError(res.error);
      else {
        update((d) => ({
          ...d,
          messages: [...d.messages, { role: "coach", text: res.text, at: Date.now() }],
        }));
      }
    } catch {
      setCoachError("Coach could not reply. Try again shortly.");
    } finally {
      setCoachBusy(false);
    }
  }

  if (!authReady || !ready) {
    return (
      <Shell>
        <p className="text-xs font-bold tracking-widest text-purple">CONQUEST</p>
        <h1 className="font-display text-4xl text-ink">Opening your workspace…</h1>
      </Shell>
    );
  }

  let body: ReactNode = null;
  const needsAuth = Boolean(supabase && (!activeUserId || recoveryMode));

  if (screen === "sos") body = <Sos onClose={() => setScreen("")} />;
  else if (needsAuth) {
    body = (
      <AuthScreen
        initialMode={recoveryMode ? "updatePassword" : "signIn"}
        onOpenSos={() => setScreen("sos")}
        onPasswordUpdated={() => setRecoveryMode(false)}
      />
    );
  } else if (loadError) {
    body = (
      <>
        <div className="rounded-lg bg-plum p-6">
          <p className="text-xs font-bold tracking-widest text-amber">CONQUEST</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-white">
            Could not load your data.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-mist">{loadError}</p>
        </div>
        {session && (
          <button
            type="button"
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum"
            onClick={() => void handleSignOut()}
          >
            <LogOut size={16} />
            Sign out
          </button>
        )}
      </>
    );
  } else if (!activeUserId && !data.started) {
    body = (
      <>
        <div className="rounded-lg bg-plum p-6">
          <p className="text-xs font-bold tracking-widest text-amber">CONQUEST</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-white">
            Conquer the day.
            <br />
            Reclaim your direction.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Work toward goals, build habits and take recovery at your own pace. This copy stays on this device.
          </p>
        </div>
        <label className="block rounded-lg border border-line bg-card p-3">
          <span className="text-xs font-bold tracking-wide text-purple">YOUR NAME · OPTIONAL</span>
          <input
            className="mt-1 w-full bg-transparent text-base text-ink outline-none"
            maxLength={40}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <Primary
          label="Start privately"
          onClick={() => update((d) => ({ ...d, started: true, name: name.trim() }))}
        />
          <button type="button" className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum" onClick={() => setScreen("sos")}>
            <ShieldAlert size={16} />
            Open SOS without setup
          </button>
          {session && (
            <button
              type="button"
              className="min-h-12 rounded-lg border border-line bg-card font-semibold text-muted"
              onClick={() => void handleSignOut()}
            >
              Sign out ({session.user.email})
            </button>
          )}
        </>
        );
  } else if (screen === "new") {
          body = (
            <>
              <Back onClick={() => setScreen("")} />
              <Eyebrow>PERSONAL PLANNING</Eyebrow>
              <h1 className="font-display text-4xl text-ink">New {kind.toLowerCase()}</h1>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(REWARDS) as Kind[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKind(k)}
                    className={`min-h-11 rounded-lg border text-sm font-semibold ${k === kind ? "border-orange bg-orange text-plum" : "border-line bg-pale text-plum"}`}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <Field label="Title" value={title} onChange={setTitle} maxLength={100} />
              <Field label="Target amount" value={target} onChange={setTarget} inputMode="decimal" />
              <Primary label="Save item" onClick={create} />
            </>
          );
  } else if (screen === "item" && item) {
    const amt = amountOf(item);
        body = (
      <>
          <Back onClick={() => setScreen("")} />
          <Eyebrow>{item.kind.toUpperCase()}</Eyebrow>
          <h1 className="font-display text-4xl text-ink">{item.title}</h1>
          <div className="rounded-lg bg-plum p-5">
            <p className="text-3xl text-white">
              {amt} / {item.target}
            </p>
            <p className="text-sm text-mist">{amt >= item.target ? "Complete" : "In progress"}</p>
          </div>
          {amt < item.target && (
            <>
              <Field label="Total amount completed" value={value} onChange={setValue} inputMode="decimal" />
              <Primary label="Save progress" onClick={() => log(item, Number(value))} />
                <button type="button" className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum" onClick={() => log(item, item.target)}>
                  <Check size={16} />
                  Mark complete
                </button>
              </>
        )}
              <button
                type="button"
                className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum"
                onClick={() => {
                  update((d) => ({
                    ...d,
                    items: d.items.map((i) => (i.id === item.id ? { ...i, archived: true } : i)),
                  }));
                  setScreen("");
                }}
              >
                <Archive size={16} />
                Archive item
              </button>
            </>
          );
  } else if (screen === "notebook") {
            body = (
              <>
                <Back onClick={() => setScreen("")} />
                <Eyebrow>PRIVATE NOTEBOOK</Eyebrow>
                <h1 className="font-display text-4xl text-ink">Your reflections</h1>
                <p className="text-sm text-muted">These notes stay on this device and are not shared.</p>
                <label className="block rounded-lg border border-line bg-card p-3">
                  <span className="text-xs font-bold tracking-wide text-purple">NEW REFLECTION</span>
                  <textarea
                    className="mt-1 min-h-24 w-full resize-none bg-transparent text-base text-ink outline-none"
                    maxLength={1500}
                    value={entry}
                    onChange={(e) => setEntry(e.target.value)}
                  />
                </label>
                <Primary
                  label="Save reflection"
                  onClick={() => {
                    if (!entry.trim()) return;
                    update((d) => ({
                      ...d,
                      notes: [{ id: uid(), at: Date.now(), text: entry.trim() }, ...d.notes],
                    }));
                    setEntry("");
                  }}
                />
                {data.notes.map((n) => (
                  <article key={n.id} className="rounded-lg border border-line bg-card p-4">
                    <p className="text-xs font-semibold text-purple">{new Date(n.at).toLocaleDateString()}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink">{n.text}</p>
                  </article>
                ))}
              </>
            );
  } else if (screen === "coach") {
            body = (
      <>
                <Back onClick={() => setScreen("")} />
                <Eyebrow>CONQUEST COACH</Eyebrow>
                <h1 className="font-display text-4xl text-ink">Ask for a next step</h1>
                <p className="text-sm text-muted">
                  Coaching only. Not medical care. If you are in danger, contact local emergency services.
                </p>
                <div className="flex max-h-80 flex-col gap-2 overflow-auto">
                  {data.messages.length === 0 && (
                      <p className="rounded-lg border border-line bg-pale p-4 text-sm text-plum">
                        Try: “Break my main goal into three actions I can finish today.”
                      </p>
          )}
                      {data.messages.map((m) => (
                        <p
                          key={m.at + m.role}
                          className={`rounded-lg p-3 text-sm leading-relaxed ${m.role === "user" ? "border border-line bg-pale text-plum" : "bg-plum text-mist"}`}
                        >
                          {m.text}
                        </p>
                      ))}
                    </div>
        {coachError && <p className="text-sm text-purple">{coachError}</p>}
                  <label className="block rounded-lg border border-line bg-card p-3">
                    <span className="text-xs font-bold tracking-wide text-purple">MESSAGE</span>
                    <textarea
                      className="mt-1 min-h-20 w-full resize-none bg-transparent text-base outline-none"
                      maxLength={800}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                    />
                  </label>
                  <Primary label={coachBusy ? "Thinking…" : "Ask coach"} onClick={() => void sendCoach()} />
                </>
                );
  } else if (screen === "pro") {
                  body = (
                    <>
                      <Back onClick={() => setScreen("")} />
                      <Eyebrow>CONQUEST PRO</Eyebrow>
                      <h1 className="font-display text-4xl text-ink">Choose a plan</h1>
                      <p className="text-sm text-muted">
                        Prices are the product proposal. This build does not charge a card or a store account.
                      </p>
                      <div className="rounded-lg border border-line bg-card p-4">
                        <p className="font-semibold">Free · $0</p>
                        <ul className="mt-2 list-disc pl-4 text-sm text-muted">
                          {FREE_INCLUDES.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                      {PLANS.map((plan) => (
                        <div key={plan.id} className="rounded-lg bg-plum p-5 text-white">
                          <p className="text-xs font-bold tracking-widest text-amber">{plan.name.toUpperCase()}</p>
                          <p className="mt-2 text-3xl">
                            {plan.price} <span className="text-base text-mist">{plan.period}</span>
                          </p>
                          <ul className="mt-3 list-disc pl-4 text-sm text-mist">
                            {PRO_INCLUDES.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                          <p className="mt-3 text-sm text-mist">{plan.note}</p>
                        </div>
                      ))}
                    </>
                  );
  } else if (tab === "Home") {
                  body = (
      <>
                      <Eyebrow>YOUR DAY · {dayKey()}</Eyebrow>
                      <h1 className="font-display text-4xl text-ink">{data.name ? `Hello, ${data.name}.` : "Good to see you."}</h1>
                      <div className="grid grid-cols-3 gap-2">
                        <Stat icon={<Sparkles size={16} />} label="XP" value={String(xp)} />
                        <Stat icon={<Flame size={16} />} label="Streak" value={`${streak}d`} />
                        <Stat icon={<Compass size={16} />} label="Level" value={String(level)} />
                      </div>
                        <button type="button" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange font-bold text-plum" onClick={() => setScreen("sos")}>
                          <ShieldAlert size={16} />
                          Need SOS?
                        </button>
                        <p className="text-xs font-bold tracking-widest text-purple">TODAY’S PLAN</p>
                        {today.length === 0 && <Empty title="Nothing due yet" detail="Add one small action to start." />}
                        {today.map((i) => (
                          <ItemRow
                            key={i.id}
                            item={i}
                            onOpen={() => {
                              setSelected(i.id);
                              setValue(String(amountOf(i)));
                              setScreen("item");
                            }}
                          />
                        ))}
                          <button type="button" className="flex items-center gap-3 rounded-lg border border-line bg-card p-4 text-left" onClick={() => setScreen("notebook")}>
                            <BookOpen size={18} className="shrink-0 text-purple" />
                            <div>
                              <p className="font-semibold">Notebook</p>
                              <p className="text-sm text-muted">Save a private reflection.</p>
                            </div>
                          </button>
                            <button type="button" className="flex items-center gap-3 rounded-lg border border-line bg-card p-4 text-left" onClick={() => setScreen("coach")}>
                              <Bot size={18} className="shrink-0 text-purple" />
                              <div>
                                <p className="font-semibold">Conquest Coach</p>
                                <p className="text-sm text-muted">Ask Grok for the next concrete step.</p>
                              </div>
                            </button>
                              <button type="button" className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum" onClick={() => setScreen("new")}>
                                <Plus size={16} /> Quick add
                              </button>
                            </>
                            );
  } else if (tab === "Goals") {
                              body = (
                                <>
                                  <Eyebrow>PERSONAL PLANNING</Eyebrow>
                                  <h1 className="font-display text-4xl text-ink">Goals</h1>
                                  <p className="text-sm text-muted">Goals, one-time tasks and daily habits. Habit rewards refresh each day.</p>
                                  {active.length === 0 && <Empty title="No active items yet" detail="Add a goal, task or habit." />}
                                  {active.map((i) => (
                                    <ItemRow
                                      key={i.id}
                                      item={i}
                                      onOpen={() => {
                                        setSelected(i.id);
                                        setValue(String(amountOf(i)));
                                        setScreen("item");
                                      }}
                                    />
                                  ))}
                                  <Primary label="Add an item" onClick={() => setScreen("new")} />
                                </>
                              );
  } else if (tab === "Recovery") {
    const elapsed = Math.max(0, Math.floor((now - (data.since || now)) / 1000));
                            const timer = `${Math.floor(elapsed / 86400)}d ${Math.floor(elapsed / 3600) % 24}h ${Math.floor(elapsed / 60) % 60}m ${elapsed % 60}s`;
                            body = (
      <>
                              <Eyebrow>RECOVERY</Eyebrow>
                              <h1 className="font-display text-4xl text-ink">At your own pace</h1>
                              <p className="text-sm text-muted">Private tracking and support tools, not medical care.</p>
                                <button type="button" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-orange font-bold text-plum" onClick={() => setScreen("sos")}>
                                  <ShieldAlert size={16} />
                                  Open SOS
                                </button>
                                <div className="rounded-lg bg-plum p-5">
                                  <p className="text-xs font-bold tracking-widest text-amber">PRIVATE CHECK-IN</p>
                                  <p className="mt-2 text-3xl text-white">{data.since ? timer : "Start when ready"}</p>
                                  <p className="mt-1 text-sm text-mist">{data.since ? "Time since you started" : "Elapsed-time tracker"}</p>
                                  <button
                                    type="button"
                                    className="mt-4 min-h-12 w-full rounded-lg bg-orange font-bold text-plum"
                                    onClick={() => {
                                      const at = Date.now();
                                      setNow(at);
                                      update((d) => ({ ...d, since: d.since ? null : at }));
                                    }}
                                  >
                                    {data.since ? "End tracker" : "Start tracker"}
                                  </button>
                                </div>
                                <p className="text-xs font-bold tracking-widest text-purple">CRAVING INTENSITY · 1 MILD TO 5 STRONG</p>
                                <div className="grid grid-cols-5 gap-2">
                                  {[1, 2, 3, 4, 5].map((n) => (
                                    <button
                                      key={n}
                                      type="button"
                                      onClick={() => setUrge(n)}
                                      className={`min-h-12 rounded-lg border font-bold ${n === urge ? "border-orange bg-orange text-plum" : "border-line bg-pale text-plum"}`}
                                    >
                                      {n}
                                    </button>
                                  ))}
                                </div>
                                <button
                                  type="button"
                                  className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-pale font-semibold text-plum"
                                  onClick={() =>
                                    update((d) => ({
                                      ...d,
                                      cravings: [{ id: uid(), at: Date.now(), urge }, ...d.cravings],
                                    }))
                                  }
                                >
                                  <CheckCircle2 size={16} />
                                  Log check-in
                                </button>
                                {data.cravings.slice(0, 8).map((c) => (
                                  <div key={c.id} className="rounded-lg border border-line bg-card p-4">
                                    <p className="font-semibold">Intensity {c.urge} / 5</p>
                                    <p className="text-sm text-muted">{new Date(c.at).toLocaleString()}</p>
                                  </div>
                                ))}
                              </>
                              );
  } else if (tab === "Community") {
                                body = (
                                  <>
                                    <Eyebrow>ACCOUNTABILITY</Eyebrow>
                                    <h1 className="font-display text-4xl text-ink">Practice the promise</h1>
                                    <p className="text-sm text-muted">
                                      Live friends, groups and shared streaks need accounts and a server. Until then, keep a private pledge you can see each day.
                                    </p>
                                    <div className="flex gap-3 rounded-lg border border-line bg-card p-4">
                                      <Shield className="shrink-0 text-purple" size={20} />
                                      <div>
                                        <p className="font-semibold">Today’s pledge</p>
                                        <p className="text-sm text-muted">
                                          {today.filter(doneToday).length} of {today.length || 0} due items complete.
                                        </p>
                                      </div>
                                    </div>
                                    {["Friends", "Private groups", "Accountability partners"].map((t) => (
                                      <div key={t} className="rounded-lg border border-line bg-card p-4">
                                        <p className="font-semibold">{t}</p>
                                        <p className="text-sm text-muted">Planned for the connected release. Nothing is shared from this device.</p>
                                      </div>
                                    ))}
                                  </>
                                );
  } else {
                                body = (
      <>
                                    <Eyebrow>PROGRESS</Eyebrow>
                                    <h1 className="font-display text-4xl text-ink">How far you’ve come</h1>
                                    <div className="rounded-lg bg-plum p-5">
                                      <p className="text-3xl text-white">{xp} XP</p>
                                      <p className="text-sm text-mist">
                                        {coins} coins · level {level} · {streak}-day streak
                                      </p>
                                      <p className="mt-2 text-sm text-mist">A completed habit pays once per day. Repeating the same log does not pay again.</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                      <Stat label="Active" value={String(active.length)} />
                                      <Stat label="Notes" value={String(data.notes.length)} />
                                      <Stat label="Check-ins" value={String(data.cravings.length)} />
                                      <Stat label="Done today" value={String(today.filter(doneToday).length)} />
                                    </div>
                                      <button type="button" className="flex items-center gap-3 rounded-lg border border-line bg-card p-4 text-left" onClick={() => setScreen("pro")}>
                                        <Crown size={18} className="shrink-0 text-purple" />
                                        <div>
                                          <p className="font-semibold">Conquest Pro</p>
                                          <p className="text-sm text-muted">See what the premium layer is planned to add.</p>
                                        </div>
                                      </button>
                                      {session && (
                                        <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-card p-4">
                                          <div className="min-w-0">
                                            <p className="text-xs font-bold tracking-wide text-purple">ACCOUNT</p>
                                            <p className="truncate text-sm text-muted">{session.user.email}</p>
                                          </div>
                                          <button
                                            type="button"
                                            onClick={() => void handleSignOut()}
                                            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-pale px-4 py-2 text-sm font-semibold text-plum"
                                          >
                                            <LogOut size={15} />
                                            Sign out
                                          </button>
                                        </div>
                                      )}
                                    </>
                                    );
  }

                                    const showNav = Boolean(
                                    !needsAuth && !loadError && (activeUserId || data.started) && !screen,
                                    );

                                    return (
                                    <Shell nav={showNav ? tab : null} onTab={setTab}>
                                      {body}
                                    </Shell>
                                    );
}

                                    function Shell({
                                      children,
                                      nav,
                                      onTab,
}: {
                                      children: ReactNode;
                                    nav?: Tab | null;
  onTab?: (t: Tab) => void;
}) {
                                    const tabs: {id: Tab; icon: ReactNode }[] = [
                                    {id: "Home", icon: <Home size={18} /> },
                                    {id: "Goals", icon: <Target size={18} /> },
                                    {id: "Recovery", icon: <HeartHandshake size={18} /> },
                                    {id: "Community", icon: <Users size={18} /> },
                                    {id: "Progress", icon: <TrendingUp size={18} /> },
                                    ];
                                    return (
                                    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col bg-transparent">
                                      <main className="flex flex-1 flex-col gap-3 px-5 py-6 pb-24">{children}</main>
                                      {nav && onTab && (
                                        <nav className="fixed bottom-0 left-1/2 flex w-full max-w-lg -translate-x-1/2 border-t border-line bg-card">
                                          {tabs.map((t) => (
                                            <button
                                              key={t.id}
                                              type="button"
                                              onClick={() => onTab(t.id)}
                                              className={`flex min-h-16 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] ${t.id === nav ? "font-bold text-purple" : "text-muted"}`}
                                            >
                                              {t.icon}
                                              <span>{t.id}</span>
                                              {t.id === nav && <span className="size-1.5 rounded-full bg-orange" />}
                                            </button>
                                          ))}
                                        </nav>
                                      )}
                                    </div>
                                    );
}

                                    function Eyebrow({children}: {children: ReactNode }) {
  return <p className="text-xs font-bold tracking-widest text-purple">{children}</p>;
}
                                    function Back({onClick}: {onClick: () => void }) {
  return (
                                      <button type="button" onClick={onClick} className="flex items-center gap-1.5 self-start rounded-lg border border-line bg-pale px-4 py-2 text-sm font-semibold text-plum">
                                        <ArrowLeft size={15} />
                                        Back
                                      </button>
                                      );
}
                                      function Primary({label, onClick}: {label: string; onClick: () => void }) {
  return (
                                      <button type="button" onClick={onClick} className="min-h-12 rounded-lg bg-orange font-bold text-plum">
                                        {label}
                                      </button>
                                      );
}
                                      function Field({
                                        label,
                                        value,
                                        onChange,
                                        maxLength,
                                        inputMode,
}: {
                                        label: string;
                                      value: string;
  onChange: (v: string) => void;
                                      maxLength?: number;
                                      inputMode?: "decimal" | "text";
}) {
  return (
                                      <label className="block rounded-lg border border-line bg-card p-3">
                                        <span className="text-xs font-bold tracking-wide text-purple">{label.toUpperCase()}</span>
                                        <input
                                          className="mt-1 w-full bg-transparent text-base text-ink outline-none"
                                          value={value}
                                          maxLength={maxLength}
                                          inputMode={inputMode}
                                          onChange={(e) => onChange(e.target.value)}
                                        />
                                      </label>
                                      );
}
                                      function Stat({label, value, icon}: {label: string; value: string; icon?: ReactNode }) {
  return (
                                      <div className="rounded-lg bg-plum p-3 text-white">
                                        <p className="flex items-center gap-1 text-[11px] font-bold tracking-wide text-amber">
                                          {icon}
                                          {label.toUpperCase()}
                                        </p>
                                        <p className="mt-1 text-2xl">{value}</p>
                                      </div>
                                      );
}
                                      function Empty({title, detail}: {title: string; detail: string }) {
  return (
                                      <div className="rounded-lg border border-line bg-card p-4">
                                        <p className="font-semibold">{title}</p>
                                        <p className="text-sm text-muted">{detail}</p>
                                      </div>
                                      );
}
                                      function ItemRow({item, onOpen}: {item: Item; onOpen: () => void }) {
  const amt = amountOf(item);
                                      const done = doneToday(item);
                                      const icon =
                                      item.kind === "Habit" ? (
                                      <Repeat size={16} className="shrink-0 text-purple" />
                                      ) : item.kind === "Task" ? (
                                      <CheckSquare size={16} className="shrink-0 text-purple" />
                                      ) : (
                                      <Target size={16} className="shrink-0 text-purple" />
                                      );
                                      return (
                                        <button type="button" onClick={onOpen} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-card p-4 text-left">
                                          <div className="flex min-w-0 items-center gap-3">
                                            {icon}
                                            <div className="min-w-0">
                                              <p className="truncate font-semibold">{item.title}</p>
                                              <p className="text-sm text-muted">
                                                {item.kind} · {amt} / {item.target}
                                                {done ? " · done" : ""}
                                              </p>
                                            </div>
                                          </div>
                                          {done && <CheckCircle2 size={18} className="shrink-0 text-orange" />}
                                        </button>
                                        );
}
