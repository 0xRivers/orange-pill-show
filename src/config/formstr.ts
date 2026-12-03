export interface FormstrConfig {
  enabled: boolean;
  applicationUrl: string;
  provider: string;
  ownerNpub: string;
}

export const formstrConfig: FormstrConfig = {
  enabled: false,
  applicationUrl: "",
  provider: "Formstr",
  ownerNpub: "npub1q2nuvjexlp0lcf5tqq6wtvd2usnrvmyt64gyfvge2wntdaneggws844z3p",
};

export function getApplicationUrl(
  config: FormstrConfig = formstrConfig,
): string | null {
  if (!config.enabled) return null;

  try {
    const url = new URL(config.applicationUrl);

    if (url.protocol !== "https:" || url.username || url.password) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}
