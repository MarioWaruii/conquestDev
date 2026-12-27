export const FREE_INCLUDES = [
  "Goals, tasks, and daily habits",
  "Recovery timer, craving logs, and SOS",
  "Notebook, streaks, XP, and coins",
  "Conquest Coach with a daily cap",
  "Local trusted-contact list",
];

export const PRO_INCLUDES = [
  "Unlimited coach conversations",
  "Advanced analytics and exports",
  "Routines, rest days, and milestones",
  "Accountability reports when accounts are connected",
  "Premium themes",
];

export const PLANS = [
  {
    id: "monthly",
    name: "Pro monthly",
    price: "$7.99",
    period: "per month",
    note: "Cancel any time. Billing is not charged in this build.",
  },
  {
    id: "annual",
    name: "Pro annual",
    price: "$59.99",
    period: "per year",
    note: "About $5 a month. Best value once store billing is connected.",
  },
] as const;
