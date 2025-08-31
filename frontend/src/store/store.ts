import { configureStore } from "@reduxjs/toolkit";
import authReducer from './features/auth/authSlice'
import adminDashboardReducer from './features/adminDashboard/adminDashboardSlice'
import storesReducer from './features/stores/storesSlice'
import usersReducer from './features/users/usersSlice'
import storeOwnerDashboardReducer from './features/storeOwnerDashboard/storeOwnerDashboardSlice'

export const store = configureStore({
    reducer:{
        auth:authReducer,
        users:usersReducer,
        stores:storesReducer,
        adminDashboard:adminDashboardReducer,
        storeOwnerDashboard:storeOwnerDashboardReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch