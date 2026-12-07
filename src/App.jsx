import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import Body from "./components/Body";
import Feed from "./components/Feed";
import Login from "./components/Login";
import Profile from "./components/Profile";
import store from "./utils/store";
import { ROUTES } from "./utils/constants";

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.home} element={<Body />}>
            <Route index element={<Feed />} />
            <Route path={ROUTES.feed} element={<Feed />} />
            <Route path={ROUTES.login} element={<Login />} />
            <Route path={ROUTES.profile} element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
