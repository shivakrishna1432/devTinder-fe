import LoadingSpinner from "./LoadingSpinner";
import { BUTTON_CLASSES } from "@/lib/uiClasses";

const PageState = ({
  loading,
  error,
  emptyTitle,
  emptyDescription,
  onRetry,
}) => {
  if (loading) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 px-[18px] py-8 text-center text-[var(--muted)]" role="status">
        <LoadingSpinner label="Loading content" />
        <p className="m-0 text-[.88rem] leading-[1.7]">Getting things ready...</p>
      </div>
    );
  }

  if (error) {
    return (
      <section className="flex min-h-[300px] flex-col items-center justify-center px-[18px] py-8 text-center text-[var(--muted)]" role="alert">
        <span className="grid size-[46px] place-items-center rounded-[15px] bg-[#ffeff0] text-xl font-extrabold text-[#a44a5a]">!</span>
        <h2 className="mt-[15px] text-[1.35rem] font-extrabold tracking-[-.035em] text-[var(--ink)]">We couldn’t load this right now</h2>
        <p className="mt-[9px] max-w-[430px] text-[.88rem] leading-[1.7]">{error}</p>
        {onRetry && (
          <button type="button" className={`${BUTTON_CLASSES.secondary} mt-[18px]`} onClick={onRetry}>
            Try again
          </button>
        )}
      </section>
    );
  }

  if (emptyTitle) {
    return (
      <section className="flex min-h-[300px] flex-col items-center justify-center px-[18px] py-8 text-center text-[var(--muted)]">
        <span className="grid size-[46px] place-items-center rounded-[15px] bg-[#eeeaff] text-xl font-extrabold text-[#684ce3] dark:bg-[#302b4b] dark:text-[#c3b6ff]" aria-hidden="true">✦</span>
        <h2 className="mt-[15px] text-[1.35rem] font-extrabold tracking-[-.035em] text-[var(--ink)]">{emptyTitle}</h2>
        {emptyDescription && <p className="mt-[9px] max-w-[430px] text-[.88rem] leading-[1.7]">{emptyDescription}</p>}
      </section>
    );
  }

  return null;
};

export default PageState;
