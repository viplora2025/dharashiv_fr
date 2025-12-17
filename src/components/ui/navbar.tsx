"use client";

import React, { useState } from "react";
import { Menu, X, ChevronDown, Search, Bell, User } from "lucide-react";
import { cn } from "@/lib/utils";

/* NAVBAR VARIANTS */
type NavbarVariant = "default" | "primary" | "transparent" | "sticky" | "floating";

export function Navbar({
  children,
  variant = "default",
  className = "",
}: {
  children: React.ReactNode;
  variant?: NavbarVariant;
  className?: string;
}) {
  const styles: Record<NavbarVariant, string> = {
    default: "bg-white border-b shadow-sm",
    primary: "bg-blue-600 text-white shadow-lg",
    transparent: "bg-transparent text-white absolute top-0 left-0",
    sticky: "bg-white border-b shadow-sm sticky top-0 z-50",
    floating: "bg-white shadow-xl rounded-xl m-4 border fixed w-[95%] z-50",
  };

  return (
    <nav className={cn("w-full px-6 py-3 flex items-center", styles[variant], className)}>
      {children}
    </nav>
  );
}

/* BRAND LOGO / TITLE */
export const NavbarBrand = ({ children }: { children: React.ReactNode }) => (
  <div className="font-bold text-lg">{children}</div>
);

/* MAIN MENU WRAPPER (Desktop) */
export const NavbarMenu = ({ children }: { children: React.ReactNode }) => (
  <ul className="hidden md:flex gap-6 ml-10">{children}</ul>
);

/* MENU ITEM */
export const NavbarItem = ({ children }: { children: React.ReactNode }) => (
  <li className="hover:text-primary font-medium cursor-pointer">{children}</li>
);

/* NAV LINK */
export const NavbarLink = ({
  children,
  href = "#",
}: { children: React.ReactNode; href?: string }) => (
  <a href={href} className="hover:underline hover:text-primary transition">
    {children}
  </a>
);

/* DROPDOWN */
export function NavbarDropdown({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 hover:text-primary"
      >
        {label} <ChevronDown size={16} />
      </button>

      {open && (
        <div className="absolute top-6 left-0 bg-white text-black shadow-lg p-2 rounded w-40 space-y-1">
          {children}
        </div>
      )}
    </div>
  );
}

/* SEARCH BAR */
export const NavbarSearch = () => (
  <div className="relative hidden md:block ml-auto">
    <Search className="absolute top-2 left-2 h-4 w-4 text-muted-foreground" />
    <input
      type="text"
      placeholder="Search..."
      className="pl-8 pr-3 py-1 rounded-lg border bg-muted w-52 outline-none"
    />
  </div>
);

/* RIGHT SIDE ACTIONS */
export const NavbarActions = ({ children }: { children: React.ReactNode }) => (
  <div className="ml-auto flex items-center gap-3">{children}</div>
);

/* NOTIFICATION DROPDOWN */
export function NavbarNotifications() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative">
        <Bell size={20} />
        <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white h-4 w-4 flex items-center justify-center rounded-full">
          3
        </span>
      </button>

      {open && (
        <div className="absolute right-0 top-6 bg-white shadow-lg rounded p-3 w-56">
          <p className="text-sm">Notifications</p>
          <div className="mt-2 space-y-2 text-xs">
            <p className="hover:bg-muted p-1 rounded">New user registered</p>
            <p className="hover:bg-muted p-1 rounded">Payment received</p>
            <p className="hover:bg-muted p-1 rounded">Server restarted</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* USER MENU */
export function NavbarAvatarMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)}>
        <User size={22} />
      </button>

      {open && (
        <div className="absolute right-0 top-6 bg-white shadow-lg rounded w-40 p-2 text-sm space-y-1">
          <p className="hover:bg-muted p-1 rounded">Profile</p>
          <p className="hover:bg-muted p-1 rounded">Settings</p>
          <p className="hover:bg-muted p-1 rounded">Logout</p>
        </div>
      )}
    </div>
  );
}

/* MOBILE MENU */
export function NavbarMobileMenu({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="md:hidden ml-auto" onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && <div className="md:hidden w-full mt-3 space-y-2">{children}</div>}
    </>
  );
}
