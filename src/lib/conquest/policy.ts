export type PolicySection = {
  title: string;
  body: string;
};

export const POLICY_UPDATED = "December 2026";

export const TERMS_AND_POLICY: PolicySection[] = [
  {
    title: "1. Purpose & Non-Medical Disclaimer",
    body: "Conquest is a personal-development tool for goals, daily habits, reflections, and self-paced recovery tracking. It is not a medical device, therapy service, or emergency care provider. SOS activities (breathing, Ripple Pond, Pebble Garden) are grounding exercises only. If you are in immediate danger or medical distress, contact local emergency services.",
  },
  {
    title: "2. Your Account & Private Data",
    body: "When you create an account, your email address and password are managed by Supabase Authentication. Your profile, goals, tasks, habits, notes, and recovery check-ins are stored in private database tables protected by Row-Level Security (RLS) so only your authenticated account (auth.uid()) can read or modify your rows.",
  },
  {
    title: "3. Permissions & Device Access",
    body: "Conquest does not request camera, microphone, GPS location, or phone contacts. It uses browser storage (localStorage) only to cache your session and active workspace state on this device, and clears that local cache when you sign out.",
  },
  {
    title: "4. Conquest Coach (AI)",
    body: "Conquest Coach only runs when you explicitly submit a message. Your prompt and a brief summary of your current items are sent through a server function to generate a reply. The coach cannot modify your rewards, recovery logs, or account settings.",
  },
  {
    title: "5. Acceptable Use & Account Control",
    body: "You are responsible for keeping your login credentials secure. You may update your display name in Progress -> Profile at any time, and you may sign out from any device to clear local data from memory.",
  },
];
