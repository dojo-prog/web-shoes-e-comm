import { BrowserRouter, Route, Routes } from "react-router-dom";
import { adminRoutes } from "./admin.routes";
import { AdminLayout } from "../../layouts/AdminLayout/AdminLayout";
import AdminSignIn from "../../pages/admin/Login/AdminSignIn";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          {adminRoutes.map((r, i) => (
            <Route
              key={r.path ?? `index-${i}`}
              index={r.index}
              path={r.path}
              element={r.element}
            />
          ))}
        </Route>

        <Route path="/admin/auth/signin" element={<AdminSignIn />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
