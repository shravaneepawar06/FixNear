import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  // Stores only provider IDs, e.g. [1, 3, 7]
  const [wishlist, setWishlist] = useLocalStorage("fixnear_wishlist", []);

  const isFavourite = (id) => wishlist.includes(id);
  const toggleFavourite = (id) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <WishlistContext.Provider value={{ wishlist, isFavourite, toggleFavourite }}>
      {children}
    </WishlistContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => useContext(WishlistContext);