import type { StoreState } from '../../store/features/stores/storesSlice'
import { FaSort, FaSortDown, FaSortUp } from 'react-icons/fa'

type StoreTableState = {
    stores: StoreState[]
    onSort: (key: string) => void
    sortConfig: {
        key: string,
        direction: string
    }
}
const StoreTable = ({ stores, onSort, sortConfig }:StoreTableState) => {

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
              Store Name {getSortIcon("name")}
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
              onClick={() => onSort("address")}
              className="px-6 py-3 text-left text-sm font-medium text-primary uppercase tracking-wider cursor-pointer hover:bg-base-300/50"
            >
              Address {getSortIcon("address")}
            </th>
            <th
              scope="col"
              onClick={() => onSort("averageRating")}
              className="px-6 py-3 text-left text-sm font-medium text-primary uppercase tracking-wider cursor-pointer hover:bg-base-300/50"
            >
              Overall Rating {getSortIcon("averageRating")}
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {stores.map((store) => (
            <tr key={store.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-secondary-content">
                {store.name}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {store.email || "N/A"}
              </td>
              <td
                className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate"
                title={store.address}
              >
                {store.address}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-500 font-semibold">
                {store.averageRating ? store.averageRating : "Not Rated"} / 5
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StoreTable