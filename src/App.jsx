import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import Body from "./components/Body";
import Feed from "./components/Feed";
import Login from "./components/Login";
import Profile from "./components/Profile";
import store from "./utils/store";
import { ROUTES } from "./utils/constants";
import Connections from "./components/Connections";
import Requests from "./components/Requests";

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
            <Route path={ROUTES.connections} element={<Connections />}></Route>
            <Route path={ROUTES.requests} element={<Requests />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
