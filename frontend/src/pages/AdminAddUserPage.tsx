import { useState, type ChangeEvent, type FC, type FormEvent } from "react"
import { useAppDispatch, useAppSelector } from "../hooks/hooks"
import { useNavigate } from "react-router"
import { TbLoaderQuarter } from "react-icons/tb"
import toast from "react-hot-toast"
import { createUserByAdminThunk } from "../store/features/users/usersSlice"

export type FormDataState = {
  name: string
  email: string
  password: string
  address: string
  role: "admin" | "user" | "owner"
}
type ErrorState = Partial<FormDataState>
const AdminAddUserPage: FC = () => {
  const dispatch = useAppDispatch()
  const { error, isLoading } = useAppSelector((state) => state.users)
  const navigate = useNavigate()
  const [formData, setFormData] = useState<FormDataState>({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "user",
  })
  const [errors, setErrors] = useState<ErrorState>({})

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prevState) => ({
      ...prevState,
      [name]: value
    }))

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  }

  const validateForm = () => {
    const newErrors: ErrorState = {};
    if (formData.name.length < 10 || formData.name.length > 60) {
      newErrors.name = "Name must be Min 20 and Max 60 characters.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
    if (!passwordRegex.test(formData.password)) {
      newErrors.password = "Password: 8-16 chars, 1 uppercase, 1 special char.";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Address is required.";
    } else if (formData.address.length > 400) {
      newErrors.address = "Address cannot exceed 400 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      const res = await dispatch(createUserByAdminThunk(formData)).unwrap()
      console.log(res)
      setFormData({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "user",
      })
      setErrors({})
      toast.success("User created")
    } catch (error) {
      toast.error(error as string || "Failed to create User")
    }
  }


  return (
    <div className="container mx-auto flex items-center justify-center w-full h-[calc(100vh-4rem)] p-4">
      <div className="w-full max-w-2xl mx-auto bg-white p-8  rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-primary mb-6">Add New User</h1>
        {error && (toast.error(error))}
        <form onSubmit={handleSubmit} noValidate>
          {/* Name */}
          <div className="mb-4">
            <label
              className="block text-secondary-content text-md font-bold mb-2"
              htmlFor="name"
            >
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={`shadow appearance-none border ${errors.name ? "border-red-500" : "border-gray-300"
                } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
            />
            {errors.name && (
              <p className="text-red-500 text-xs italic">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label
              className="block text-secondary-content text-md font-bold mb-2"
              htmlFor="email"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={`shadow appearance-none border ${errors.email ? "border-red-500" : "border-gray-300"
                } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs italic">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              className="block text-secondary-content text-md font-bold mb-2"
              htmlFor="password"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              required
              className={`shadow appearance-none border ${errors.password ? "border-red-500" : "border-gray-300"
                } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs italic">{errors.password}</p>
            )}
          </div>

          {/* Address */}
          <div className="mb-4">
            <label
              className="block text-secondary-content text-md font-bold mb-2"
              htmlFor="address"
            >
              Address
            </label>
            <input
              name="address"
              id="address"
              value={formData.address}
              onChange={handleChange}
              required
              className={`shadow appearance-none border ${errors.address ? "border-red-500" : "border-gray-300"
                } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
            ></input>
            {errors.address && (
              <p className="text-red-500 text-xs italic">{errors.address}</p>
            )}
          </div>

          {/* Role */}
          <div className="mb-4">
            <label
              className="block text-secondary-content text-md font-bold mb-2"
              htmlFor="role"
            >
              Role
            </label>
            <select
              name="role"
              id="role"
              value={formData.role}
              onChange={handleChange}
              required
              className={`shadow appearance-none border ${errors.role ? "border-red-500" : "border-gray-300"
                } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
            >
              <option value="user">User</option>
              <option value="owner">Owner</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && (
              <p className="text-red-500 text-xs italic">{errors.role}</p>
            )}
          </div>
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => navigate("/admin/users")}
              className="bg-gray-500 hover:bg-base-300/60 text-white font-bold py-2 px-4 rounded mr-2 focus:outline-none focus:shadow-outline"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center bg-accent min-w-[100px] hover:bg-accent/80 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-blue-300"
            >
              {isLoading ? (
                <TbLoaderQuarter className="size-6 animate-spin" />
              ) : (
                "Create User"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AdminAddUserPage