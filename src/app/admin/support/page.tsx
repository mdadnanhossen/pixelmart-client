
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  MessageCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  X,
  Send,
} from "lucide-react";

type TicketStatus = "Open" | "In Progress" | "Resolved";

type Ticket = {
  id: string;
  subject: string;
  user: string;
  email: string;
  role: string;
  category: string;
  priority: "Low" | "Medium" | "High";
  status: TicketStatus;
  date: string;
  message: string;
};

const initialTickets: Ticket[] = [
  {
    id: "TKT-1001",
    subject: "Payment deducted but order not completed",
    user: "Rahim Ahmed",
    email: "rahim@example.com",
    role: "Buyer",
    category: "Payment",
    priority: "High",
    status: "Open",
    date: "Dec 18, 2026",
    message:
      "My payment was deducted, but the product is not showing in my downloads. Please investigate this issue.",
  },
  {
    id: "TKT-1002",
    subject: "Unable to upload product file",
    user: "Sarah Khan",
    email: "sarah@example.com",
    role: "Seller",
    category: "Product",
    priority: "Medium",
    status: "In Progress",
    date: "Dec 17, 2026",
    message:
      "I am trying to upload a digital product, but the upload process keeps failing.",
  },
  {
    id: "TKT-1003",
    subject: "Account profile update issue",
    user: "Tanvir Hasan",
    email: "tanvir@example.com",
    role: "Buyer",
    category: "Account",
    priority: "Low",
    status: "Resolved",
    date: "Dec 16, 2026",
    message:
      "I cannot update my profile information. The save button does not seem to work.",
  },
  {
    id: "TKT-1004",
    subject: "Request for seller verification",
    user: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Seller",
    category: "Verification",
    priority: "Medium",
    status: "Open",
    date: "Dec 15, 2026",
    message:
      "I submitted my seller application and would like to know its current status.",
  },
];

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState(initialTickets);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [reply, setReply] = useState("");

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesSearch =
        ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
        ticket.user.toLowerCase().includes(search.toLowerCase()) ||
        ticket.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || ticket.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tickets, search, statusFilter]);

  const updateStatus = (id: string, status: TicketStatus) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === id ? { ...ticket, status } : ticket
      )
    );

    setSelectedTicket((prev) =>
      prev?.id === id ? { ...prev, status } : prev
    );
  };

  const openCount = tickets.filter((t) => t.status === "Open").length;
  const progressCount = tickets.filter(
    (t) => t.status === "In Progress"
  ).length;
  const resolvedCount = tickets.filter(
    (t) => t.status === "Resolved"
  ).length;

  const submitReply = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!reply.trim()) return;

    alert("Reply feature will be connected to the backend later.");
    setReply("");
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
            <MessageCircle size={24} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Support Tickets
          </h1>
          <p className="mt-2 text-gray-500">
            Manage customer and seller support requests.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Total Tickets" value={tickets.length} icon={<MessageCircle />} />
          <StatCard title="Open Tickets" value={openCount} icon={<AlertCircle />} />
          <StatCard title="In Progress" value={progressCount} icon={<Clock />} />
          <StatCard title="Resolved" value={resolvedCount} icon={<CheckCircle2 />} />
        </div>

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-bold text-gray-900">All Support Requests</h2>
              <p className="mt-1 text-sm text-gray-500">
                Review and manage submitted tickets.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tickets..."
                  className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-violet-500 sm:w-56"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-violet-500"
              >
                <option value="All">All Status</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Ticket</th>
                  <th className="px-5 py-4">User</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Priority</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-900">
                        {ticket.subject}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {ticket.id}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">{ticket.user}</p>
                      <p className="text-xs text-gray-400">{ticket.role}</p>
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {ticket.category}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          ticket.priority === "High"
                            ? "bg-red-50 text-red-600"
                            : ticket.priority === "Medium"
                              ? "bg-amber-50 text-amber-600"
                              : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td className="px-5 py-4 text-gray-500">{ticket.date}</td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedTicket(ticket)}
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:border-violet-300 hover:text-violet-600"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredTickets.length === 0 && (
              <div className="p-12 text-center text-sm text-gray-500">
                No support tickets found.
              </div>
            )}
          </div>
        </section>
      </div>

      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <p className="text-xs font-semibold text-violet-600">
                  {selectedTicket.id}
                </p>
                <h2 className="mt-1 text-lg font-bold text-gray-900">
                  Ticket Details
                </h2>
              </div>
              <button
                onClick={() => setSelectedTicket(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                aria-label="Close ticket details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {selectedTicket.subject}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedTicket.user} · {selectedTicket.email}
                </p>
              </div>

              <div className="grid gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-3">
                <Info label="Category" value={selectedTicket.category} />
                <Info label="Priority" value={selectedTicket.priority} />
                <Info label="Date" value={selectedTicket.date} />
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-gray-700">
                  User Message
                </p>
                <p className="rounded-xl border border-gray-100 p-4 text-sm leading-7 text-gray-600">
                  {selectedTicket.message}
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Update Status
                </label>
                <select
                  value={selectedTicket.status}
                  onChange={(e) =>
                    updateStatus(
                      selectedTicket.id,
                      e.target.value as TicketStatus
                    )
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <form onSubmit={submitReply}>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Reply to User
                </label>
                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  rows={3}
                  placeholder="Write your response..."
                  className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-violet-500"
                />
                <button
                  type="submit"
                  className="mt-3 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
                >
                  <Send size={15} />
                  Send Reply
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StatCard({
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

function StatusBadge({ status }: { status: TicketStatus }) {
  const styles = {
    Open: "bg-blue-50 text-blue-600",
    "In Progress": "bg-amber-50 text-amber-600",
    Resolved: "bg-emerald-50 text-emerald-600",
  };

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-gray-800">{value}</p>
    </div>
  );
}
