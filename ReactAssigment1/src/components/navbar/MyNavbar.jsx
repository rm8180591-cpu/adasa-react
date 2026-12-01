
import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarToggle } from "flowbite-react";
import {NavLink} from 'react-router-dom'

export default function MyNavbar() {
  return (
    <>
   <Navbar fluid className="bg-zinc-950 border-b border-zinc-800 px-6 py-4">
<NavbarBrand href="/">
<div className="flex align-middle justify-content-center gap-2">
  <img src="/logo.png" className="h-10 w-10" alt="" />
<div className="flex flex-col leading-tight">
  <span className="text-xl font-bold text-white">عدسة</span>
<span className="text-xs text-orange-400">عالم التصوير الفوتوغرافي</span>
</div>
</div>
</NavbarBrand>
<div className="flex gap-2 md:order-2">
<Button className="rounded-full bg-orange-600 hover:bg-orange-700">ابدأ القراءة</Button>
<NavbarToggle className="text-zinc-300 hover:bg-zinc-800" />
</div>
<NavbarCollapse>
<NavLink
to="/"
className={({ isActive }) =>
isActive
? "block rounded-full bg-orange-700 px-4 py-1.5 text-sm font-semibold text-white"
: "block rounded-full px-4 py-1.5 text-sm text-zinc-300 hover:text-orange-500"
}
>
الرئيسية
</NavLink>
<NavLink
to="/blog"
className={({ isActive }) =>
isActive
? "block rounded-full bg-orange-700 px-4 py-1.5 text-sm font-semibold text-white"
: "block rounded-full px-4 py-1.5 text-sm text-zinc-300 hover:text-orange-500"
}
>
المدونة
</NavLink>
<NavLink
to="/authors"
className={({ isActive }) =>
isActive
? "block rounded-full bg-orange-700 px-4 py-1.5 text-sm font-semibold text-white"
: "block rounded-full px-4 py-1.5 text-sm text-zinc-300 hover:text-orange-500"
}
>
من نحن
</NavLink>
</NavbarCollapse>
</Navbar>

    </>
  )
}
