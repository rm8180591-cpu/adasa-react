import React from "react";
import { Link, useParams } from "react-router-dom";
import data from "../../data/posts.json";
import Card from "../../components/card/Card";

export default function BlogDetails() {
  const { id } = useParams();
  const post = data.posts.find((p) => String(p.id) === id);

  if (!post) return <p className="p-6 text-white">المقال غير موجود</p>;

  
  const intro = [];
  const sections = [];
  post.content.split("\n\n").forEach((block) => {
    if (block.startsWith("## ")) {
      sections.push({ title: block.slice(3), paragraphs: [] });
    } else if (sections.length > 0) {
      sections[sections.length - 1].paragraphs.push(block);
    } else {
      intro.push(block);
    }
  });

  const goTo = (index) => {
    document
      .getElementById("section-" + index)
      .scrollIntoView({ behavior: "smooth" });
  };

  const related = data.posts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  const box = "rounded-2xl border border-zinc-800 bg-zinc-900 p-6";

  return (
    <div className="min-h-screen bg-black text-white">
      
      <div className="relative h-112">
        <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black to-black/30"></div>
        <div className="absolute bottom-0 right-0 p-8">
          <div className="flex items-center gap-3 text-sm text-zinc-300">
            <span className="rounded-full bg-orange-500 px-3 py-1 text-xs text-white">{post.category}</span>
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold">{post.title}</h1>
          <div className="mt-6 flex items-center gap-3">
            <img src={post.author.avatar} alt={post.author.name} className="h-12 w-12 rounded-full object-cover" />
            <div className="flex flex-col">
              <span className="font-semibold">{post.author.name}</span>
              <span className="text-sm text-white/60">{post.author.role}</span>
            </div>
          </div>
        </div>
      </div>

      
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 lg:grid-cols-3">
        {/* المحتوى (يمين) */}
        <div className="space-y-6 lg:col-span-2">
          <div className={box + " italic text-zinc-300"}>"{post.excerpt}"</div>

          {intro.map((text, i) => (
            <p key={i} className="leading-8 text-zinc-300">{text}</p>
          ))}

          {sections.map((s, i) => (
            <section key={i} id={"section-" + i} className="scroll-mt-24">
              <h2 className="mb-3 flex items-center gap-3 text-2xl font-bold">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/20 text-base">📷</span>
                {s.title}
              </h2>
              {s.paragraphs.map((text, j) => (
                <p key={j} className="leading-8 text-zinc-300">{text}</p>
              ))}
            </section>
          ))}

          
          <div className={box}>
            <h3 className="mb-4 font-bold">الوسوم</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-zinc-800 px-4 py-1 text-sm text-zinc-300">#{t}</span>
              ))}
            </div>
          </div>

          
          <div className={box + " flex items-center justify-between"}>
            <h3 className="font-bold">شارك المقال</h3>
            <div className="flex gap-2">
              <button className="rounded-lg bg-zinc-800 px-3 py-2 text-sm">X</button>
              <button className="rounded-lg bg-zinc-800 px-3 py-2 text-sm">in</button>
              <button className="rounded-lg bg-zinc-800 px-3 py-2 text-sm">واتساب</button>
              <button
                onClick={() => navigator.clipboard.writeText(window.location.href)}
                className="rounded-lg bg-zinc-800 px-3 py-2 text-sm"
              >
                🔗
              </button>
            </div>
          </div>

         
          <div className={box + " flex items-center gap-5"}>
            <img src={post.author.avatar} alt={post.author.name} className="h-24 w-24 rounded-2xl object-cover" />
            <div>
              <p className="text-xs text-orange-500">كاتب المقال</p>
              <h3 className="text-xl font-bold">{post.author.name}</h3>
              <p className="text-sm text-zinc-400">{post.author.role}</p>
            </div>
          </div>
        </div>

        
        <aside className="space-y-6 self-start lg:sticky lg:top-24">
          <div className={box}>
            <h3 className="mb-4 font-bold">محتويات المقال</h3>
            <ul className="space-y-2">
              {sections.map((s, i) => (
                <li key={i}>
                  <button
                    onClick={() => goTo(i)}
                    className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-right text-sm text-zinc-300 hover:bg-zinc-800 hover:text-orange-500"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-zinc-800 text-xs">{i + 1}</span>
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={box + " grid grid-cols-2 gap-4 text-center text-sm"}>
            <div>
              <p className="text-2xl">⏱</p>
              <p className="font-bold">{post.readTime}</p>
            </div>
            <div>
              <p className="text-2xl">📅</p>
              <p className="font-bold">{post.date}</p>
            </div>
          </div>

          <div className={box + " text-center"}>
            <p className="text-3xl">✉️</p>
            <h3 className="mt-2 font-bold">لا تفوّت جديدنا</h3>
            <p className="mt-1 text-sm text-zinc-400">اشترك للحصول على أحدث المقالات</p>
            <Link to="/blog" className="mt-4 block rounded-xl bg-orange-500 py-3 font-semibold text-white">
              تصفح المزيد
            </Link>
          </div>
        </aside>
      </div>

     
      {related.length > 0 && (
        <div className="mx-auto max-w-6xl px-6 pb-16">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">مقالات قد تعجبك</h2>
            <Link to="/blog" className="text-sm text-orange-500">عرض الكل ←</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Card key={p.id} post={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
