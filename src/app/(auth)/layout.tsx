import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Background gradient */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--primary)] opacity-5 blur-[120px] rounded-full" />
      </div>

      {/* Logo */}
      <Link href="/" className="mb-8 flex items-center gap-2">
        <div className="w-10 h-10 bg-[var(--primary)] rounded-xl flex items-center justify-center font-bold text-[var(--primary-foreground)] text-lg">
          E
        </div>
        <span className="text-2xl font-bold text-[var(--foreground)]">
          Ekklesia
        </span>
      </Link>

      {/* Auth Card */}
      <div className="w-full max-w-md animate-fade-in">{children}</div>

      {/* Footer */}
      <p className="mt-8 text-xs text-[var(--muted-foreground)]">
        © {new Date().getFullYear()} Ekklesia. All rights reserved.
      </p>
    </div>
  );
}
