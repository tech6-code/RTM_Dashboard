// // src/layouts/Layout.jsx
// import Navbar from "../components/Navbar";
// import Sidebar from "../components/Sidebar";
// import Footer from "../components/Footer";
// import { Outlet } from "react-router-dom";

// const Layout = () => {
//     return (
//         <div className="flex min-h-screen bg-gray-50">
//             {/* Sidebar */}
//             <Sidebar />

//             {/* Main Content Area */}
//             <div className="flex-1 flex flex-col">
//                 <Navbar />

//                 <main className="flex-1 p-6 overflow-y-auto">
//                     <Outlet />
//                 </main>

//                 <Footer />
//             </div>
//         </div>
//     );
// };

// export default Layout;



// src/layouts/Layout.jsx
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <div className="min-h-screen flex bg-gray-50">
            {/* Fixed Sidebar */}
            <Sidebar />

            {/* Main content area shifted right */}
            <div className="pl-64 w-full flex flex-col h-screen overflow-hidden">
                {/* Fixed Navbar */}
                <div className="shrink-0">
                    <Navbar />
                </div>

                {/* Scrollable Main Content */}
                <main className="flex-1 overflow-y-auto p-6">
                    <Outlet />
                </main>

                {/* Fixed Footer */}
                <div className="shrink-0">
                    <Footer />
                </div>
            </div>
        </div>
    );
};

export default Layout;

