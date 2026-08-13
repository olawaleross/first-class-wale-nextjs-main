"use client";
import { createContext, useState, useEffect } from "react";

export const appContext = createContext({});

const categoriesUrl = "https://api.escuelajs.co/api/v1/categories";

const AppContextProvider = ({ children }) => {
  const [categories, setCategories] = useState(null);

  useEffect(() => {
    if (categories) return;
    async function fetchCategories() {
      try {
        const response = await fetch(`${categoriesUrl}?offset=0&limit=5`);
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.log(err);
      }
    }

    fetchCategories();
  }, [categories]);

  const values = { categories };

  return <appContext.Provider value={values}>{children}</appContext.Provider>;
};

export default AppContextProvider;
