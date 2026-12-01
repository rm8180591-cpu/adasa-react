import React, { useState } from 'react'
import data from "../../data/posts.json"
import Card from '../../components/card/Card';
const posts=data.posts;
const cat=data.categories

export default function Blog() {

 const [search,setsearch]=useState("");
 const [category,setcat]=useState("جميع المقالات")
 const [view, setView] = useState("grid");
 const filtered=posts.filter((p)=>p.title.includes(search) && (category === "جميع المقالات" || p.category === category));

  return (
<div className='bg-black'>
    <div className='flex justify-between items-center'>
       <input type="text" value={search} onChange={(e)=>setsearch(e.target.value)} placeholder='ابحث ... ' className='m-6 w-full max-w-md rounded-full bg-zinc-900 px-4 py-2 text-white'/>
     <div className="flex flex-wrap gap-2 px-6">


      

      <button onClick={() => setcat("جميع المقالات")}
        className={category === "جميع المقالات" ? "rounded-xl bg-orange-700 px-4 py-2 text-sm font-semibold text-white" : "rounded-xl bg-zinc-900 px-4 py-2 text-sm text-zinc-300"}>جميع المقالات</button>

          {cat.map((c) => (
          <button key={c.name} onClick={() => setcat(c.name)} className={category === c.name ? "rounded-xl bg-orange-700 px-4 py-2 text-sm font-semibold text-white" : "rounded-xl bg-zinc-900 px-4 py-2 text-sm text-zinc-300"}>
          {c.name}
          </button>
          ))}
      </div>
    </div>


    <div className="flex gap-2 px-6 pt-6">
<button
onClick={() => setView("grid")}
className={view === "grid" ? "rounded-lg bg-orange-500 px-3 py-2 text-white" : "rounded-lg bg-zinc-900 px-3 py-2 text-zinc-300"}
>
<i className="fa-solid fa-table-cells-large"></i>
</button>

<button
onClick={() => setView("list")}
className={view === "list" ? "rounded-lg bg-orange-500 px-3 py-2 text-white" : "rounded-lg bg-zinc-900 px-3 py-2 text-zinc-300"}
>
<i className="fa-solid fa-list"></i>
</button>
</div>
    <div className={view === "grid" ? "grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3" : "grid gap-6 p-6 grid-cols-1"}>
     {filtered.map((p)=>(
     <Card key={p.id} post={p} view={view} />
     ))}
    </div>
    </div>
  )
}
