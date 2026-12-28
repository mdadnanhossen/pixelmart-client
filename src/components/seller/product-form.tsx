"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  UploadCloud,
  X,
  Plus,
  Save,
  Package,
  FileArchive,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Hash,
  Tag,
} from "lucide-react";

import apiRequest, {
  ApiError,
  getApiErrorMessage,
  type ApiResponse,
} from "@/lib/api";

interface Category {
  _id: string;
  name: string;
  slug?: string;
}

export interface ProductFormValues {
  categoryId: string;
  title: string;
  description: string;
  price: string;
  discountPrice: string;
  thumbnail: string;
  productFileUrl: string;
  tags: string[];
  features: string[];
}

interface ProductFormProps {
  mode: "create" | "edit";
  productId?: string;
  initialValues?: Partial<ProductFormValues>;
}

const emptyValues: ProductFormValues = {
  categoryId: "",
  title: "",
  description: "",
  price: "",
  discountPrice: "",
  thumbnail: "",
  productFileUrl: "",
  tags: [],
  features: [],
};

// Keep these limits in sync with the backend validation schema
const MIN_TITLE = 3;
const MAX_TITLE = 120;
const MIN_DESCRIPTION = 20;
const MAX_DESCRIPTION = 3000;
const MAX_TAGS = 10;
const MAX_TAG_LENGTH = 30;
const MAX_FEATURES = 15;
const MAX_FEATURE_LENGTH = 200;

const IMAGE_EXTENSIONS = ["png", "jpg", "jpeg", "webp", "gif", "avif"];

const FILE_EXTENSIONS = [
  "zip",
  "rar",
  "7z",
  "tar",
  "gz",
  "pdf",
  "psd",
  "ai",
  "eps",
  "sketch",
  "fig",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "ppt",
  "pptx",
  "epub",
  "txt",
  "mp3",
  "mp4",
  "wav",
];

const isValidUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

// Lowercase file extension of the URL path (query/hash ignored)
const getUrlExtension = (value: string) => {
  try {
    const pathname = new URL(value).pathname;
    const lastSegment = pathname.split("/").filter(Boolean).pop() ?? "";
    if (!lastSegment.includes(".")) return "";
    return (lastSegment.split(".").pop() ?? "").toLowerCase();
  } catch {
    return "";
  }
};

const hasImageExtension = (value: string) =>
  IMAGE_EXTENSIONS.includes(getUrlExtension(value));

// Valid thumbnail URL: any http(s) URL; when the path carries a file
// extension it must be a known image type. Extension-less image URLs
// (Unsplash, Cloudinary, ImgBB, direct hosting, ...) with query
// parameters are accepted exactly as entered — never modified.
const isThumbnailUrl = (value: string) => {
  if (!isValidUrl(value)) return false;
  const extension = getUrlExtension(value);
  return extension === "" || hasImageExtension(value);
};

const hasFileExtension = (value: string) =>
  FILE_EXTENSIONS.includes(getUrlExtension(value));

// Comma-separated list for the hidden file input's accept attribute
const FILE_ACCEPT = FILE_EXTENSIONS.map((ext) => `.${ext}`).join(",");

// Maximum upload size in bytes (keep in sync with the backend limit)
const MAX_FILE_BYTES = 100 * 1024 * 1024;

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const readFileAsBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      const commaIndex = result.indexOf(",");
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () =>
      reject(new Error("Could not read the selected file."));
    reader.readAsDataURL(file);
  });

const derivePublicId = (url: string) => {
  const lastSegment = url.split("/").filter(Boolean).pop() ?? "";
  const withoutQuery = lastSegment.split("?")[0].split("#")[0];
  return withoutQuery || "product-file";
};

