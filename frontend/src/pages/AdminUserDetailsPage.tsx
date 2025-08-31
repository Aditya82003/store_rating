import { useEffect, type FC } from "react"
import { Link, useParams } from "react-router"
import { useAppDispatch, useAppSelector } from "../hooks/hooks"
import { fetchUserByIdThunk } from "../store/features/users/usersSlice"
import toast from "react-hot-toast"

const AdminUserDetailsPage: FC = () => {
  const { userId } = useParams<{ userId: string }>()
  const { selectedUser, isLoading, error } = useAppSelector((state) => state.users)

  const dispatch = useAppDispatch()

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserByIdThunk(userId));
    }
  }, [dispatch, userId]);

  if (isLoading) {
    return (
      <div className="text-center text-gray-500 mt-10">User not found.</div>
    );
  }
  if (error) {
    toast.error(error)
    return
  }
  return (
    <div className="container mx-auto w-full h-full flex justify-center items-center">
    <div className="max-w-2xl w-full bg-white p-8 rounded-lg shadow-2xl ">
      <div className="flex justify-between items-center mb-6 border-b-1 border-primary pb-2">
        <h1 className="text-3xl font-bold text-gray-800">{selectedUser?.user.name}</h1>
        <Link to="/admin/users" className="text-accent text-lg">
          ← Back to Users List
        </Link>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium text-secondary-content">Email</h3>
          <p className="mt-1 text-md text-primary">{selectedUser?.user.email}</p>
        </div>
        <div>
          <h3 className="text-lg font-medium text-secondary-content">Role</h3>
          <p className="mt-1 text-md text-primary">{selectedUser?.user.role}</p>
        </div>
        <div>
          <h3 className="text-lg font-medium text-secondary-content">Address</h3>
          <p className="mt-1 text-md text-primary">{selectedUser?.user.address}</p>
        </div>

        {selectedUser?.user.role === "owner" && (
          <>
            {selectedUser.store_count === 0 && <h1 className="text-black">No Store</h1>}
            {selectedUser.stores?.map((store) => (
              <>
                <div key={store.id}>
                  <h3 className="text-lg font-medium text-secondary-content">
                    Store ID
                  </h3>
                  <p className="mt-1 text-lg text-primary">
                    {store.id || "N/A"}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-secondary-content">
                    Store's Rating
                  </h3>

                  <p className="mt-1 text-lg text-yellow-500 font-semibold">
                    {store.averageRating
                      ? `${store.averageRating} / 5`
                      : "Rating N/A"}
                  </p>
                </div>
              </>
            ))}
          </>
        )}
      </div>
    </div>
    </div>
  )
}

export default AdminUserDetailsPage