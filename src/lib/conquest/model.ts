import { supabase } from "@/lib/supabase";

export type Kind = "Goal" | "Task" | "Habit";

export type Item = {
  id: string;
  kind: Kind;
  title: string;
  target: number;
  logs: Record<string, number>;
  archived: boolean;
};

export type Note = { id: string; at: number; text: string };
export type Craving = { id: string; at: number; urge: number };
export type ChatTurn = { role: "user" | "coach"; text: string; at: number };

export type State = {
  name: string;
  started: boolean;
  items: Item[];
  notes: Note[];
  cravings: Craving[];
  since: number | null;
  messages: ChatTurn[];
};

export const EMPTY: State = {
  name: "",
  started: false,
  items: [],
  notes: [],
  cravings: [],
  since: null,
  messages: [],
};

export const REWARDS: Record<Kind, [number, number]> = {
  Goal: [100, 50],
  Task: [20, 10],
  Habit: [15, 8],
};

export const KEY = "conquest.web.v1";

export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const periodOf = (item: Item) => (item.kind === "Habit" ? dayKey() : "total");

export const amountOf = (item: Item) => item.logs[periodOf(item)] || 0;

export const doneToday = (item: Item) => amountOf(item) >= item.target;

export function totals(items: Item[]) {
  let xp = 0;
  let coins = 0;
  for (const item of items) {
    for (const n of Object.values(item.logs)) {
      if (n >= item.target) {
        xp += REWARDS[item.kind][0];
        coins += REWARDS[item.kind][1];
      }
    }
  }
  return { xp, coins, level: Math.floor(xp / 200) + 1 };
}

export function completionDays(items: Item[]) {
  const days = new Set<string>();
  for (const item of items) {
    for (const [k, n] of Object.entries(item.logs)) {
      if (n < item.target) continue;
      if (k === "total") continue;
      days.add(k);
    }
  }
  // Goals/tasks completed at all count toward "today" only via habit logs.
  // Also count a non-habit completion as today if it is complete.
  const today = dayKey();
  if (items.some((i) => i.kind !== "Habit" && !i.archived && (i.logs.total || 0) >= i.target)) {
    days.add(today);
  }
  return days;
}

export function streakCount(items: Item[]) {
  const days = completionDays(items);
  let n = 0;
  const cursor = new Date();
  // If nothing today yet, start from yesterday so an active streak still shows.
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  for (; ;) {
    const key = dayKey(cursor);
    if (!days.has(key)) break;
    n += 1;
    cursor.setDate(cursor.getDate() - 1);
    if (n > 400) break;
  }
  return n;
}

