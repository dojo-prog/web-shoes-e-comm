import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { adminRoutes } from "./admin.routes";
import { AdminLayout } from "../../layouts/AdminLayout/AdminLayout";
import AdminSignIn from "../../pages/admin/Login/AdminSignIn";
import useAuthStore from "../../features/auth/store/auth.store";

const AppRouter = () => {
  const { user } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            user?.role === "admin" ? (
              <AdminLayout />
            ) : (
              <Navigate to="/admin/auth/signin" replace />
            )
          }
        >
          {adminRoutes.map((r, i) => (
            <Route
              key={r.path ?? `index-${i}`}
              index={r.index}
              path={r.path}
              element={r.element}
            />
          ))}
        </Route>

        <Route
          path="/admin/auth/signin"
          element={
            !user ? (
              <AdminSignIn />
            ) : (
              user.role === "admin" && <Navigate to={"/admin"} />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
