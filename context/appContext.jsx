"use client";
import {
  createContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

export const appContext = createContext({});

const categoriesUrl = "https://api.escuelajs.co/api/v1/categories";

const AppContextProvider = ({ children }) => {
  const [categories, setCategories] = useState(null);
  const [loading, setLoading] = useState(0);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    function load() {
      const saved = localStorage.getItem("cart")
        ? JSON.parse(localStorage.getItem("cart"))
        : [];

      setCart(saved);
    }

    load();
  }, []);

  useEffect(() => {
    if (categories) return;
    async function fetchCategories() {
      setLoading((prev) => prev + 1);
      try {
        const response = await fetch(`${categoriesUrl}?offset=0&limit=5`);
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading((prev) => prev - 1);
      }
    }

    fetchCategories();
  }, [categories]);

  useEffect(() => {
    if (cart.length === 0) return;
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const values = { categories, loading, setLoading, cart, setCart };

  return <appContext.Provider value={values}>{children}</appContext.Provider>;
};

export default AppContextProvider;
