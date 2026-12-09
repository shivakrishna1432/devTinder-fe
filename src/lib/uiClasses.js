const buttonBase =
  "inline-flex min-h-[46px] items-center justify-center gap-[10px] rounded-xl border border-transparent px-[19px] text-[.92rem] font-bold leading-none transition-[background,border-color,box-shadow,transform] duration-150 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-[.66]";

export const BUTTON_CLASSES = {
  primary: `${buttonBase} bg-brand text-white shadow-[0_8px_18px_rgba(109,74,255,.19)] hover:bg-brand-dark hover:shadow-[0_10px_24px_rgba(109,74,255,.27)]`,
  secondary: `${buttonBase} border-[#e2e5ed] bg-white text-[#344158] hover:border-[#c7baff] hover:bg-[#fbfaff] dark:border-[#3b465b] dark:bg-[#202a3a] dark:text-[#e0e5f0] dark:hover:border-[#7d68df] dark:hover:bg-[#292a43]`,
  quiet: `${buttonBase} border-[#e7e9ef] bg-white text-[#5d687b] hover:border-[#c7baff] hover:bg-[#fbfaff] hover:text-brand-dark dark:border-[#3b465b] dark:bg-[#202a3a] dark:text-[#e0e5f0] dark:hover:border-[#7d68df] dark:hover:bg-[#292a43]`,
};

export const FEEDBACK_CLASSES = {
  base: "flex items-start gap-[10px] rounded-[11px] border border-transparent px-[13px] py-[11px] text-[.81rem] leading-[1.5]",
  error: "border-[#f3d4d7] bg-[#fff5f5] text-[#9c3946] dark:border-[#653b48] dark:bg-[#34212a] dark:text-[#ffb6bd]",
  success: "border-[#c9ebdc] bg-[#effaf5] text-[#347d61] dark:border-[#315d4d] dark:bg-[#1d382f] dark:text-[#a4e4c6]",
  icon: "grid size-[18px] shrink-0 place-items-center rounded-full bg-[#cf6470] text-[.7rem] font-extrabold text-white",
};

export const EYEBROW_CLASSES =
  "mb-[13px] text-[.74rem] font-extrabold uppercase tracking-[.14em] text-brand";

export const FORM_LABEL_CLASSES =
  "grid gap-[7px] text-[.8rem] font-bold text-[#364257] dark:text-[#d7ddec]";

export const FORM_CONTROL_CLASSES =
  "min-h-[47px] w-full rounded-[11px] border border-[#e0e4ed] bg-white px-[13px] py-[11px] text-[.87rem] text-[var(--ink)] transition-[border-color,box-shadow] duration-[140ms] placeholder:text-[#abb2bf] focus:border-[#9a85ff] focus:outline-none focus:shadow-[0_0_0_3px_rgba(109,74,255,.1)] dark:border-[#394357] dark:bg-[#1c2534] dark:placeholder:text-[#778398]";
