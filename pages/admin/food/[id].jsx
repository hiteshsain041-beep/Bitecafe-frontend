import { useState, useEffect, useRef } from "react";
import Head   from "next/head";
import Image  from "next/image";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import AdminLayout from "@/components/admin/AdminLayout";

const API        = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const CATEGORIES = ["Coffee", "Tea", "Burgers", "Pizza", "Desserts", "Other"];

export default function EditFood() {
  const router  = useRouter();
  const { id }  = router.query;
  const fileRef = useRef(null);

  const [form,         setForm]         = useState(null);
  const [imageFile,    setImageFile]    = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading,      setLoading]      = useState(true);
  const [submitting,   setSubmitting]   = useState(false);
  const [errors,       setErrors]       = useState({});
  const [fetchError,   setFetchError]   = useState("");

  // ── Fetch existing food ────────────────────────────────────────────────────
  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      setFetchError("");
      try {
        const res  = await fetch(`${API}/api/food/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Food item not found");
        setForm({
          name:        data.data.name        || "",
          description: data.data.description || "",
          price:       data.data.price       ?? "",
          category:    data.data.category    || "",
          isAvailable: data.data.isAvailable ?? true,
        });
        setImagePreview(data.data.image?.url || "");
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  // ── Validation ─────────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.name.trim())         e.name     = "Food name is required.";
    if (!form.price || isNaN(form.price) || Number(form.price) < 0)
                                   e.price    = "Enter a valid price.";
    if (!form.category)            e.category = "Please select a category.";
    return e;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); }
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSubmitting(true);
    const tid = toast.loading("Updating food item…");

    try {
      let image;

      // Upload new image only if the user chose a new file
      if (imageFile) {
        toast.loading("Uploading new image…", { id: tid });
        const fd = new FormData();
        fd.append("image", imageFile);
        const uploadRes  = await fetch(`${API}/api/upload`, {
          method:      "POST",
          credentials: "include",
          body:        fd,
        });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) throw new Error(uploadData.message || "Image upload failed");
        image = { url: uploadData.secure_url, public_id: uploadData.public_id };
      }

      toast.loading("Saving changes…", { id: tid });
      const payload = {
        name:        form.name.trim(),
        description: form.description.trim(),
        price:       Number(form.price),
        category:    form.category,
        isAvailable: form.isAvailable,
        ...(image && { image }),
      };

      const res  = await fetch(`${API}/api/food/${id}`, {
        method:      "PUT",
        credentials: "include",
        headers:     { "Content-Type": "application/json" },
        body:        JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");

      toast.success("Food item updated! ✅", { id: tid });
      router.push("/admin/food");

    } catch (err) {
      toast.error(err.message, { id: tid });
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls = (field) =>
    `w-full bg-white border rounded-xl px-4 py-3 font-poppins text-sm text-coffee-500
     placeholder:text-gray-400 outline-none transition-all duration-200
     focus:ring-2 focus:ring-caramel/30 focus:border-caramel
     ${errors[field] ? "border-red-400 bg-red-50/40" : "border-gray-200"}`;

  // ── Loading / error states ─────────────────────────────────────────────────
  if (loading) {
    return (
      <AdminLayout title="Edit Food Item">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-gray-100
                        shadow-sm p-8 animate-pulse h-96" />
      </AdminLayout>
    );
  }

  if (fetchError) {
    return (
      <AdminLayout title="Edit Food Item">
        <div className="max-w-2xl mx-auto bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
          <p className="font-poppins font-semibold text-red-700 mb-4">{fetchError}</p>
          <button onClick={() => router.back()}
                  className="font-poppins text-sm font-semibold text-gray-500
                             hover:text-coffee-500 transition-colors">
            ← Go Back
          </button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <>
      <Head>
        <title>Edit Food — Bite Cafe Admin</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>

      <AdminLayout title="Edit Food Item">
        <div className="max-w-2xl mx-auto">

          <button onClick={() => router.back()}
                  className="flex items-center gap-2 font-poppins text-sm font-semibold
                             text-gray-400 hover:text-coffee-500 transition-colors mb-6">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                 className="w-4 h-4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            Back
          </button>

          <form onSubmit={handleSubmit} noValidate
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8
                           flex flex-col gap-5">

            <h2 className="font-playfair font-bold text-xl text-coffee-500 mb-1">
              Edit Food Item
            </h2>

            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                Food Name <span className="text-red-400">*</span>
              </label>
              <input name="name" value={form.name} onChange={handleChange}
                     className={inputCls("name")} />
              {errors.name && <p className="font-poppins text-xs text-red-500">{errors.name}</p>}
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                Description
              </label>
              <textarea name="description" value={form.description} onChange={handleChange}
                        rows={3} className={`${inputCls("description")} resize-none`} />
            </div>

            {/* Price + Category */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                  Price (₹) <span className="text-red-400">*</span>
                </label>
                <input name="price" type="number" min="0" step="0.01"
                       value={form.price} onChange={handleChange}
                       className={inputCls("price")} />
                {errors.price && <p className="font-poppins text-xs text-red-500">{errors.price}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                  Category <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <select name="category" value={form.category} onChange={handleChange}
                          className={`${inputCls("category")} appearance-none cursor-pointer pr-10`}>
                    <option value="">Select…</option>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                       className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4
                                  text-gray-400 pointer-events-none" strokeLinecap="round">
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </div>
                {errors.category && <p className="font-poppins text-xs text-red-500">{errors.category}</p>}
              </div>
            </div>

            {/* Image upload */}
            <div className="flex flex-col gap-1.5">
              <label className="font-poppins text-xs font-bold text-coffee-400 uppercase tracking-widest">
                Food Image
                <span className="font-normal normal-case tracking-normal text-gray-400 ml-1">
                  (leave unchanged to keep current)
                </span>
              </label>
              <div
                onClick={() => fileRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="border-2 border-dashed border-gray-200 rounded-2xl
                           hover:border-caramel transition-colors cursor-pointer overflow-hidden"
              >
                {imagePreview ? (
                  <div className="relative h-48 bg-gray-50">
                    <Image src={imagePreview} alt="Preview" fill
                           sizes="(max-width: 768px) 100vw, 50vw"
                           className="object-cover" unoptimized />
                    <div className="absolute inset-0 bg-black/30 flex items-center
                                    justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <p className="text-white font-poppins text-xs font-semibold">
                        Click to change
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                           className="w-6 h-6 text-gray-400" strokeLinecap="round">
                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                        <polyline points="17 8 12 3 7 8"/>
                        <line x1="12" y1="3" x2="12" y2="15"/>
                      </svg>
                    </div>
                    <p className="font-poppins text-sm text-gray-500">
                      Click to upload a new image
                    </p>
                  </div>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp"
                     onChange={handleImageChange} className="hidden" />
            </div>

            {/* Availability toggle */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-poppins font-semibold text-sm text-coffee-500">Available</p>
                <p className="font-poppins text-xs text-gray-400 mt-0.5">Show to customers</p>
              </div>
              <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, isAvailable: !p.isAvailable }))}
                className={`relative inline-flex h-7 w-12 items-center rounded-full
                            transition-colors duration-200
                            ${form.isAvailable ? "bg-green-500" : "bg-gray-300"}`}
              >
                <span className={`inline-block w-5 h-5 bg-white rounded-full shadow
                                 transition-transform duration-200
                                 ${form.isAvailable ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2
                           bg-coffee-500 text-cream-100 font-poppins font-semibold
                           text-sm px-8 py-3 rounded-full hover:bg-caramel
                           transition-colors duration-200 disabled:opacity-60
                           disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10"
                              stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Saving…
                  </>
                ) : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 sm:flex-none font-poppins font-semibold text-sm
                           px-8 py-3 rounded-full border-2 border-gray-200 text-gray-500
                           hover:border-gray-300 hover:text-coffee-500 transition-colors"
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      </AdminLayout>
    </>
  );
}
