import { Link } from "react-router";
import { FaSort, FaSortUp, FaSortDown } from "react-icons/fa";
import type { AuthUser } from "../../store/features/auth/authSlice";

type UserTableState={
    users:AuthUser[]
    onSort:(key:string)=>void
    sortConfig:{
        key:string,
        direction:string
    }
}
const UserTable = ({ users,onSort,sortConfig }:UserTableState) => {

  const getSortIcon = (key:string) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <FaSort className="inline ml-1 text-accent" />;
    }
    if (sortConfig.direction === "ascending") {
      return <FaSortUp className="inline ml-1 text-accent" />;
    }
    return <FaSortDown className="inline ml-1 text-accent" />;
  };

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
      <table className="min-w-full divide-y divide-secondary">
        <thead className="bg-gray-50">
          <tr>
            <th
              scope="col"
              onClick={() => onSort("name")}
              className="px-6 py-3 text-left text-sm font-medium text-primary uppercase tracking-wider cursor-pointer hover:bg-base-300/50"
            >
              Name {getSortIcon("name")}
            </th>
            <th
              scope="col"
              onClick={() => onSort("email")}
              className="px-6 py-3 text-left text-sm font-medium text-primary uppercase tracking-wider cursor-pointer hover:bg-base-300/50"
            >
              Email {getSortIcon("email")}
            </th>
            <th
              scope="col"
              onClick={() => onSort("role")}
              className="px-6 py-3 text-left text-sm font-medium text-primary uppercase tracking-wider cursor-pointer hover:bg-base-300/50"
            >
              Role {getSortIcon("role")}
            </th>
            <th
              scope="col"
              onClick={() => onSort("address")}
              className="px-6 py-3 text-left text-sm font-medium text-primary uppercase tracking-wider cursor-pointer hover:bg-base-300/50"
            >
              Address {getSortIcon("address")}
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-sm font-medium text-primary uppercase tracking-wider cursor-pointer hover:bg-base-300/50"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-secondary-content">
                {user.name || "NA"}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {user.email || "NA"}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {user.role || "NA"}
              </td>
              <td
                className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate"
                title={user.address}
              >
                {user.address || "NA"}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <Link
                  to={`/admin/users/${user.id}`}
                  className="text-indigo-600 hover:text-indigo-900"
                >
                  View Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
