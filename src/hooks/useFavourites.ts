import { useEffect, useState } from "react"

export interface Recipe {
    idMeal: string
    strMeal: string
    strMealThumb?: string

}

export const useFavourites = () => {
    const [favourites, setFavourites] = useState<Recipe[]>([])

    useEffect(() => {
        const stored = localStorage.getItem("favourites")
        if (stored) setFavourites(JSON.parse(stored))
    }, [])

    const saveToStorage = (updated: Recipe[]) => {
        localStorage.setItem("favourites", JSON.stringify(updated))
    }

    const isFavourite = (id: string): boolean => {
        return favourites.some((item) => item.idMeal === id)
    }

    const addFavourite = (recipe: Recipe): void => {
        const updated = [...favourites, recipe]
        setFavourites(updated)
        saveToStorage(updated)
    }

    const removeFavourite = (id: string): void => {
        const updated = favourites.filter((item) => item.idMeal !== id)
        setFavourites(updated)
        saveToStorage(updated)
    }

    return {
        favourites,
        addFavourite,
        removeFavourite,
        isFavourite
    }
}



// import { useEffect, useState } from "react"


// export const useFavourites = () => {
//     const [favourites, setFavourites] = useState([])

//     useEffect(() => {
//         const stored = localStorage.getItem("favourites")
//         if (stored) setFavourites(JSON.parse(stored))
//     }, [])

//     const saveToStorage = (updated:any[]) => {
//         localStorage.setItem("favourites", JSON.stringify(updated))
//     }

//     const isFavourite = (id: string) => {
//         return favourites.some((item) => item.idMeal ===id)
//     }

//     const addFavourite = (recipe: any) => {
//         const updated = [...favourites, recipe]
//         setFavourites(updated)
//         saveToStorage(updated)
//     }

//     const removeFavourite = (id: string) => {
//         const updated = favourites.filter((item) => item.idMeal !== id)
//         setFavourites(updated)
//         saveToStorage(updated)
//     }

//     return {
//         favourites,
//         addFavourite,
//         removeFavourite,
//         isFavourite
//     }
// }