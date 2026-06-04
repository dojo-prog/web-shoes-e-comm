import { BrowserRouter, Route, Routes } from "react-router-dom";
import { adminRoutes } from "./admin.routes";
import { AdminLayout } from "../../layouts/AdminLayout/AdminLayout";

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
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
