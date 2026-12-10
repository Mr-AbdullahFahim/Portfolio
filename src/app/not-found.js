import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-[46rem] flex-col items-start justify-center px-6">
      <p className="head text-[7rem] leading-none text-saffron">404</p>
      <h1 className="head mt-2 text-3xl">This page doesn&apos;t exist</h1>
      <p className="mt-3 max-w-md text-mute">
        The link may be old or mistyped. Head back home, or press Ctrl or Cmd + K to search the whole site.
      </p>
      <Link href="/" className="link-draw mt-6 text-ink">
        Go to the home page
      </Link>
    </section>
  );
}
