import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commands - Renance DevTools",
  description: "Explore all 220+ commands in the Renance DevTools CLI. Search, filter by category, and learn how to use each command.",
};

export default function CommandsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}