export type LatestRelease = {
  /** Link direto do APK da release mais recente (ou da página da release, no fallback). */
  downloadUrl: string;
  /** Versão sem o prefixo da tag, ex.: "1.1.2". Null quando não foi possível confirmar. */
  version: string | null;
  /** Tamanho do APK formatado, ex.: "33,8 MB". Null quando não foi possível confirmar. */
  size: string | null;
};

const RELEASES_PAGE =
  "https://github.com/Rickzinho3/clinic-rooms/releases/latest";

/**
 * Descobre a release mais recente pelo redirecionamento de
 * /releases/latest, sem usar a API do GitHub.
 *
 * Antes era api.github.com com cache de 1 hora: a API sem autenticação
 * limita por IP (o da Vercel é compartilhado), a revalidação falhava e
 * o Next mantinha a página antiga indefinidamente — o site ficou
 * preso numa versão velha. O redirecionamento não tem esse limite, e
 * sem cache a página sempre mostra a versão atual.
 */
export async function getLatestRelease(): Promise<LatestRelease> {
  try {
    const response = await fetch(RELEASES_PAGE, {
      redirect: "manual",
      cache: "no-store",
    });

    const location = response.headers.get("location") ?? "";
    const tag = location.match(/\/releases\/tag\/(app-v[\d.]+)/)?.[1];
    if (!tag) {
      throw new Error("Redirecionamento sem tag de release");
    }

    const version = tag.replace(/^app-v/, "");
    const downloadUrl = `https://github.com/Rickzinho3/clinic-rooms/releases/download/${tag}/superar-app-${version}.apk`;

    // Tamanho é detalhe: se o HEAD falhar, a versão e o link valem.
    let size: string | null = null;
    try {
      const head = await fetch(downloadUrl, {
        method: "HEAD",
        cache: "no-store",
      });
      const bytes = Number(head.headers.get("content-length"));
      if (head.ok && bytes > 0) {
        size = `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;
      }
    } catch {
      size = null;
    }

    return { downloadUrl, version, size };
  } catch {
    // Sem confirmação, o botão leva à página da release mais recente —
    // nunca a um arquivo de versão antiga.
    return { downloadUrl: RELEASES_PAGE, version: null, size: null };
  }
}
