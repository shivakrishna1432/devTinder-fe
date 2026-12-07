import { useState } from "react";
import { useDispatch } from "react-redux";
import LoadingSpinner from "./LoadingSpinner";
import api from "../utils/api";
import { API_ENDPOINTS } from "../utils/constants";
import { getApiErrorMessage } from "../utils/apiError";
import { addUser } from "../utils/userSlice";
import ProfilePreview from "./ProfilePreview";

const EditProfileForm = ({ user }) => {
  const dispatch = useDispatch();
  const [message, setMessage] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [userData, setUserData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    photoUrl: user?.photoUrl || "",
    age: user?.age || "",
    gender: user?.gender || "",
    about: user?.about || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
    setMessage(null);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setMessage(null);

    try {
      const res = await api.patch(API_ENDPOINTS.editProfile, userData);
      dispatch(addUser(res.data?.user || { ...user, ...userData }));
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
    <div className="flex flex-col items-center justify-center gap-6 px-4 py-6 lg:flex-row lg:items-start">
      <div className="card card-border bg-base-200 w-full max-w-96">
        <div className="card-body">
          <h2 className="card-title justify-center text-2xl">Edit Profile</h2>
          {message && (
            <div
              className={`alert ${
                message.type === "success" ? "alert-success" : "alert-error"
              }`}
              role={message.type === "success" ? "status" : "alert"}
            >
              {message.text}
            </div>
          )}
          <form onSubmit={handleSave}>
            <fieldset className="fieldset gap-4" disabled={isSaving}>
              <div>
                <label className="label font-bold mb-1" htmlFor="firstName">
                  First name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  className="input w-full"
                  autoComplete="given-name"
                  value={userData.firstName}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="label font-bold mb-1" htmlFor="lastName">
                  Last name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  className="input w-full"
                  autoComplete="family-name"
                  value={userData.lastName}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="label font-bold mb-1" htmlFor="photoUrl">
                  Photo URL
                </label>
                <input
                  type="url"
                  id="photoUrl"
                  name="photoUrl"
                  className="input w-full"
                  placeholder="https://example.com/photo.jpg"
                  value={userData.photoUrl}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="label font-bold mb-1" htmlFor="age">
                  Age
                </label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  className="input w-full"
                  min="1"
                  max="120"
                  value={userData.age}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="label font-bold mb-1" htmlFor="gender">
                  Gender
                </label>
                <select
                  id="gender"
                  name="gender"
                  className="select w-full"
                  value={userData.gender}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option value="male">male</option>
                  <option value="female">female</option>
                  <option value="others">others</option>
                </select>
              </div>
              <div>
                <label className="label font-bold mb-1" htmlFor="about">
                  About
                </label>
                <textarea
                  id="about"
                  name="about"
                  className="textarea min-h-28 w-full"
                  placeholder="Share a little about yourself"
                  value={userData.about}
                  onChange={handleChange}
                />
              </div>
            </fieldset>
            <div className="card-actions mt-4 justify-center">
              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isSaving}
              >
                {isSaving && <LoadingSpinner label="Saving profile" />}
                {isSaving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
      <ProfilePreview userData={userData} />
    </div>
  );
};

const EditProfile = ({ user }) =>
  user ? <EditProfileForm user={user} /> : null;

export default EditProfile;
