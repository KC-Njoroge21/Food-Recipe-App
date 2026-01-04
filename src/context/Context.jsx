import { createContext, useState } from "react";

export const GlobalContext = createContext(null);

export default function GlobalState({ children }) {
  const [recipeInput, setRecipeInput] = useState("");
  const [recipeList, setRecipeList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detailsItem, setDetailsItem] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await fetch(
        `https://forkify-api.herokuapp.com/api/search?q=${recipeInput}`
      );
      const data = await response.json();
      console.log(data.recipes);
      setRecipeList(data.recipes);
      setLoading(false);
      setRecipeInput("");
    } catch (e) {
      console.log(e);

      setLoading(false);
    }
  };

  return (
    <GlobalContext.Provider
      value={{
        recipeInput,
        setRecipeInput,
        loading,
        handleSubmit,
        recipeList,
        setLoading,
        detailsItem,
        setDetailsItem
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
