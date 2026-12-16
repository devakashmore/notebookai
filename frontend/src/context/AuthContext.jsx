
import { createContext, useContext, useEffect, useState } from "react"
import { registerUser, loginUser, logoutUser, getProfile } from "../services/authService.js"

const AuthContext = createContext();

export const Authprovider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // check authentication when app start

    const checkAuth = async () => {
        try {
            const data = await getProfile();
            setUser(data.user);
        } catch (error) {
            setUser(null)
            console.log(error);
        } finally {
            setLoading(false)
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    // login
    const login = async (userData) => {
        const data = await loginUser(userData);
        await checkAuth();
        return data;
    }

    // register 
    const register = async (userData) => {
        return await registerUser(userData)
    }

    // logout
    const logout = async () => {
        try {
            await logoutUser();
        } finally {
            setUser(null);
        }
    };
    return (
        <AuthContext.Provider value={{
            user,
            loading,
            login,
            register,
            logout,
            checkAuth
        }}>
            {children}
        </AuthContext.Provider>
    );

};

export const useAuth = () => {
    return useContext(AuthContext)
}