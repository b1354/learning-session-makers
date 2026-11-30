import React, { useState } from "react";
import { AuthContext } from "./AuthContext";
import { Outlet } from "react-router";

const AuthProvider = () => {
    const [username, setUsername] = useState<string | null>(null);
    const [isLogin, setIsLogin] = useState(false);

    const handleLogin = (username: string|null) => {
        setUsername(username);
        setIsLogin(true);
    };

    const handleLogout = () => {
        setUsername(null)
        setIsLogin(false);
    };

    return (
        <AuthContext.Provider
            value={{
                username: username,
                isLogin,
                handleLogin,
                handleLogout,
            }}
        >
            <Outlet />
        </AuthContext.Provider>
    );
};

export default AuthProvider;