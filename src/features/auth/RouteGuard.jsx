import {
  Navigate,
  Outlet,
  useLocation,
  useOutletContext,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ROUTES } from "@/lib/constants";
import PageState from "@/components/shared/PageState";
import { clearSignupRedirect } from "./userSlice";
import { useEffect } from "react";

const RouteGuard = ({ publicOnly = false }) => {
  const { user, justSignedUp } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const { sessionReady } = useOutletContext();
  const location = useLocation();

  useEffect(() => {
    if (justSignedUp && !publicOnly) dispatch(clearSignupRedirect());
  }, [dispatch, justSignedUp, publicOnly]);

  if (!sessionReady) return <PageState loading />;
  if (publicOnly && user) {
    return (
      <Navigate
        to={justSignedUp ? ROUTES.profile : ROUTES.feed}
        replace
      />
    );
  }
  if (!publicOnly && !user) {
    return (
      <Navigate
        to={ROUTES.login}
        replace
        state={{ from: location }}
      />
    );
  }
  return <Outlet />;
};

export default RouteGuard;
