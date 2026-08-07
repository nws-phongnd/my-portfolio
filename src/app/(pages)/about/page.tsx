import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="max-w-xl leading-8 text-zinc-600 dark:text-zinc-400">
        Write a short bio here: your background, what you work on, and what
        you&apos;re currently focused on.
      </p>
    </div>
  );
}
