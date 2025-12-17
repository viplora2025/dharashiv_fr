// src/components/Navbar.tsx
"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/ui/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const nav = useNavigate();

  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <div className="text-lg font-semibold text-shivPrimary">Shivsena — Complaint Portal</div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" onClick={() => nav("/complaint/new")}>
          Submit Complaint
        </Button>

        {isAuthenticated && user ? (
          <>
            <div className="text-sm text-gray-600">Admin: {user.username}</div>
            <Button
              variant="outline"
              onClick={() => {
                logout();
                nav("/"); // go to login page after logout
              }}
            >
              Logout
            </Button>
          </>
        ) : (
          <Button variant="default" onClick={() => nav("/")}>
            Admin Login
          </Button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
