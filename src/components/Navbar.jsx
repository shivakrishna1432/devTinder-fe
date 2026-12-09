import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { removeUser } from "../utils/userSlice";
import api from "../utils/api";
import { API_ENDPOINTS, ROUTES } from "../utils/constants";
import { getApiErrorMessage } from "../utils/apiError";
import { getInitials } from "../utils/profile";
import LoadingSpinner from "./LoadingSpinner";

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
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100/95 shadow-sm backdrop-blur">
      {logoutError && (
        <div
          className="alert alert-error mx-auto max-w-7xl rounded-none border-x-0 border-t-0"
          role="alert"
        >
          {logoutError}
        </div>
      )}
      <nav
        className="navbar mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex-1">
          <Link
            to="/"
            className="btn btn-ghost gap-1 px-2 text-xl font-bold tracking-tight"
            aria-label="DevTinder home"
          >
            Dev<span className="text-primary">Tinder</span>
          </Link>
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <p className="hidden text-sm text-base-content/70 sm:block">
              Welcome,{" "}
              <span className="font-semibold text-base-content">
                {user.firstName}
              </span>
            </p>
            <div className="dropdown dropdown-end">
              <button
                type="button"
                tabIndex={0}
                className="btn btn-ghost btn-circle avatar"
                aria-label="Open account menu"
              >
                <div className="w-10 rounded-full border border-base-300">
                  {user.photoUrl ? (
                    <img src={user.photoUrl} alt="" />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center bg-primary text-sm font-semibold text-primary-content">
                      {initials || "U"}
                    </span>
                  )}
                </div>
              </button>
              <ul
                tabIndex={0}
                className="menu dropdown-content z-10 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"
              >
                <li className="menu-title px-3 py-2">
                  <span className="truncate">
                    Signed in as {user.firstName}
                  </span>
                </li>
                <li>
                  <Link to="/profile">Edit profile</Link>
                </li>
                <li>
                  <Link to="/requests/received">Requests</Link>
                </li>
                <li>
                  <Link to="/connections">Connections</Link>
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
          <Link to="/login" className="btn btn-primary btn-sm sm:btn-md">
            Sign in
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
