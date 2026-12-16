import Image from "next/image";
// import { DocumentDownload, Mobile } from "iconsax-reactjs";
import { getLatestRelease } from "@/lib/release";

// Sempre a release atual: nada de página em cache com versão antiga.
export const dynamic = "force-dynamic";

export default async function Home() {
  const release = await getLatestRelease();

  const detalhes = [
    "Android",
    release.version ? `Versão ${release.version}` : null,
    release.size,
  ].filter(Boolean);

  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden bg-superar-fundo">
      {/* Fundo em gradiente da marca */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1100px 700px at 85% -10%, rgba(99,199,168,0.45), transparent 60%)," +
            "radial-gradient(900px 650px at -15% 110%, rgba(43,127,107,0.55), transparent 60%)," +
            "linear-gradient(160deg, #0b2a20 0%, #06231b 55%, #04170f 100%)",
        }}
      />

      {/* Logo como marca d'água, deslocada pra direita */}
      <Image
        aria-hidden
        src="/logo-superar.svg"
        alt=""
        width={880}
        height={880}
        priority
        className="pointer-events-none absolute top-1/2 -right-40 w-[560px] max-w-none -translate-y-[62%] opacity-[0.13] select-none sm:-right-24 sm:w-[720px] lg:right-[4%] lg:w-[820px]"
      />

      {/* Anéis decorativos em volta da marca */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -right-40 hidden aspect-square w-[760px] -translate-y-[62%] rounded-full border border-white/8 sm:block lg:right-[1%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -right-40 hidden aspect-square w-[980px] -translate-y-[62%] rounded-full border border-white/5 sm:block lg:right-[-4%]"
      />

      {/* Escurece a base pra leitura do título, como na referência */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
      />

      {/* Header: somente a logo, centralizada */}
      <header className="relative z-10 flex items-center justify-center gap-2.5 px-6 pt-7 sm:pt-9">
        <Image
          src="/logo-superar.svg"
          alt="Logo da Superar"
          width={40}
          height={40}
          priority
          className="h-10 w-10"
        />
        {/* <span className="text-[22px] font-semibold tracking-tight">
          Superar
        </span> */}
      </header>

      {/* Hero: título grande à esquerda, embaixo */}
      <section className="relative z-10 mt-auto px-6 pb-12 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
        {release.version ? (
          <div
          className="bg-emerald-800 w-fit mb-5 rounded-full px-2 border border-emerald-300"
          >Nova versão {release.version} disponível</div>
        ) : null}
        <h1 className="animar-subir max-w-3xl text-[42px] leading-[1.04] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          As salas da clínica, organizadas num só lugar.
        </h1>

        <p
          className="animar-subir mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          style={{ animationDelay: "120ms" }}
        >
          Veja a agenda, reserve a sua sala e acompanhe as trocas com a equipe —
          direto do celular, sem planilha e sem confusão de horário.
        </p>

        <div
          className="animar-subir mt-5"
          style={{ animationDelay: "240ms" }}
        >
          <a
            href={release.downloadUrl}
            className="group justify-center w-full md:w-fit inline-flex items-center gap-3 rounded-full bg-white py-2.5 pr-7 pl-2.5 text-base font-semibold text-superar-fundo shadow-[0_18px_45px_-12px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_55px_-12px_rgba(0,0,0,0.6)] focus-visible:ring-2 focus-visible:ring-superar-claro focus-visible:ring-offset-2 focus-visible:ring-offset-superar-fundo focus-visible:outline-none active:translate-y-0 sm:text-lg"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl text-white transition duration-300">
              {/* <DocumentDownload size={24} variant="Bold" color="currentColor" /> */}
              <Image src={'./directbox-receive.svg'} alt="download" width={32} height={32}/>
            </span>
            Baixar o app{release.size ? ` - ${release.size}` : ""}
          </a>

          {/* <p className="flex items-center gap-2 pl-1 text-sm text-white/60">
            <Mobile size={18} variant="Linear" color="currentColor" />
            {detalhes.join("  ·  ")}
          </p> */}
        </div>
      </section>
    </main>
  );
}
