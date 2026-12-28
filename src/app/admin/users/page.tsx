"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Search,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Filter,
  MoreHorizontal,
  Mail,
  X,
} from "lucide-react";

type User = {
  id: number;
  name: string;
  email: string;
  role: "Buyer" | "Seller" | "Admin";
  status: "Active" | "Suspended";
  joined: string;
};

const initialUsers: User[] = [
  {
    id: 1,
    name: "Alex Morgan",
    email: "alex@example.com",
    role: "Buyer",
    status: "Active",
    joined: "Dec 18, 2026",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Seller",
    status: "Active",
    joined: "Dec 15, 2026",
  },
  {
    id: 3,
    name: "Daniel Smith",
    email: "daniel@example.com",
    role: "Buyer",
    status: "Suspended",
    joined: "Dec 12, 2026",
  },
  {
    id: 4,
    name: "Emily Brown",
    email: "emily@example.com",
    role: "Seller",
    status: "Active",
    joined: "Dec 10, 2026",
  },
  {
    id: 5,
    name: "Michael Wilson",
    email: "michael@example.com",
    role: "Buyer",
    status: "Active",
    joined: "Dec 08, 2026",
  },
  {
    id: 6,
    name: "Admin User",
    email: "admin@pixelmart.com",
    role: "Admin",
    status: "Active",
    joined: "Dec 01, 2026",
  },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "all" ||
        user.role.toLowerCase() === roleFilter;

      const matchesStatus =
        statusFilter === "all" ||
        user.status.toLowerCase() === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const toggleStatus = (id: number) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active" ? "Suspended" : "Active",
            }
          : user
      )
    );

    setSelectedUser(null);
  };

  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  const suspendedUsers = users.filter(
    (user) => user.status === "Suspended"
  ).length;

  const sellers = users.filter(
    (user) => user.role === "Seller"
  ).length;

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-600">
            <ShieldCheck size={17} />
            Administration
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            User Management
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            View and manage all PixelMart marketplace accounts.
          </p>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Users",
              value: users.length,
              icon: Users,
              color: "bg-violet-100 text-violet-600",
            },
            {
              title: "Active Users",
              value: activeUsers,
              icon: UserCheck,
              color: "bg-emerald-100 text-emerald-600",
            },
            {
              title: "Suspended Users",
              value: suspendedUsers,
              icon: UserX,
              color: "bg-red-100 text-red-600",
            },
            {
              title: "Total Sellers",
              value: sellers,
              icon: ShieldCheck,
              color: "bg-blue-100 text-blue-600",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={21} />
                </div>

                <p className="text-sm text-gray-500">{stat.title}</p>

                <h2 className="mt-1 text-2xl font-bold text-gray-900">
                  {stat.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Users Table */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              All Users
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Search, filter and manage marketplace accounts.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-6 grid gap-3 md:grid-cols-3">
            <div className="relative md:col-span-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or email..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-9 pr-8 text-sm outline-none focus:border-violet-500"
              >
                <option value="all">All Roles</option>
                <option value="buyer">Buyer</option>
                <option value="seller">Seller</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
                  <th className="px-4 py-4 font-semibold">User</th>
                  <th className="px-4 py-4 font-semibold">Role</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">Joined</th>
                  <th className="px-4 py-4 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-gray-50 transition hover:bg-slate-50"
                    >
                      <td className="px-4 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
                            {user.name.charAt(0)}
                          </div>

                          <div>
                            <p className="font-semibold text-gray-900">
                              {user.name}
                            </p>

                            <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                              <Mail size={12} />
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            user.role === "Admin"
                              ? "bg-violet-100 text-violet-700"
                              : user.role === "Seller"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td className="px-4 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            user.status === "Active"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>

                      <td className="px-4 py-5 text-sm text-gray-500">
                        {user.joined}
                      </td>

                      <td className="px-4 py-5 text-right">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-600"
                          aria-label={`Manage ${user.name}`}
                        >
                          <MoreHorizontal size={19} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-12 text-center text-sm text-gray-500"
                    >
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-sm text-gray-500">
            Showing {filteredUsers.length} of {users.length} users
          </p>
        </section>
      </div>

      {/* User Action Modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                Manage User
              </h2>

              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mb-6 flex items-center gap-3 rounded-xl bg-slate-50 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
                {selectedUser.name.charAt(0)}
              </div>

              <div>
                <p className="font-semibold text-gray-900">
                  {selectedUser.name}
                </p>
                <p className="text-xs text-gray-500">
                  {selectedUser.email}
                </p>
                <p className="mt-1 text-xs text-violet-600">
                  {selectedUser.role}
                </p>
              </div>
            </div>

            <p className="mb-5 text-sm text-gray-600">
              Current account status:{" "}
              <strong>{selectedUser.status}</strong>
            </p>

            {selectedUser.role === "Admin" ? (
              <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-700">
                Admin accounts cannot be suspended from this demo page.
              </p>
            ) : (
              <button
                onClick={() => toggleStatus(selectedUser.id)}
                className={`w-full rounded-xl px-4 py-3 text-sm font-semibold text-white transition ${
                  selectedUser.status === "Active"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-emerald-600 hover:bg-emerald-700"
                }`}
              >
                {selectedUser.status === "Active"
                  ? "Suspend Account"
                  : "Activate Account"}
              </button>
            )}
          </div>
        </div>
      )}
    </main>
  );
}