import { useEffect, useRef, useState } from "react";
import { getApiErrorMessage } from "@/lib/apiError";
import { getInitials } from "@/lib/profile";
import { BUTTON_CLASSES, FEEDBACK_CLASSES } from "@/lib/uiClasses";
import LoadingSpinner from "./LoadingSpinner";

const MemberCard = ({
  user,
  actions = [],
  onAction,
  onDismiss,
  meta,
}) => {
  const [photoUnavailable, setPhotoUnavailable] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [error, setError] = useState(null);
  const [isLeaving, setIsLeaving] = useState(false);
  const dismissTimer = useRef(null);
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

  useEffect(() => () => window.clearTimeout(dismissTimer.current), []);

  if (!user) return null;

  const handleAction = async (action) => {
    if (!onAction || pendingAction) return;
    setPendingAction(action.value);
    setError(null);
    try {
      await onAction(action.value, user._id);
      setIsLeaving(true);
      dismissTimer.current = window.setTimeout(() => {
        onDismiss?.();
      }, 320);
    } catch (actionError) {
      setError(
        getApiErrorMessage(actionError, "That action didn’t go through. Please try again."),
      );
      setPendingAction(null);
    }
  };

  return (
    <article
      className={`w-full max-w-[390px] overflow-hidden rounded-[22px] border border-[rgba(227,230,239,.9)] bg-[var(--surface)] shadow-[0_16px_44px_rgba(39,48,73,.09)] motion-safe:animate-card-arrive dark:border-[#30394b] dark:shadow-[0_16px_44px_rgba(0,0,0,.2)] ${
        isLeaving ? "pointer-events-none motion-safe:animate-card-dismiss" : ""
      }`}
    >
      <div className="relative grid h-[265px] overflow-hidden place-items-center bg-[linear-gradient(140deg,#e6e1ff,#dff7ef_70%,#f7e9d8)] dark:bg-[linear-gradient(140deg,#393259,#25473f_70%,#51422e)] max-[680px]:h-[240px]">
        {user.photoUrl && !photoUnavailable ? (
          <img
            src={user.photoUrl}
            alt={fullName ? `${fullName}'s profile` : "Developer profile"}
            className="size-full object-cover"
            onError={() => setPhotoUnavailable(true)}
          />
        ) : (
          <div className="grid size-28 place-items-center rounded-[36px] border-[7px] border-white/75 bg-[linear-gradient(145deg,#8a73f2,#5f45d9)] text-[2.1rem] font-extrabold text-white shadow-[0_14px_36px_rgba(79,57,178,.2)]" aria-label="Profile photo unavailable">
            {getInitials(fullName)}
          </div>
        )}
        {meta && (
          <span className="absolute bottom-[13px] left-[14px] rounded-full border border-white/65 bg-white/85 px-[11px] py-[7px] text-[.68rem] font-extrabold text-[#40336f] backdrop-blur-[8px] dark:border-white/10 dark:bg-[rgba(28,35,51,.86)] dark:text-[#e8e4ff]">
            {meta}
          </span>
        )}
      </div>
      <div className="px-5 pb-5 pt-[19px]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="m-0 text-[1.36rem] font-extrabold tracking-[-.04em] text-[#202a3d] dark:text-[#edf0fa]">
              {fullName || "Developer"}
            </h2>
            {user.age && <p className="mt-1 text-[.76rem] text-[#8790a0] dark:text-[#9da8bb]">{user.age} years old</p>}
          </div>
          <span className="mt-[7px] size-[10px] rounded-full bg-[#53c69e] shadow-[0_0_0_4px_#e4f8f0]" aria-label="DevTinder member" />
        </div>
        <p className="mb-[17px] mt-[13px] min-h-12 text-[.84rem] leading-[1.65] text-[#687489] dark:text-[#a4aec1]">
          {user.about || "A new face in the community. Say hello and discover what you could build together."}
        </p>
        {error && (
          <div className={`${FEEDBACK_CLASSES.base} ${FEEDBACK_CLASSES.error} mb-[13px] text-[.76rem]`} role="alert">
            <span className={FEEDBACK_CLASSES.icon} aria-hidden="true">!</span>
            <p>{error}</p>
          </div>
        )}
        {actions.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5">
            {actions.map((action) => (
              <button
                key={action.value}
                type="button"
                className={`${BUTTON_CLASSES[action.variant] || BUTTON_CLASSES.primary} min-h-[43px] px-[10px] text-[.82rem]`}
                onClick={() => handleAction(action)}
                disabled={Boolean(pendingAction) || isLeaving}
              >
                {pendingAction === action.value && (
                  <LoadingSpinner label={`${action.label} in progress`} />
                )}
                {pendingAction === action.value ? `${action.label}...` : action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default MemberCard;
