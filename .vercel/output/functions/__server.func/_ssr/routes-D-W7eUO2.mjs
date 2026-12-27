import { r as __toESM } from "../_runtime.mjs";
import { d as require_jsx_runtime, f as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Flame, i as Plus, n as Sparkles, o as Compass, r as Shield, s as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-D-W7eUO2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var rawUrl = "https://hbmnzaxprpwesqjmlrie.supabase.co";
var rawAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhibW56YXhwcnB3ZXNxam1scmllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzODExMTgsImV4cCI6MjExMzk1NzExOH0.eQhSNubG4KfAxjAIcpOFmCo31bqn5loi0-hfNSSMXCA";
var supabaseUrl = rawUrl.trim();
var supabaseAnonKey = rawAnonKey.trim();
/**
* Shared Supabase client (browser-safe anon key only; never use the service-role key here).
* `null` when env vars are not configured yet so the app can still run with localStorage.
*/
var supabase = Boolean(supabaseAnonKey) ? createClient(supabaseUrl, supabaseAnonKey) : null;
function AuthScreen({ initialMode = "signIn", onOpenSos, onPasswordUpdated }) {
	const [mode, setMode] = (0, import_react.useState)(initialMode);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	function switchMode(next) {
		setMode(next);
		setError("");
		setNotice("");
	}
	async function handleSignIn(e) {
		e.preventDefault();
		if (!supabase) return;
		setError("");
		setNotice("");
		const cleanEmail = email.trim();
		if (!cleanEmail || !password) {
			setError("Enter your email and password.");
			return;
		}
		setBusy(true);
		try {
			const { error: signInError } = await supabase.auth.signInWithPassword({
				email: cleanEmail,
				password
			});
			if (signInError) setError(signInError.message);
		} catch {
			setError("Could not sign in. Try again.");
		} finally {
			setBusy(false);
		}
	}
	async function handleSignUp(e) {
		e.preventDefault();
		if (!supabase) return;
		setError("");
		setNotice("");
		const cleanEmail = email.trim();
		if (!cleanEmail || password.length < 6) {
			setError("Enter a valid email and a password of at least 6 characters.");
			return;
		}
		setBusy(true);
		try {
			const { data, error: signUpError } = await supabase.auth.signUp({
				email: cleanEmail,
				password,
				options: {
					emailRedirectTo: typeof window !== "undefined" ? window.location.origin : void 0,
					data: { display_name: name.trim() }
				}
			});
			if (signUpError) {
				setError(signUpError.message);
				return;
			}
			if (!data.session) {
				setPassword("");
				setMode("confirm");
			}
		} catch {
			setError("Could not create account. Try again.");
		} finally {
			setBusy(false);
		}
	}
	async function handleResend() {
		if (!supabase) return;
		const cleanEmail = email.trim();
		if (!cleanEmail) return;
		setError("");
		setNotice("");
		setBusy(true);
		try {
			const { error: resendError } = await supabase.auth.resend({
				type: "signup",
				email: cleanEmail,
				options: { emailRedirectTo: typeof window !== "undefined" ? window.location.origin : void 0 }
			});
			if (resendError) setError(resendError.message);
			else setNotice("Confirmation email sent again.");
		} catch {
			setError("Could not resend confirmation email.");
		} finally {
			setBusy(false);
		}
	}
	async function handleReset(e) {
		e.preventDefault();
		if (!supabase) return;
		setError("");
		setNotice("");
		const cleanEmail = email.trim();
		if (!cleanEmail) {
			setError("Enter your account email.");
			return;
		}
		setBusy(true);
		try {
			const { error: resetError } = await supabase.auth.resetPasswordForEmail(cleanEmail, { redirectTo: typeof window !== "undefined" ? window.location.origin : void 0 });
			if (resetError) setError(resetError.message);
			else setNotice("Password reset link sent. Check your email.");
		} catch {
			setError("Could not send password reset email.");
		} finally {
			setBusy(false);
		}
	}
	async function handleUpdatePassword(e) {
		e.preventDefault();
		if (!supabase) return;
		setError("");
		setNotice("");
		if (password.length < 6) {
			setError("Password must be at least 6 characters.");
			return;
		}
		setBusy(true);
		try {
			const { error: updateError } = await supabase.auth.updateUser({ password });
			if (updateError) {
				setError(updateError.message);
				return;
			}
			setPassword("");
			onPasswordUpdated?.();
		} catch {
			setError("Could not update password.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl bg-plum p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold tracking-widest text-amber",
					children: "CONQUEST"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-4xl leading-tight text-white",
					children: mode === "signUp" ? "Create your account." : mode === "confirm" ? "Confirm your email." : mode === "reset" ? "Reset password." : mode === "updatePassword" ? "Choose a new password." : "Sign in to Conquest."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-mist",
					children: mode === "confirm" ? `We sent a confirmation link to ${email.trim()}. Open it to activate your account before continuing.` : mode === "reset" ? "Enter your email and we will send a password reset link." : mode === "updatePassword" ? "Enter a new password for your account." : "Your goals, habits, notes, and recovery check-ins are private to your account."
				})
			]
		}),
		error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-2xl border border-line bg-card p-3 text-sm font-semibold text-plum",
			children: error
		}),
		notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-2xl bg-pale p-3 text-sm font-semibold text-plum",
			children: notice
		}),
		mode === "confirm" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: busy,
				onClick: () => void handleResend(),
				className: "min-h-12 rounded-2xl bg-orange font-bold text-plum disabled:opacity-60",
				children: busy ? "Sending..." : "Resend confirmation email"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => switchMode("signIn"),
				className: "min-h-12 rounded-2xl bg-pale font-semibold text-plum",
				children: "Back to sign in"
			})]
		}),
		mode === "signIn" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (e) => void handleSignIn(e),
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block rounded-2xl border border-line bg-card p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold tracking-wide text-purple",
						children: "EMAIL"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						autoComplete: "email",
						className: "mt-1 w-full bg-transparent text-base text-ink outline-none",
						value: email,
						onChange: (e) => setEmail(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block rounded-2xl border border-line bg-card p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold tracking-wide text-purple",
						children: "PASSWORD"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						autoComplete: "current-password",
						className: "mt-1 w-full bg-transparent text-base text-ink outline-none",
						value: password,
						onChange: (e) => setPassword(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: busy,
					className: "min-h-12 rounded-2xl bg-orange font-bold text-plum disabled:opacity-60",
					children: busy ? "Signing in..." : "Sign in"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => switchMode("signUp"),
						className: "font-semibold text-purple",
						children: "Create account"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => switchMode("reset"),
						className: "font-semibold text-muted",
						children: "Forgot password?"
					})]
				})
			]
		}),
		mode === "signUp" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (e) => void handleSignUp(e),
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block rounded-2xl border border-line bg-card p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold tracking-wide text-purple",
						children: "YOUR NAME · OPTIONAL"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						autoComplete: "name",
						maxLength: 40,
						className: "mt-1 w-full bg-transparent text-base text-ink outline-none",
						value: name,
						onChange: (e) => setName(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block rounded-2xl border border-line bg-card p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold tracking-wide text-purple",
						children: "EMAIL"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						autoComplete: "email",
						className: "mt-1 w-full bg-transparent text-base text-ink outline-none",
						value: email,
						onChange: (e) => setEmail(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block rounded-2xl border border-line bg-card p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold tracking-wide text-purple",
						children: "PASSWORD (MIN 6 CHARS)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						autoComplete: "new-password",
						className: "mt-1 w-full bg-transparent text-base text-ink outline-none",
						value: password,
						onChange: (e) => setPassword(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: busy,
					className: "min-h-12 rounded-2xl bg-orange font-bold text-plum disabled:opacity-60",
					children: busy ? "Creating account..." : "Create account"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => switchMode("signIn"),
					className: "min-h-12 rounded-2xl bg-pale font-semibold text-plum",
					children: "Already have an account? Sign in"
				})
			]
		}),
		mode === "reset" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (e) => void handleReset(e),
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block rounded-2xl border border-line bg-card p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold tracking-wide text-purple",
						children: "EMAIL"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						autoComplete: "email",
						className: "mt-1 w-full bg-transparent text-base text-ink outline-none",
						value: email,
						onChange: (e) => setEmail(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: busy,
					className: "min-h-12 rounded-2xl bg-orange font-bold text-plum disabled:opacity-60",
					children: busy ? "Sending link..." : "Send reset link"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => switchMode("signIn"),
					className: "min-h-12 rounded-2xl bg-pale font-semibold text-plum",
					children: "Back to sign in"
				})
			]
		}),
		mode === "updatePassword" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (e) => void handleUpdatePassword(e),
			className: "flex flex-col gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block rounded-2xl border border-line bg-card p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-bold tracking-wide text-purple",
					children: "NEW PASSWORD (MIN 6 CHARS)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "password",
					autoComplete: "new-password",
					className: "mt-1 w-full bg-transparent text-base text-ink outline-none",
					value: password,
					onChange: (e) => setPassword(e.target.value)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: busy,
				className: "min-h-12 rounded-2xl bg-orange font-bold text-plum disabled:opacity-60",
				children: busy ? "Saving..." : "Save new password"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "min-h-12 rounded-2xl bg-pale font-semibold text-plum",
			onClick: onOpenSos,
			children: "Open SOS without setup"
		})
	] });
}
function Sos({ onClose }) {
	const [mode, setMode] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "self-start rounded-xl bg-pale px-4 py-3 text-sm font-semibold text-plum",
				onClick: onClose,
				children: "Close SOS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-bold tracking-widest text-purple",
				children: "SOS · FREE SUPPORT"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl leading-none text-ink",
				children: mode === "breathe" ? "Gentle breathing" : mode === "ripple" ? "Ripple Pond" : mode === "pebble" ? "Pebble Garden" : "Take a moment"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-muted",
				children: "If there is immediate danger, contact local emergency services. SOS is not emergency care or medical treatment."
			}),
			!mode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiet, {
						label: "Gentle breathing",
						onClick: () => setMode("breathe")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiet, {
						label: "Ripple Pond",
						onClick: () => setMode("ripple")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiet, {
						label: "Pebble Garden",
						onClick: () => setMode("pebble")
					})
				]
			}),
			mode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "flex items-center gap-2 self-start text-sm font-semibold text-purple",
				onClick: () => setMode(null),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 16 }), " Back to activities"]
			}),
			mode === "breathe" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breath, {}),
			mode === "ripple" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ripple, {}),
			mode === "pebble" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pebbles, {})
		]
	});
}
function Quiet({ label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: "min-h-12 rounded-2xl bg-pale px-4 py-3 text-left text-sm font-semibold text-plum",
		children: label
	});
}
function Breath() {
	const [phase, setPhase] = (0, import_react.useState)("in");
	(0, import_react.useEffect)(() => {
		const t = setInterval(() => setPhase((p) => p === "in" ? "out" : "in"), 4e3);
		return () => clearInterval(t);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-4 rounded-3xl bg-plum px-6 py-8 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid size-40 place-items-center rounded-full bg-purple text-mist transition-transform duration-[4000ms] ease-in-out",
				style: { transform: phase === "in" ? "scale(1)" : "scale(0.62)" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-semibold",
					children: phase === "in" ? "In" : "Out"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-2xl text-white",
				children: phase === "in" ? "Breathe in gently" : "Breathe out gently"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-mist",
				children: "Go at your own pace. No breath holds."
			})
		]
	});
}
function Ripple() {
	const frameRef = (0, import_react.useRef)(0);
	const ref = (0, import_react.useRef)(null);
	const rings = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let frame = 0;
		let id = 0;
		const draw = () => {
			frame += 1;
			frameRef.current = frame;
			const w = canvas.width;
			const h = canvas.height;
			ctx.fillStyle = "#240046";
			ctx.fillRect(0, 0, w, h);
			rings.current = rings.current.filter((r) => frame - r.t < 90);
			for (const r of rings.current) {
				const age = frame - r.t;
				ctx.beginPath();
				ctx.arc(r.x, r.y, 8 + age * 2.2, 0, Math.PI * 2);
				ctx.strokeStyle = `rgba(255, 158, 0, ${Math.max(0, 1 - age / 90)})`;
				ctx.lineWidth = 2;
				ctx.stroke();
			}
			id = requestAnimationFrame(draw);
		};
		id = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-3xl bg-plum",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 pt-4 text-sm text-mist",
			children: "Tap the water. There is no score."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref,
			width: 640,
			height: 420,
			className: "h-72 w-full touch-none",
			onPointerDown: (e) => {
				const rect = e.currentTarget.getBoundingClientRect();
				rings.current.push({
					x: (e.clientX - rect.left) / rect.width * 640,
					y: (e.clientY - rect.top) / rect.height * 420,
					t: frameRef.current
				});
			}
		})]
	});
}
function Pebbles() {
	const [stones, setStones] = (0, import_react.useState)([]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-plum p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-mist",
			children: "Tap to place a pebble. Tap a pebble to lift it. No score, no timer."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative h-72 w-full overflow-hidden rounded-2xl bg-purple",
			onClick: (e) => {
				const rect = e.currentTarget.getBoundingClientRect();
				const x = e.clientX - rect.left;
				const y = e.clientY - rect.top;
				const hit = stones.find((s) => Math.hypot(s.x - x, s.y - y) < 18);
				if (hit) setStones((prev) => prev.filter((s) => s.id !== hit.id));
				else setStones((prev) => [...prev, {
					x,
					y,
					id: Date.now()
				}]);
			},
			children: stones.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute size-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber shadow-md",
				style: {
					left: s.x,
					top: s.y
				}
			}, s.id))
		})]
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var askCoach = createServerFn({ method: "POST" }).validator((input) => {
	const message = String(input?.message ?? "").trim().slice(0, 800);
	const context = String(input?.context ?? "").trim().slice(0, 1200);
	if (!message) throw new Error("Say what you want help with.");
	return {
		message,
		context
	};
}).handler(createSsrRpc("b73c24e577847b3bbd52b52f7212b6f724eed0460e3bf6e758a403befc335ef3"));
var EMPTY = {
	name: "",
	started: false,
	items: [],
	notes: [],
	cravings: [],
	since: null,
	messages: []
};
var REWARDS = {
	Goal: [100, 50],
	Task: [20, 10],
	Habit: [15, 8]
};
var KEY = "conquest.web.v1";
var uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
var dayKey = (d = /* @__PURE__ */ new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
var periodOf = (item) => item.kind === "Habit" ? dayKey() : "total";
var amountOf = (item) => item.logs[periodOf(item)] || 0;
var doneToday = (item) => amountOf(item) >= item.target;
function totals(items) {
	let xp = 0;
	let coins = 0;
	for (const item of items) for (const n of Object.values(item.logs)) if (n >= item.target) {
		xp += REWARDS[item.kind][0];
		coins += REWARDS[item.kind][1];
	}
	return {
		xp,
		coins,
		level: Math.floor(xp / 200) + 1
	};
}
function completionDays(items) {
	const days = /* @__PURE__ */ new Set();
	for (const item of items) for (const [k, n] of Object.entries(item.logs)) {
		if (n < item.target) continue;
		if (k === "total") continue;
		days.add(k);
	}
	const today = dayKey();
	if (items.some((i) => i.kind !== "Habit" && !i.archived && (i.logs.total || 0) >= i.target)) days.add(today);
	return days;
}
function streakCount(items) {
	const days = completionDays(items);
	let n = 0;
	const cursor = /* @__PURE__ */ new Date();
	if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
	for (;;) {
		const key = dayKey(cursor);
		if (!days.has(key)) break;
		n += 1;
		cursor.setDate(cursor.getDate() - 1);
		if (n > 400) break;
	}
	return n;
}
function normalizeState(parsed) {
	if (!parsed || !Array.isArray(parsed.items)) return EMPTY;
	return {
		...EMPTY,
		...parsed,
		messages: parsed.messages ?? []
	};
}
function loadLocalState() {
	if (typeof localStorage === "undefined") return EMPTY;
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return EMPTY;
		return normalizeState(JSON.parse(raw));
	} catch {
		return EMPTY;
	}
}
function saveLocalState(state) {
	if (typeof localStorage === "undefined") return;
	localStorage.setItem(KEY, JSON.stringify(state));
}
function clearLocalState() {
	if (typeof localStorage === "undefined") return;
	localStorage.removeItem(KEY);
}
async function ensureProfile(userId, defaultName = "") {
	if (!supabase) return null;
	const { data: existing, error: selectError } = await supabase.from("profiles").select("user_id, name, started, since").eq("user_id", userId).maybeSingle();
	if (selectError) throw new Error(`Failed to check profile: ${selectError.message}`);
	if (existing) return existing;
	const initial = {
		user_id: userId,
		name: defaultName,
		started: false,
		since: null
	};
	const { data: inserted, error: insertError } = await supabase.from("profiles").upsert(initial, { onConflict: "user_id" }).select("user_id, name, started, since").single();
	if (insertError) throw new Error(`Failed to create profile: ${insertError.message}`);
	return inserted;
}
async function loadState(userId, defaultName) {
	if (!supabase || !userId) return supabase ? EMPTY : loadLocalState();
	const profile = await ensureProfile(userId, defaultName);
	const [goalsRes, habitsRes, notesRes, recoveryRes] = await Promise.all([
		supabase.from("goals").select("id, user_id, kind, title, target, logs, archived").eq("user_id", userId).order("created_at", { ascending: true }),
		supabase.from("habits").select("id, user_id, title, target, logs, archived").eq("user_id", userId).order("created_at", { ascending: true }),
		supabase.from("notes").select("id, user_id, at, text").eq("user_id", userId).order("at", { ascending: false }),
		supabase.from("recovery_events").select("id, user_id, event_type, at, urge").eq("user_id", userId).order("at", { ascending: false })
	]);
	if (goalsRes.error) throw new Error(goalsRes.error.message);
	if (habitsRes.error) throw new Error(habitsRes.error.message);
	if (notesRes.error) throw new Error(notesRes.error.message);
	if (recoveryRes.error) throw new Error(recoveryRes.error.message);
	const goalItems = (goalsRes.data ?? []).map((g) => ({
		id: g.id,
		kind: g.kind,
		title: g.title,
		target: g.target,
		logs: g.logs ?? {},
		archived: g.archived
	}));
	const habitItems = (habitsRes.data ?? []).map((h) => ({
		id: h.id,
		kind: "Habit",
		title: h.title,
		target: h.target,
		logs: h.logs ?? {},
		archived: h.archived
	}));
	const notes = (notesRes.data ?? []).map((n) => ({
		id: n.id,
		at: n.at,
		text: n.text
	}));
	const cravings = (recoveryRes.data ?? []).filter((e) => e.event_type === "craving").map((e) => ({
		id: e.id,
		at: e.at,
		urge: e.urge ?? 3
	}));
	const state = {
		...EMPTY,
		name: profile?.name ?? "",
		started: profile?.started ?? false,
		since: profile?.since ?? null,
		items: [...goalItems, ...habitItems],
		notes,
		cravings
	};
	saveLocalState(state);
	return state;
}
async function saveState(state, userId) {
	if (!supabase) {
		saveLocalState(state);
		return;
	}
	if (!userId) return;
	saveLocalState(state);
	const goalRows = state.items.filter((i) => i.kind !== "Habit").map((i) => ({
		id: i.id,
		user_id: userId,
		kind: i.kind === "Task" ? "Task" : "Goal",
		title: i.title,
		target: i.target,
		logs: i.logs,
		archived: i.archived
	}));
	const habitRows = state.items.filter((i) => i.kind === "Habit").map((i) => ({
		id: i.id,
		user_id: userId,
		title: i.title,
		target: i.target,
		logs: i.logs,
		archived: i.archived
	}));
	const noteRows = state.notes.map((n) => ({
		id: n.id,
		user_id: userId,
		at: n.at,
		text: n.text
	}));
	const recoveryRows = state.cravings.map((c) => ({
		id: c.id,
		user_id: userId,
		event_type: "craving",
		at: c.at,
		urge: c.urge
	}));
	const ops = [
		supabase.from("profiles").upsert({
			user_id: userId,
			name: state.name,
			started: state.started,
			since: state.since,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}, { onConflict: "user_id" }),
		goalRows.length ? supabase.from("goals").upsert(goalRows, { onConflict: "id" }) : Promise.resolve({ error: null }),
		habitRows.length ? supabase.from("habits").upsert(habitRows, { onConflict: "id" }) : Promise.resolve({ error: null }),
		noteRows.length ? supabase.from("notes").upsert(noteRows, { onConflict: "id" }) : Promise.resolve({ error: null }),
		recoveryRows.length ? supabase.from("recovery_events").upsert(recoveryRows, { onConflict: "id" }) : Promise.resolve({ error: null })
	];
	const results = await Promise.all(ops);
	for (const res of results) if (res.error) console.warn("[conquest] Failed to save state to Supabase:", res.error.message);
}
var FREE_INCLUDES = [
	"Goals, tasks, and daily habits",
	"Recovery timer, craving logs, and SOS",
	"Notebook, streaks, XP, and coins",
	"Conquest Coach with a daily cap",
	"Local trusted-contact list"
];
var PRO_INCLUDES = [
	"Unlimited coach conversations",
	"Advanced analytics and exports",
	"Routines, rest days, and milestones",
	"Accountability reports when accounts are connected",
	"Premium themes"
];
var PLANS = [{
	id: "monthly",
	name: "Pro monthly",
	price: "$7.99",
	period: "per month",
	note: "Cancel any time. Billing is not charged in this build."
}, {
	id: "annual",
	name: "Pro annual",
	price: "$59.99",
	period: "per year",
	note: "About $5 a month. Best value once store billing is connected."
}];
function ConquestApp() {
	const [session, setSession] = (0, import_react.useState)(null);
	const [authReady, setAuthReady] = (0, import_react.useState)(!supabase);
	const [recoveryMode, setRecoveryMode] = (0, import_react.useState)(false);
	const [data, setData] = (0, import_react.useState)(EMPTY);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [loadError, setLoadError] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [tab, setTab] = (0, import_react.useState)("Home");
	const [screen, setScreen] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("Goal");
	const [title, setTitle] = (0, import_react.useState)("");
	const [target, setTarget] = (0, import_react.useState)("1");
	const [selected, setSelected] = (0, import_react.useState)("");
	const [value, setValue] = (0, import_react.useState)("");
	const [entry, setEntry] = (0, import_react.useState)("");
	const [urge, setUrge] = (0, import_react.useState)(3);
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	const [draft, setDraft] = (0, import_react.useState)("");
	const [coachBusy, setCoachBusy] = (0, import_react.useState)(false);
	const [coachError, setCoachError] = (0, import_react.useState)("");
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
	(0, import_react.useEffect)(() => {
		if (!supabase) return;
		let mounted = true;
		supabase.auth.getSession().then(({ data: sessionData }) => {
			if (!mounted) return;
			setSession(sessionData.session);
			setAuthReady(true);
		});
		const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
			if (!mounted) return;
			if (event === "PASSWORD_RECOVERY") setRecoveryMode(true);
			else if (event === "SIGNED_OUT" || !nextSession) {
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
	const confirmedUserId = session && session.user.email_confirmed_at ? session.user.id : void 0;
	(0, import_react.useEffect)(() => {
		if (!authReady) return;
		let cancelled = false;
		if (supabase && !confirmedUserId) {
			clearInMemoryState();
			setReady(true);
			return;
		}
		setReady(false);
		setLoadError("");
		const displayName = typeof session?.user.user_metadata?.display_name === "string" ? session.user.user_metadata.display_name : "";
		loadState(confirmedUserId, displayName).then((loaded) => {
			if (cancelled) return;
			setData(loaded);
			setReady(true);
		}).catch((err) => {
			if (cancelled) return;
			setLoadError(err instanceof Error ? err.message : "Could not load your account data.");
			setData(EMPTY);
			setReady(true);
		});
		return () => {
			cancelled = true;
		};
	}, [authReady, confirmedUserId]);
	function update(fn) {
		setData((prev) => {
			const next = fn(prev);
			saveState(next, confirmedUserId);
			return next;
		});
	}
	async function handleSignOut() {
		setRecoveryMode(false);
		setSession(null);
		clearInMemoryState();
		if (supabase) await supabase.auth.signOut();
	}
	(0, import_react.useEffect)(() => {
		if (tab !== "Recovery" || !data.since || screen) return;
		const t = setInterval(() => setNow(Date.now()), 1e3);
		return () => clearInterval(t);
	}, [
		tab,
		data.since,
		screen
	]);
	const { xp, coins, level } = (0, import_react.useMemo)(() => totals(data.items), [data.items]);
	const streak = (0, import_react.useMemo)(() => streakCount(data.items), [data.items]);
	const active = data.items.filter((i) => !i.archived);
	const item = data.items.find((i) => i.id === selected);
	const today = active.filter((i) => i.kind === "Habit" || i.kind === "Task" && amountOf(i) < i.target);
	function create() {
		const n = Number(target);
		if (!title.trim() || !Number.isFinite(n) || n <= 0) return;
		update((d) => ({
			...d,
			items: [...d.items, {
				id: uid(),
				kind,
				title: title.trim(),
				target: n,
				logs: {},
				archived: false
			}]
		}));
		setTitle("");
		setTarget("1");
		setTab("Goals");
		setScreen("");
	}
	function log(it, n) {
		if (!Number.isFinite(n) || n < 0) return;
		const key = periodOf(it);
		update((d) => ({
			...d,
			items: d.items.map((i) => {
				if (i.id !== it.id || i.archived) return i;
				if ((i.logs[key] || 0) >= i.target) return i;
				return {
					...i,
					logs: {
						...i.logs,
						[key]: Math.min(i.target, n)
					}
				};
			})
		}));
	}
	async function sendCoach() {
		const message = draft.trim();
		if (!message || coachBusy) return;
		setCoachBusy(true);
		setCoachError("");
		const context = active.slice(0, 12).map((i) => `${i.kind}: ${i.title} (${amountOf(i)}/${i.target})`).join("\n");
		update((d) => ({
			...d,
			messages: [...d.messages, {
				role: "user",
				text: message,
				at: Date.now()
			}]
		}));
		setDraft("");
		try {
			const res = await askCoach({ data: {
				message,
				context
			} });
			if (!res.ok) setCoachError(res.error);
			else update((d) => ({
				...d,
				messages: [...d.messages, {
					role: "coach",
					text: res.text,
					at: Date.now()
				}]
			}));
		} catch {
			setCoachError("Coach could not reply. Try again shortly.");
		} finally {
			setCoachBusy(false);
		}
	}
	if (!authReady || !ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs font-bold tracking-widest text-purple",
		children: "CONQUEST"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-4xl text-ink",
		children: "Opening your workspace…"
	})] });
	let body = null;
	const needsAuth = Boolean(supabase && (!confirmedUserId || recoveryMode));
	if (screen === "sos") body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sos, { onClose: () => setScreen("") });
	else if (needsAuth) body = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthScreen, {
		initialMode: recoveryMode ? "updatePassword" : "signIn",
		onOpenSos: () => setScreen("sos"),
		onPasswordUpdated: () => setRecoveryMode(false)
	});
	else if (loadError) body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-plum p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-bold tracking-widest text-amber",
				children: "CONQUEST"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl leading-tight text-white",
				children: "Could not load your data."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm leading-relaxed text-mist",
				children: loadError
			})
		]
	}), session && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: "min-h-12 rounded-2xl bg-pale font-semibold text-plum",
		onClick: () => void handleSignOut(),
		children: "Sign out"
	})] });
	else if (!data.started) body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl bg-plum p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold tracking-widest text-amber",
					children: "CONQUEST"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-3 font-display text-4xl leading-tight text-white",
					children: [
						"Conquer the day.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Reclaim your direction."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-mist",
					children: "Work toward goals, build habits and take recovery at your own pace. This copy stays on this device."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "block rounded-2xl border border-line bg-card p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-bold tracking-wide text-purple",
				children: "YOUR NAME · OPTIONAL"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "mt-1 w-full bg-transparent text-base text-ink outline-none",
				maxLength: 40,
				value: name,
				onChange: (e) => setName(e.target.value)
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primary, {
			label: "Start privately",
			onClick: () => update((d) => ({
				...d,
				started: true,
				name: name.trim()
			}))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "min-h-12 rounded-2xl bg-pale font-semibold text-plum",
			onClick: () => setScreen("sos"),
			children: "Open SOS without setup"
		}),
		session && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "min-h-12 rounded-2xl border border-line bg-card font-semibold text-muted",
			onClick: () => void handleSignOut(),
			children: [
				"Sign out (",
				session.user.email,
				")"
			]
		})
	] });
	else if (screen === "new") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onClick: () => setScreen("") }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "PERSONAL PLANNING" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
			className: "font-display text-4xl text-ink",
			children: ["New ", kind.toLowerCase()]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-3 gap-2",
			children: Object.keys(REWARDS).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setKind(k),
				className: `min-h-11 rounded-xl text-sm font-semibold ${k === kind ? "bg-orange text-plum" : "bg-pale text-plum"}`,
				children: k
			}, k))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Title",
			value: title,
			onChange: setTitle,
			maxLength: 100
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Target amount",
			value: target,
			onChange: setTarget,
			inputMode: "decimal"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primary, {
			label: "Save item",
			onClick: create
		})
	] });
	else if (screen === "item" && item) {
		const amt = amountOf(item);
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onClick: () => setScreen("") }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: item.kind.toUpperCase() }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-ink",
				children: item.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-plum p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-3xl text-white",
					children: [
						amt,
						" / ",
						item.target
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-mist",
					children: amt >= item.target ? "Complete" : "In progress"
				})]
			}),
			amt < item.target && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Total amount completed",
					value,
					onChange: setValue,
					inputMode: "decimal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primary, {
					label: "Save progress",
					onClick: () => log(item, Number(value))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-12 rounded-2xl bg-pale font-semibold text-plum",
					onClick: () => log(item, item.target),
					children: "Mark complete"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-12 rounded-2xl bg-pale font-semibold text-plum",
				onClick: () => {
					update((d) => ({
						...d,
						items: d.items.map((i) => i.id === item.id ? {
							...i,
							archived: true
						} : i)
					}));
					setScreen("");
				},
				children: "Archive item"
			})
		] });
	} else if (screen === "notebook") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onClick: () => setScreen("") }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "PRIVATE NOTEBOOK" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-ink",
			children: "Your reflections"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "These notes stay on this device and are not shared."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "block rounded-2xl border border-line bg-card p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-bold tracking-wide text-purple",
				children: "NEW REFLECTION"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				className: "mt-1 min-h-24 w-full resize-none bg-transparent text-base text-ink outline-none",
				maxLength: 1500,
				value: entry,
				onChange: (e) => setEntry(e.target.value)
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primary, {
			label: "Save reflection",
			onClick: () => {
				if (!entry.trim()) return;
				update((d) => ({
					...d,
					notes: [{
						id: uid(),
						at: Date.now(),
						text: entry.trim()
					}, ...d.notes]
				}));
				setEntry("");
			}
		}),
		data.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-2xl border border-line bg-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold text-purple",
				children: new Date(n.at).toLocaleDateString()
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm leading-relaxed text-ink",
				children: n.text
			})]
		}, n.id))
	] });
	else if (screen === "coach") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onClick: () => setScreen("") }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "CONQUEST COACH" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-ink",
			children: "Ask for a next step"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Coaching only. Not medical care. If you are in danger, contact local emergency services."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex max-h-80 flex-col gap-2 overflow-auto",
			children: [data.messages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl bg-pale p-4 text-sm text-plum",
				children: "Try: “Break my main goal into three actions I can finish today.”"
			}), data.messages.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `rounded-2xl p-3 text-sm leading-relaxed ${m.role === "user" ? "bg-pale text-plum" : "bg-plum text-mist"}`,
				children: m.text
			}, m.at + m.role))]
		}),
		coachError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-purple",
			children: coachError
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			className: "block rounded-2xl border border-line bg-card p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-bold tracking-wide text-purple",
				children: "MESSAGE"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				className: "mt-1 min-h-20 w-full resize-none bg-transparent text-base outline-none",
				maxLength: 800,
				value: draft,
				onChange: (e) => setDraft(e.target.value)
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primary, {
			label: coachBusy ? "Thinking…" : "Ask coach",
			onClick: () => void sendCoach()
		})
	] });
	else if (screen === "pro") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, { onClick: () => setScreen("") }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "CONQUEST PRO" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-ink",
			children: "Choose a plan"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Prices are the product proposal. This build does not charge a card or a store account."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-line bg-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: "Free · $0"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 list-disc pl-4 text-sm text-muted",
				children: FREE_INCLUDES.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
			})]
		}),
		PLANS.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl bg-plum p-5 text-white",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold tracking-widest text-amber",
					children: plan.name.toUpperCase()
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-3xl",
					children: [
						plan.price,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-base text-mist",
							children: plan.period
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 list-disc pl-4 text-sm text-mist",
					children: PRO_INCLUDES.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, line))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-mist",
					children: plan.note
				})
			]
		}, plan.id))
	] });
	else if (tab === "Home") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Eyebrow, { children: ["YOUR DAY · ", dayKey()] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-ink",
			children: data.name ? `Hello, ${data.name}.` : "Good to see you."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-3 gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 16 }),
					label: "XP",
					value: String(xp)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { size: 16 }),
					label: "Streak",
					value: `${streak}d`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { size: 16 }),
					label: "Level",
					value: String(level)
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "min-h-12 rounded-2xl bg-orange font-bold text-plum",
			onClick: () => setScreen("sos"),
			children: "Need SOS?"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-bold tracking-widest text-purple",
			children: "TODAY’S PLAN"
		}),
		today.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "Nothing due yet",
			detail: "Add one small action to start."
		}),
		today.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemRow, {
			item: i,
			onOpen: () => {
				setSelected(i.id);
				setValue(String(amountOf(i)));
				setScreen("item");
			}
		}, i.id)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "rounded-2xl border border-line bg-card p-4 text-left",
			onClick: () => setScreen("notebook"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: "Notebook"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Save a private reflection."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "rounded-2xl border border-line bg-card p-4 text-left",
			onClick: () => setScreen("coach"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: "Conquest Coach"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Ask Grok for the next concrete step."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-pale font-semibold text-plum",
			onClick: () => setScreen("new"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 }), " Quick add"]
		})
	] });
	else if (tab === "Goals") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "PERSONAL PLANNING" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-ink",
			children: "Goals"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Goals, one-time tasks and daily habits. Habit rewards refresh each day."
		}),
		active.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "No active items yet",
			detail: "Add a goal, task or habit."
		}),
		active.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ItemRow, {
			item: i,
			onOpen: () => {
				setSelected(i.id);
				setValue(String(amountOf(i)));
				setScreen("item");
			}
		}, i.id)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Primary, {
			label: "Add an item",
			onClick: () => setScreen("new")
		})
	] });
	else if (tab === "Recovery") {
		const elapsed = Math.max(0, Math.floor((now - (data.since || now)) / 1e3));
		const timer = `${Math.floor(elapsed / 86400)}d ${Math.floor(elapsed / 3600) % 24}h ${Math.floor(elapsed / 60) % 60}m ${elapsed % 60}s`;
		body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "RECOVERY" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl text-ink",
				children: "At your own pace"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Private tracking and support tools, not medical care."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-12 rounded-2xl bg-orange font-bold text-plum",
				onClick: () => setScreen("sos"),
				children: "Open SOS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-plum p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold tracking-widest text-amber",
						children: "PRIVATE CHECK-IN"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-3xl text-white",
						children: data.since ? timer : "Start when ready"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-mist",
						children: data.since ? "Time since you started" : "Elapsed-time tracker"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 min-h-12 w-full rounded-2xl bg-orange font-bold text-plum",
						onClick: () => {
							const at = Date.now();
							setNow(at);
							update((d) => ({
								...d,
								since: d.since ? null : at
							}));
						},
						children: data.since ? "End tracker" : "Start tracker"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-bold tracking-widest text-purple",
				children: "CRAVING INTENSITY · 1 MILD TO 5 STRONG"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-5 gap-2",
				children: [
					1,
					2,
					3,
					4,
					5
				].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setUrge(n),
					className: `min-h-12 rounded-xl font-bold ${n === urge ? "bg-orange text-plum" : "bg-pale text-plum"}`,
					children: n
				}, n))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-12 rounded-2xl bg-pale font-semibold text-plum",
				onClick: () => update((d) => ({
					...d,
					cravings: [{
						id: uid(),
						at: Date.now(),
						urge
					}, ...d.cravings]
				})),
				children: "Log check-in"
			}),
			data.cravings.slice(0, 8).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-line bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold",
					children: [
						"Intensity ",
						c.urge,
						" / 5"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: new Date(c.at).toLocaleString()
				})]
			}, c.id))
		] });
	} else if (tab === "Community") body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "ACCOUNTABILITY" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-ink",
			children: "Practice the promise"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Live friends, groups and shared streaks need accounts and a server. Until then, keep a private pledge you can see each day."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-3 rounded-2xl border border-line bg-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, {
				className: "shrink-0 text-purple",
				size: 20
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: "Today’s pledge"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					today.filter(doneToday).length,
					" of ",
					today.length || 0,
					" due items complete."
				]
			})] })]
		}),
		[
			"Friends",
			"Private groups",
			"Accountability partners"
		].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-2xl border border-line bg-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: t
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Planned for the connected release. Nothing is shared from this device."
			})]
		}, t))
	] });
	else body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eyebrow, { children: "PROGRESS" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl text-ink",
			children: "How far you’ve come"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl bg-plum p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-3xl text-white",
					children: [xp, " XP"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-mist",
					children: [
						coins,
						" coins · level ",
						level,
						" · ",
						streak,
						"-day streak"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-mist",
					children: "A completed habit pays once per day. Repeating the same log does not pay again."
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Active",
					value: String(active.length)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Notes",
					value: String(data.notes.length)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Check-ins",
					value: String(data.cravings.length)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Done today",
					value: String(today.filter(doneToday).length)
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "rounded-2xl border border-line bg-card p-4 text-left",
			onClick: () => setScreen("pro"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: "Conquest Pro"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "See what the premium layer is planned to add."
			})]
		}),
		session && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold tracking-wide text-purple",
					children: "ACCOUNT"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-sm text-muted",
					children: session.user.email
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void handleSignOut(),
				className: "shrink-0 rounded-xl bg-pale px-4 py-2 text-sm font-semibold text-plum",
				children: "Sign out"
			})]
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		nav: !needsAuth && !loadError && data.started && !screen ? tab : null,
		onTab: setTab,
		children: body
	});
}
function Shell({ children, nav, onTab }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-dvh w-full max-w-lg flex-col bg-bg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "flex flex-1 flex-col gap-3 px-5 py-6 pb-24",
			children
		}), nav && onTab && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "fixed bottom-0 left-1/2 flex w-full max-w-lg -translate-x-1/2 border-t border-line bg-card",
			children: [
				"Home",
				"Goals",
				"Recovery",
				"Community",
				"Progress"
			].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onTab(t),
				className: `flex min-h-16 flex-1 flex-col items-center justify-center text-[11px] ${t === nav ? "font-bold text-purple" : "text-muted"}`,
				children: [t, t === nav && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 size-1.5 rounded-full bg-orange" })]
			}, t))
		})]
	});
}
function Eyebrow({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-xs font-bold tracking-widest text-purple",
		children
	});
}
function Back({ onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: "self-start rounded-xl bg-pale px-4 py-2 text-sm font-semibold text-plum",
		children: "Back"
	});
}
function Primary({ label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: "min-h-12 rounded-2xl bg-orange font-bold text-plum",
		children: label
	});
}
function Field({ label, value, onChange, maxLength, inputMode }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block rounded-2xl border border-line bg-card p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-bold tracking-wide text-purple",
			children: label.toUpperCase()
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			className: "mt-1 w-full bg-transparent text-base text-ink outline-none",
			value,
			maxLength,
			inputMode,
			onChange: (e) => onChange(e.target.value)
		})]
	});
}
function Stat({ label, value, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl bg-plum p-3 text-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex items-center gap-1 text-[11px] font-bold tracking-wide text-amber",
			children: [icon, label.toUpperCase()]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-2xl",
			children: value
		})]
	});
}
function Empty({ title, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-line bg-card p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-semibold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: detail
		})]
	});
}
function ItemRow({ item, onOpen }) {
	const amt = amountOf(item);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onOpen,
		className: "rounded-2xl border border-line bg-card p-4 text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-semibold",
			children: item.title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted",
			children: [
				item.kind,
				" · ",
				amt,
				" / ",
				item.target,
				doneToday(item) ? " · done" : ""
			]
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConquestApp, {});
}
export { Home as component };
