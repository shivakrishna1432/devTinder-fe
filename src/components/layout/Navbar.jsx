import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { removeUser } from "@/features/auth/userSlice";
import api from "@/lib/api";
import { API_ENDPOINTS, ROUTES } from "@/lib/constants";
import { getApiErrorMessage } from "@/lib/apiError";
import { getInitials } from "@/lib/profile";
import { BUTTON_CLASSES } from "@/lib/uiClasses";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import ThemeToggle from "@/components/shared/ThemeToggle";

const Navbar = () => {
  const user = useSelector((store) => store.user?.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState(null);
  const initials = getInitials(user?.firstName, user?.lastName);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    setLogoutError(null);

    try {
      await api.post(API_ENDPOINTS.logout);
      dispatch(removeUser());
      navigate(ROUTES.login, { replace: true });
    } catch (e) {
      setLogoutError(
        getApiErrorMessage(e, "Unable to log out. Please try again."),
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[rgba(230,233,241,.86)] bg-white/90 backdrop-blur-[18px] dark:border-[#293244] dark:bg-[#131a27]/90">
      {logoutError && (
        <div
          className="alert alert-error mx-auto max-w-7xl rounded-none border-x-0 border-t-0"
          role="alert"
        >
          {logoutError}
        </div>
      )}
      <nav
        className="mx-auto flex min-h-[76px] w-full max-w-[1160px] items-center justify-between px-4 sm:px-6 max-[680px]:min-h-[66px]"
        aria-label="Main navigation"
      >
        <Link
          to={ROUTES.home}
          className="text-[1.36rem] font-extrabold tracking-[-.075em] text-[#1b2538] dark:text-[#edf0fa] max-[680px]:text-[1.22rem]"
          aria-label="DevTinder home"
        >
          Dev<span className="text-brand">Tinder</span>
        </Link>

        {user ? (
          <div className="flex items-center gap-[25px] max-[680px]:gap-3">
            <div className="flex items-center gap-7 text-[.91rem] font-semibold text-[#69758a] dark:text-[#b1bacb] max-[850px]:gap-[17px] max-[680px]:hidden [&_a]:transition-colors [&_a:hover]:text-brand">
              <Link to={ROUTES.feed}>Discover</Link>
              <Link to={ROUTES.requests}>Requests</Link>
              <Link to={ROUTES.connections}>Connections</Link>
            </div>
            <ThemeToggle />
            <div className="dropdown dropdown-end">
              <button
                type="button"
                tabIndex={0}
                className="block size-[43px] cursor-pointer overflow-hidden rounded-full border-2 border-white bg-[#ede8ff] shadow-[0_0_0_1px_#e4defd] dark:bg-[#302b4b]"
                aria-label="Open account menu"
              >
                <div className="flex size-full items-center justify-center">
                  {user.photoUrl ? (
                    <img src={user.photoUrl} alt="" className="size-full object-cover" />
                  ) : (
                    <span className="text-[.85rem] font-extrabold text-[#5235da] dark:text-[#e2d9ff]">
                      {initials || "U"}
                    </span>
                  )}
                </div>
              </button>
              <ul
                tabIndex={0}
                className="menu dropdown-content top-[54px] w-[210px] rounded-[14px] border border-[var(--line)] bg-white p-2 shadow-[0_16px_40px_rgba(26,37,58,.13)] dark:border-[#333c4f] dark:bg-[#202a3a] [&_a]:rounded-lg [&_a]:text-[.87rem] [&_a]:text-[#e5e9f2] [&_button]:rounded-lg [&_button]:text-[.87rem] [&_button]:text-[#e5e9f2] [&_a:hover]:bg-[#2d3850] [&_button:hover]:bg-[#2d3850]"
              >
                <li className="menu-title max-w-full overflow-hidden text-[.76rem] text-[var(--muted)]"><span>Signed in as {user.firstName}</span></li>
                <li><Link to={ROUTES.feed} onClick={(event) => event.currentTarget.blur()}>Discover</Link></li>
                <li><Link to={ROUTES.requests} onClick={(event) => event.currentTarget.blur()}>Requests</Link></li>
                <li><Link to={ROUTES.connections} onClick={(event) => event.currentTarget.blur()}>Connections</Link></li>
                <li>
                  <Link to={ROUTES.profile} onClick={(event) => event.currentTarget.blur()}>Edit profile</Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                  >
                    {isLoggingOut && <LoadingSpinner label="Logging out" />}
                    {isLoggingOut ? "Logging out..." : "Log out"}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-[22px] text-[.9rem] font-bold text-[#5e697c] dark:text-[#b1bacb] max-[680px]:gap-[13px] max-[680px]:text-[.83rem]">
            <ThemeToggle />
            <Link to={ROUTES.login} className="transition-colors hover:text-brand">Sign in</Link>
            <Link
              to={ROUTES.signup}
              className={`${BUTTON_CLASSES.primary} min-h-[42px] rounded-[10px] px-4 max-[680px]:min-h-[39px] max-[680px]:px-3`}
            >
              Join free <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
