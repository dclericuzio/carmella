// /app/posts/page.jsx
export const revalidate = 30; // revalidate every 30s (optional)

async function getPosts() {
    const base = process.env.NEXT_PUBLIC_BASE_URL; // must be absolute!
    const res = await fetch(`${base}/api/posts`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch posts");
    return res.json();
  }

export default async function PostsPage() {
  const { items } = await getPosts();
  return (
    <div className="max-w-4xl mx-auto p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items?.map((p) => (
        <article key={p.id} className="border rounded-lg overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.imageUrl} alt={p.title} className="w-full h-48 object-cover" />
          <div className="p-4">
            <h2 className="font-semibold">{p.title}</h2>
          </div>
        </article>
      ))}
      {!items?.length && <p>No posts yet.</p>}
    </div>
  );
}
