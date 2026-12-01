import React from 'react'
import { Link } from "react-router-dom";

export default function Card({ post, view }) {
  return (
    <>
    <Link to={`/blog/${post.id}`}>
      <div className={view === "list" ? "flex overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900" : "overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900"}>
<img src={post.image} alt={post.title} className={view === "list" ? "w-1/3 object-cover" : "h-48 w-full object-cover"}
 />
<div className="p-4">
<span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs text-orange-400">
{post.category}
</span>
<h3 className="mt-3 text-lg font-bold text-white">{post.title}</h3>
<p className="mt-2 text-sm text-zinc-400">{post.excerpt}</p>
<div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
<span>{post.author.name}</span>
<span>{post.readTime}</span>
</div>
<span className="mt-4 block text-sm text-orange-500 hover:underline">
اقرأ المزيد
</span>
</div>
</div>
    
    
    </Link>
    </>
  )
}
