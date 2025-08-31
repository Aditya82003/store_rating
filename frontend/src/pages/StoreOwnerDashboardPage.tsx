import { useEffect, type FC } from "react"
import { useAppDispatch, useAppSelector } from "../hooks/hooks"
import { fetchStoreOwnerData } from "../store/features/storeOwnerDashboard/storeOwnerDashboardSlice"
import toast from "react-hot-toast"

const StoreOwnerDashboardPage:FC = () => {
  const dispatch=useAppDispatch()
  const {stores,isLoading,error}=useAppSelector((state)=>state.storeOwnerDashboard)

  useEffect(()=>{
    dispatch(fetchStoreOwnerData())
  },[dispatch])
  console.log(stores)

  if(isLoading){
    return (<h1>Loading</h1>)
  }
  if(!isLoading && error){
    toast.error(error)
  }

  return (
     <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-secondary-conten mb-8 tracking-tight">
        My Stores Dashboard
      </h1>

      {stores.map((store) => (
        <div key={store.storeId} className="mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md mb-4">
            <h2 className="text-2xl font-semibold text-secondary-content mb-4">
              {store.storeName}
            </h2>
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Average Store Rating
              </h3>
              <p className="text-5xl font-bold text-yellow-500">
                {store.averageRating} / 5
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-4">
                Users Who Rated This Store
              </h3>
              {store.ratedByUsers && store.ratedByUsers.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-secondary">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-primary uppercase tracking-wider">
                          User Name
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-primary uppercase tracking-wider">
                          User Email
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold   text-primary uppercase tracking-wider">
                          Rating Given
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {store.ratedByUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {user.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600 font-semibold">
                            {user.rating} / 5
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-center text-gray-500 py-4">
                  No users have rated this store yet.
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StoreOwnerDashboardPage