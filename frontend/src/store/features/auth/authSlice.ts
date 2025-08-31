import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../../lib/axios";
import type { AxiosError } from "axios";
import type { LogInState } from "../../../pages/LoginPage";
import type { RegisterState } from "../../../pages/RegisterPage";


export type AuthUser = {
    id: string,
    name: string,
    email: string,
    address: string,
    role: "admin" | "user" | "owner"
}

type AuthState = {
    authUser: AuthUser | null
    isLoggingIn: boolean,
    isRegistering: boolean,
    isCheckAuth: boolean,
    isUpdatingPassword: boolean,
    message?:string|null
    role: "admin" | "user" | "owner" | null
    error: string | null
}

export const checkAuthThunk = createAsyncThunk<AuthUser, void, { rejectValue: string }>('auth/check', async (_, thunkAPI) => {
    try {
        const res = await axiosInstance.get('/auth/check');
        return res.data.data.user as AuthUser
    } catch (err: any) {
        return thunkAPI.rejectWithValue(err.response?.data?.message || "Authentication check failed");
    }
})

export const logInThunk = createAsyncThunk<AuthUser, LogInState, { rejectValue: string }>('auth/signin', async (logInFormData, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.post('/auth/login', logInFormData);
        return res.data.data.user as AuthUser
    } catch (error) {
        const err = error as AxiosError<{ message: string }>;
        const errorMsg = err.response?.data?.message || "SignIn failed";
        return rejectWithValue(errorMsg);
    }
})


export const registerUserThunk = createAsyncThunk<AuthUser, RegisterState, { rejectValue: string }>('auth/signup', async (registerFormData, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.post('/auth/register', registerFormData);
        return res.data.data.user as AuthUser
    } catch (error) {
        const err = error as AxiosError<{ message: string }>;
        const errorMsg = err.response?.data?.message || "Signup failed";
        return rejectWithValue(errorMsg);
    }
})


export const logOutThunk = createAsyncThunk<void, void, { rejectValue: string }>('auth/logout', async (_, { rejectWithValue }) => {
    try {
        await axiosInstance.post('/auth/logout', {}, { withCredentials: true })
        return
    } catch (error) {
        const err = error as AxiosError<{ message: string }>;
        const errorMsg = err.response?.data?.message || "Logout Failed";
        return rejectWithValue(errorMsg);
    }
})

export const updatePasswordThunk = createAsyncThunk<string, { oldPassword: string, newPassword: string },{ rejectValue: string }>("auth/updatePassword", async (data, { rejectWithValue }) => {
    try {
        const res = await axiosInstance.put('/users/update-password', data)
        return res.data.message as string
    } catch (error) {
        const err = error as AxiosError<{ message: string }>;
        const errorMsg = err.response?.data?.message || "Update Password Failed";
        return rejectWithValue(errorMsg)
    }
})



const initialState: AuthState = {
    authUser: null,
    isLoggingIn: false,
    isRegistering: false,
    isCheckAuth: true,
    isUpdatingPassword: false,
    message:null,
    role: null,
    error: null

}
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            //check auth
            .addCase(checkAuthThunk.pending, (state) => {
                state.isCheckAuth = true
            })
            .addCase(checkAuthThunk.fulfilled, (state, action) => {
                state.isCheckAuth = false
                state.authUser = action.payload
                state.role = action.payload.role
                state.error = null
            })
            .addCase(checkAuthThunk.rejected, (state, action) => {
                state.isCheckAuth = false
                state.error = action.payload || "Check Auth Failed Please login again"
            })
            //login
            .addCase(logInThunk.pending, (state) => {
                state.isLoggingIn = true
                state.error = null
            })
            .addCase(logInThunk.fulfilled, (state, action) => {
                state.isLoggingIn = false,
                state.authUser = action.payload
                state.role = action.payload.role
            })
            .addCase(logInThunk.rejected, (state, action) => {
                state.isLoggingIn = false
                state.error = action.payload || "Login failed"
            })
            //register
            .addCase(registerUserThunk.pending, (state) => {
                state.isRegistering = true
                state.error = null
            })
            .addCase(registerUserThunk.fulfilled, (state, action) => {
                state.isRegistering = false
                state.authUser = action.payload
            })
            .addCase(registerUserThunk.rejected, (state, action) => {
                state.isRegistering = false
                state.error = action.payload || "Register failed"
            })
            //logout
            .addCase(logOutThunk.fulfilled, (state) => {
                state.authUser = null
                state.role = null
                state.error = null
            })
            .addCase(logOutThunk.rejected, (state, action) => {
                state.error = action.payload || "unavailable to logout"
            })
            //updatePassword
            .addCase(updatePasswordThunk.fulfilled, (state, action) => {
                state.isUpdatingPassword = false;
                state.message= action.payload; 
            })
            .addCase(updatePasswordThunk.rejected, (state, action) => {
                state.isUpdatingPassword= false;
                state.error = action.payload as string;
            })
            .addCase(updatePasswordThunk.pending, (state) => {
                state.isUpdatingPassword= true;
                state.error = null;
            });

    }
})

export default authSlice.reducer