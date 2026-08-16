const QIITA_TAG_STYLES: Record<string, string> = {
  javascript:
    "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  typescript:
    "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300",
  react: "bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300",
  "next.js":
    "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100",
  nextjs: "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100",
  tailwindcss: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
};

const DEFAULT_QIITA_TAG_STYLE =
  "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300";

export function getQiitaTagStyle(tagName: string) {
  return QIITA_TAG_STYLES[tagName.toLowerCase()] ?? DEFAULT_QIITA_TAG_STYLE;
}
