// import { createContext, useContext, useEffect, useState } from "react";
// import { jwtDecode } from "jwt-decode";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//     const [user, setUser] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const token = localStorage.getItem("token");
//         if (token) {
//             try {
//                 const decoded = jwtDecode(token);
//                 setUser(decoded);
//             } catch (err) {
//                 console.error("Invalid token");
//                 localStorage.removeItem("token");
//             }
//         }
//         setLoading(false);
//     }, []);

//     const login = (token) => {
//         localStorage.setItem("token", token);
//         const decoded = jwtDecode(token);
//         // setUser(decoded);

//         // Store token data + user info
//         setUser({
//             ...decoded,
//             ...userInfo, // this includes username and email
//         });
//     };

//     const logout = () => {
//         localStorage.removeItem("token");
//         setUser(null);
//     };

//     return (
//         <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
//             {!loading && children}
//         </AuthContext.Provider>
//     );
// };

// export const useAuth = () => useContext(AuthContext);






import { createContext, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userData = JSON.parse(localStorage.getItem("user"));

        if (token && userData) {
            try {
                const decoded = jwtDecode(token);
                setUser({ ...decoded, ...userData });
            } catch (err) {
                console.error("Invalid token");
                localStorage.removeItem("token");
                localStorage.removeItem("user");
            }
        }

        setLoading(false);
    }, []);

    const login = (token, userInfo) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userInfo));

        const decoded = jwtDecode(token);
        setUser({
            ...decoded,
            ...userInfo,
        });
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
