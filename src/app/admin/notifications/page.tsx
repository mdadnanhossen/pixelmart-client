
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  Check,
  CheckCheck,
  Trash2,
  UserPlus,
  Package,
  CreditCard,
  Store,
  Clock,
  Inbox,
} from "lucide-react";

type Notification = {
  id: number;
  title: string;
  description: string;
  time: string;
  type: "user" | "product" | "payment" | "seller";
  read: boolean;
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "New user registered",
    description: "Rahim Ahmed has created a new buyer account.",
    time: "10 minutes ago",
    type: "user",
    read: false,
  },
  {
    id: 2,
    title: "New product submitted",
    description: "A new product is waiting for admin approval.",
    time: "35 minutes ago",
    type: "product",
    read: false,
  },
  {
    id: 3,
    title: "Payment received",
    description: "A payment of $49.00 has been recorded.",
    time: "2 hours ago",
    type: "payment",
    read: false,
  },
  {
    id: 4,
    title: "Seller application received",
    description: "Nusrat Jahan submitted a seller application.",
    time: "5 hours ago",
    type: "seller",
    read: true,
  },
  {
    id: 5,
    title: "Product approval completed",
    description: "Creative Agency Website was approved.",
    time: "Yesterday",
    type: "product",
    read: true,
  },
];

const iconMap = {
  user: UserPlus,
  product: Package,
  payment: CreditCard,
  seller: Store,
};

const colorMap = {
  user: "bg-blue-50 text-blue-600",
  product: "bg-violet-50 text-violet-600",
  payment: "bg-emerald-50 text-emerald-600",
  seller: "bg-amber-50 text-amber-600",
};

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("All");

  const unreadCount = notifications.filter((item) => !item.read).length;

  const filteredNotifications = notifications.filter((item) => {
    if (filter === "Unread") return !item.read;
    if (filter === "Read") return item.read;
    return true;
  });

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, read: true }))
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const clearAll = () => {
    if (window.confirm("Delete all notifications?")) {
      setNotifications([]);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <Bell size={24} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              Notifications
            </h1>
            <p className="mt-2 text-gray-500">
              Stay updated with important marketplace activities.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 hover:border-violet-300 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCheck size={16} />
              Mark all read
            </button>
          </div>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <SummaryCard
            title="Total Notifications"
            value={notifications.length}
            icon={<Bell size={19} />}
          />
          <SummaryCard
            title="Unread"
            value={unreadCount}
            icon={<Inbox size={19} />}
          />
          <SummaryCard
            title="Read"
            value={notifications.length - unreadCount}
            icon={<Check size={19} />}
          />
        </div>

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold text-gray-900">
                All Notifications
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {unreadCount} unread notifications
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-violet-500"
              >
                <option value="All">All Notifications</option>
                <option value="Unread">Unread</option>
                <option value="Read">Read</option>
              </select>

              <button
                onClick={clearAll}
                disabled={notifications.length === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-red-100 px-3 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 size={15} />
                Clear All
              </button>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {filteredNotifications.map((item) => {
              const Icon = iconMap[item.type];

              return (
                <div
                  key={item.id}
                  className={`flex gap-4 p-5 transition hover:bg-gray-50 ${
                    !item.read ? "bg-violet-50/30" : ""
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colorMap[item.type]}`}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-gray-900">
                        {item.title}
                      </h3>
                      {!item.read && (
                        <span className="h-2 w-2 rounded-full bg-violet-600" />
                      )}
                    </div>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      {item.description}
                    </p>

                    <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                      <Clock size={13} />
                      {item.time}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-start gap-1">
                    {!item.read && (
                      <button
                        onClick={() => markAsRead(item.id)}
                        title="Mark as read"
                        aria-label="Mark notification as read"
                        className="rounded-lg p-2 text-gray-400 hover:bg-violet-50 hover:text-violet-600"
                      >
                        <Check size={17} />
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(item.id)}
                      title="Delete notification"
                      aria-label="Delete notification"
                      className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}

            {filteredNotifications.length === 0 && (
              <div className="px-5 py-16 text-center">
                <Inbox className="mx-auto mb-3 text-gray-300" size={40} />
                <h3 className="font-semibold text-gray-700">
                  No notifications found
                </h3>
                <p className="mt-1 text-sm text-gray-400">
                  You're all caught up!
                </p>
              </div>
            )}
          </div>
        </section>

        <p className="mt-5 text-xs text-gray-400">
          Demo notifications. Real-time notifications and persistence will be
          integrated with the backend later.
        </p>
      </div>
    </main>
  );
}

function SummaryCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
        {icon}
      </div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
