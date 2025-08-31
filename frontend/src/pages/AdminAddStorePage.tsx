import { useEffect, useState, type ChangeEvent, type FC, type FormEvent } from "react"
import { useAppDispatch, useAppSelector } from "../hooks/hooks"
import toast from "react-hot-toast"
import { createStoreByAdminThunk } from "../store/features/stores/storesSlice"
import { useNavigate } from "react-router"
import { TbLoaderQuarter } from "react-icons/tb"
import { fetchAllUserByAdminThunk } from "../store/features/users/usersSlice"

export type StoreFormDataState = {
  name: string
  email: string
  address: string
  ownerId: string
}
type FormErrorState = Partial<StoreFormDataState>
const AdminAddStorePage: FC = () => {
  const dispatch = useAppDispatch()
  const { isStoreLoading, error } = useAppSelector((state) => state.stores)
  const { items } = useAppSelector((state) => state.users)
  const navigate = useNavigate()
  const [formData, setFormData] = useState<StoreFormDataState>({
    name: "",
    email: "",
    address: "",
    ownerId: ""
  })
  const [formError, setFormError] = useState<FormErrorState>({})

  useEffect(() => {
    const queryParams = {
      role: "owner"
    }
    dispatch(fetchAllUserByAdminThunk(queryParams))
  }, [dispatch])

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev, [name]: value
    }))
    if (formError[name as keyof typeof formError]) {
      setFormError((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  }

  const validateForm = () => {
    const newErrors: FormErrorState = {};
    if (formData.name.length < 10 || formData.name.length > 60) {
      newErrors.name = "Name must be Min 10 and Max 60 characters.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Address is required.";
    } else if (formData.address.length > 400) {
      newErrors.address = "Address cannot exceed 400 characters.";
    }
    if (!formData.ownerId.trim()) {
      newErrors.ownerId = "OwnerId must exist"
    }
    setFormError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      const res = await dispatch(createStoreByAdminThunk(formData)).unwrap()
      console.log(res)
      setFormData({
        name: "",
        email: "",
        address: "",
        ownerId: ""
      })
      setFormError({})
      toast.success("Store created")
    } catch (error) {
      toast.error(error as string || "Failed to create User")
    }
  }

  return (
    <div className="container mx-auto flex items-center justify-center h-[calc(100vh-4.5rem)] w-full px-4">
      <div className="max-w-2xl w-full mx-auto bg-white p-8 rounded-xl shadow-xl">
        <h1 className="text-2xl font-bold text-primary mb-6">Add New Store</h1>
        {error && toast.error(error as string)}
        <form onSubmit={handleSubmit} noValidate>
          {/* Store Name */}
          <div className="mb-4">
            <label
              className="block text-secondary-content text-md font-semibold mb-2"
              htmlFor="name"
            >
              Store Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={`shadow appearance-none border ${formError.name ? "border-red-500" : "border-gray-300"
                } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
            />
            {formError.name && (
              <p className="text-red-500 text-xs italic">{formError.name}</p>
            )}
          </div>

          {/* Store Email */}
          <div className="mb-4">
            <label
              className="block text-secondary-content text-md font-semibold mb-2"
              htmlFor="email"
            >
              Store Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={`shadow appearance-none border ${formError.email ? "border-red-500" : "border-gray-300"
                } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
            />
            {formError.email && (
              <p className="text-red-500 text-xs italic">{formError.email}</p>
            )}
          </div>

          {/* Store Address */}
          <div className="mb-4">
            <label
              className="block text-secondary-content text-md font-semibold mb-2"
              htmlFor="address"
            >
              Store Address
            </label>
            <input
              name="address"
              id="address"
              value={formData.address}
              onChange={handleChange}
              required
              className={`shadow appearance-none border ${formError.address ? "border-red-500" : "border-gray-300"
                } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
            ></input>
            {formError.address && (
              <p className="text-red-500 text-xs italic">{formError.address}</p>
            )}
          </div>

          {/* Store Owner */}
          <div className="mb-4">
            <label
              className="block text-secondary-content text-md font-semibold mb-2"
              htmlFor="ownerId"
            >
              Store Owner
            </label>
            <select
              name="ownerId"
              id="ownerId"
              value={formData.ownerId}
              onChange={handleChange}
              required
              className={`shadow appearance-none border ${formError.ownerId ? "border-red-500" : "border-gray-300"
                } rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline`}
            >
              <option value="">Select a store owner</option>
              {items.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
            {formError.ownerId && (
              <p className="text-red-500 text-xs italic">{formError.ownerId}</p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => navigate("/admin/stores")}
              className="bg-base-300 py-2 px-4 rounded-lg font-semibold shadow-lg  text-white "
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isStoreLoading}
              className="bg-accent hover:bg-accent/70 shadow-lg text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-blue-300"
            >
              {isStoreLoading ? (
                <TbLoaderQuarter className="size-6 animate-spin" />
              ) : (
                "Create Store"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AdminAddStorePage
