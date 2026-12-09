import { useState } from "react";
import { getInitials } from "@/lib/profile";
import { EYEBROW_CLASSES } from "@/lib/uiClasses";

const ProfilePreview = ({ userData }) => {
  const [failedPhotoUrl, setFailedPhotoUrl] = useState("");
  const fullName = `${userData.firstName} ${userData.lastName}`.trim();
  const hasPhoto = userData.photoUrl && failedPhotoUrl !== userData.photoUrl;

  return (
    <section
      className="overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] shadow-[0_12px_35px_rgba(39,48,73,.055)]"
      aria-labelledby="profile-preview-title"
    >
      <div className="flex items-start justify-between gap-3 border-b border-[var(--line)] px-5 pb-[15px] pt-5">
        <div>
          <p className={`${EYEBROW_CLASSES} mb-[7px] text-[.66rem]`}>What others will see</p>
          <h2 id="profile-preview-title" className="m-0 text-[1.1rem] font-extrabold tracking-[-.04em] text-[var(--ink)]">Profile preview</h2>
        </div>
        <span className="inline-flex items-center gap-[6px] rounded-full bg-[#effaf5] px-[9px] py-[6px] text-[.66rem] font-bold text-[#347d61] dark:bg-[#1d382f] dark:text-[#a4e4c6]"><span className="size-[6px] rounded-full bg-[#48b987]" />Live</span>
      </div>
      <figure className="m-0 grid h-[225px] place-items-center overflow-hidden bg-[linear-gradient(140deg,#e6e1ff,#dff7ef_70%,#f7e9d8)] dark:bg-[linear-gradient(140deg,#393259,#25473f_70%,#51422e)]">
        {hasPhoto ? (
          <img
            src={userData.photoUrl}
            alt={fullName ? `${fullName}'s profile` : "Profile preview"}
            className="size-full object-cover"
            onError={() => setFailedPhotoUrl(userData.photoUrl)}
          />
        ) : (
          <div className="grid size-24 place-items-center rounded-[30px] border-[6px] border-white/75 bg-[linear-gradient(145deg,#8a73f2,#5f45d9)] text-[1.8rem] font-extrabold text-white shadow-[0_14px_36px_rgba(79,57,178,.2)]" aria-label="No profile photo">
            {getInitials(fullName)}
          </div>
        )}
      </figure>
      <div className="grid gap-[17px] px-5 pb-5 pt-[18px]">
        <div className="flex flex-col gap-[11px]">
          <h3 className="m-0 text-[1.27rem] font-extrabold tracking-[-.04em] text-[var(--ink)]">{fullName || "Your name"}</h3>
          <div className="flex flex-wrap gap-[7px]">
            {userData.age && (
              <span className="rounded-full bg-[#f1efff] px-[10px] py-[6px] text-[.68rem] font-bold text-[#5d49b6] dark:bg-[#302b4b] dark:text-[#c3b6ff]">{userData.age} years old</span>
            )}
            {userData.gender && (
              <span className="rounded-full bg-[#f1efff] px-[10px] py-[6px] text-[.68rem] font-bold text-[#5d49b6] dark:bg-[#302b4b] dark:text-[#c3b6ff]">{userData.gender}</span>
            )}
            {!userData.age && !userData.gender && (
              <span className="text-[.75rem] text-[#929bad]">Add optional details to your profile</span>
            )}
          </div>
        </div>
        <div>
          <h4 className="mb-[6px] text-[.7rem] font-extrabold uppercase tracking-[.1em] text-[#8993a5]">About</h4>
          <p className="m-0 min-h-10 whitespace-pre-wrap text-[.82rem] leading-[1.65] text-[var(--muted)]">
            {userData.about || (
              <span className="text-[#929bad]">Add a short introduction about yourself.</span>
            )}
          </p>
        </div>
        <p className="m-0 border-t border-[var(--line)] pt-[13px] text-[.7rem] text-[#929bad]">Changes appear here before you save.</p>
      </div>
    </section>
  );
};

export default ProfilePreview;
