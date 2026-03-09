import Image from "next/image";
import styles from "./page.module.css";
import BuscarCocktails from "./cocktail/buscarCocktail";

export default function Home() {
 return(
  <div>
    <BuscarCocktails></BuscarCocktails>
  </div>
 )
}
