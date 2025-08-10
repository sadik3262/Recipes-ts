import RecipeCard from "../components/RecipeCard";
import { useFavourites } from "../hooks/useFavourites"




const Favourites = () => {
  const {favourites} = useFavourites();
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        Favourites Recipe
      </h1>
    {
      favourites.length === 0 ? (<p className="text-gray-500 text-center">No Favourite recipe added yet </p>) 
      : <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {
          favourites.map((item:any) => (
           <RecipeCard key={item.idMeal} item={item} />
          ))
        }

        </div> 
    }
   </div>
  )
}

export default Favourites
