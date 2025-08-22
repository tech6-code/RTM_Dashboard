import { useState, useEffect } from "react";
import { FileText, Search, ChevronDown, ChevronUp, Edit, FilePlus, Trash } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

// Routes
import { ROUTES } from "../config/routes";

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // const quotationPaths = [
    //     "/dashboard/quotation/trademark-registration",
    //     "/dashboard/quotation/trademark-modification",
    //     "/dashboard/quotation/trademark-transfer",
    //     "/dashboard/quotation/trademark-renewal",
    //     "/dashboard/quotation/multiple-countries",
    //     "/dashboard/quotation/international-cart",
    // ];


    const quotationPaths = [
        ROUTES.TRADEMARK_REGISTRATION,
        ROUTES.TRADEMARK_MODIFICATION,
        ROUTES.TRADEMARK_TRANSFER,
        ROUTES.TRADEMARK_RENEWAL,
        ROUTES.MULTIPLE_COUNTRIES,
        ROUTES.INTERNATIONAL_CART,
    ];

    // const addPaths = [
    //     "/dashboard/add/trademark-registration",
    // ]

    const addPaths = [ROUTES.ADD_TRADEMARK_REGISTRATION];

    // const editPaths = [
    //     "/dashboard/edit/trademark-registration",
    //     "/dashboard/edit/trademark-modification",
    //     "/dashboard/edit/trademark-transfer",
    //     "/dashboard/edit/trademark-renewal",
    // ];

    const editPaths = [
        ROUTES.EDIT_TRADEMARK_REGISTRATION,
        ROUTES.EDIT_TRADEMARK_MODIFICATION,
        ROUTES.EDIT_TRADEMARK_TRANSFER,
        ROUTES.EDIT_TRADEMARK_RENEWAL,
    ];

    // const deletePaths = [
    //     "/dashboard/delete/trademark-registration",
    // ]

    const deletePaths = [ROUTES.DELETE_TRADEMARK_REGISTRATION];

    const [isQuotationOpen, setIsQuotationOpen] = useState(false);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    const isQuotationGroupActive = quotationPaths.includes(location.pathname);
    const isAddGroupActive = addPaths.includes(location.pathname);
    const isEditGroupActive = editPaths.includes(location.pathname);
    const isDeleteGroupActive = deletePaths.includes(location.pathname);

    useEffect(() => {
        if (isQuotationGroupActive) {
            setIsQuotationOpen(true);
        } else {
            setIsQuotationOpen(false);
        }

        if (isEditGroupActive) {
            setIsEditOpen(true);
        } else {
            setIsEditOpen(false);
        }

        if (isAddGroupActive) {
            setIsAddOpen(true);
        } else {
            setIsAddOpen(false);
        }

        if (isDeleteGroupActive) {
            setIsDeleteOpen(true);
        } else {
            setIsDeleteOpen(false);
        }
    }, [location.pathname]);

    const toggleQuotation = () => {
        setIsQuotationOpen((prev) => !prev);
    };

    const toggleEdit = () => {
        setIsEditOpen((prev) => !prev);
    };

    const toggleAdd = () => {
        setIsAddOpen((prev) => !prev);
    };

    const toggleDelete = () => {
        setIsDeleteOpen((prev) => !prev);
    }

    const isActive = (path) => location.pathname === path;

    return (
        <aside className="fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col">
            <div className="mt-10 h-20 flex items-center justify-center px-6">
                <img
                    src="/logo.webp"
                    alt="Logo"
                    className="h-20 object-contain w-full flex justify-center"
                />
            </div>

            <nav className="mt-4 flex-1 p-6 space-y-4 overflow-y-auto">
                {/* Quotation Group */}
                <button
                    onClick={toggleQuotation}
                    className={`w-full flex items-center cursor-pointer justify-between gap-3 text-sm font-medium px-3 py-2 rounded-md transition-colors ${isQuotationGroupActive
                        ? "bg-blue-100 text-blue-600"
                        : isQuotationOpen
                            ? "text-gray-700 bg-gray-100"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                    type="button"
                >
                    <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5" />
                        Quotation
                    </div>
                    {isQuotationOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {isQuotationOpen && (
                    <div className="pl-10 flex flex-col gap-2">
                        {quotationPaths.map((path) => (
                            <button
                                key={path}
                                onClick={() => navigate(path)}
                                className={`whitespace-nowrap text-sm px-3 cursor-pointer py-2 rounded-md transition-colors text-left ${isActive(path)
                                    ? " font-medium text-2xl"
                                    : "text-gray-600 hover:bg-gray-100"
                                    }`}
                                type="button"
                            >
                                {path
                                    .split("/")
                                    .pop()
                                    .replace(/-/g, " ")
                                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                            </button>
                        ))}
                    </div>
                )}

                {/* Search Proposal */}
                <button
                    onClick={() => navigate(ROUTES.SEARCH_PROPOSAL)}
                    className={`flex items-center gap-3 text-sm cursor-pointer font-medium px-3 py-2 rounded-md transition-colors ${isActive(ROUTES.SEARCH_PROPOSAL)
                        ? "bg-blue-100 text-blue-600"
                        : "text-gray-700 hover:bg-gray-100"
                        }`}
                    type="button"
                >
                    <Search className="w-5 h-5" />
                    Search Proposal
                </button>

                {/* Add Group */}
                <button
                    onClick={toggleAdd}
                    className={`w-full flex items-center cursor-pointer justify-between gap-3 text-sm font-medium px-3 py-2 rounded-md transition-colors ${isAddGroupActive
                        ? "bg-blue-100 text-blue-600"
                        : isAddOpen
                            ? "text-gray-700 bg-gray-100"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                    type="button"
                >
                    <div className="flex items-center gap-3">
                        <FilePlus className="w-5 h-5" />
                        Add Countries
                    </div>
                    {isAddOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {isAddOpen && (
                    <div className="pl-10 flex flex-col gap-2">
                        {addPaths.map((path) => (
                            <button
                                key={path}
                                onClick={() => navigate(path)}
                                className={`whitespace-nowrap text-sm px-3 cursor-pointer py-2 rounded-md transition-colors text-left ${isActive(path)
                                    ? " font-medium text-2xl"
                                    : "text-gray-600 hover:bg-gray-100"
                                    }`}
                                type="button"
                            >
                                {path
                                    .split("/")
                                    .pop()
                                    .replace(/-/g, " ")
                                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                            </button>
                        ))}
                    </div>
                )}

                {/* Edits Group */}
                <button
                    onClick={toggleEdit}
                    className={`w-full flex items-center cursor-pointer justify-between gap-3 text-sm font-medium px-3 py-2 rounded-md transition-colors ${isEditGroupActive
                        ? "bg-blue-100 text-blue-600"
                        : isEditOpen
                            ? "text-gray-700 bg-gray-100"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                    type="button"
                >
                    <div className="flex items-center gap-3">
                        <Edit className="w-5 h-5" />
                        Edit Countries
                    </div>
                    {isEditOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {isEditOpen && (
                    <div className="pl-10 flex flex-col gap-2">
                        {editPaths.map((path) => (
                            <button
                                key={path}
                                onClick={() => navigate(path)}
                                className={`whitespace-nowrap text-sm px-3 cursor-pointer py-2 rounded-md transition-colors text-left ${isActive(path)
                                    ? " font-medium text-2xl"
                                    : "text-gray-600 hover:bg-gray-100"
                                    }`}
                                type="button"
                            >
                                {path
                                    .split("/")
                                    .pop()
                                    .replace(/-/g, " ")
                                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                            </button>
                        ))}
                    </div>
                )}

                {/* Delete Group */}
                <button
                    onClick={toggleDelete}
                    className={`w-full flex items-center cursor-pointer justify-between gap-3 text-sm font-medium px-3 py-2 rounded-md transition-colors ${isDeleteGroupActive
                        ? "bg-blue-100 text-blue-600"
                        : isDeleteOpen
                            ? "text-gray-700 bg-gray-100"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                    type="button"
                >
                    <div className="flex items-center gap-3">
                        <Trash className="w-5 h-5" />
                        Delete Countries
                    </div>
                    {isDeleteOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {isDeleteOpen && (
                    <div className="pl-10 flex flex-col gap-2">
                        {deletePaths.map((path) => (
                            <button
                                key={path}
                                onClick={() => navigate(path)}
                                className={`whitespace-nowrap text-sm px-3 cursor-pointer py-2 rounded-md transition-colors text-left ${isActive(path)
                                    ? " font-medium text-2xl"
                                    : "text-gray-600 hover:bg-gray-100"
                                    }`}
                                type="button"
                            >
                                {path
                                    .split("/")
                                    .pop()
                                    .replace(/-/g, " ")
                                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                            </button>
                        ))}
                    </div>
                )}
            </nav>
        </aside>
    );
};

export default Sidebar;
