import type { Icon } from "@phosphor-icons/react";
import {
  AddressBook,
  UsersThree,
  Wallet,
  Calculator,
  Cube,
  Barcode,
  ShoppingBag,
  Kanban,
  Headset,
  ChartLineUp,
  Sparkle,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { businessModules as data } from "./modulesData";

const icons: Record<string, Icon> = {
  crm: AddressBook,
  hrm: UsersThree,
  payroll: Wallet,
  accounting: Calculator,
  "erp-inventory": Cube,
  pos: Barcode,
  ecommerce: ShoppingBag,
  projects: Kanban,
  helpdesk: Headset,
  analytics: ChartLineUp,
  ai: Sparkle,
  governance: ShieldCheck,
};

export const businessModules = data.map((m) => ({ ...m, Icon: icons[m.id] ?? Sparkle }));
export type BusinessModule = (typeof businessModules)[number];

export const moduleCapabilityCount = data.reduce((n, m) => n + m.groups.reduce((s, g) => s + g.items.length, 0), 0);
