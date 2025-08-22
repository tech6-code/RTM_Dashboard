import { UserCircle, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../config/routes";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef();

    const handleLogout = () => {
        logout();
        navigate(ROUTES.LOGIN);
    };

    // Close dropdown if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <header className="w-full bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between relative z-50">
            {/* Left - Title or Logo */}
            <div className="flex items-center">
                <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 tracking-tight">
                    Dashboard
                </h1>
            </div>

            {/* Right - Profile Dropdown */}
            {user && (
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="flex items-center gap-2 bg-gray-100 cursor-pointer px-4 py-2 rounded-full hover:bg-gray-200 transition-all duration-200 focus:outline-none"
                    >
                        <UserCircle className="h-6 w-6 text-gray-600" />
                        <span className="text-sm sm:text-base text-gray-800 font-medium capitalize">
                            {user?.username || 'User'}
                        </span>
                        <ChevronDown className={`h-4 w-4 text-gray-600 transform transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
                    </button>

                    {/* Dropdown menu */}
                    {dropdownOpen && (
                        <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden animate-fade-in-up z-50">
                            <button
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 cursor-pointer text-sm text-gray-700 hover:bg-gray-100 transition"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
};

export default Navbar;
