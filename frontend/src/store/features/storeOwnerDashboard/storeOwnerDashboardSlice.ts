import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/axios";

type storeOwnerState = {
    storeId: string;
    storeName: string;
    averageRating: string;
    ratedByUsers: {
        id: string;
        name: string;
        email: string;
        address: string | null;
        rating: number;
    }[];
}

type StoreOwnerDashboardState = {
    stores: storeOwnerState[];
    isLoading: boolean
    error: string | null;
}

export const fetchStoreOwnerData = createAsyncThunk<storeOwnerState[],void>("storeOwnerDashboard/fetchStoreOwnerData",async (_, {rejectWithValue }) => {
        try {
            const res= await axiosInstance.get('/storeOwner/dashboard')
            return res.data.dashboard as storeOwnerState[]
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

const initialState: StoreOwnerDashboardState = {
    stores: [],
    isLoading: false,
    error: null
}

const storeOwnerDashboardSlice = createSlice({
    name: "storeOwnerDashboard",
    initialState,
    reducers: {},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchStoreOwnerData.pending,(state)=>{
            state.isLoading=true
            state.error=null
        })
        .addCase(fetchStoreOwnerData.fulfilled,(state,action)=>{
            state.isLoading=false
            state.stores=action.payload
        })
        .addCase(fetchStoreOwnerData.rejected,(state,action)=>{
            state.isLoading=false
            state.error=action.payload as string || "Failed To Fetch Stats"
        })
    }
})

export default storeOwnerDashboardSlice.reducer