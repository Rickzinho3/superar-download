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

type GitHubAsset = {
  name: string;
  size: number;
  browser_download_url: string;
};

type GitHubRelease = {
  tag_name: string;
  assets: GitHubAsset[];
};

/**
 * Busca a release mais recente do clinic-rooms (público) no servidor,
 * com cache de 1 hora. Assim o botão sempre baixa a versão atual,
 * sem precisar atualizar o site a cada lançamento.
 */
export async function getLatestRelease(): Promise<LatestRelease> {
  try {
    const response = await fetch(
      "https://api.github.com/repos/Rickzinho3/clinic-rooms/releases/latest",
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      throw new Error(`GitHub respondeu ${response.status}`);
    }

    const release = (await response.json()) as GitHubRelease;
    const apk = release.assets.find((asset) =>
      asset.name.toLowerCase().endsWith(".apk"),
    );

    if (!apk) {
      throw new Error("Release sem APK");
    }

    return {
      downloadUrl: apk.browser_download_url,
      version: release.tag_name.replace(/^app-v/, ""),
      size: `${(apk.size / 1024 / 1024).toFixed(1).replace(".", ",")} MB`,
    };
  } catch {
    // Sem confirmação da API, o botão leva à página da release mais
    // recente — nunca a um arquivo de versão antiga.
    return { downloadUrl: RELEASES_PAGE, version: null, size: null };
  }
}
