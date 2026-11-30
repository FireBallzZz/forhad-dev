import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-5 pt-24">
      <p className="font-mono text-[13px] text-accent">404</p>
      <h1 className="mt-3 text-[40px] font-semibold tracking-[-0.03em] text-text">This page wandered off.</h1>
      <p className="mt-3 text-[16px] text-text-2">
        Try the <kbd className="rounded border border-line px-1 font-mono text-[12px]">⌘K</kbd> palette, or head back home.
      </p>
      <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-xl bg-accent px-5 text-[14px] font-medium text-on-accent">
        Back home
      </Link>
    </section>
  );
}
