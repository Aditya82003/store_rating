import { useEffect, useState, type FC } from "react"
import { Link } from "react-router"
import { useAppDispatch, useAppSelector } from "../hooks/hooks"
import { fetchStores } from "../store/features/stores/storesSlice"
import { TbLoaderQuarter } from "react-icons/tb"
import toast from "react-hot-toast"
import StoreTable from "../components/admin/StoreTable"

type Filter = {
  name?: string
  email?: string
  address?: string
}

const AdminStoreListPage: FC = () => {
  const dispatch = useAppDispatch()
  const { stores, isStoreLoading, error } = useAppSelector((state) => state.stores)
  const [filters, setFilters] = useState<Filter>({});
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "ASC",
  });

  useEffect(() => {
    const queryParams = {
      ...filters,
      sortBy: sortConfig.key,
      order: sortConfig.direction
    }
    dispatch(fetchStores(queryParams))
  }, [dispatch, filters, sortConfig])

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFilters({ ...filters, [name]: value });
  }

  const handleSort = (key: string) => {
    let direction = "ASC";
    if (sortConfig.key === key && sortConfig.direction === "ASC") {
      direction = "DEC";
    }
    console.log(direction)
    setSortConfig({ key, direction });
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl md:text-3xl font-bold text-secondary-content">Manage Stores</h1>
        <Link
          to="/admin/stores/add"
          className="bg-accent text-base-100 font-semibold hover:text-primary hover:bg-accent/80 py-2 px-3 rounded-lg shadow-lg"
        >
          Add New Store
        </Link>
      </div>

      {/* Filter Section */}
      <div className="mb-6 p-4 bg-white rounded-lg">
        <h2 className="text-xl font-semibold mb-3 text-secondary-content">
          Filter Stores
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Filter by Store Name"
            value={filters.name}
            onChange={handleFilterChange}
            className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <input
            type="text"
            name="email"
            placeholder="Filter by Email"
            value={filters.email}
            onChange={handleFilterChange}
            className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <input
            type="text"
            name="address"
            placeholder="Filter by Address"
            value={filters.address}
            onChange={handleFilterChange}
            className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>

      {isStoreLoading && (
        <div className="w-full  flex justify-center items-center">
          <TbLoaderQuarter className="size-12 animate-spin text-primary" />
        </div>
        )}
      {error && toast.error(error as string)}
      {isStoreLoading === false &&
        stores.length === 0 &&
        !Object.values(filters).some((f) => f !== "") && (
          <p className="text-center text-gray-500">
            No stores found. Add some!
          </p>
        )}
      {isStoreLoading === false &&
        stores.length === 0 &&
        Object.values(filters).some((f) => f !== "") && (
          <p className="text-center text-gray-500">
            No stores match the current filters.
          </p>
        )}
      {isStoreLoading===false && stores.length > 0 && (
        <StoreTable
          stores={stores}
          onSort={handleSort}
          sortConfig={sortConfig}
        />
      )}
    </div>
  )
}

export default AdminStoreListPage