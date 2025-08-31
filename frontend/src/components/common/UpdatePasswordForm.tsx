import { useState, type FC, type FormEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import { updatePasswordThunk } from "../../store/features/auth/authSlice";
import { TbLoaderQuarter } from "react-icons/tb";

const UpdatePasswordForm: FC = () => {
  const { isUpdatingPassword } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch()

  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmNewPassword, setConfirmNewPassword] = useState<string>("");

  const [errors, setErrors] = useState<{
    currentPassword?: string;
    newPassword?: string;
    confirmNewPassword?: string;
  }>({});

  const [formMessage, setFormMessage] = useState<{
    type: "success" | "error" | "";
    text: string;
  }>({ type: "", text: "" });

  const [localLoading, setLocalLoading] = useState<boolean>(false);

  const validate = (): boolean => {
    const newErrors: {
      currentPassword?: string;
      newPassword?: string;
      confirmNewPassword?: string;
    } = {};

    if (!currentPassword)
      newErrors.currentPassword = "Current password is required.";

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
    if (!passwordRegex.test(newPassword)) {
      newErrors.newPassword =
        "Password must be 8–16 chars, include 1 uppercase & 1 special char.";
    }

    if (newPassword !== confirmNewPassword) {
      newErrors.confirmNewPassword = "New passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormMessage({ type: "", text: "" });
    if (!validate()) return;

    setLocalLoading(true);
    try {
      const res = await dispatch(
        updatePasswordThunk({
          oldPassword: currentPassword,
          newPassword
        })).unwrap()

      setFormMessage({
        type: "success",
        text: res,
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setErrors({});
    } catch (error) {
       const errMsg = typeof error === "string" ? error : "Failed to update password";
      setFormMessage({ type: "error", text: errMsg || "Failed to update password" });
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-black" noValidate>
      {formMessage.text && (
        <div
          className={`p-3 rounded-md ${formMessage.type === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
            }`}
        >
          {formMessage.text}
        </div>
      )}

      {/* Current Password */}
      <div>
        <label
          htmlFor="currentPassword"
          className="block text-sm font-medium text-gray-700"
        >
          Current Password
        </label>
        <input
          type="password"
          id="currentPassword"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          required
          className={`mt-1 block w-full px-3 py-2 border ${errors.currentPassword ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent sm:text-sm`}
        />
        {errors.currentPassword && (
          <p className="mt-1 text-xs text-red-500">{errors.currentPassword}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="newPassword"
          className="block text-sm font-medium text-gray-700"
        >
          New Password
        </label>
        <input
          type="password"
          id="newPassword"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          className={`mt-1 block w-full px-3 py-2 border ${errors.newPassword ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent sm:text-sm`}
        />
        {errors.newPassword && (
          <p className="mt-1 text-xs text-red-500">{errors.newPassword}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="confirmNewPassword"
          className="block text-sm font-medium text-gray-700"
        >
          Confirm New Password
        </label>
        <input
          type="password"
          id="confirmNewPassword"
          value={confirmNewPassword}
          onChange={(e) => setConfirmNewPassword(e.target.value)}
          required
          className={`mt-1 block w-full px-3 py-2 border ${errors.confirmNewPassword ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent sm:text-sm`}
        />
        {errors.confirmNewPassword && (
          <p className="mt-1 text-xs text-red-500">
            {errors.confirmNewPassword}
          </p>
        )}
      </div>

      <div>
        <button
          type="submit"
          disabled={localLoading || isUpdatingPassword}
          className="w-full flex items-center justify-center bg-primary text-base-100 font-medium text-lg hover:bg-primary/80 py-2 rounded-xl"
        >
          {localLoading || isUpdatingPassword ? (<>
            <TbLoaderQuarter className="size-7 animate-spin" />
          </>
          ) : (
            "Update Password"
          )}
        </button>
      </div>
    </form>
  );
};

export default UpdatePasswordForm;
