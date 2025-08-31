import { useEffect, useState, type FC } from "react"
import { useAppDispatch, useAppSelector } from "../hooks/hooks"
import { TbLoaderQuarter } from "react-icons/tb"
import toast from "react-hot-toast"
import { fetchUserStoresThunk, modifyStoreRatingThunk, submitStoreRatingThunk } from "../store/features/stores/storesSlice"
import StoreCard from "../components/user/StoreCard"

export type HandleRateOrUpdateStoreArgs = {
    storeId: string;
    ratingValue: number;
    existingRatingId?: string | null;
};

const UserDashboardPage: FC = () => {
    const dispatch = useAppDispatch()
    const { stores, isStoreLoading, error } = useAppSelector((state) => state.stores)
    const [ratingError, setRatingError] = useState(null)

    const [searchTerm, setSearchTerm] = useState("");
    const [searchAddress, setSearchAddress] = useState("");

    useEffect(() => {
        const filter: { name?: string, address?: string } = {}

        if (searchTerm) filter.name = searchTerm
        if (searchAddress) filter.address = searchAddress

        dispatch(fetchUserStoresThunk(filter));
    }, [dispatch, searchTerm, searchAddress])

    useEffect(() => {
        if (ratingError) {
            toast.error(ratingError);
        }
    }, [ratingError]);

    // Show toast when error from store changes
    useEffect(() => {
        if (error) {
            toast.error(error);
        }
    }, [error]);

    const handleRateOrUpdateStore = async ({ storeId, ratingValue, existingRatingId }: HandleRateOrUpdateStoreArgs) => {
        try {
            setRatingError(null)
            if (existingRatingId) {
                const res = await dispatch(modifyStoreRatingThunk({
                    ratingId: existingRatingId,
                    rating: ratingValue
                })).unwrap()
                console.log(res)
            } else {
                await dispatch(submitStoreRatingThunk({
                    storeId,
                    rating: ratingValue
                })).unwrap()
            }
            dispatch(fetchUserStoresThunk({}))
        } catch (error: any) {
            setRatingError(error.message || "Failed to submit rating");
        }
    }

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-center pt-4 text-3xl font-bold mb-6 text-primary">
                Registered Stores
            </h1>
            <form
                onSubmit={handleSearch}
                className="mb-6 bg-white p-4 rounded-lg shadow text-black"
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label
                            htmlFor="searchTerm"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Search by Name
                        </label>
                        <input
                            type="text"
                            id="searchTerm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Store Name..."
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="searchAddress"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Search by Address
                        </label>
                        <input
                            type="text"
                            id="searchAddress"
                            value={searchAddress}
                            onChange={(e) => setSearchAddress(e.target.value)}
                            placeholder="Store Address..."
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        />
                    </div>
                    <div className="md:self-end">
                        <button
                            type="submit"
                            className="w-full md:w-auto bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Search
                        </button>
                    </div>
                </div>
            </form>
            {isStoreLoading === true && <TbLoaderQuarter className="size-6 animate-spin" />}
            {isStoreLoading === false && stores.length === 0 && (
                <p className="text-center text-gray-500">
                    No stores found matching your criteria.
                </p>
            )}
            {isStoreLoading === false && stores.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stores.map((store) => (
                        <StoreCard
                            key={store.id}
                            store={store}
                            onRateOrUpdate={handleRateOrUpdateStore}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default UserDashboardPage