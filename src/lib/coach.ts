import { createServerFn } from "@tanstack/react-start";

const SYSTEM = `You are Conquest Coach, a calm personal-development coach.
Help with goals, habits, routines and motivation. Be specific and brief (under 160 words).
You are not a doctor, therapist or emergency service.
Never diagnose addiction, never prescribe treatment, never give detox or medical instructions.
If someone may be in danger, tell them to contact local emergency services.
Do not invent app data the user did not provide.`;

export const askCoach = createServerFn({ method: "POST" })
  .validator((input: { message: string; context: string }) => {
    const message = String(input?.message ?? "").trim().slice(0, 800);
    const context = String(input?.context ?? "").trim().slice(0, 1200);
    if (!message) throw new Error("Say what you want help with.");
    return { message, context };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "Coach is unavailable right now." };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 320,
        messages: [
          { role: "system", content: SYSTEM },
          {
            role: "user",
            content: `Current plan (private, may be incomplete):\n${data.context || "No items yet."}\n\nQuestion:\n${data.message}`,
          },
        ],
      }),
    });
    if (!res.ok) return { ok: false as const, error: "Coach could not reply. Try again shortly." };
    const body = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = body.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, error: "Coach returned an empty reply." };
    return { ok: true as const, text };
  });
