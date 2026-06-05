import { Loader2Icon, LockIcon, User2Icon } from "lucide-react";
import AuthInput from "../../../shared/common/AuthInput";
import Header from "./components/Header";
import { useForm } from "../../../hooks/useForm";
import { LoginSchema, type LoginInputs } from "@web-shoes-e-comm/shared";
import { toast } from "react-toastify";
import useAuthStore from "../../../features/auth/store/auth.store";

const AdminSignIn = () => {
  const { login, loading } = useAuthStore();

  const { formData, handleChange } = useForm({
    email: "",
    password: "",
  });
  const { email, password } = formData;

  const handleSubmit = (e: any) => {
    e.preventDefault();

    const result = LoginSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors)[0][0];

      toast.error(firstError || "Validation Error");
      return;
    }

    login(result.data as LoginInputs);
    console.log("login called");
  };

  return (
    <div className="h-screen w-screen">
      <Header />

      {/* Main */}
      <main className="h-[calc(100vh-4rem)] w-full bg-background flex items-center justify-center">
        {/* Login Container */}
        <div className="w-md bg-white border border-gray-200 shadow-xl rounded-lg overflow-hidden">
          <div className="h-2 w-full bg-linear-to-r from-secondary to-primary" />
          <div className="h-ful w-full p-12 flex flex-col items-center">
            {/* Header Text */}
            <div className="w-full text-center mb-4">
              <h2 className="text-headline-md mb-2">Admin Sign In</h2>
              <p className="text-xs text-gray-400">
                Welcome back. Please enter your credentials to access the
                management dashboard.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <AuthInput
                type="email"
                label="Email Address"
                placeholder="admin@example.com"
                Icon={User2Icon}
                id="email"
                name="email"
                value={email}
                onChange={handleChange}
              />
              <AuthInput
                type="password"
                label="Password"
                placeholder="********"
                Icon={LockIcon}
                id="password"
                name="password"
                isPasswordField={true}
                value={password}
                onChange={handleChange}
              />

              <button
                className="h-10 w-full bg-primary hover:bg-primary/80 text-on-primary rounded-md text-sm mt-6 flex items-center justify-center cursor-pointer"
                disabled={loading}
              >
                {!loading ? (
                  "Sign In"
                ) : (
                  <Loader2Icon className="h-full animate-spin" />
                )}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminSignIn;
