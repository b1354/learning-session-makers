import React from "react";
import { AuthContext, type AuthContextType } from "../../../context/auth/AuthContext";

function auth<P extends object>(
    WrappedComponent: React.ComponentType<P>
) {
    return class extends React.Component<P> {
        static contextType = AuthContext;
        declare context: AuthContextType;


        render() {
            const auth = this.context;

            if (!auth) {
                throw new Error("Auth HOC must be used inside AuthProvider");
            }

            if (!auth.isLogin) {
                return (
                    <div className="flex min-h-screen items-center justify-center bg-gray-100">
                        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-lg">
                            <p className="mb-4 text-lg font-medium text-gray-700">
                                Silahkan login terlebih dahulu
                            </p>

                            <button
                                onClick={() => auth.handleLogin("Bayu")}
                                className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white transition hover:bg-blue-700 active:scale-95"
                            >
                                Login
                            </button>
                        </div>
                    </div>
                );
            }

            return <WrappedComponent {...this.props} />;
        }
    };
}

export default auth;