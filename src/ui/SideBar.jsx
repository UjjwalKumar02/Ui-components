import { useContext } from "react";
import CollapseContext from "../store/CollapseContext";

function SideBar() {
  const { isOpen } = useContext(CollapseContext);

  if (isOpen) {
    return (
      <div className="transition-all duration-300 bg-blue-400 min-h-screen w-[24%] md:relative fixed top-0 left-0 z-100">
        Sidebar
      </div>
    );
  } else {
    return (
      <div className="transition-all duration-300 bg-blue-400 min-h-screen w-[0%] md:relative fixed top-0 left-0 z-100"></div>
    );
  }
}

export default SideBar;
