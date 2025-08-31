import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/axios";
import type { StoreFormDataState } from "../../../pages/AdminAddStorePage";

export type StoreState = {
    id: string
    name: string
    email: string
    address: string
    ownerId?: string
    owner?: {
        id: string
        name: string
        email: string
    }
    rating?: {
        id: string
        rating: number
        userId: string
        storeId: string
    }
    averageRating?: string
    userRating?: number
    ratingId?: string
}

type AdminStoreResponse = {
    stores: StoreState[];
    pagination: {
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
};

type StoreSliceState = {
    stores: StoreState[]
    isStoreLoading: boolean
    error: string | null
    totalCount: number
    currentPage: number
}

export const fetchStores = createAsyncThunk<AdminStoreResponse, { sortBy: string; order: string; name?: string | undefined; email?: string | undefined; address?: string | undefined; }>("store/fetchStore", async (filter, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.get('/admin/stores', {
            params: filter
        })

        return res.data.data as AdminStoreResponse

    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch stores");
    }
})

export const createStoreByAdminThunk = createAsyncThunk<StoreState, StoreFormDataState>("store/createStoreByAdmin", async (formData, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.post('/admin/stores', formData)
        return res.data.data as StoreState

    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch stores");
    }
})

export const submitStoreRatingThunk = createAsyncThunk<any, { storeId: string, rating: number }>("store/submitRating", async (data, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.post('/users/ratings', data)
        return res.data.data
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to submit  stores rating");
    }
})

export const modifyStoreRatingThunk = createAsyncThunk<any, { ratingId: string, rating: number }>("store/modifyRating", async ({ ratingId, rating }, { rejectWithValue }) => {
    try {
        const res=await axiosInstance.put(`/users/ratings/${ratingId}`, { rating })
        return res.data
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to submit  stores rating");
    }
})


export const fetchUserStoresThunk = createAsyncThunk<StoreState[], { name?: string, address?: string } | void>("store/fetchStores", async (filter, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.get("/users/stores", {
            params: filter,
        })
        return res.data.storeList as StoreState[]

    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to fetch stores");
    }
})

const initialState: StoreSliceState = {
    stores: [],
    isStoreLoading: false,
    error: null,
    totalCount: 0,
    currentPage: 1
}

const storesSlice = createSlice({
    name: "store",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            //fetchUserStore
            .addCase(fetchUserStoresThunk.pending, (state) => {
                state.isStoreLoading = true
                state.error = null
            })
            .addCase(fetchUserStoresThunk.fulfilled, (state, action) => {
                state.isStoreLoading = false
                state.stores = action.payload
            })
            .addCase(fetchUserStoresThunk.rejected, (state, action) => {
                state.isStoreLoading = false
                state.error = action.payload as string || "Failed to fetched User Store"
            })
            //fetchAdminStores
            .addCase(fetchStores.pending, (state) => {
                state.isStoreLoading = true;
                state.error = null;
            })
            .addCase(fetchStores.fulfilled, (state, action) => {
                state.isStoreLoading = false;
                state.stores = action.payload.stores
                state.currentPage = action.payload.pagination?.page
                state.totalCount = action.payload.pagination.total
            })
            .addCase(fetchStores.rejected, (state, action) => {
                state.isStoreLoading = false;
                state.error = (action.payload as string) || "Failed to fetch stores";
            })
            //createStore
            .addCase(createStoreByAdminThunk.pending, (state) => {
                state.isStoreLoading = true;
                state.error = null;
            })
            .addCase(createStoreByAdminThunk.fulfilled, (state, action) => {
                state.isStoreLoading = false;
                state.stores.push(action.payload)
                state.totalCount += 1;
            })
            .addCase(createStoreByAdminThunk.rejected, (state, action) => {
                state.isStoreLoading = false;
                state.error = (action.payload as string) || "Failed to create store";
            })
            //submit rating
            .addCase(submitStoreRatingThunk.pending, (state) => {
                state.isStoreLoading = true
                state.error = null
            })
            .addCase(submitStoreRatingThunk.fulfilled, (state, action) => {
                state.isStoreLoading = false
                const { rating, newAverageRating } = action.payload

                const storeId = state.stores.findIndex(store => store.id === rating.id)
                if (storeId != -1) {
                    state.stores[storeId].rating = rating
                    state.stores[storeId].averageRating = newAverageRating
                }
            })
            .addCase(submitStoreRatingThunk.rejected, (state, action) => {
                state.isStoreLoading = false
                state.error = action.payload as string || "Failed to submit rating"
            })
            .addCase(modifyStoreRatingThunk.pending, (state) => {
                state.isStoreLoading = true
                state.error = null
            })
            .addCase(modifyStoreRatingThunk.fulfilled, (state, action) => {
                state.isStoreLoading = false
                const { newUserRating } = action.payload
                const storeId = state.stores.findIndex(store => store.id === newUserRating.id)
                if (storeId != -1) {
                    state.stores[storeId].rating = newUserRating
                }
            })
            .addCase(modifyStoreRatingThunk.rejected, (state, action) => {
                state.isStoreLoading = false
                state.error = action.payload as string || "Failed to modify Rating"
            })


    }


})

export default storesSlice.reducer