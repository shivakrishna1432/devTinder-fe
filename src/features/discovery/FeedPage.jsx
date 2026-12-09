import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "./feedSlice";
import FeedCard from "./FeedCard";
import PageState from "@/components/shared/PageState";
import { Link } from "react-router-dom";
import { API_ENDPOINTS, ROUTES } from "@/lib/constants";
import { BUTTON_CLASSES, EYEBROW_CLASSES } from "@/lib/uiClasses";
import useApiList from "@/hooks/useApiList";

const FeedPage = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed.feedData);
  const user = useSelector((store) => store.user.user);
  const updateFeed = useCallback((data) => dispatch(addFeed(data)), [dispatch]);
  const { loading, error, retry } = useApiList(
    API_ENDPOINTS.feed,
    updateFeed,
    "Your feed could not be loaded. Please try again.",
    Boolean(user),
  );

  if (!user) {
    return (
      <main className="mx-auto flex-1 w-full max-w-[1160px] px-4 pb-[52px] pt-[65px] sm:px-6 max-[680px]:pt-[42px]">
        <section className="grid min-h-[440px] grid-cols-[1.05fr_.95fr] items-center gap-[45px] max-[680px]:grid-cols-1 max-[680px]:gap-2">
          <div className="max-w-[630px]">
            <p className={EYEBROW_CLASSES}>The developer community for what’s next</p>
            <h1 className="m-0 text-[clamp(2.8rem,5vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-.075em] text-[#172235] dark:text-[#edf0fa] max-[680px]:text-[clamp(2.65rem,12vw,3.65rem)]">
              Find your people.<br /><span className="text-brand">Build something real.</span>
            </h1>
            <p className="mt-[22px] max-w-[510px] text-[1.06rem] leading-[1.8] text-[#68758a] dark:text-[#a4aec1] max-[680px]:text-[.97rem]">
              DevTinder brings thoughtful builders together around shared
              interests, complementary skills, and ideas worth making.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 max-[680px]:flex-col max-[680px]:items-stretch">
              <Link to={ROUTES.signup} className={`${BUTTON_CLASSES.primary} max-[680px]:w-full`}>
                Find your people <span aria-hidden="true">→</span>
              </Link>
              <Link to={ROUTES.login} className={`${BUTTON_CLASSES.secondary} max-[680px]:w-full`}>
                I already have an account
              </Link>
            </div>
            <p className="mt-[17px] text-[.79rem] text-[#8992a2]">
              A welcoming space for builders at every stage.
            </p>
          </div>
          <div className="relative isolate grid min-h-[390px] place-items-center max-[680px]:min-h-[310px]" aria-label="Illustration of connected developers">
            <div className="absolute -z-10 size-[310px] rounded-full bg-[linear-gradient(140deg,#eee9ff,#dff9f0)] blur-[8px] max-[680px]:size-[245px]" />
            <div className="absolute h-[220px] w-[300px] rotate-[-24deg] rounded-full border border-brand/20 max-[680px]:h-[185px] max-[680px]:w-[255px]" />
            <div className="absolute h-[340px] w-[240px] rotate-[43deg] rounded-full border border-brand/20 max-[680px]:h-[300px] max-[680px]:w-[205px]" />
            <div className="grid size-[146px] rotate-[-7deg] place-items-center rounded-[42px] border-[8px] border-white/75 bg-[linear-gradient(145deg,#7d5cff,#5334d7)] text-[2.4rem] font-black tracking-[-.08em] text-white shadow-[0_22px_54px_rgba(83,52,215,.3)] max-[680px]:size-[120px] max-[680px]:rounded-[34px] max-[680px]:text-[2rem]">
              DT
            </div>
            <span className="absolute left-[22%] top-[39px] grid size-[58px] rotate-[-13deg] place-items-center rounded-[20px] border border-white/85 bg-white/85 font-extrabold text-[#5540b1] shadow-[0_12px_30px_rgba(41,47,76,.12)] max-[680px]:left-[14%]">JS</span>
            <span className="absolute right-[12%] top-[90px] grid size-[58px] rotate-[10deg] place-items-center rounded-[20px] border border-white/85 bg-white/85 text-[1.45rem] font-extrabold text-[#329b7c] shadow-[0_12px_30px_rgba(41,47,76,.12)] max-[680px]:right-[8%]">⌘</span>
            <span className="absolute bottom-8 right-[20%] grid size-[58px] rotate-[-12deg] place-items-center rounded-[20px] border border-white/85 bg-white/85 text-[1.5rem] font-extrabold text-[#edab41] shadow-[0_12px_30px_rgba(41,47,76,.12)]">✦</span>
            <span className="absolute bottom-16 left-[13%] grid size-[58px] rotate-[12deg] place-items-center rounded-[20px] border border-white/85 bg-white/85 text-[.87rem] font-extrabold text-[#7354e8] shadow-[0_12px_30px_rgba(41,47,76,.12)]">&lt;/&gt;</span>
            <span className="absolute right-[29%] top-[65px] text-[1.4rem] text-[#8d78e9]">✦</span>
            <span className="absolute bottom-[74px] right-[4%] text-[2rem] text-[#8d78e9]">✧</span>
          </div>
        </section>
        <section className="mt-[35px] grid grid-cols-3 gap-[34px] border-t border-[var(--line)] pt-[25px] max-[680px]:mt-[10px] max-[680px]:grid-cols-1 max-[680px]:gap-5" aria-label="Community values">
          {[
            ["01", "Meet naturally", "Discover people through shared curiosity, not noisy feeds."],
            ["02", "Build together", "Find collaborators who complement the way you think."],
            ["03", "Keep it human", "Make meaningful connections at your own pace."],
          ].map(([number, title, description]) => (
            <div className="relative pl-10" key={number}>
              <span className="absolute left-0 top-[3px] text-[.74rem] font-extrabold text-[#9c8ae9]">{number}</span>
              <h2 className="m-0 text-[.96rem] font-extrabold">{title}</h2>
              <p className="mt-2 text-[.83rem] leading-[1.6] text-[var(--muted)]">{description}</p>
            </div>
          ))}
        </section>
      </main>
    );
  }

  const pageState = (
    <PageState
      loading={loading}
      error={error}
      emptyTitle="You’re all caught up"
      emptyDescription="There are no new developers to discover right now. Check back soon."
      onRetry={retry}
    />
  );

  return (
    <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-[54px] sm:px-6 max-[680px]:py-[38px]">
      <section className="mb-[38px] flex items-end justify-between gap-6 max-[680px]:mb-7 max-[680px]:items-start max-[680px]:flex-col">
        <div>
          <p className={EYEBROW_CLASSES}>Your community starts here</p>
          <h1 className="m-0 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-.065em] text-[var(--ink)]">
            Discover your next collaborator.
          </h1>
          <p className="mt-[11px] text-[.94rem] text-[var(--muted)]">
            Say hello to people building things that inspire you.
          </p>
        </div>
        <div className="inline-flex min-h-[38px] items-center gap-[9px] whitespace-nowrap rounded-full border border-[#e7e3fb] bg-[#f0edff] px-[13px] text-[.8rem] font-bold text-[#5944b7] dark:border-[#403969] dark:bg-[#28233e] dark:text-[#d0c6ff]">
          <span className="size-[7px] rounded-full bg-[#39bd91] shadow-[0_0_0_4px_#d4f5e9]" />
          Welcome, {user.firstName}
        </div>
      </section>
      <section className="min-h-[390px]" aria-label="Developer discovery">
        {pageState || feed.length > 0 ? (
          !loading && !error && feed.length > 0 ? (
            <div className="grid grid-cols-[.9fr_1fr] items-center justify-center gap-[55px] max-[850px]:gap-[30px] max-[680px]:grid-cols-1 max-[680px]:gap-5">
              <div className="max-w-[370px] max-[680px]:max-w-full">
                <span className="text-[.72rem] font-extrabold tracking-[.13em] text-[#9a8bdf]">01 / {String(feed.length).padStart(2, "0")}</span>
                <h2 className="mb-3 mt-[15px] text-[1.9rem] font-extrabold leading-[1.18] tracking-[-.055em] text-[#28334a] dark:text-[#edf0fa] max-[680px]:max-w-[420px] max-[680px]:text-[1.55rem]">
                  Every great project starts with a conversation.
                </h2>
                <p className="m-0 text-[.92rem] leading-[1.8] text-[var(--muted)]">
                  Explore this profile, then choose whether you’d like to connect. Your next match is one step away.
                </p>
              </div>
              <FeedCard user={feed[0]} />
            </div>
          ) : pageState
        ) : null}
      </section>
    </main>
  );
};
export default FeedPage;
