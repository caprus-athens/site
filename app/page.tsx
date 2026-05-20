import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-white font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center gap-12 py-16 px-6">
        <Image
          src="/caprus-logo-white-bg.jpg"
          alt="Caprus"
          width={240}
          height={219}
          priority
        />
        <a
          href="https://wolt.com/en/grc/athens/restaurant/caprus-1"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center rounded-full bg-[#00C2E8] px-6 text-base font-semibold text-white transition-colors hover:bg-[#00A6C7]"
        >
          WOLT - Menu &amp; E-Order
        </a>
      </main>
    </div>
  );
}
