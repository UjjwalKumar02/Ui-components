import Content from "./Content";
import SideBar from "./SideBar";
import ToggleBtn from "./ToggleBtn";

function MainPage() {
  return (
    <div className="flex">
      <ToggleBtn />
      <SideBar />
      <Content />
    </div>
  );
}

export default MainPage