import React, { useContext } from "react";
import { AuthContext } from "../../../context/auth/AuthContext";

export const Dashboard = () => {
  const auth = useContext(AuthContext);

  if (!auth) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
        {/* Status */}
        <div className="mb-6 flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-green-500"></span>
          <span className="text-sm font-medium text-green-600">
            Logged In
          </span>
        </div>

        {/* Content */}
        <h1 className="mb-2 text-2xl font-bold text-gray-800">
          Selamat datang!
        </h1>

        <p className="mb-6 text-gray-500">
          Anda telah berhasil login ke dalam aplikasi.
        </p>

        {/* User Info */}
        <div className="mb-6 rounded-lg bg-gray-50 p-4">
          <p className="mb-1 text-sm text-gray-500">Username</p>

          <p className="text-lg font-semibold text-gray-800">
            {auth.username}
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={auth.handleLogout}
          className="w-full rounded-lg bg-red-500 px-4 py-2.5 font-medium text-white transition hover:bg-red-600 active:scale-95"
        >
          Logout
        </button>
      </div>
    </div>
  );
};