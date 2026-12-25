import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 p-6">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8">
        <Image src="/shoe-co-logo.png" alt="Shoe Co" width={220} height={129} className="mx-auto h-28 w-auto" unoptimized />
        <h1 className="mt-2 text-2xl font-semibold">Sign in</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Login screen placeholder. Auth UI will be added with the provided screens.
        </p>
        <div className="mt-6 space-y-3">
          <div className="h-10 rounded-lg bg-zinc-100" />
          <div className="h-10 rounded-lg bg-zinc-100" />
          <div className="h-10 rounded-lg bg-zinc-900" />
        </div>
      </div>
    </div>
  );
}
