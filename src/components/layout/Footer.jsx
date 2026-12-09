const currentYear = new Date().getFullYear();

const Footer = () => (
  <footer className="mt-auto border-t border-[var(--line)] bg-white/70 dark:bg-[#131a27]/90">
    <div className="mx-auto flex min-h-[75px] w-full max-w-[1160px] items-center justify-between gap-5 px-4 sm:px-6 max-[680px]:min-h-[90px] max-[680px]:flex-wrap max-[680px]:justify-center max-[680px]:gap-x-5 max-[680px]:gap-y-[6px] max-[680px]:py-[14px] max-[680px]:text-center">
      <span className="text-[1.05rem] font-extrabold tracking-[-.075em] text-[#1b2538] dark:text-[#edf0fa]">Dev<span className="text-brand">Tinder</span></span>
      <p className="m-0 text-[.75rem] text-[#8992a2] dark:text-[#99a4b7] max-[680px]:order-2 max-[680px]:basis-full">
        Built for people who love to build. © {currentYear} DevTinder.
      </p>
      <span className="text-[.75rem] text-[#8992a2] dark:text-[#99a4b7] max-[680px]:hidden">
        Make good things together <span className="text-brand" aria-hidden="true">✦</span>
      </span>
    </div>
  </footer>
);

export default Footer;
