import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ROUTES } from "@/lib/constants";
import { BUTTON_CLASSES, EYEBROW_CLASSES } from "@/lib/uiClasses";
import EditProfile from "./EditProfile";

const ProfilePage = () => {
  const user = useSelector((state) => state.user.user);
  if (!user) {
    return (
      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-[54px] sm:px-6 max-[680px]:py-[38px]">
        <section className="flex min-h-[300px] flex-col items-center justify-center px-[18px] py-8 text-center text-[var(--muted)]">
          <span className="grid size-[46px] place-items-center rounded-[15px] bg-[#eeeaff] text-xl font-extrabold text-[#684ce3] dark:bg-[#302b4b] dark:text-[#c3b6ff]" aria-hidden="true">✦</span>
          <h1 className="mt-[15px] text-[1.35rem] font-extrabold tracking-[-.035em] text-[var(--ink)]">Sign in to shape your profile</h1>
          <p className="mt-[9px] max-w-[430px] text-[.88rem] leading-[1.7]">Your profile is how future collaborators get to know you.</p>
          <Link to={ROUTES.login} className={`${BUTTON_CLASSES.primary} mt-[18px]`}>Sign in</Link>
        </section>
      </main>
    );
  }
  return (
    <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-[54px] sm:px-6 max-[680px]:py-[38px]">
      <section className="mb-[38px] flex items-end justify-between gap-6 max-[680px]:mb-7 max-[680px]:items-start max-[680px]:flex-col">
        <div>
          <p className={EYEBROW_CLASSES}>Make a great first impression</p>
          <h1 className="m-0 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-[-.065em] text-[var(--ink)] max-[680px]:text-[2.25rem]">
            Your profile, your story.
          </h1>
          <p className="mt-[11px] text-[.94rem] text-[var(--muted)]">
            Share what you’re passionate about and what you’d love to build.
          </p>
        </div>
      </section>
      <EditProfile user={user} />
    </main>
  );
};

export default ProfilePage;
