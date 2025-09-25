

"use client";

import { useState } from "react";

export default function NewPostPage() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function uploadToCloudinary(file) {
    const form = new FormData();
    form.append("file", file);
    form.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
    // optional: route into a folder
    form.append("folder", "posts");

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
      { method: "POST", body: form }
    );

    if (!res.ok) throw new Error("Cloudinary upload failed");
    const data = await res.json(); // { secure_url, public_id, ... }
    return data.secure_url;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    if (!title.trim() || !file) {
      setMsg("Please provide a title and choose an image.");
      return;
    }

    try {
      setSaving(true);

      // 1) upload image to Cloudinary
      const imageUrl = await uploadToCloudinary(file);

      // 2) save title + imageUrl to Firestore via your API
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), imageUrl }),
      });

      if (!res.ok) throw new Error("Failed to save metadata");
      setTitle("");
      setFile(null);
      setMsg("Saved!");
    } catch (err) {
      console.error(err);
      setMsg("Error: " + err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="caca-content-container  mt-[4.5rem] md:mt-[0.87rem] px-[0.5rem] md:px-[0.35rem]">
      <h1 className="text-[0.15rem] font-semibold mb-[0.8rem]">New Post</h1>
      <form onSubmit={handleSubmit} className="space-y-[0.5rem]">
        <input
          className="w-full border p-[0.1rem] text-[0.2rem]"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input type="file" accept="image/*"  className="text-[0.2rem]" onChange={e => setFile(e.target.files?.[0] || null)} />
        <button disabled={saving} className="text-[0.2rem] px-[0.5rem] py-[0.3rem] rounded bg-black text-white disabled:opacity-50">
          {saving ? "Saving..." : "Save"}
        </button>
        {msg && <p className="text-[0.4rem]">{msg}</p>}
      </form>
    </div>
  );
}
