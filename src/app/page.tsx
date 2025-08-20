import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome</h1>
      <p className="text-neutral-700">Choose a section to explore:</p>
      <div className="flex gap-3">
        <Link
          href="/parking"
          className="rounded-xl bg-black text-white px-4 py-2 text-sm"
        >
          Parking
        </Link>
        <Link href="/safety" className="rounded-xl border px-4 py-2 text-sm">
          Safety
        </Link>
      </div>
    </div>
  );
}
