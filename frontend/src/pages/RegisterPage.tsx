import { useState, type FC } from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/hooks'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { registerUserThunk } from '../store/features/auth/authSlice'
import toast from 'react-hot-toast'
import { FiMessageSquare, FiUser } from 'react-icons/fi'
import { HiOutlineMail } from 'react-icons/hi'
import { TbLoaderQuarter, TbPassword } from 'react-icons/tb'
import { FaAddressBook, FaRegEye, FaRegEyeSlash } from 'react-icons/fa'

export type RegisterState = {
    name: string
    email: string
    address: string
    password: string
}
const RegisterPage: FC = () => {
    const dispatch = useAppDispatch()
    const { isRegistering } = useAppSelector((state) => state.auth)
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterState>({
        defaultValues: {
            name: "",
            email: "",
            address: "",
            password: "",
        },
    });
    const onSubmit = async (data: RegisterState) => {
        const result = await dispatch(registerUserThunk(data));
        if (registerUserThunk.fulfilled.match(result)) {
            toast.success(" Register successful");
            navigate("/dashboard", { replace: true });
        } else {
            toast.error((result.payload as string) || "Registration failed");
        }
    };
    // const onError = (formErrors: typeof errors) => {
    //     if (formErrors.name?.message) toast.error(formErrors.name.message);
    //     if (formErrors.address?.message) toast.error(formErrors.address.message);
    //     if (formErrors.email?.message) toast.error(formErrors.email.message);
    //     if (formErrors.password?.message) toast.error(formErrors.password.message);
    // };

    return (
        <div className="container mx-auto  h-screen  ">
            <div className="flex flex-col justify-center items-center p-6 sm:p-12  h-full ">
                <div className="w-full max-w-md space-y-8">
                    <div className="flex flex-col items-center gap-4 group">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex justify-center items-center hover:bg-primary/20 transition-colors">
                            <FiMessageSquare className="size-6 text-primary" />
                        </div>
                        <div className='text-center'>
                            <h1 className="text-2xl font-bold mt-2">Welcome Back</h1>
                            <p className="text-base-content/60">Register in to your account</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 w-full max-w-md">
                        <div className="form-control">
                            <label className="label pb-1">
                                <span className="label label-text font-medium">Name</span>
                            </label>
                            <div className="relative w-full">
                                <div className="absolute inset-0 left-0 pl-3 z-10 flex items-center pointer-events-none">
                                    <FiUser className="size-5 text-base-content/50" />
                                </div>
                                <input
                                    type="text"
                                    className="input input-bordered w-full pl-10 outline-none focus:outline-none focus:ring-0"
                                    placeholder="name"
                                    autoComplete="off"
                                    {...register("name", {
                                        required: "Name must be at least 2 character",
                                        pattern: {
                                            value: /^[a-zA-Z\s]+$/,
                                            message: "Name should only contain letter and spaces",
                                        },
                                    })}
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                )}
                            </div>
                        </div>
                        <div className="form-control">
                            <label className="label pb-1">
                                <span className="label label-text font-medium">Email</span>
                            </label>
                            <div className="relative w-full">
                                <div className="absolute inset-0 left-0 pl-3 z-10 flex items-center pointer-events-none">
                                    <HiOutlineMail className="size-5 text-base-content/50" />
                                </div>
                                <input
                                    type="text"
                                    className="input input-bordered w-full pl-10 outline-none focus:outline-none focus:ring-0"
                                    placeholder="email"
                                    autoComplete="off"
                                    {...register("email", {
                                        required: "Please enter email",
                                        pattern: {
                                            value: /\S+@\S+\.\S+/,
                                            message: "Please enter valid email",
                                        },
                                    })}
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                )}
                            </div>
                        </div>
                        <div className="form-control">
                            <label className="label pb-1">
                                <span className="label label-text font-medium">Address</span>
                            </label>
                            <div className="relative w-full">
                                <div className="absolute inset-0 left-0 pl-3 z-10 flex items-center pointer-events-none">
                                    <FaAddressBook className="size-5 text-base-content/50" />
                                </div>
                                <input
                                    type="text"
                                    className="input input-bordered w-full pl-10 outline-none focus:outline-none focus:ring-0"
                                    placeholder="address"
                                    autoComplete="off"
                                    {...register("address", {
                                        required: "Please enter address",
                                        pattern: {
                                            value: /^[a-zA-Z\s]+$/,
                                            message: "Address should only contain letter and space",
                                        },
                                    })}
                                />
                                {errors.address && (
                                    <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                                )}
                            </div>
                        </div>
                        <div className="form-control">
                            <label className="label pb-1">
                                <span className="label label-text font-medium">Password</span>
                            </label>
                            <div className="relative w-full">
                                <div className="absolute inset-0 left-0 pl-3 z-10 flex items-center pointer-events-none">
                                    <TbPassword className="size-5 text-base-content/50" />
                                </div>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    className="input input-bordered w-full pl-10 outline-none focus:outline-none focus:ring-0"
                                    placeholder="Password"
                                    autoComplete="off"
                                    {...register("password", {
                                        required: "Please enter password",
                                        pattern: {
                                            value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&^_-])[A-Za-z\d@$!%*?#&^_-]{8,}$/,
                                            message:
                                                "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
                                        },
                                    })}
                                />
                                {errors.password && (
                                    <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                                )}
                                <div
                                    className="absolute inset-y-0 right-0 pr-5 z-10 flex items-center cursor-pointer"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                >
                                    {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="bg-primary w-full py-4 rounded-lg mt-4 hover:bg-primary/50 flex justify-center items-center"
                        >
                            {isRegistering ? <TbLoaderQuarter className="size-6 animate-spin" /> : "Register"}
                        </button>
                    </form>

                    <div className="text-center">
                        <p className="text-base-content/60 mt-4">
                            Already have an account?{" "}
                            <Link to="/login" className="text-primary hover:text-primary/60">
                                LogIn
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RegisterPage