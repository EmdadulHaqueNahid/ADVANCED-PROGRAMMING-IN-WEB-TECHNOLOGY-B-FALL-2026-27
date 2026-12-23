import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-100 p-4 text-gray-900">
      <h1 className="text-3xl font-bold">AWT Final Lab</h1>
      <p className="text-sm text-gray-600">MD. Emdadul Haque Nahid | 21-44446-1</p>
      <Link
        href="/transport"
        className="rounded-md bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Apply for Transport Pass
      </Link>
    </main>
  );
}