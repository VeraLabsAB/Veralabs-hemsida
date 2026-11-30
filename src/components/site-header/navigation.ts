export type NavLink = {
  href: string;
  title: string;
  description: string;
  /** Path data for a 24×24 stroke icon. */
  icon: string;
};

export type NavGroup = {
  heading: string;
  links: NavLink[];
};

export type NavSection = {
  label: string;
  /** When set, the desktop heading is a link to this page; hover still opens the dropdown. */
  href?: string;
  /** Route prefixes that mark this section as the current one. */
  match: string[];
  /** One group renders as a simple dropdown, two as the wide mega menu. */
  groups: NavGroup[];
  /** A direct navigation link, without a dropdown. */
  plain?: boolean;
};

const ICONS = {
  grid: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
  ledger: "M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6",
  trend: "M3 17l6-6 4 4 8-8 M15 7h6v6",
  target: "M12 3a9 9 0 100 18 9 9 0 000-18z M12 8a4 4 0 100 8 4 4 0 000-8z M12 12h.01",
  box: "M3 8l9-5 9 5v8l-9 5-9-5z M3 8l9 5 9-5 M12 13v8",
  calendar: "M5 5h14v15H5z M5 10h14 M9 3v4 M15 3v4",
  heart: "M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z",
  coin: "M12 3a9 9 0 100 18 9 9 0 000-18z M9 12h6 M12 8v8",
  page: "M6 3h8l4 4v14H6z",
  question: "M12 3a9 9 0 100 18 9 9 0 000-18z M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 4 M12 17h.01",
  play: "M8 5l11 7-11 7z",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5L16 9.5",
  lock: "M6 11h12v9H6z M8 11V8a4 4 0 018 0v3",
  lockTall: "M6 11h12v10H6z M8 11V7a4 4 0 018 0v4",
  info: "M12 3a9 9 0 100 18 9 9 0 000-18z M12 11v5 M12 8h.01",
  tag: "M3 12V4h8l10 10-8 8z M7.5 8h.01",
  calculator: "M6 3h12v18H6z M9 7h6 M9 12h.01 M12 12h.01 M15 12h.01 M9 16h.01 M12 16h.01 M15 16h.01",
  mail: "M3 6h18v12H3z M3 7l9 7 9-7",
  people:
    "M9 11a3 3 0 100-6 3 3 0 000 6z M3 20c0-3.5 3-6 6-6s6 2.5 6 6 M17 11a2.5 2.5 0 100-5 M17 14c2.5 0 4.5 2 4.5 5",
};

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Produkter",
    match: ["/agenter"],
    groups: [
      {
        heading: "Vera Finance",
        links: [
          {
            href: "/agenter/bokforing",
            title: "Vera Finance",
            description: "Din digitala ekonomikollega",
            icon: ICONS.ledger,
          },
        ],
      },
      {
        heading: "Kommande produkter",
        links: [
          ...KOMMANDE_AGENTER.map((agent) => ({
            href: "/#kommande",
            title: `${agent.name} · Kommer snart`,
            description: agent.description,
            icon: agent.icon,
          })),
        ],
      },
    ],
  },
  { label: "Säkerhet", href: "/sakerhet", match: ["/sakerhet"], groups: [], plain: true },
  { label: "Priser", href: "/priser", match: ["/priser"], groups: [], plain: true },
  { label: "Om oss", href: "/om-oss", match: ["/om-oss"], groups: [], plain: true },
];
import { KOMMANDE_AGENTER } from "@/content/kommande-agenter";

