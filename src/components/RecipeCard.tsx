import { Heart, HeartOff } from 'lucide-react'

import ViewRecipe from '../pages/ViewRecipe'
 import { useFavourites } from '../hooks/useFavourites';

type RecipeCardProps = {
  item: {
    strMeal: string;
    strMealThumb: string; 
    strSource: string;
    idMeal: string;
  };
}

const RecipeCard = ({ item }: RecipeCardProps) => {
  const { isFavourite, addFavourite, removeFavourite } = useFavourites();
  const fav = isFavourite(item.idMeal);

  return (
    <div className='bg-white rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all relative'>
      <img src={item.strMealThumb} alt="my item"
        className='w-full h-80 object-cover' />
      <div className='p-4'>
        <h1 className='text-lg font-semibold'>{item.strMeal}</h1>
        <ViewRecipe url={item.strSource} />
      </div>
      <button
        onClick={() => (fav ? removeFavourite(item.idMeal) : addFavourite(item))}
        className='absolute top-4 right-4 p-2 rounded-full bg-white shadow-md hover:scale-110 transition-all'
      >
        {fav ? <HeartOff className='text-gray-500' /> : <Heart className='text-red-500' />}
      </button>
    </div>
  );
}
 export default RecipeCard




// import { Heart, HeartOff } from 'lucide-react'

// import ViewRecipe from '../pages/ViewRecipe'
//  import { useFavourites } from '../hooks/useFavourites';

// type RecipeCardProps = {
//   item: {
//     strMeal: string;
//     strMealThumb: string; 
//     strSource: string;
//     idMeal: string;
//   };
// }

// const RecipeCard = ({item}:RecipeCardProps) => {
//    const {isFavourite, setFavourite} = useFavourites()
//    const fav = isFavourite(item.idMeal)
  
//   return (
//     <div className='bg-white rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all relative'>
//       <img src={item.strMealThumb} alt="my item"
//       className='w-full h-80 object-cover' />
//       <div className='p-4'>
//         <h1 className='text-lg font-semibold'>{item.strMeal}</h1>
//         {
//           <ViewRecipe url={item.strSource} />
//         }
//       </div>
//       <button onClick={() => (fav ? removeFavou(item.idMeal) : addFavourite(item))}
//       className='absolute top-4 right-4 p-2 rounded-full bg-white shadow-md hover:scale-110 transition-all'
//       >
//         {
//           fav ? <HeartOff className='text-gray-500'/> : <Heart className='text-red-500'/>
//         } 
        
//        </button>
//     </div>
//   )
// }

// export default RecipeCard
