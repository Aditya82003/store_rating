import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/axios";
import type { AxiosError } from "axios";

type AdminDashboardState = {
    stats: {
        totalUsers: number
        totalStore: number
        totalRating: number
    },
    isLoading: boolean
    error: string | null
}

export const getAdminDashboardStats = createAsyncThunk<{ totalUsers: number, totalStore: number, totalRating: number }, void>("admin/getDashboardStats", async (_, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.get('/admin/dashboard')
        return res.data.data as { totalUsers: number, totalStore: number, totalRating: number }
    } catch (error) {
        const err = error as AxiosError<{ message: string }>;
        const errorMsg = err.response?.data?.message || "Cant Fetch Admin Dashboard Stats";
        return rejectWithValue(errorMsg)
    }
})

const initialState: AdminDashboardState = {
    stats: {
        totalUsers: 0,
        totalStore: 0,
        totalRating: 0
    },
    isLoading: false,
    error: null
}

const adminDashboardSlice = createSlice({
    name: "adminDashboard",
    initialState,
    reducers: {},
    extraReducers:(builder)=>{
        builder
        .addCase(getAdminDashboardStats.pending,(state)=>{
            state.isLoading=true
            state.error=null
        })
        .addCase(getAdminDashboardStats.fulfilled,(state,action)=>{
            state.isLoading=false
            state.stats.totalUsers=action.payload.totalUsers
            state.stats.totalStore=action.payload.totalStore
            state.stats.totalRating=action.payload.totalRating
        })
        .addCase(getAdminDashboardStats.rejected,(state,action)=>{
            state.isLoading=false,
            state.error=action.payload as string || "Failed to fetch Admin Dashboard Stats"

        })
    }
})

export default adminDashboardSlice.reducer