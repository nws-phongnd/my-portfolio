import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-10 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="max-w-xl leading-8 text-zinc-600 dark:text-zinc-400">
        Feel free to reach out at{" "}
        <a
          href={`mailto:${siteConfig.author.email}`}
          className="font-medium underline underline-offset-4"
        >
          {siteConfig.author.email}
        </a>
        .
      </p>
    </div>
  );
}
