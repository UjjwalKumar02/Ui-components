import { useContext } from "react";
import CollapseContext from "../store/CollapseContext";

function ToggleBtn() {
  const { setIsOpen } = useContext(CollapseContext);

  return (
    <button
      onClick={() => setIsOpen((e) => !e)}
      className="fixed top-0 left-0 z-1000 bg-white rounded-lg px-4 py-2"
    >
      Collapse
    </button>
  );
}

export default ToggleBtn;
