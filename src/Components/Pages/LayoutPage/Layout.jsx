import { Outlet } from "react-router-dom";
import Navigation from "../NavigationPage/Navigation";


function Layout({isAdmin}) {
  return (
    <>
    <Navigation isAdmin={isAdmin}/>
    <Outlet/>
    </>
  )
};

export default Layout;