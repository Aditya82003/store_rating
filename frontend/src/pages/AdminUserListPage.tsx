import { useEffect, useState, type FC } from "react"
import { Link } from "react-router"
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { fetchAllUserByAdminThunk } from "../store/features/users/usersSlice";
import { TbLoaderQuarter } from "react-icons/tb";
import toast from "react-hot-toast";
import UserTable from "../components/admin/UserTable";

type Filter = {
  name?: string
  email?: string
  role?: string
  address?: string
}

const AdminUserListPage: FC = () => {
  const dispatch = useAppDispatch()
  const { items, isLoading,error } = useAppSelector((state) => state.users)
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
    dispatch(fetchAllUserByAdminThunk(queryParams))
  },[dispatch,filters,sortConfig])

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFilters({ ...filters, [name]: value });
  };

  const handleSort = (key:string) => {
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
        <h1 className="text-xl md:text-3xl font-bold text-secondary-content">Manage Users</h1>
        <Link
          to="/admin/users/add"
          className="bg-accent text-base-100 font-semibold hover:text-primary hover:bg-accent/80 py-2 px-3 rounded-lg shadow-lg"
        >
          Add New User
        </Link>
      </div>

      {/* Filter Section */}
      <div className="mb-6 p-4 bg-white shadow-md rounded-lg">
        <h2 className="text-xl font-semibold mb-3 text-secondary-content">
          Filter Users
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Filter by Name"
            value={filters.name||""}
            onChange={handleFilterChange}
            className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <input
            type="email"
            name="email"
            placeholder="Filter by Email"
            value={filters.email ||""}
            onChange={handleFilterChange}
            className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <input
            type="text"
            name="address"
            placeholder="Filter by Address"
            value={filters.address || ""}
            onChange={handleFilterChange}
            className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <select
            name="role"
            value={filters.role || ""}
            onChange={handleFilterChange}
            className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent  "
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
            <option value="owner">Owner</option>
          </select>
        </div>
      </div>

      {isLoading === true && (
        <div className="w-full  flex justify-center items-center">
          <TbLoaderQuarter className="size-12 animate-spin text-primary" />
        </div>
        )}
      {error && (toast.error(error)) }
      {isLoading===false &&
        items.length === 0 &&
        !Object.values(filters).some((f) => f !== "") && (
          <p className="text-center text-gray-500">No users found. Add some!</p>
        )} 
       {isLoading === false &&
        items.length === 0 &&
        Object.values(filters).some((f) => f !== "") && (
          <p className="text-center text-gray-500">
            No users match the current filters.
          </p>
        )}
      {isLoading===false && items.length > 0 && (
        <UserTable users={items} onSort={handleSort} sortConfig={sortConfig}/>
        
      )}
    </div>
  )
}

export default AdminUserListPage