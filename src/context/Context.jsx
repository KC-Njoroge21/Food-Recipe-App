import { createContext, useState } from "react";

export const GlobalContext = createContext(null);

export default function GlobalState({ children }) {
  const [recipeInput, setRecipeInput] = useState("");
  const [recipeList, setRecipeList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detailsItem, setDetailsItem] = useState(null);
  const [favorites, setFavorites] = useState([]);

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

  const getFavoriteItem = (data) => {
    const favoriteItem = data;
    const exist = favorites.find((item) => {
      return item.recipe_id === favoriteItem.recipe_id;
    })
    if (exist) {
      alert("Item already in Favorites");
    } else {
      setFavorites([...favorites, data]);
      console.log(favorites);
    }
  }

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
        setDetailsItem,
        getFavoriteItem, 
        favorites
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
