import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Darshan",
  description:
    "Reserve a darshan slot at Somnath, Dwarka, Ambaji, or Pavagadh.",
};

export default function BookLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
