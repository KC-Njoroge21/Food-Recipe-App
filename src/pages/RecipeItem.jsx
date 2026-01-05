import React from "react";
import { Link } from "react-router-dom";

const RecipeItem = (props) => {
  return (
    <div className="w-70 p-4 shadow-lg rounded-lg flex flex-col gap-3">
      <div className="w-full h-50 rounded-lg overflow-hidden ">
        <img className="object-cover w-full h-full" src={props.recipe.image_url} alt="" />
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-[25px] truncate font-semibold tracking-wide">
          {props.recipe.title}
        </h2>
        <h2 className="text-[18px] italic font-light">
          {props.recipe.publisher}
        </h2>
      </div>
      <button className="p-2 bg-black text-white rounded-md font-semibold tracking-wide cursor-pointer">
        <Link to={`/recipe-item/${props.recipe.recipe_id}`}>
          RECIPE DETAILS
        </Link>
      </button>
    </div>
  );
};

export default RecipeItem;
