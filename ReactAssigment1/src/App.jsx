
import Home from "./pages/home/Home";
import Blog from "./pages/blog/Blog";
import BlogDetails from "./pages/BlogDetails/BlogDetails";
import Authors from "./pages/authors/Authors";
import NotFound from "./pages/notfound/NotFound";
import { createBrowserRouter,RouterProvider ,Outlet} from "react-router-dom";
import MyNavbar from "./components/navbar/MyNavbar";
import Layout from "./components/layout/Layout";

export default function App() {
   const route= createBrowserRouter([
    {path:'/',element:<Layout/> ,children:[
      {index: true ,element:<Home/>},
    {path:'/blog',element:<Blog/>},
    {path:'/blog/:id',element:<BlogDetails/>},
    {path:'/authors',element:<Authors/>},
    {path:'*',element:<NotFound/>},
    ]},
   ])

  return (
    <>
  
    <RouterProvider router={route} />
     
    </>
  );
}
