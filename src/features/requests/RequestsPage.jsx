import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_ENDPOINTS } from "@/lib/constants";
import { getRequests } from "./requestsSlice";
import RequestCard from "./RequestCard";
import PageState from "@/components/shared/PageState";
import useApiList from "@/hooks/useApiList";
import { EYEBROW_CLASSES } from "@/lib/uiClasses";

const RequestsPage = () => {
  const requests = useSelector((store) => store.requests.requests);
  const dispatch = useDispatch();
  const updateRequests = useCallback(
    (data) => dispatch(getRequests(data)),
    [dispatch],
  );
  const { loading, error, retry } = useApiList(
    API_ENDPOINTS.requests,
    updateRequests,
    "Your requests could not be loaded. Please try again.",
  );

  return (
    <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-[54px] sm:px-6 max-[680px]:py-[38px]">
      <section className="mb-[38px] flex items-end justify-between gap-6 max-[680px]:mb-7 max-[680px]:items-start max-[680px]:flex-col">
        <div>
          <p className={EYEBROW_CLASSES}>Good things are growing</p>
          <h1 className="m-0 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-.065em] text-[var(--ink)] max-[680px]:text-[2.25rem]">
            Connection requests.
          </h1>
          <p className="mt-[11px] text-[.94rem] text-[var(--muted)]">
            Take a moment to meet the people who want to build with you.
          </p>
        </div>
        {!loading && !error && requests.length > 0 && (
          <div className="rounded-full border border-[#e7e1ff] bg-[#f3f0ff] px-[13px] py-[9px] text-[.76rem] font-bold text-[#5845ae] dark:border-[#433a69] dark:bg-[#28243d] dark:text-[#c3b6ff]">
            {requests.length} waiting for you
          </div>
        )}
      </section>
      {loading || error || requests.length === 0 ? (
        <PageState
          loading={loading}
          error={error}
          emptyTitle="No requests yet"
          emptyDescription="When someone wants to connect, you’ll find their request here."
          onRetry={retry}
        />
      ) : (
        <section
          className="grid grid-cols-[minmax(0,1fr)_minmax(300px,390px)] items-center justify-items-center gap-8 max-[850px]:grid-cols-1"
          aria-label="Connection requests"
        >
          <div className="w-full max-w-[490px] rounded-[20px] border border-[#e9e5fb] bg-[linear-gradient(145deg,#fff,#f8f6ff)] p-7 dark:border-[#36314f] dark:bg-[linear-gradient(145deg,#202537,#24243a)] max-[680px]:p-5">
            <span className="text-[.68rem] font-extrabold tracking-[.14em] text-brand">
              YOUR NEXT CONNECTION
            </span>
            <h2 className="mb-0 mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold leading-[1.12] tracking-[-.055em] text-[var(--ink)]">
              Every connection begins with a yes.
            </h2>
            <p className="mb-0 mt-3 text-[.88rem] leading-[1.7] text-[var(--muted)]">
              Review the profile, then accept to open the door or reject to move
              on.
            </p>
          </div>
          <RequestCard user={requests[0]} key={requests[0]._id} />
        </section>
      )}
    </main>
  );
};

export default RequestsPage;
