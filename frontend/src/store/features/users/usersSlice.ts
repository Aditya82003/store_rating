import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AuthUser } from "../auth/authSlice";
import type { AxiosError } from "axios";
import axiosInstance from "../../../lib/axios";
import type { FormDataState } from "../../../pages/AdminAddUserPage";


export type User = {
    user: AuthUser
    stores?: {
        id: string
        name: string
        email: string
        address: string
        ownerId: string
        averageRating: string
        ratingCount: number
    }[]
    store_count?: number
    averageRating?: string
    totalRating?: number
}

type UserState = {
    items: AuthUser[],
    selectedUser: User | null
    isLoading: boolean
    error: string | null
    totalCount: number
    currentPage: number
}

export const fetchAllUserByAdminThunk = createAsyncThunk<any, {sortBy?: string;order?: string;name?: string | undefined;email?: string | undefined;role?: string | undefined;address?: string | undefined;},{rejectValue:string}>("user/fetchAllUserByAdmin", async (filter, { rejectWithValue }) => {
    try {
        const res = await axiosInstance("/admin/users", {
            params: filter
        })
        return res.data.data

    } catch (error) {
        const err = error as AxiosError<{ message: string }>;
        const errorMsg = err.response?.data?.message || "Failed To Fetch All Users";
        return rejectWithValue(errorMsg)
    }
})

export const fetchUserByIdThunk = createAsyncThunk<User, string>("user/fetchUserById", async (userId, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.get(`/admin/users/${userId}`)
        return res.data.data as User
    } catch (error) {
        const err = error as AxiosError<{ message: string }>;
        const errorMsg = err.response?.data?.message || "Failed To Fetch  Users details";
        return rejectWithValue(errorMsg)
    }
})

export const createUserByAdminThunk = createAsyncThunk<AuthUser, FormDataState>("user/createByAdmin", async (formData, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.post("/admin/users", formData)
        console.log(res.data)
        return res.data as AuthUser
    } catch (error) {
        const err = error as AxiosError<{ message: string }>;
        const errorMsg = err.response?.data?.message || "Failed To create  Users";
        return rejectWithValue(errorMsg)
    }
})

const initialState: UserState = {
    items: [],
    selectedUser: null,
    isLoading: false,
    error: null,
    totalCount: 0,
    currentPage: 1
}
const usersSlice = createSlice({
    name: "users",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            //Fetch All user by admin
            .addCase(fetchAllUserByAdminThunk.pending, (state) => {
                state.isLoading = true
                state.error = null
            })
            .addCase(fetchAllUserByAdminThunk.fulfilled, (state, action) => {
                state.isLoading = false
                state.items = action.payload.users
                state.currentPage = action.payload.pagination.currentPage
                state.totalCount = action.payload.pagination.totalUsers
            })
            .addCase(fetchAllUserByAdminThunk.rejected, (state, action) => {
                state.isLoading = false
                state.error = action.payload as string || "Failed to fetch users"
            })
            .addCase(fetchUserByIdThunk.pending, (state) => {
                state.isLoading = true
                state.error = null
            })
            .addCase(fetchUserByIdThunk.fulfilled, (state, action) => {
                state.isLoading = false
                if ("store" in action.payload) {
                    state.selectedUser = {
                        user: action.payload.user,
                        averageRating: action.payload.averageRating,
                        totalRating: action.payload.totalRating,
                        store_count: action.payload.store_count,
                        stores: action.payload.stores
                    }
                } else {
                    state.selectedUser = action.payload
                }

            })
            .addCase(fetchUserByIdThunk.rejected, (state, action) => {
                state.isLoading = false,
                state.error = action.payload as string || "Failed to fetch user Details"
            })
            //create User by Admin
            .addCase(createUserByAdminThunk.pending, (state) => {
                state.isLoading = true
                state.error = null
            })
            .addCase(createUserByAdminThunk.fulfilled, (state, action) => {
                state.isLoading = false
                state.items.push(action.payload)
            })
            .addCase(createUserByAdminThunk.rejected, (state, action) => {
                state.isLoading = false
                state.error = action.payload as string || "Failed to create User"
            })
    }
})

export default usersSlice.reducer