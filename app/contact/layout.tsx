import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | StrokeShield",
  description:
    "Partner with StrokeShield on clinical validation, manufacturing, and prehospital deployment of targeted carotid hypothermia.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
