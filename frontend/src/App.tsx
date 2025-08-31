import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import Navbar from "./components/common/Navbar"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import { useEffect } from "react"
import { checkAuthThunk } from "./store/features/auth/authSlice"
import { useAppDispatch, useAppSelector } from "./hooks/hooks"
import { Toaster } from "react-hot-toast"
import ProtectedRoute from "./components/common/ProtectedRoutes"
import ProfilePage from "./pages/ProfilePage"
import AdminDashboardPage from "./pages/AdminDashboardPage"
import AdminUserListPage from "./pages/AdminUserListPage"
import AdminAddUserPage from "./pages/AdminAddUserPage"
import AdminUserDetailsPage from "./pages/AdminUserDetailsPage"
import AdminStoreListPage from "./pages/AdminStoreListPage"
import AdminAddStorePage from "./pages/AdminAddStorePage"
import UserDashboardPage from "./pages/UserDashboardPage"
import StoreOwnerDashboardPage from "./pages/StoreOwnerDashboardPage"

function App() {
  const dispatch = useAppDispatch()
  const { authUser, role } = useAppSelector((state) => state.auth)
  useEffect(() => {
    dispatch(checkAuthThunk())
  }, [dispatch])

  const getHomeRoute = () => {
    if (!authUser) return "/login";
    if (role === "admin") return "/admin/dashboard";
    if (role === "user") return "/dashboard";
    if (role === "owner") return "/store-owner/dashboard";
    return "/login";
  };

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <div className="bg-primary/10">
          <div className="container mx-auto h-[calc(100vh-4.5rem)]">
            <Routes>
              <Route
                path="/"
                element={<Navigate to={getHomeRoute()} replace />}
              />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              <Route element={<ProtectedRoute allowedRoles={["admin", "user", "owner"]} />}>
                <Route path="/profile" element={<ProfilePage />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
                <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                <Route path="/admin/users" element={<AdminUserListPage />} />
                <Route path="/admin/users/add" element={<AdminAddUserPage />} />
                <Route
                  path="/admin/users/:userId"
                  element={<AdminUserDetailsPage />}
                />
                <Route path="/admin/stores" element={<AdminStoreListPage />} />
                <Route path="/admin/stores/add" element={<AdminAddStorePage />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
                <Route path="/dashboard" element={<UserDashboardPage />} />
              </Route>

              <Route element={<ProtectedRoute allowedRoles={["owner"]} />}>
                <Route
                  path="/store-owner/dashboard"
                  element={<StoreOwnerDashboardPage />}
                />
              </Route>
            </Routes>
          </div>
        </div>
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#333',
              color: '#fff',
            },
          }}
        />
      </BrowserRouter>
    </>
  )
}

export default App