const ProductForm = ({
  mode,
  productId,
  initialValues,
}: ProductFormProps) => {
  const [values, setValues] = useState<ProductFormValues>({
    ...emptyValues,
    ...initialValues,
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [tagInput, setTagInput] = useState("");
  const [featureInput, setFeatureInput] = useState("");
  const [tagError, setTagError] = useState("");
  const [featureError, setFeatureError] = useState("");

  // Product file upload (hidden input opened by the Choose File button)
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileUploading, setFileUploading] = useState(false);
  const [fileError, setFileError] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("");
  const [selectedFileSize, setSelectedFileSize] = useState<number | null>(null);

  const fetchCategories = useCallback(async () => {
    try {
      setCategoriesLoading(true);
      setCategoriesError("");
      const response =
        await apiRequest<ApiResponse<Category[]>>("/api/v1/categories");
      setCategories(response.data);
    } catch (err) {
      setCategoriesError(
        err instanceof Error
          ? err.message
          : "Unable to load categories."
      );
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchCategories();
  }, [fetchCategories]);

  const setField = <K extends keyof ProductFormValues>(
    key: K,
    value: ProductFormValues[K]
  ) => {
    setValues((previous) => ({ ...previous, [key]: value }));
  };

  const addChip = (
    key: "tags" | "features",
    rawValue: string
  ): boolean => {
    const value = rawValue.trim();
    const isTag = key === "tags";
    const label = isTag ? "Tag" : "Feature";
    const maxItems = isTag ? MAX_TAGS : MAX_FEATURES;
    const maxLength = isTag ? MAX_TAG_LENGTH : MAX_FEATURE_LENGTH;
    const setChipError = isTag ? setTagError : setFeatureError;

    if (!value) {
      setChipError(`Please enter a ${label.toLowerCase()} first.`);
      return false;
    }

    if (value.length > maxLength) {
      setChipError(
        `${label} cannot exceed ${maxLength} characters.`
      );
      return false;
    }

    if (
      values[key].some(
        (item) => item.toLowerCase() === value.toLowerCase()
      )
    ) {
      setChipError(
        `This ${label.toLowerCase()} is already added.`
      );
      return false;
    }

    if (values[key].length >= maxItems) {
      setChipError(
        `You can add at most ${maxItems} ${
          isTag ? "tags" : "features"
        }.`
      );
      return false;
    }

    setChipError("");
    setValues((previous) => ({
      ...previous,
      [key]: [...previous[key], value],
    }));
    return true;
  };

  const removeChip = (key: "tags" | "features", index: number) => {
    if (key === "tags") {
      setTagError("");
    } else {
      setFeatureError("");
    }

    setValues((previous) => ({
      ...previous,
      [key]: previous[key].filter((_, i) => i !== index),
    }));
  };

  // Uploads the selected file to the backend and stores the returned URL
  // in productFileUrl (which is included in the product payload as-is).
  const uploadProductFile = async (file: File) => {
    setFileUploading(true);
    setFileError("");

    try {
      const data = await readFileAsBase64(file);

      const response = await apiRequest<
        ApiResponse<{ url: string; publicId: string }>
      >("/api/v1/uploads/product-file", {
        method: "POST",
        body: JSON.stringify({ fileName: file.name, data }),
      });

      setField("productFileUrl", response.data.url);
    } catch (err) {
      setFileError(
        err instanceof ApiError && err.status === 401
          ? "Your session has expired. Please log in again and retry."
          : getApiErrorMessage(
              err,
              "The file could not be uploaded. Please try again."
            )
      );
    } finally {
      setFileUploading(false);
    }
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const input = e.target;
    const file = input.files?.[0];

    // Reset so the same file can be selected again later
    input.value = "";

    if (!file || fileUploading) return;

    setFileError("");

    const extension = file.name.includes(".")
      ? (file.name.split(".").pop() ?? "").toLowerCase()
      : "";

    if (!extension || !FILE_EXTENSIONS.includes(extension)) {
      setFileError(
        "Unsupported product file format. Supported: zip, rar, 7z, pdf, psd, ai, doc, docx, epub, mp3, mp4 and similar."
      );
      return;
    }

    if (file.size === 0) {
      setFileError("The selected file is empty.");
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setFileError(
        `File is too large (${formatFileSize(file.size)}). The maximum allowed size is ${formatFileSize(MAX_FILE_BYTES)}.`
      );
      return;
    }

    setSelectedFileName(file.name);
    setSelectedFileSize(file.size);
    await uploadProductFile(file);
  };

  // Opens the hidden file input (Choose File / Replace)
  const openFilePicker = () => {
    if (fileUploading || submitting) return;
    fileInputRef.current?.click();
  };

  const removeSelectedFile = () => {
    if (fileUploading) return;
    setSelectedFileName("");
    setSelectedFileSize(null);
    setFileError("");
    setField("productFileUrl", "");
  };

  const validate = (): string => {
    if (fileUploading) {
      return "Please wait for the product file to finish uploading.";
    }

    if (categoriesLoading) {
      return "Please wait while the categories are loading.";
    }

    if (categoriesError || categories.length === 0) {
      return "Categories could not be loaded. Please try again.";
    }

    if (!values.categoryId) {
      return "Please select a category.";
    }

    const title = values.title.trim();
    if (title.length < MIN_TITLE) {
      return `Product name must be at least ${MIN_TITLE} characters.`;
    }
    if (title.length > MAX_TITLE) {
      return `Product name cannot exceed ${MAX_TITLE} characters.`;
    }

    const description = values.description.trim();
    if (description.length < MIN_DESCRIPTION) {
      return `Description must be at least ${MIN_DESCRIPTION} characters.`;
    }
    if (description.length > MAX_DESCRIPTION) {
      return `Description cannot exceed ${MAX_DESCRIPTION} characters.`;
    }

    const price = Number(values.price);
    if (!values.price || Number.isNaN(price) || price <= 0) {
      return "Regular price must be a number greater than 0.";
    }

    if (values.discountPrice) {
      const discount = Number(values.discountPrice);
      if (Number.isNaN(discount) || discount <= 0) {
        return "Discount price must be a number greater than 0.";
      }
      if (discount >= price) {
        return "Discount price must be less than the regular price.";
      }
    }

    const thumbnail = values.thumbnail.trim();
    if (!isValidUrl(thumbnail)) {
      return "Please provide a valid thumbnail URL (https://...).";
    }
    if (!isThumbnailUrl(thumbnail)) {
      return "Thumbnail must be an image link (.png, .jpg, .jpeg, .webp, .gif, .avif) or an extension-less image URL.";
    }

    const fileUrl = values.productFileUrl.trim();
    if (mode === "create" && !fileUrl) {
      return "Please provide the product file URL.";
    }
    if (fileUrl) {
      if (!isValidUrl(fileUrl)) {
        return "Please provide a valid product file URL (https://...).";
      }
      if (!hasFileExtension(fileUrl)) {
        return "Unsupported product file format. Supported: zip, rar, 7z, pdf, psd, ai, doc, docx, epub, mp3, mp4 and similar.";
      }
    }

    if (values.tags.length === 0) {
      return "Please add at least one tag.";
    }
    if (
      values.tags.some(
        (tag) => !tag.trim() || tag.length > MAX_TAG_LENGTH
      )
    ) {
      return `Each tag must be between 1 and ${MAX_TAG_LENGTH} characters.`;
    }

    if (values.features.length === 0) {
      return "Please add at least one feature.";
    }
    if (
      values.features.some(
        (feature) =>
          !feature.trim() || feature.length > MAX_FEATURE_LENGTH
      )
    ) {
      return `Each feature must be between 1 and ${MAX_FEATURE_LENGTH} characters.`;
    }

    return "";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;

    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (mode === "edit" && !productId) {
      setError("Missing product ID.");
      return;
    }

    const payload: Record<string, unknown> = {
      categoryId: values.categoryId,
      title: values.title.trim(),
      description: values.description.trim(),
      price: Number(values.price),
      ...(values.discountPrice
        ? { discountPrice: Number(values.discountPrice) }
        : {}),
      thumbnail: values.thumbnail.trim(),
      ...(values.productFileUrl.trim()
        ? {
            productFile: {
              url: values.productFileUrl.trim(),
              publicId: derivePublicId(values.productFileUrl.trim()),
            },
          }
        : {}),
      tags: values.tags.map((tag) => tag.trim()),
      features: values.features.map((feature) => feature.trim()),
    };

    setSubmitting(true);

    try {
      const response =
        mode === "create"
          ? await apiRequest<ApiResponse<unknown>>(
              "/api/v1/products",
              {
                method: "POST",
                body: JSON.stringify(payload),
              }
            )
          : await apiRequest<ApiResponse<unknown>>(
              `/api/v1/products/my-products/${productId}`,
              {
                method: "PATCH",
                body: JSON.stringify(payload),
              }
            );

      if (!response?.success) {
        setError(
          response?.message ||
            "Something went wrong. Please try again."
        );
        return;
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setError(
          "Your session has expired. Please log in again and retry."
        );
      } else if (err instanceof ApiError && Array.isArray(err.errors)) {
        const messages = (err.errors as { message?: string }[])
          .map((issue) => issue.message)
          .filter(Boolean);
        setError(messages.length ? messages.join(" ") : err.message);
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
        );
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <CheckCircle2 size={52} className="mx-auto text-emerald-500" />

        <h2 className="mt-5 text-2xl font-bold text-slate-900">
          {mode === "create"
            ? "Product Submitted for Review!"
            : "Product Updated!"}
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
          {mode === "create"
            ? "Your product has been sent to the admin team for approval. You can track its status from your product list."
            : "Your changes have been saved and the product is waiting for admin approval again."}
        </p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/seller/products"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Back to My Products
          </Link>

          {mode === "create" && (
            <button
              type="button"
              onClick={() => {
                setValues({ ...emptyValues });
                setTagInput("");
                setFeatureInput("");
                setTagError("");
                setFeatureError("");
                setError("");
                setSubmitted(false);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <Plus size={16} />
              Add Another Product
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Basic Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <Package size={21} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">
              Basic Information
            </h2>
            <p className="text-sm text-slate-500">
              Tell customers what your product is about.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Product Name *
            </label>
            <input
              required
              minLength={3}
              maxLength={120}
              value={values.title}
              onChange={(e) => setField("title", e.target.value)}
              placeholder="e.g. Modern Dashboard UI Kit"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Category *
            </label>
            <select
              required
              value={values.categoryId}
              onChange={(e) => setField("categoryId", e.target.value)}
              disabled={categoriesLoading}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500 disabled:opacity-60"
            >
              <option value="" disabled>
                {categoriesLoading
                  ? "Loading categories..."
                  : "Select category"}
              </option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>

            {!categoriesLoading && categoriesError && (
              <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-red-100 bg-red-50 px-3 py-2">
                <p className="text-xs text-red-600">
                  {categoriesError}
                </p>
                <button
                  type="button"
                  onClick={() => void fetchCategories()}
                  className="shrink-0 text-xs font-semibold text-red-600 underline hover:text-red-800"
                >
                  Retry
                </button>
              </div>
            )}

            {!categoriesLoading && !categoriesError && categories.length === 0 && (
              <p className="mt-2 text-xs text-red-500">
                No categories are available yet. Please contact an
                administrator.
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Description *
            </label>
            <textarea
              required
              minLength={20}
              maxLength={3000}
              rows={6}
              value={values.description}
              onChange={(e) => setField("description", e.target.value)}
              placeholder="Describe your product, its purpose, and what customers will receive..."
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
            />
            <p className="mt-2 text-xs text-slate-400">
              Minimum 20 characters.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="mb-5 font-bold text-slate-900">
          Pricing Information
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Regular Price (USD) *
            </label>
            <input
              required
              type="number"
              min="0.01"
              step="0.01"
              value={values.price}
              onChange={(e) => setField("price", e.target.value)}
              placeholder="29.00"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
            />
            <p className="mt-2 text-xs text-slate-400">
              Must be greater than 0.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Discount Price (USD)
            </label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={values.discountPrice}
              onChange={(e) => setField("discountPrice", e.target.value)}
              placeholder="19.00"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
            />
            <p className="mt-2 text-xs text-slate-400">
              Optional. Must be greater than 0 and lower than the
              regular price.
            </p>
          </div>
        </div>
      </section>

      {/* Tags */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-2 flex items-center gap-2">
          <Tag size={18} className="text-violet-600" />
          <h2 className="font-bold text-slate-900">Tags</h2>
        </div>
        <p className="mb-5 text-sm text-slate-500">
          Help customers discover your product. Add at least one tag
          (up to {MAX_TAGS}, {MAX_TAG_LENGTH} characters each).
        </p>

        <div className="mb-4 flex gap-2">
          <input
            value={tagInput}
            maxLength={MAX_TAG_LENGTH}
            onChange={(e) => {
              setTagInput(e.target.value);
              if (tagError) setTagError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                if (addChip("tags", tagInput)) setTagInput("");
              }
            }}
            placeholder="Add a tag (e.g. dashboard, ui-kit)..."
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
          <button
            type="button"
            onClick={() => {
              if (addChip("tags", tagInput)) setTagInput("");
            }}
            className="shrink-0 rounded-xl bg-violet-600 px-4 text-white hover:bg-violet-700"
            aria-label="Add tag"
          >
            <Plus size={20} />
          </button>
        </div>

        {tagError && (
          <p className="mb-3 text-xs text-red-500">{tagError}</p>
        )}

        <div className="flex flex-wrap gap-2">
          {values.tags.map((tag, index) => (
            <span
              key={`${tag}-${index}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1.5 text-sm font-medium text-violet-700"
            >
              <Hash size={13} />
              {tag}
              <button
                type="button"
                onClick={() => removeChip("tags", index)}
                aria-label={`Remove tag ${tag}`}
                className="text-violet-400 hover:text-violet-700"
              >
                <X size={14} />
              </button>
            </span>
          ))}

          {values.tags.length === 0 && (
            <p className="text-xs text-slate-400">No tags added yet.</p>
          )}
        </div>

        <p className="mt-3 text-xs text-slate-400">
          {values.tags.length}/{MAX_TAGS} tags added
        </p>
      </section>

      {/* Product Features */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="mb-2 font-bold text-slate-900">
          Product Features
        </h2>
        <p className="mb-5 text-sm text-slate-500">
          Highlight the key benefits of your product (up to{" "}
          {MAX_FEATURES}, {MAX_FEATURE_LENGTH} characters each).
        </p>

        <div className="mb-4 flex gap-2">
          <input
            value={featureInput}
            maxLength={MAX_FEATURE_LENGTH}
            onChange={(e) => {
              setFeatureInput(e.target.value);
              if (featureError) setFeatureError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                if (addChip("features", featureInput))
                  setFeatureInput("");
              }
            }}
            placeholder="Add a product feature..."
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />
          <button
            type="button"
            onClick={() => {
              if (addChip("features", featureInput))
                setFeatureInput("");
            }}
            className="shrink-0 rounded-xl bg-violet-600 px-4 text-white hover:bg-violet-700"
            aria-label="Add feature"
          >
            <Plus size={20} />
          </button>
        </div>

        {featureError && (
          <p className="mb-3 text-xs text-red-500">{featureError}</p>
        )}

        <div className="space-y-2">
          {values.features.map((feature, index) => (
            <div
              key={`${feature}-${index}`}
              className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"
            >
              <span className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle2 size={17} className="text-emerald-500" />
                {feature}
              </span>
              <button
                type="button"
                onClick={() => removeChip("features", index)}
                aria-label={`Remove feature ${feature}`}
                className="text-slate-400 hover:text-red-500"
              >
                <X size={17} />
              </button>
            </div>
          ))}

          {values.features.length === 0 && (
            <p className="text-xs text-slate-400">
              No features added yet.
            </p>
          )}
        </div>

        <p className="mt-3 text-xs text-slate-400">
          {values.features.length}/{MAX_FEATURES} features added
        </p>
      </section>

      {/* Product Thumbnail */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <UploadCloud size={21} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">
              Product Thumbnail
            </h2>
            <p className="text-sm text-slate-500">
              Direct link to the cover image customers will see.
            </p>
          </div>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Thumbnail URL *
          </span>
          <input
            required
            type="url"
            value={values.thumbnail}
            onChange={(e) => setField("thumbnail", e.target.value)}
            placeholder="https://example.com/cover.png"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          <span className="mt-2 block text-xs text-slate-400">
            Direct image link — .png, .jpg, .jpeg, .webp, .gif or .avif,
            or an extension-less image URL from Unsplash, Cloudinary,
            ImgBB or any image host (query parameters are fine).
          </span>
        </label>
      </section>

      {/* Digital File */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
            <FileArchive size={21} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">
              Digital Product File
            </h2>
            <p className="text-sm text-slate-500">
              Upload the file customers receive after purchase.
            </p>
          </div>
        </div>

        {/* Hidden file input — opened by the Choose File / Replace buttons */}
        <input
          ref={fileInputRef}
          type="file"
          accept={FILE_ACCEPT}
          className="hidden"
          disabled={fileUploading || submitting}
          onChange={(e) => void handleFileChange(e)}
        />

        {/* Upload error */}
        {fileError && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
          >
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p>{fileError}</p>
          </div>
        )}

        {/* Selected file / empty state */}
        {selectedFileName ? (
          <div
            className={`mb-4 flex flex-wrap items-center gap-3 rounded-xl border p-4 ${
              fileError
                ? "border-amber-300 bg-amber-50"
                : "border-emerald-200 bg-emerald-50"
            }`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                fileUploading
                  ? "bg-violet-100 text-violet-600"
                  : fileError
                    ? "bg-amber-100 text-amber-600"
                    : "bg-emerald-100 text-emerald-600"
              }`}
            >
              {fileUploading ? (
                <Loader2 size={19} className="animate-spin" />
              ) : fileError ? (
                <AlertCircle size={19} />
              ) : (
                <CheckCircle2 size={19} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800">
                {selectedFileName}
              </p>
              <p className="text-xs text-slate-500">
                {selectedFileSize !== null
                  ? `${formatFileSize(selectedFileSize)} · `
                  : ""}
                {fileUploading
                  ? "Uploading..."
                  : fileError
                    ? "Upload failed"
                    : "Uploaded successfully"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openFilePicker}
                disabled={fileUploading || submitting}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-violet-300 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={removeSelectedFile}
                disabled={fileUploading || submitting}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X size={13} />
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <UploadCloud size={28} className="mx-auto text-violet-500" />
            <p className="mt-2.5 text-sm font-semibold text-slate-700">
              No product file selected
            </p>
            <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-500">
              ZIP, RAR, 7Z, PDF, PSD, AI, DOC, DOCX, EPUB, MP3, MP4 and
              similar · Max {formatFileSize(MAX_FILE_BYTES)}
            </p>
            <button
              type="button"
              onClick={openFilePicker}
              disabled={fileUploading || submitting}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <UploadCloud size={16} />
              Choose File
            </button>
          </div>
        )}

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Product File URL {mode === "create" ? "*" : ""}
          </span>
          <input
            required={mode === "create"}
            type="url"
            value={values.productFileUrl}
            onChange={(e) => {
              setField("productFileUrl", e.target.value);
              // Manual link overrides the uploaded file display
              if (selectedFileName) {
                setSelectedFileName("");
                setSelectedFileSize(null);
                setFileError("");
              }
            }}
            placeholder={
              mode === "create"
                ? "https://example.com/product.zip"
                : "Leave empty to keep the current file"
            }
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          <span className="mt-2 block text-xs text-slate-400">
            Auto-filled after uploading. You can also paste a direct link.
            Supported formats: zip, rar, 7z, pdf, psd, ai, doc, docx,
            epub, mp3, mp4 and similar.
            {mode === "edit" &&
              " Leaving this empty keeps your current file."}
          </span>
        </label>
      </section>

      {/* Submit */}
      <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
        <Link
          href="/seller/products"
          className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </Link>

        <button
          type="submit"
          aria-busy={submitting}
          disabled={
            submitting ||
            fileUploading ||
            categoriesLoading ||
            categories.length === 0
          }
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              {mode === "create" ? "Submitting..." : "Saving..."}
            </>
          ) : (
            <>
              <Save size={17} />
              {mode === "create"
                ? "Submit for Review"
                : "Save Changes"}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
