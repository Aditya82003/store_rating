import {  useState, type FC } from "react";
import { Link, useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import { logOutThunk } from "../../store/features/auth/authSlice";
import { CgClose } from "react-icons/cg";
import { MdMenu } from "react-icons/md";
import { FaStore } from "react-icons/fa";


const Navbar: FC = () => {
  const { authUser } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logOutThunk());
    navigate("/login");
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  const renderLinks = () => (
    <>
      {!authUser && (
        <>
          <Link to="/login" className="block px-2 py-1 hover:text-blue-200">
            Login
          </Link>
          <Link to="/register" className="block px-2 py-1 hover:text-blue-200">
            Register
          </Link>
        </>
      )}
      {authUser && (
        <>
          {authUser.role === "admin" && (
            <>
              <Link to="/admin/dashboard" className="block px-2 py-1 hover:text-blue-200">
                Admin Dashboard
              </Link>
              <Link to="/admin/users" className="block px-2 py-1 hover:text-blue-200">
                Manage Users
              </Link>
              <Link to="/admin/stores" className="block px-2 py-1 hover:text-blue-200">
                Manage Stores
              </Link>
            </>
          )}
          {authUser.role === "user" && (
            <Link to="/dashboard" className="block px-2 py-1 hover:text-blue-200">
              Stores
            </Link>
          )}
          {authUser.role === "owner" && (
            <Link to="/store-owner/dashboard" className="block px-2 py-1 hover:text-blue-200">
              My Store Dashboard
            </Link>
          )}
          <Link to="/profile" className="block px-2 py-1 hover:text-blue-200">
            Profile
          </Link>
          <button
            onClick={handleLogout}
            className="btn bt-md hover:bg-secondary hover:text-white font-semibold ring-0 border-0 "
          >
            Logout
          </button>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-primary text-base-100 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className=" flex  items-center gap-2 text-xl font-semibold hover:text-accent">
        <FaStore/>
          StoreRatings
        </Link>
        <div className="hidden lg:flex space-x-4">{renderLinks()}</div>
        <button
          className="lg:hidden focus:outline-none"
          onClick={toggleMenu}
        >
          {isOpen ? <CgClose size={28} /> : <MdMenu size={28} />}
        </button>
      </div>
      {isOpen && (
        <div className="lg:hidden mt-2 bg-primary p-3 rounded-lg space-y-2">
          {renderLinks()}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
