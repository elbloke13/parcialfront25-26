'use client';
import { useRouter } from "next/navigation";
import type{ Cocktel} from "@/types/types";

type Params = {
    cocktails: Cocktel[];
}


const Cocktail = ({cocktails}: Params) => {

    const router = useRouter();

return(
    <div className="cocktailcard">
        {cocktails.map((cocktail) => (
          <div key={cocktail.idDrink} className="cockatilinit">
            <img src={cocktail.strDrinkThumb} onClick={() => router.push(`/cocktail/${cocktail.idDrink}`)}/>
            <p>{cocktail.strDrink}</p>
          </div>
        ))}
    </div>
);
}

export default Cocktail;