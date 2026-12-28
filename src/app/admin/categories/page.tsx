"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Search,
  FolderOpen,
  Package,
  Pencil,
  Trash2,
  X,
  CheckCircle2,
  Layers,
  Loader2,
  RefreshCw,
  ImageOff,
  Power,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { getApiErrorMessage, getApiFieldErrors } from "@/lib/api";
import {
  categoryService,
  type Category,
  type CategoryFormData,
} from "@/services/category.service";

type StatusFilter = "all" | "active" | "inactive";

interface FormState {
  name: string;
  slug: string;
  description: string;
  image: string;
  isActive: boolean;
}

const emptyForm: FormState = {
  name: "",
  slug: "",
  description: "",
  image: "",
  isActive: true,
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const deriveSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function validateForm(form: FormState): Record<string, string> {
  const errors: Record<string, string> = {};

  const name = form.name.trim();
  if (!name) {
    errors.name = "Category name is required.";
  } else if (name.length < 3) {
    errors.name = "Category name must be at least 3 characters.";
  } else if (name.length > 50) {
    errors.name = "Category name cannot exceed 50 characters.";
  }

  const slug = form.slug.trim();
  if (slug) {
    if (slug.length < 3) {
      errors.slug = "Slug must be at least 3 characters.";
    } else if (slug.length > 60) {
      errors.slug = "Slug cannot exceed 60 characters.";
    } else if (!SLUG_PATTERN.test(slug)) {
      errors.slug =
        "Slug may only contain lowercase letters, numbers and hyphens.";
    }
  }

  const description = form.description.trim();
  if (description.length > 500) {
    errors.description = "Description cannot exceed 500 characters.";
  }

  const image = form.image.trim();
  if (image) {
    try {
      const url = new URL(image);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.image = "Image URL must start with http:// or https://.";
      }
    } catch {
      errors.image = "Please provide a valid image URL.";
    }
  }

  return errors;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [toggleTarget, setToggleTarget] = useState<Category | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  // Fetches and applies state. Only event handlers call this (refresh,
  // retry, after mutations) — the effect below applies state itself so no
  // setState-bearing function runs synchronously from it.
  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await categoryService.getAllCategoriesForAdmin();
      setCategories(response.data);
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load categories."));
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load. `loading` starts as true; the active flag prevents
  // state updates if the page unmounts mid-request.
  useEffect(() => {
    let active = true;

    const run = async () => {
      try {
        const response = await categoryService.getAllCategoriesForAdmin();
        if (active) {
          setCategories(response.data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(getApiErrorMessage(err, "Failed to load categories."));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void run();

    return () => {
      active = false;
    };
  }, []);

  const filteredCategories = useMemo(() => {
    const term = search.trim().toLowerCase();

    return categories.filter((category) => {
      const matchesSearch =
        !term ||
        `${category.name} ${category.slug} ${category.description ?? ""}`
          .toLowerCase()
          .includes(term);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active"
          ? category.isActive
          : !category.isActive);

      return matchesSearch && matchesStatus;
    });
  }, [categories, search, statusFilter]);

  const activeCount = categories.filter((item) => item.isActive).length;
  const productTotal = categories.reduce(
    (sum, item) => sum + (item.productCount ?? 0),
    0
  );

  const openAddModal = () => {
    setEditing(null);
    setForm(emptyForm);
    setFormErrors({});
    setModalOpen(true);
  };

  const openEditModal = (category: Category) => {
    setEditing(category);
    setForm({
      name: category.name,
      slug: category.slug,
      description: category.description ?? "",
      image: category.image ?? "",
      isActive: category.isActive,
    });
    setFormErrors({});
    setModalOpen(true);
  };

  const setField = (field: keyof FormState, value: string | boolean) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFormErrors((current) => {
      if (!current[field as string]) return current;
      const next = { ...current };
      delete next[field as string];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const errors = validateForm(form);
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const payload: CategoryFormData = {
      name: form.name.trim(),
      slug: form.slug.trim() || undefined,
      description: form.description.trim() || undefined,
      image: form.image.trim(),
      ...(editing ? { isActive: form.isActive } : {}),
    };

    setSubmitting(true);
    try {
      if (editing) {
        await categoryService.updateCategory(editing._id, payload);
        toast.add({
          type: "success",
          title: "Category updated",
          description: `"${payload.name}" was updated successfully.`,
        });
      } else {
        await categoryService.createCategory(payload);
        toast.add({
          type: "success",
          title: "Category created",
          description: `"${payload.name}" is now available.`,
        });
      }

      setModalOpen(false);
      await fetchCategories();
    } catch (err) {
      const fieldErrors = getApiFieldErrors(err);
      if (Object.keys(fieldErrors).length > 0) {
        setFormErrors(fieldErrors);
      }

      toast.add({
        type: "error",
        title: editing ? "Update failed" : "Creation failed",
        description: getApiErrorMessage(
          err,
          "Unable to save the category. Please try again."
        ),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async () => {
    if (!toggleTarget) return;

    const nextActive = !toggleTarget.isActive;
    setActionId(toggleTarget._id);

    try {
      await categoryService.updateCategory(toggleTarget._id, {
        isActive: nextActive,
      });

      toast.add({
        type: "success",
        title: nextActive ? "Category activated" : "Category deactivated",
        description: nextActive
          ? `"${toggleTarget.name}" is visible to sellers again.`
          : `"${toggleTarget.name}" is hidden from product creation.`,
      });

      setToggleTarget(null);
      await fetchCategories();
    } catch (err) {
      toast.add({
        type: "error",
        title: "Status change failed",
        description: getApiErrorMessage(err),
      });
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    setActionId(deleteTarget._id);
    try {
      await categoryService.deleteCategory(deleteTarget._id);

      toast.add({
        type: "success",
        title: "Category deleted",
        description: `"${deleteTarget.name}" was deleted.`,
      });

      setDeleteTarget(null);
      await fetchCategories();
    } catch (err) {
      toast.add({
        type: "error",
        title: "Delete failed",
        description: getApiErrorMessage(err),
      });
      setDeleteTarget(null);
    } finally {
      setActionId(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/admin"
              className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-violet-600"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Category Management
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Organize and manage digital product categories.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void fetchCategories()}
              disabled={loading}
              title="Refresh categories"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-slate-500 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700"
            >
              <Plus size={18} />
              Add Category
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <p>{error}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => void fetchCategories()}
                className="font-semibold hover:underline"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                <X size={17} />
              </button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            title="Total Categories"
            value={loading ? "—" : categories.length}
            icon={<Layers size={20} />}
            color="bg-violet-50 text-violet-600"
          />
          <StatCard
            title="Active Categories"
            value={loading ? "—" : activeCount}
            icon={<CheckCircle2 size={20} />}
            color="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            title="Linked Products"
            value={loading ? "—" : productTotal}
            icon={<Package size={20} />}
            color="bg-amber-50 text-amber-600"
          />
        </div>

        {/* Category List */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                All Categories
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage your marketplace category list.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search categories..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-violet-400 sm:w-56"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as StatusFilter)
                }
                className="h-11 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none focus:border-violet-400"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
            {loading &&
              Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse rounded-2xl border border-slate-100 p-5"
                >
                  <div className="flex items-start justify-between">
                    <div className="h-12 w-12 rounded-xl bg-slate-100" />
                    <div className="h-6 w-16 rounded-full bg-slate-100" />
                  </div>
                  <div className="mt-5 h-5 w-2/3 rounded bg-slate-100" />
                  <div className="mt-3 h-4 w-full rounded bg-slate-100" />
                  <div className="mt-2 h-4 w-4/5 rounded bg-slate-100" />
                  <div className="mt-5 h-8 w-full rounded-lg bg-slate-100" />
                </div>
              ))}

            {!loading &&
              filteredCategories.map((category) => {
                const isBusy = actionId === category._id;

                return (
                  <div
                    key={category._id}
                    className="flex flex-col rounded-2xl border border-slate-200 p-5 transition hover:border-violet-200 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="h-12 w-12 rounded-xl border border-slate-100 object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                          <FolderOpen size={23} />
                        </div>
                      )}

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          category.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {category.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-slate-900">
                      {category.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-slate-400">
                      /{category.slug}
                    </p>

                    <p className="mt-2 min-h-10 text-sm leading-6 text-slate-500">
                      {category.description?.trim() ||
                        "No description provided."}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                      <Package size={16} />
                      {category.productCount ?? 0} Products
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => openEditModal(category)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => setToggleTarget(category)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                      >
                        {isBusy ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Power size={14} />
                        )}
                        {category.isActive ? "Deactivate" : "Activate"}
                      </button>

                      <button
                        type="button"
                        title="Delete category"
                        disabled={isBusy}
                        onClick={() => setDeleteTarget(category)}
                        className="rounded-lg border border-rose-100 p-2 text-rose-500 transition hover:bg-rose-50 disabled:opacity-50"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}

            {!loading && filteredCategories.length === 0 && (
              <div className="col-span-full py-16 text-center">
                <ImageOff
                  size={35}
                  className="mx-auto mb-3 text-slate-300"
                />
                <h3 className="font-semibold text-slate-700">
                  {categories.length === 0
                    ? "No categories yet"
                    : "No categories found"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {categories.length === 0
                    ? "Create your first category to start organizing products."
                    : "Try another search or status filter."}
                </p>

                {categories.length === 0 && (
                  <button
                    type="button"
                    onClick={openAddModal}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                  >
                    <Plus size={16} />
                    Add Category
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Add / Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900">
              {editing ? "Edit Category" : "Add New Category"}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? "Update the category details below."
                : "Enter the category details below."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Category Name *
              </label>
              <input
                autoFocus
                value={form.name}
                onChange={(e) => setField("name", e.target.value)}
                placeholder="e.g. UI Kits"
                maxLength={50}
                className={`h-11 w-full rounded-xl border px-4 text-sm outline-none transition focus:border-violet-400 ${
                  formErrors.name ? "border-red-300" : "border-slate-200"
                }`}
              />
              {formErrors.name && (
                <p className="mt-1.5 text-xs text-red-600">
                  {formErrors.name}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Slug
              </label>
              <input
                value={form.slug}
                onChange={(e) => setField("slug", e.target.value)}
                placeholder={
                  deriveSlug(form.name) || "auto-generated-from-name"
                }
                maxLength={60}
                className={`h-11 w-full rounded-xl border px-4 text-sm outline-none transition focus:border-violet-400 ${
                  formErrors.slug ? "border-red-300" : "border-slate-200"
                }`}
              />
              <p className="mt-1.5 text-xs text-slate-400">
                Lowercase letters, numbers and hyphens. Leave empty to
                generate it from the name.
              </p>
              {formErrors.slug && (
                <p className="mt-1.5 text-xs text-red-600">
                  {formErrors.slug}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                placeholder="Describe this category..."
                maxLength={500}
                className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-violet-400 ${
                  formErrors.description
                    ? "border-red-300"
                    : "border-slate-200"
                }`}
              />
              <p className="mt-1.5 text-xs text-slate-400">
                {form.description.length}/500 characters
              </p>
              {formErrors.description && (
                <p className="mt-1.5 text-xs text-red-600">
                  {formErrors.description}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Image URL
              </label>
              <input
                value={form.image}
                onChange={(e) => setField("image", e.target.value)}
                placeholder="https://example.com/category.png"
                className={`h-11 w-full rounded-xl border px-4 text-sm outline-none transition focus:border-violet-400 ${
                  formErrors.image ? "border-red-300" : "border-slate-200"
                }`}
              />
              {form.image.trim() && !formErrors.image && (
                <img
                  src={form.image.trim()}
                  alt="Category preview"
                  className="mt-3 h-20 w-20 rounded-xl border border-slate-200 object-cover"
                />
              )}
              {formErrors.image && (
                <p className="mt-1.5 text-xs text-red-600">
                  {formErrors.image}
                </p>
              )}
            </div>

            {editing && (
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-slate-700">
                    Active category
                  </p>
                  <p className="text-xs text-slate-500">
                    Inactive categories are hidden from sellers.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={form.isActive}
                  onClick={() => setField("isActive", !form.isActive)}
                  className={`relative h-6 w-11 rounded-full transition ${
                    form.isActive ? "bg-violet-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
                      form.isActive ? "left-[22px]" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            )}

            <DialogFooter>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                disabled={submitting}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 sm:w-auto"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:opacity-60 sm:w-auto"
              >
                {submitting && (
                  <Loader2 size={16} className="animate-spin" />
                )}
                {editing ? "Save Changes" : "Create Category"}
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Deactivate Confirmation */}
      <Dialog
        open={Boolean(toggleTarget)}
        onOpenChange={(open) => !open && setToggleTarget(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900">
              {toggleTarget?.isActive
                ? "Deactivate category?"
                : "Activate category?"}
            </DialogTitle>
            <DialogDescription>
              {toggleTarget
                ? toggleTarget.isActive
                  ? `"${toggleTarget.name}" will be hidden from the seller product form. Existing products keep their category.`
                  : `"${toggleTarget.name}" will become selectable again when sellers create products.`
                : ""}
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <button
              type="button"
              onClick={() => setToggleTarget(null)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-auto"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={actionId === toggleTarget?._id}
              onClick={() => void handleToggle()}
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition disabled:opacity-60 sm:w-auto ${
                toggleTarget?.isActive
                  ? "bg-amber-600 hover:bg-amber-700"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {actionId === toggleTarget?._id && (
                <Loader2 size={16} className="animate-spin" />
              )}
              {toggleTarget?.isActive ? "Deactivate" : "Activate"}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-slate-900">
              Delete category?
            </DialogTitle>
            <DialogDescription>
              You are about to permanently delete{" "}
              <span className="font-medium text-slate-700">
                {deleteTarget?.name}
              </span>
              . This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {(deleteTarget?.productCount ?? 0) > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              This category has {deleteTarget?.productCount} linked product
              {deleteTarget?.productCount === 1 ? "" : "s"}. Reassign or
              remove them before deleting.
            </div>
          )}

          <DialogFooter>
            <button
              type="button"
              onClick={() => setDeleteTarget(null)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-auto"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={
                (deleteTarget?.productCount ?? 0) > 0 ||
                actionId === deleteTarget?._id
              }
              onClick={() => void handleDelete()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {actionId === deleteTarget?._id && (
                <Loader2 size={16} className="animate-spin" />
              )}
              Delete
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-xl p-2.5 ${color}`}>{icon}</div>
      </div>
      <p className="mt-4 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
