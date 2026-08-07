/**
 * Layout for the standard content routes (/about, /projects, /contact).
 * No shared chrome yet — the previous Header/Footer were removed along with
 * the rest of the UI. Add new chrome here once the new design is ready.
 */
export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex min-h-dvh flex-col">{children}</div>;
}
