import { createContext, useCallback, useContext, useState } from "react";

const EnquiryContext = createContext(null);

export const EnquiryProvider = ({ children }) => {
    const [state, setState] = useState({ open: false, product: "General Enquiry" });
    const openEnquiry = useCallback(
        (product = "General Enquiry") => setState({ open: true, product }),
        [],
    );
    const closeEnquiry = useCallback(
        () => setState((s) => ({ ...s, open: false })),
        [],
    );
    return (
        <EnquiryContext.Provider value={{ ...state, openEnquiry, closeEnquiry }}>
            {children}
        </EnquiryContext.Provider>
    );
};

export const useEnquiry = () => useContext(EnquiryContext);
