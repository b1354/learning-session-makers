import React from "react";

export interface AuthContextType {
    isLogin: boolean;
    username: string | null;
    handleLogin: (username: string) => void;
    handleLogout: () => void;
}

export const AuthContext = React.createContext<AuthContextType | null>(null)