function normalizeState(parsed: Partial<State> | null | undefined): State {
  if (!parsed || !Array.isArray(parsed.items)) return EMPTY;
  return { ...EMPTY, ...parsed, messages: parsed.messages ?? [] };
}

  function loadLocalState(): State {
    if (typeof localStorage === "undefined") return EMPTY;
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return EMPTY;
      return normalizeState(JSON.parse(raw) as Partial<State>);
    } catch {
      return EMPTY;
    }
  }

    function saveLocalState(state: State) {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(KEY, JSON.stringify(state));
    }

    export function clearLocalState() {
      if (typeof localStorage === "undefined") return;
      localStorage.removeItem(KEY);
    }

    type ProfileRow = {
      user_id: string;
      name: string;
      started: boolean;
      since: number | null;
    };

    type GoalRow = {
      id: string;
      user_id: string;
      kind: "Goal" | "Task";
      title: string;
      target: number;
      logs: Record<string, number>;
      archived: boolean;
    };

    type HabitRow = {
      id: string;
      user_id: string;
      title: string;
      target: number;
      logs: Record<string, number>;
      archived: boolean;
    };

    type NoteRow = {
      id: string;
      user_id: string;
      at: number;
      text: string;
    };

    type RecoveryEventRow = {
      id: string;
      user_id: string;
      event_type: string;
      at: number;
      urge: number | null;
    };

    export async function ensureProfile(
      userId: string,
      defaultName = "",
    ): Promise<ProfileRow | null> {
      if (!supabase) return null;

      const { data: existing, error: selectError } = await supabase
        .from("profiles")
        .select("user_id, name, started, since")
        .eq("user_id", userId)
        .maybeSingle<ProfileRow>();

      if (selectError) {
        throw new Error(`Failed to check profile: ${selectError.message}`);
      }
      if (existing) return existing;

      const initial: ProfileRow = {
        user_id: userId,
        name: defaultName,
        started: false,
        since: null,
      };
      const { data: inserted, error: insertError } = await supabase
        .from("profiles")
        .upsert(initial, { onConflict: "user_id" })
        .select("user_id, name, started, since")
        .single<ProfileRow>();

        if (insertError) {
          throw new Error(`Failed to create profile: ${insertError.message}`);
        }
        return inserted;
      }

        export async function loadState(
          userId?: string,
          defaultName?: string,
        ): Promise<State> {
          if (!supabase || !userId) {
            return supabase ? EMPTY : loadLocalState();
          }

          const profile = await ensureProfile(userId, defaultName);

          const [goalsRes, habitsRes, notesRes, recoveryRes] = await Promise.all([
            supabase
              .from("goals")
              .select("id, user_id, kind, title, target, logs, archived")
              .eq("user_id", userId)
              .order("created_at", { ascending: true }),
            supabase
              .from("habits")
              .select("id, user_id, title, target, logs, archived")
              .eq("user_id", userId)
              .order("created_at", { ascending: true }),
            supabase
              .from("notes")
              .select("id, user_id, at, text")
              .eq("user_id", userId)
              .order("at", { ascending: false }),
            supabase
              .from("recovery_events")
              .select("id, user_id, event_type, at, urge")
              .eq("user_id", userId)
              .order("at", { ascending: false }),
          ]);

  if (goalsRes.error) throw new Error(goalsRes.error.message);
      if (habitsRes.error) throw new Error(habitsRes.error.message);
      if (notesRes.error) throw new Error(notesRes.error.message);
      if (recoveryRes.error) throw new Error(recoveryRes.error.message);

        const goalItems: Item[] = ((goalsRes.data ?? []) as GoalRow[]).map((g) => ({
          id: g.id,
          kind: g.kind,
          title: g.title,
          target: g.target,
          logs: g.logs ?? {},
          archived: g.archived,
        }));

          const habitItems: Item[] = ((habitsRes.data ?? []) as HabitRow[]).map((h) => ({
            id: h.id,
            kind: "Habit",
            title: h.title,
            target: h.target,
            logs: h.logs ?? {},
            archived: h.archived,
          }));

          const notes: Note[] = ((notesRes.data ?? []) as NoteRow[]).map((n) => ({
            id: n.id,
            at: n.at,
            text: n.text,
          }));

        const cravings: Craving[] = ((recoveryRes.data ?? []) as RecoveryEventRow[])
          .filter((e) => e.event_type === "craving")
          .map((e) => ({
            id: e.id,
            at: e.at,
            urge: e.urge ?? 3,
          }));

        const state: State = {
          ...EMPTY,
          name: profile?.name ?? "",
          started: profile?.started ?? false,
          since: profile?.since ?? null,
          items: [...goalItems, ...habitItems],
          notes,
          cravings,
        };

        saveLocalState(state);
        return state;
      }

      export async function saveState(state: State, userId?: string): Promise<void> {
        if (!supabase) {
          saveLocalState(state);
          return;
        }
        if (!userId) return;

        saveLocalState(state);

        const goalRows: GoalRow[] = state.items
          .filter((i) => i.kind !== "Habit")
          .map((i) => ({
            id: i.id,
            user_id: userId,
            kind: i.kind === "Task" ? "Task" : "Goal",
            title: i.title,
            target: i.target,
            logs: i.logs,
            archived: i.archived,
          }));

        const habitRows: HabitRow[] = state.items
          .filter((i) => i.kind === "Habit")
          .map((i) => ({
            id: i.id,
            user_id: userId,
            title: i.title,
            target: i.target,
            logs: i.logs,
            archived: i.archived,
          }));

        const noteRows: NoteRow[] = state.notes.map((n) => ({
          id: n.id,
          user_id: userId,
          at: n.at,
          text: n.text,
        }));

        const recoveryRows: RecoveryEventRow[] = state.cravings.map((c) => ({
          id: c.id,
          user_id: userId,
          event_type: "craving",
          at: c.at,
          urge: c.urge,
        }));

        const ops = [
          supabase.from("profiles").upsert(
            {
              user_id: userId,
              name: state.name,
              started: state.started,
              since: state.since,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id" },
          ),
          goalRows.length
            ? supabase.from("goals").upsert(goalRows, { onConflict: "id" })
            : Promise.resolve({ error: null }),
          habitRows.length
            ? supabase.from("habits").upsert(habitRows, { onConflict: "id" })
            : Promise.resolve({ error: null }),
          noteRows.length
            ? supabase.from("notes").upsert(noteRows, { onConflict: "id" })
            : Promise.resolve({ error: null }),
          recoveryRows.length
            ? supabase
              .from("recovery_events")
              .upsert(recoveryRows, { onConflict: "id" })
            : Promise.resolve({ error: null }),
        ];

        const results = await Promise.all(ops);
        for (const res of results) {
          if (res.error) {
            console.warn("[conquest] Failed to save state to Supabase:", res.error.message);
          }
        }
      }
