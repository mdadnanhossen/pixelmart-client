"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Bell,
  ShoppingBag,
  Star,
  CheckCircle2,
  DollarSign,
  Trash2,
  CheckCheck,
  Package,
  Clock,
} from "lucide-react";

type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  type: "order" | "review" | "product" | "payment";
  read: boolean;
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "New Order Received",
    message:
      "Alex Morgan purchased your Modern Dashboard UI Kit.",
    time: "10 minutes ago",
    type: "order",
    read: false,
  },
  {
    id: 2,
    title: "New Customer Review",
    message:
      "Sarah Johnson gave your Creative Agency Website 5 stars.",
    time: "1 hour ago",
    type: "review",
    read: false,
  },
  {
    id: 3,
    title: "Product Approved",
    message:
      "Your Premium Icon Collection has been approved.",
    time: "Yesterday",
    type: "product",
    read: true,
  },
  {
    id: 4,
    title: "Payment Received",
    message:
      "You received $39 from a successful customer purchase.",
    time: "Yesterday",
    type: "payment",
    read: true,
  },
  {
    id: 5,
    title: "Product Under Review",
    message:
      "Your Developer Portfolio Kit is waiting for admin approval.",
    time: "2 days ago",
    type: "product",
    read: true,
  },
];

export default function SellerNotificationsPage() {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const markAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "order":
        return ShoppingBag;
      case "review":
        return Star;
      case "product":
        return Package;
      case "payment":
        return DollarSign;
      default:
        return Bell;
    }
  };

  const getColor = (type: Notification["type"]) => {
    switch (type) {
      case "order":
        return "bg-violet-100 text-violet-600";
      case "review":
        return "bg-amber-100 text-amber-600";
      case "product":
        return "bg-emerald-100 text-emerald-600";
      case "payment":
        return "bg-blue-100 text-blue-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/seller"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                Notifications
              </h1>
              <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                {unreadCount} Unread
              </span>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Stay updated with your store activities.
            </p>
          </div>

          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-violet-200 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>
        </div>

        {/* Summary */}
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <Bell size={20} />
            </div>
            <p className="text-sm text-gray-500">Total Notifications</p>
            <h2 className="mt-1 text-2xl font-bold text-gray-900">
              {notifications.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <Clock size={20} />
            </div>
            <p className="text-sm text-gray-500">Unread</p>
            <h2 className="mt-1 text-2xl font-bold text-gray-900">
              {unreadCount}
            </h2>
          </div>

          <div className="col-span-2 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:col-span-1">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <CheckCircle2 size={20} />
            </div>
            <p className="text-sm text-gray-500">Read</p>
            <h2 className="mt-1 text-2xl font-bold text-gray-900">
              {notifications.length - unreadCount}
            </h2>
          </div>
        </div>

        {/* Notification List */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-5 sm:px-6">
            <h2 className="text-lg font-bold text-gray-900">
              Recent Activity
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Your latest store updates and activities.
            </p>
          </div>

          {notifications.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {notifications.map((notification) => {
                const Icon = getIcon(notification.type);

                return (
                  <div
                    key={notification.id}
                    className={`flex gap-4 p-5 transition hover:bg-slate-50 sm:px-6 ${
                      !notification.read ? "bg-violet-50/40" : ""
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getColor(
                        notification.type
                      )}`}
                    >
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-gray-900">
                          {notification.title}
                        </h3>

                        {!notification.read && (
                          <span className="h-2 w-2 rounded-full bg-violet-600" />
                        )}
                      </div>

                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        {notification.message}
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        {notification.time}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-3">
                        {!notification.read && (
                          <button
                            onClick={() =>
                              markAsRead(notification.id)
                            }
                            className="text-xs font-semibold text-violet-600 hover:text-violet-800"
                          >
                            Mark as read
                          </button>
                        )}

                        <button
                          onClick={() =>
                            deleteNotification(notification.id)
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-gray-400 transition hover:text-red-600"
                        >
                          <Trash2 size={13} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="px-5 py-16 text-center">
              <Bell
                size={40}
                className="mx-auto mb-4 text-gray-300"
              />
              <h3 className="font-semibold text-gray-900">
                No notifications yet
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Your store updates will appear here.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}