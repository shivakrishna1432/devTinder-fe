import {
  Navigate,
  Outlet,
  useLocation,
  useOutletContext,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { ROUTES } from "@/lib/constants";
import PageState from "@/components/shared/PageState";

const RouteGuard = ({ publicOnly = false }) => {
  const user = useSelector((state) => state.user.user);
  const { sessionReady } = useOutletContext();
  const location = useLocation();

  if (!sessionReady) return <PageState loading />;

  if (publicOnly && user) {
    return <Navigate to={ROUTES.feed} replace />;
  }

  if (!publicOnly && !user) {
    return <Navigate to={ROUTES.login} replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default RouteGuard;
