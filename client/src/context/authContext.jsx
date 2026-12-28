import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({children})
{
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false)

    const loginUser = (userData) => {
        setUser(userData);
    };

    const logoutUser = () => {
        setUser(null);
    };

    return(
        <AuthContext.Provider 
        value={{
            user,
            setUser,
            loginUser,
            logoutUser,
            loading, 
            setLoading
        }}
        >
         {children}
        </AuthContext.Provider>
    );
}

export function useAuth()
{
    return useContext(AuthContext);
}