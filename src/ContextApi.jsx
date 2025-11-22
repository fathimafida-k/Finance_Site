import { createContext, useState } from "react";

export const gettransactionDetailsContext = createContext();

function ContextApi({ children }) {
  const [tranfer, setTranfer] = useState("");

  return (
    <gettransactionDetailsContext.Provider value={{ tranfer, setTranfer }}>
      {children}
    </gettransactionDetailsContext.Provider>
  );
}

export default ContextApi;
