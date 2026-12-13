import { Link } from "react-router-dom";
import { ROUTES } from "@/lib/constants";

const currentYear = new Date().getFullYear();

const Footer = () => (
  <footer className="mt-auto border-t border-[var(--line)] bg-white/70 dark:bg-[#131a27]/90">
    <div className="mx-auto flex min-h-[75px] w-full max-w-[1160px] flex-wrap items-center justify-between gap-x-5 gap-y-3 px-4 py-4 sm:px-6 max-[680px]:justify-center max-[680px]:gap-x-5 max-[680px]:gap-y-[10px] max-[680px]:text-center">
      <span className="text-[1.05rem] font-extrabold tracking-[-.075em] text-[#1b2538] dark:text-[#edf0fa]">Dev<span className="text-brand">Tinder</span></span>
      <nav
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[.75rem] font-medium text-[#69758a] dark:text-[#b1bacb] [&_a:hover]:text-brand"
        aria-label="Footer"
      >
        <Link to={ROUTES.about}>About</Link>
         <Link to={ROUTES.pricing}>Pricing</Link>
        <Link to={ROUTES.privacy}>Privacy</Link>
        <Link to={ROUTES.terms}>Terms</Link>
        <Link to={ROUTES.refunds}>Refunds</Link>
       
        <a href="mailto:support@devtinderonline.co.in">Contact</a>
      </nav>
      <p className="m-0 text-[.75rem] text-[#8992a2] dark:text-[#99a4b7] max-[680px]:order-2 max-[680px]:basis-full">
        Built for people who love to build. © {currentYear} DevTinder.
      </p>
      <span className="text-[.75rem] text-[#8992a2] dark:text-[#99a4b7]">
        Make good things together <span className="text-brand" aria-hidden="true">✦</span>
      </span>
    </div>
  </footer>
);

export default Footer;
