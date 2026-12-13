import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import AppLayout from "@/components/layout/AppLayout";
import FeedPage from "@/features/discovery/FeedPage";
import AuthPage from "@/features/auth/AuthPage";
import ProfilePage from "@/features/profile/ProfilePage";
import store from "./store";
import { ROUTES } from "@/lib/constants";
import ConnectionsPage from "@/features/connections/ConnectionsPage";
import RequestsPage from "@/features/requests/RequestsPage";
import RouteGuard from "@/features/auth/RouteGuard";
import PublicInfoPage from "@/features/legal/PublicInfoPage";

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.home} element={<AppLayout />}>
            <Route index element={<FeedPage />} />
            <Route
              path={ROUTES.about}
              element={<PublicInfoPage page="about" />}
            />
            <Route
              path={ROUTES.pricing}
              element={<PublicInfoPage page="pricing" />}
            />
            <Route
              path={ROUTES.privacy}
              element={<PublicInfoPage page="privacy" />}
            />
            <Route
              path={ROUTES.terms}
              element={<PublicInfoPage page="terms" />}
            />
            <Route
              path={ROUTES.refunds}
              element={<PublicInfoPage page="refunds" />}
            />

            <Route element={<RouteGuard publicOnly />}>
              <Route
                path={ROUTES.login}
                element={<AuthPage key="login" initialMode="login" />}
              />
              <Route
                path={ROUTES.signup}
                element={<AuthPage key="signup" initialMode="signup" />}
              />
            </Route>
            <Route element={<RouteGuard />}>
              <Route path={ROUTES.feed} element={<FeedPage />} />
              <Route path={ROUTES.profile} element={<ProfilePage />} />
              <Route path={ROUTES.connections} element={<ConnectionsPage />} />
              <Route path={ROUTES.requests} element={<RequestsPage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
