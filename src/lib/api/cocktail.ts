import type { Cocktel, CocktailApi } from "@/types/types";
import { api } from "./axios";

export const getCocktailsByName = async (name: string): Promise<Cocktel[]> => {

  const response = await api.get<CocktailApi>(`search.php?s=${name}`);

  if (!response.data.drinks) {
    throw new Error("Cocktail no encontrado");
  }

  return response.data.drinks;
};


export const getCocktailById = async (id: string): Promise<Cocktel> => {
  const response = await api.get<CocktailApi>(`lookup.php?i=${id}`);

  const cocktail = response.data.drinks?.[0];

  if (!cocktail) {
    throw new Error("Cocktail no encontrado");
  }
  return cocktail;
};


export const getRandomCoktail = async ():Promise<Cocktel> => {

    const response = await api.get<CocktailApi>("random.php");

  const cocktail = response.data.drinks?.[0];

  if (!cocktail) {
    throw new Error("Cocktail no encontrado");
  }
  return cocktail;
}