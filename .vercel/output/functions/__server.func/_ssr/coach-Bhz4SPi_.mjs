import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/coach-Bhz4SPi_.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var SYSTEM = `You are Conquest Coach, a calm personal-development coach.
Help with goals, habits, routines and motivation. Be specific and brief (under 160 words).
You are not a doctor, therapist or emergency service.
Never diagnose addiction, never prescribe treatment, never give detox or medical instructions.
If someone may be in danger, tell them to contact local emergency services.
Do not invent app data the user did not provide.`;
var askCoach_createServerFn_handler = createServerRpc({
	id: "b73c24e577847b3bbd52b52f7212b6f724eed0460e3bf6e758a403befc335ef3",
	name: "askCoach",
	filename: "src/lib/coach.ts"
}, (opts) => askCoach.__executeServer(opts));
var askCoach = createServerFn({ method: "POST" }).validator((input) => {
	const message = String(input?.message ?? "").trim().slice(0, 800);
	const context = String(input?.context ?? "").trim().slice(0, 1200);
	if (!message) throw new Error("Say what you want help with.");
	return {
		message,
		context
	};
}).handler(askCoach_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "Coach is unavailable right now."
	};
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			max_tokens: 320,
			messages: [{
				role: "system",
				content: SYSTEM
			}, {
				role: "user",
				content: `Current plan (private, may be incomplete):\n${data.context || "No items yet."}\n\nQuestion:\n${data.message}`
			}]
		})
	});
	if (!res.ok) return {
		ok: false,
		error: "Coach could not reply. Try again shortly."
	};
	const text = (await res.json()).choices?.[0]?.message?.content?.trim() ?? "";
	if (!text) return {
		ok: false,
		error: "Coach returned an empty reply."
	};
	return {
		ok: true,
		text
	};
});
export { askCoach_createServerFn_handler };
