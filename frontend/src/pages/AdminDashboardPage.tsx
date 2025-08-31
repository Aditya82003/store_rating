import { useEffect, type FC } from "react"
import { useAppDispatch, useAppSelector } from "../hooks/hooks"
import { TbLoaderQuarter } from "react-icons/tb"
import { getAdminDashboardStats } from "../store/features/adminDashboard/adminDashboardSlice"
import { FaUser } from "react-icons/fa"

const AdminDashboardPage: FC = () => {
  const dispatch = useAppDispatch()
  const { stats, isLoading, error } = useAppSelector((state) => state.adminDashboard)

  useEffect(() => {
    dispatch(getAdminDashboardStats())
  }, [dispatch])

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl md:text-4xl text-center font-bold mb-6 text-primary mt-4 tracking-tighter">
        System Administrator Dashboard
      </h1>
      {isLoading === true && (
        <div className="flex justify-center items-center h-32">
          <TbLoaderQuarter className="size-8 animate-spin text-gray-500" />
        </div>
      )}

      {!isLoading && error && (
        <p className="text-red-600 font-medium text-center">{error}</p>
      )}


      {isLoading === false && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-md text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
            <div className="flex w-full items-center gap-2 justify-center">
              <FaUser size={20} />
              <h2 className="text-lg md:text-xl font-semibold text-secondary-content mb-2">
                Total Users
              </h2>
            </div>
            <p className="text-3xl md:text-4xl font-bold text-accent">{stats.totalUsers}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
            <h2 className="text-lg md:text-xl font-semibold text-secondary-content mb-2">
              Total Stores
            </h2>
            <p className="text-3xl md:text-4xl font-bold text-accent">{stats.totalStore}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
            <h2 className="text-lg md:text-xl font-semibold text-secondary-content mb-2">
              Total Submitted Ratings
            </h2>
            <p className="text-3xl md:text-4xl font-bold text-accent">{stats.totalRating}</p>
          </div>
        </div>

      )}
    </div>
  )
}

export default AdminDashboardPage