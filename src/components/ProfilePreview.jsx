import { useState } from "react";
import { getInitials } from "../utils/profile";

const ProfilePreview = ({ userData }) => {
  const [failedPhotoUrl, setFailedPhotoUrl] = useState("");
  const fullName = `${userData.firstName} ${userData.lastName}`.trim();
  const hasPhoto = userData.photoUrl && failedPhotoUrl !== userData.photoUrl;

  return (
    <section
      className="card w-full max-w-96 overflow-hidden border border-base-300 bg-base-100 shadow-xl lg:sticky lg:top-6"
      aria-labelledby="profile-preview-title"
    >
      <div className="flex items-center justify-between px-5 pt-5">
        <h2 id="profile-preview-title" className="card-title">
          Profile preview
        </h2>
        <span className="badge badge-primary badge-outline">Live</span>
      </div>
      <figure className="relative mx-5 mt-4 h-64 overflow-hidden rounded-box bg-linear-to-br from-primary/20 via-base-200 to-secondary/20">
        {hasPhoto ? (
          <img
            src={userData.photoUrl}
            alt={fullName ? `${fullName}'s profile` : "Profile preview"}
            className="h-full w-full object-cover"
            onError={() => setFailedPhotoUrl(userData.photoUrl)}
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            aria-label="No profile photo"
          >
            <span className="avatar placeholder">
              <span className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-content">
                {getInitials(fullName)}
              </span>
            </span>
          </div>
        )}
      </figure>
      <div className="card-body gap-3">
        <div>
          <h3 className="text-2xl font-bold">{fullName || "Your name"}</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {userData.age && (
              <span className="badge badge-ghost">
                {userData.age} years old
              </span>
            )}
            {userData.gender && (
              <span className="badge badge-ghost capitalize">
                {userData.gender}
              </span>
            )}
            {!userData.age && !userData.gender && (
              <span className="text-sm text-base-content/60">
                Add your age and gender to complete your profile
              </span>
            )}
          </div>
        </div>
        <div className="divider my-0"></div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
            About
          </h4>
          <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm">
            {userData.about || (
              <span className="italic text-base-content/50">
                Add a short introduction about yourself.
              </span>
            )}
          </p>
        </div>
        <p className="text-xs text-base-content/50">
          Changes appear here before you save.
        </p>
      </div>
    </section>
  );
};

export default ProfilePreview;
