import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
function RootLayout() {
  return (
    <div >
      {/* <h1>hello from Root</h1> */}
      <Navbar />
      <Outlet />
    </div>
  );
}

export default RootLayout;
