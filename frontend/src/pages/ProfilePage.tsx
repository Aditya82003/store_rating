import type { FC } from "react"
import { useAppSelector } from "../hooks/hooks"
import UpdatePasswordForm from "../components/common/UpdatePasswordForm"


const ProfilePage: FC = () => {
  const { authUser } = useAppSelector((state) => state.auth)

  return (
    <div className="container mx-auto h-full flex items-center justify-center w-full px-4">
    <div className="max-w-xl w-full shadow-2xl shadow-base-300 bg-white rounded-2xl overflow-hidden">
      <div className=" shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-secondary-content text-center">
          Profile
        </h1>
        <p className="text-center text-primary font-semibold mb-8">
          Manage your account settings.
        </p>

        <div className="mb-8 p-4 border border-accent/70 rounded-md bg-neutral/10">
          <h2 className="text-xl font-semibold text-secondary-content mb-3">
            Account Information
          </h2>
          <div className="grid grid-cols-1 gap-y-2 text-sm text-primary">
            <p>
              <span className="font-semibold  text-gray-600">Name:</span>{" "}
              {authUser?.name}
            </p>
            <p>
              <span className="font-semibold text-gray-600">Email:</span>{" "}
              {authUser?.email}
            </p>
            <p>
              <span className="font-semibold text-gray-600">Role:</span>{" "}
              {authUser?.role}
            </p>
            {authUser?.address && (
              <p>
                <span className="font-semibold text-gray-600">Address:</span>{" "}
                {authUser?.address}
              </p>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-secondary-content mb-4">
            Change Password
          </h2>
          <UpdatePasswordForm />
        </div>
      </div>
    </div>
    </div>
  )
}

export default ProfilePage