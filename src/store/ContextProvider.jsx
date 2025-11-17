import { useState } from "react";
import CollapseContext from "./CollapseContext";

function ContextProvider({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return(
    <CollapseContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </CollapseContext.Provider>
  );
}

export default ContextProvider;
