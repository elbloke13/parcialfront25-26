'use client';

import { getCocktailById } from "@/lib/api/cocktail";
import type{ Cocktel } from "@/types/types";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";



const CocktailCard = () => {

const { id } = useParams();
const cocktailId = Array.isArray(id) ? id[0] : id;

  if(!cocktailId) throw new Error;

  const [cocktail, setCocktail] = useState<Cocktel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    fetchCocktail();
  }, [id]);


    const fetchCocktail = async () => {
        setLoading(true)
    try {
        const result = await getCocktailById(cocktailId)
        setCocktail(result);
    } catch (error) {
        setError("Error al encontrar el cocktail");
    }finally{
        setLoading(false);
    }

    }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!cocktail) return null;

  const ingredients = [
    cocktail.strIngredient1,
    cocktail.strIngredient2,
    cocktail.strIngredient3,
    cocktail.strIngredient4,
    cocktail.strIngredient5,
    cocktail.strIngredient6,
    cocktail.strIngredient7,
    cocktail.strIngredient8,
    cocktail.strIngredient9,
    cocktail.strIngredient10,
    cocktail.strIngredient11,
    cocktail.strIngredient12,
    cocktail.strIngredient13,
    cocktail.strIngredient14,
    cocktail.strIngredient15
  ].filter(Boolean);


    return(
<div> 
    <div className="volver">
        <a href="/">Volver</a>
    </div>
    <div style={{ padding: "2rem" }}>
      <img src={cocktail.strDrinkThumb}/>
      <h2>Nombrecito: {cocktail.strDrink}</h2>
      <p>Categoria: {cocktail.strCategory}</p>
      <p>Alcohol: {cocktail.strAlcoholic} </p>
      <p>Vaso: {cocktail.strGlass}</p>
      <p>Guiri Instrucciones: {cocktail.strInstructions}</p>
      <div>
        {ingredients.map((i, index)=>
      <p key = {index}>Ingrediente {index+1}:{i}</p>
    )}
      </div>
   
    </div>
    </div>
    )

}

export default CocktailCard;