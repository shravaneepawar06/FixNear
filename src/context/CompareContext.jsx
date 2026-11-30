import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
    // Provider IDs selected for comparison, e.g. [1, 3]
    const [compareIds, setCompareIds] = useLocalStorage("fixnear_compare", []);
    const maxCompare = 3;

    const isComparing = (id) => compareIds.includes(id);

    // Returns { ok, message } so the caller can show a toast
    const toggleCompare = (id) => {
        if (compareIds.includes(id)) {
            setCompareIds(compareIds.filter((x) => x !== id));
            return { ok: true, message: "Removed from compare list." };
        }
        if (compareIds.length >= maxCompare) {
            return { ok: false, message: `You can compare up to ${maxCompare} providers. Remove one first.` };
        }
        setCompareIds([...compareIds, id]);
        return { ok: true, message: "Added to compare list." };
    };

    const clearCompare = () => setCompareIds([]);

    return (
        <CompareContext.Provider value={{ compareIds, maxCompare, isComparing, toggleCompare, clearCompare }}>
            {children}
        </CompareContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCompare = () => useContext(CompareContext);