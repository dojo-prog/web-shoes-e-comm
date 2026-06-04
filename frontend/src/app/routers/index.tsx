import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AdminLayout } from "../../layots/AdminLayout";
import { adminRoutes } from "./admin.routes";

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
