'use client';

import { useState, useEffect } from "react";
import { getCocktailsByName, getRandomCoktail } from "@/lib/api/cocktail";
import type { Cocktel } from "@/types/types";
import { useRouter } from "next/navigation";
import Cocktail from "../component/cocktail";

export const BuscarCocktails = () => {
  const [search, setSearch] = useState("");
  const [cocktails, setCocktails] = useState<Cocktel[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();


  const fetchCocktails = async () => {
    if (!search.trim()) return;

    setLoading(true);
    setError("");
    setCocktails([]);

    try {
      const results = await getCocktailsByName(search);
      setCocktails(results);
    } catch (err: any) {
      setError(err.message || "Error al buscar cocktails");
    } finally {
      setLoading(false);
    }
  };

  const randomCocktail = async () => {
    const cocktail = await getRandomCoktail();
    router.push(`/cocktail/${cocktail.idDrink}`);
  }

  useEffect(() => {
        fetchCocktails();
  }, []);

  return (
    <div className="buscador">
      <h1>Buscador de Cocktails</h1>
      <div>
        <input type="text" placeholder="Escribe un cocktail..." value={search} onChange={(e) => setSearch(e.target.value)}/>
        <button onClick={fetchCocktails}>Buscar</button>
        <button onClick={randomCocktail}>Dime algo bonito</button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <div>
        <Cocktail cocktails={cocktails}/>
      </div>
    </div>
  );
}


export default BuscarCocktails;