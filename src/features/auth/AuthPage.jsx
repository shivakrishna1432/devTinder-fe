import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { addSignupUser, addUser } from "./userSlice";
import api from "@/lib/api";
import { API_ENDPOINTS, ROUTES } from "@/lib/constants";
import { getApiErrorMessage } from "@/lib/apiError";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import {
  BUTTON_CLASSES,
  EYEBROW_CLASSES,
  FEEDBACK_CLASSES,
  FORM_CONTROL_CLASSES,
  FORM_LABEL_CLASSES,
} from "@/lib/uiClasses";

const AuthPage = ({ initialMode = "login" }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isSignup = initialMode === "signup";
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { data } = await api.post(
        isSignup ? API_ENDPOINTS.signup : API_ENDPOINTS.login,
        isSignup
          ? formData
          : { email: formData.email, password: formData.password },
      );

      if (isSignup) {
        // Registration succeeded, but user is not authenticated yet.
        navigate(ROUTES.login, { replace: true });
        return;
      }

      const user = data?.user || data?.data;

      if (!user || typeof user !== "object") {
        throw new Error("The server did not return your account details.");
      }

      dispatch(addUser(user));

      navigate(location.state?.from?.pathname || ROUTES.feed, {
        replace: true,
      });
    } catch (submitError) {
      setError(
        getApiErrorMessage(
          submitError,
          isSignup
            ? "Unable to create your account. Please try again."
            : "Unable to sign in. Please try again.",
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto grid w-full max-w-[1160px] flex-1 grid-cols-[1fr_.86fr] items-stretch gap-[70px] px-4 py-[50px] sm:px-6 max-[850px]:grid-cols-2 max-[850px]:gap-[35px] max-[680px]:grid-cols-1 max-[680px]:gap-[25px] max-[680px]:py-5 max-[680px]:pb-10">
      <section className="relative isolate flex min-h-[620px] flex-col justify-between overflow-hidden rounded-[28px] bg-[linear-gradient(145deg,#272347,#393069_64%,#50409a)] p-9 text-white shadow-[0_25px_60px_rgba(37,33,75,.17)] max-[850px]:min-h-[560px] max-[850px]:p-[30px] max-[680px]:min-h-[250px] max-[680px]:gap-[35px] max-[680px]:rounded-[20px] max-[680px]:p-[23px]">
        <div className="pointer-events-none absolute right-0 top-0 -z-10 size-56 rounded-full bg-[#b59fff]/35 blur-[70px]" />
        <Link
          to={ROUTES.home}
          className="text-[1.36rem] font-extrabold tracking-[-.075em] text-white"
          aria-label="DevTinder home"
        >
          Dev<span className="text-[#b7aaff]">Tinder</span>
        </Link>
        <div>
          <p className={`${EYEBROW_CLASSES} text-[#bdb1ff]`}>
            A better way to build together
          </p>
          <h1 className="m-0 max-w-[570px] text-[clamp(2.4rem,4vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-.075em] text-white max-[680px]:text-[2.4rem]">
            Meet people who make your next idea possible.
          </h1>
          <p className="mt-[22px] max-w-[470px] text-base leading-[1.8] text-[#d3d0e7] max-[680px]:mt-[13px] max-[680px]:text-[.89rem]">
            Find developers with the skills, curiosity, and energy to turn
            side-projects into something real.
          </p>
        </div>
        <div className="flex items-center gap-[13px] text-[.85rem] text-[#e5e2f5] max-[680px]:text-[.78rem]">
          <span
            className="grid size-9 place-items-center rounded-xl border border-white/20 bg-white/10 text-[#d1c6ff]"
            aria-hidden="true"
          >
            ✦
          </span>
          <p className="m-0">Good things happen when great builders connect.</p>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[460px] self-center py-5 max-[680px]:max-w-full max-[680px]:px-[2px] max-[680px]:py-[10px]"
        aria-labelledby="auth-title"
      >
        <div>
          <p className={EYEBROW_CLASSES}>
            {isSignup ? "Your next chapter starts here" : "Welcome back"}
          </p>
          <h2
            id="auth-title"
            className="m-0 text-[2rem] font-extrabold tracking-[-.055em] text-[var(--ink)] max-[680px]:text-[1.72rem]"
          >
            {isSignup ? "Create your account" : "Sign in to DevTinder"}
          </h2>
          <p className="mt-[9px] text-[.91rem] leading-[1.6] text-[var(--muted)]">
            {isSignup
              ? "Build your profile and meet your next collaborator."
              : "Pick up where you left off and find your people."}
          </p>
        </div>

        <div
          className="my-[27px] grid grid-cols-2 gap-[5px] rounded-xl border border-[#ececf4] bg-[#f0f1f7] p-1 dark:border-[#333c4f] dark:bg-[#1c2534]"
          role="tablist"
          aria-label="Account access"
        >
          <Link
            to={ROUTES.login}
            role="tab"
            aria-selected={!isSignup}
            className={`rounded-[9px] px-2 py-[10px] text-center text-[.83rem] font-bold transition-[background,color,box-shadow] duration-150 ${
              !isSignup
                ? "bg-white text-[#31235e] shadow-[0_2px_6px_rgba(32,38,58,.08)] dark:bg-[#35304e] dark:text-[#eeeaff]"
                : "text-[#747d8e] dark:text-[#a4aec1]"
            }`}
          >
            Sign in
          </Link>
          <Link
            to={ROUTES.signup}
            role="tab"
            aria-selected={isSignup}
            className={`rounded-[9px] px-2 py-[10px] text-center text-[.83rem] font-bold transition-[background,color,box-shadow] duration-150 ${
              isSignup
                ? "bg-white text-[#31235e] shadow-[0_2px_6px_rgba(32,38,58,.08)] dark:bg-[#35304e] dark:text-[#eeeaff]"
                : "text-[#747d8e] dark:text-[#a4aec1]"
            }`}
          >
            Create account
          </Link>
        </div>

        {error && (
          <div
            className={`${FEEDBACK_CLASSES.base} ${FEEDBACK_CLASSES.error}`}
            role="alert"
          >
            <span className={FEEDBACK_CLASSES.icon} aria-hidden="true">
              !
            </span>
            <p>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <fieldset
            className="m-0 grid min-w-0 gap-[17px] border-0 p-0"
            disabled={loading}
          >
            {isSignup && (
              <div className="grid grid-cols-2 gap-[13px] max-[380px]:grid-cols-1">
                <label className={FORM_LABEL_CLASSES}>
                  <span>First name</span>
                  <input
                    type="text"
                    name="firstName"
                    className={FORM_CONTROL_CLASSES}
                    autoComplete="given-name"
                    placeholder="Alex"
                    required
                    value={formData.firstName}
                    onChange={(event) => {
                      setFormData({
                        ...formData,
                        firstName: event.target.value,
                      });
                      setError(null);
                    }}
                  />
                </label>
                <label className={FORM_LABEL_CLASSES}>
                  <span>Last name</span>
                  <input
                    type="text"
                    name="lastName"
                    className={FORM_CONTROL_CLASSES}
                    autoComplete="family-name"
                    placeholder="Morgan"
                    required
                    value={formData.lastName}
                    onChange={(event) => {
                      setFormData({
                        ...formData,
                        lastName: event.target.value,
                      });
                      setError(null);
                    }}
                  />
                </label>
              </div>
            )}
            <label className={FORM_LABEL_CLASSES}>
              <span>Email address</span>
              <input
                type="email"
                name="email"
                className={FORM_CONTROL_CLASSES}
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={formData.email}
                onChange={(event) => {
                  setFormData({ ...formData, email: event.target.value });
                  setError(null);
                }}
              />
            </label>
            <label className={FORM_LABEL_CLASSES}>
              <span>Password</span>
              <input
                type="password"
                name="password"
                className={FORM_CONTROL_CLASSES}
                autoComplete={isSignup ? "new-password" : "current-password"}
                placeholder="At least 8 characters"
                minLength={isSignup ? 8 : undefined}
                required
                value={formData.password}
                onChange={(event) => {
                  setFormData({ ...formData, password: event.target.value });
                  setError(null);
                }}
              />
            </label>
          </fieldset>

          <button
            type="submit"
            className={`${BUTTON_CLASSES.primary} mt-[21px] w-full`}
            disabled={loading}
          >
            {loading && (
              <LoadingSpinner
                label={isSignup ? "Creating account" : "Signing in"}
              />
            )}
            {loading
              ? isSignup
                ? "Creating account..."
                : "Signing in..."
              : isSignup
                ? "Create account"
                : "Sign in"}
            {!loading && <span aria-hidden="true">→</span>}
          </button>
        </form>
        <p className="mt-[18px] text-center text-[.72rem] leading-[1.6] text-[#9299a7]">
          By continuing, you agree to keep this community kind, curious, and
          collaborative.
        </p>
      </section>
    </main>
  );
};

export default AuthPage;
