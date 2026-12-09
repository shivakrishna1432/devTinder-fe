import { useState } from "react";
import { useDispatch } from "react-redux";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import api from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/constants";
import { getApiErrorMessage } from "@/lib/apiError";
import { addUser } from "@/features/auth/userSlice";
import {
  BUTTON_CLASSES,
  FEEDBACK_CLASSES,
  FORM_CONTROL_CLASSES,
  FORM_LABEL_CLASSES,
} from "@/lib/uiClasses";
import ProfilePreview from "./ProfilePreview";

const getProfileFields = (profile) => ({
  firstName: profile?.firstName || "",
  lastName: profile?.lastName || "",
  photoUrl: profile?.photoUrl || "",
  age: profile?.age || "",
  gender: profile?.gender || "",
  about: profile?.about || "",
});

const EditProfileForm = ({ user }) => {
  const dispatch = useDispatch();
  const [message, setMessage] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [userData, setUserData] = useState(() => getProfileFields(user));
  const hasChanges = Object.keys(userData).some(
    (field) => String(userData[field] ?? "") !== String(getProfileFields(user)[field] ?? ""),
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((previous) => ({ ...previous, [name]: value }));
    setMessage(null);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setMessage(null);

    try {
      const res = await api.patch(API_ENDPOINTS.editProfile, userData);
      const updatedUser = res.data?.user || res.data?.data || { ...user, ...userData };
      dispatch(addUser(updatedUser));
      setUserData(getProfileFields(updatedUser));
      setMessage({
        type: "success",
        text: res.data?.message || "Profile updated successfully.",
      });
    } catch (e) {
      setMessage({
        type: "error",
        text: getApiErrorMessage(
          e,
          "Unable to update your profile. Please try again.",
        ),
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(280px,.8fr)] items-start gap-6 max-[850px]:grid-cols-1">
      <section className="rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_12px_35px_rgba(39,48,73,.055)] max-[680px]:p-[18px]" aria-labelledby="profile-form-title">
        <div className="mb-[22px] flex items-start justify-between gap-4 max-[500px]:flex-col">
          <div>
            <h2 id="profile-form-title" className="m-0 text-[1.25rem] font-extrabold tracking-[-.04em] text-[var(--ink)]">Your details</h2>
            <p className="mb-0 mt-[7px] text-[.82rem] leading-[1.6] text-[var(--muted)]">Let people know who you are and what you care about.</p>
          </div>
          <span className={`inline-flex shrink-0 items-center gap-[7px] rounded-full bg-[#effaf5] px-[11px] py-[7px] text-[.7rem] font-bold text-[#347d61] dark:bg-[#1d382f] dark:text-[#a4e4c6] ${hasChanges ? "bg-[#fff8e9] text-[#9a6a20] dark:bg-[#3b3020] dark:text-[#f3ca82]" : ""}`}>
            <span className={`size-[7px] rounded-full bg-[#48b987] ${hasChanges ? "bg-[#d19a3a]" : ""}`} />
            {hasChanges ? "Unsaved changes" : "Up to date"}
          </span>
        </div>

        {message && (
          <div
            className={`${FEEDBACK_CLASSES.base} ${message.type === "success" ? FEEDBACK_CLASSES.success : FEEDBACK_CLASSES.error} mb-4`}
            role={message.type === "success" ? "status" : "alert"}
          >
            <span className={`${FEEDBACK_CLASSES.icon} ${message.type === "success" ? "bg-[#55a985]" : ""}`} aria-hidden="true">{message.type === "success" ? "✓" : "!"}</span>
            <p className="m-0">{message.text}</p>
          </div>
        )}

        <form onSubmit={handleSave}>
          <fieldset className="m-0 grid min-w-0 gap-4 border-0 p-0 disabled:opacity-70" disabled={isSaving}>
            <div className="grid grid-cols-2 gap-3.5 max-[500px]:grid-cols-1">
              <label className={FORM_LABEL_CLASSES} htmlFor="firstName">
                <span>First name</span>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  required
                  value={userData.firstName}
                  onChange={handleChange}
                  className={FORM_CONTROL_CLASSES}
                />
              </label>
              <label className={FORM_LABEL_CLASSES} htmlFor="lastName">
                <span>Last name</span>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  required
                  value={userData.lastName}
                  onChange={handleChange}
                  className={FORM_CONTROL_CLASSES}
                />
              </label>
            </div>
            <label className={FORM_LABEL_CLASSES} htmlFor="photoUrl">
              <span>Profile photo URL <span className="ml-1 text-[.7rem] font-medium text-[#929bad]">Optional</span></span>
              <input
                type="url"
                id="photoUrl"
                name="photoUrl"
                placeholder="https://example.com/your-photo.jpg"
                value={userData.photoUrl}
                onChange={handleChange}
                className={FORM_CONTROL_CLASSES}
              />
              <span className="text-[.72rem] font-normal leading-[1.5] text-[#8993a5] dark:text-[#9da8bb]">Use a direct image link so people can recognize you.</span>
            </label>
            <div className="grid grid-cols-2 gap-3.5 max-[500px]:grid-cols-1">
              <label className={FORM_LABEL_CLASSES} htmlFor="age">
                <span>Age <span className="ml-1 text-[.7rem] font-medium text-[#929bad]">Optional</span></span>
                <input
                  type="number"
                  id="age"
                  name="age"
                  min="1"
                  max="120"
                  value={userData.age}
                  onChange={handleChange}
                  className={FORM_CONTROL_CLASSES}
                />
              </label>
              <label className={FORM_LABEL_CLASSES} htmlFor="gender">
                <span>Gender <span className="ml-1 text-[.7rem] font-medium text-[#929bad]">Optional</span></span>
                <select
                  id="gender"
                  name="gender"
                  value={userData.gender}
                  onChange={handleChange}
                  className={FORM_CONTROL_CLASSES}
                >
                  <option value="">Prefer not to say</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="others">Other</option>
                </select>
              </label>
            </div>
            <label className={FORM_LABEL_CLASSES} htmlFor="about">
              <span>About you <span className="ml-1 text-[.7rem] font-medium text-[#929bad]">Optional</span></span>
              <textarea
                id="about"
                name="about"
                rows="5"
                placeholder="What are you building, learning, or excited about?"
                value={userData.about}
                onChange={handleChange}
                className={`${FORM_CONTROL_CLASSES} min-h-[130px] resize-y`}
              />
              <span className="flex justify-end text-[.72rem] font-normal leading-[1.5] text-[#8993a5] dark:text-[#9da8bb]">
                {userData.about.length} characters
              </span>
            </label>
          </fieldset>
          <div className="mt-5 flex justify-end gap-2.5 border-t border-[var(--line)] pt-[18px] max-[500px]:flex-col-reverse">
            <button
              type="button"
              className={BUTTON_CLASSES.secondary}
              onClick={() => {
                setUserData(getProfileFields(user));
                setMessage(null);
              }}
              disabled={isSaving || !hasChanges}
            >
              Discard
            </button>
            <button
              type="submit"
              className={BUTTON_CLASSES.primary}
              disabled={isSaving || !hasChanges}
            >
              {isSaving && <LoadingSpinner label="Saving profile" />}
              {isSaving ? "Saving..." : "Save profile"}
              {!isSaving && <span aria-hidden="true">→</span>}
            </button>
          </div>
        </form>
      </section>
      <ProfilePreview userData={userData} />
    </div>
  );
};

const EditProfile = ({ user }) =>
  user ? <EditProfileForm user={user} /> : null;

export default EditProfile;
