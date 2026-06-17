import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 dark:bg-slate-950 dark:text-white">
      <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="text-3xl font-semibold sm:text-4xl">
          Your request has been received
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
          Thank you for contacting TRUTH SOLUTIONS PRIVATE LIMITED. Our team
          will review your details and connect with you shortly.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="focus-ring rounded-md bg-brand-800 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-700"
          >
            Back to website
          </Link>
          <a
            href="tel:+919555188000"
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-500 hover:text-brand-800 dark:border-slate-700 dark:text-white"
          >
            <Phone className="h-4 w-4" />
            Call 9555188000
          </a>
        </div>
      </section>
    </main>
  );
}
