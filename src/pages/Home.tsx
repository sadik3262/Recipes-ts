import  { Fragment, useState } from 'react'
import RecipeCard from '../components/RecipeCard'
import SearchBar from '../components/SearchBar'
import FilterDropdown from '../components/FilterDropdown'
import { useQuery } from '@tanstack/react-query'
import { getAreas, getCategories, getRandomRecipe, getRecipe, getRecipesByAreas, getRecipesByCategory } from '../api/filters'
import type { Recipe } from '../type'
import RandomRecipeModal from '../components/RandomRecipeModal'




const Home = () => {


  
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState("")
  const [area, setArea] = useState("")



  

const { data: categories = [] } = useQuery({
  queryKey: ["categories"],
  queryFn: getCategories
})

const { data: areas = [] } = useQuery({
  queryKey: ["areas"],
  queryFn: getAreas
})

const { data: recipes = [], isLoading,} = useQuery<Recipe[]>({
  queryKey: ["recipes", searchTerm, category, area],
  queryFn: async () => {
    if (searchTerm) return getRecipe(searchTerm)
    if (category) return getRecipesByCategory(category)
    if (area) return getRecipesByAreas(area)
    
    return getRecipe ("chicken")
  }
})

const [randomRecipe, setRandomRecipe] = useState(null)
const [isModalOpen, setIsModalOpen] = useState(false)

const handalRandomClick = async() => {
const result = await getRandomRecipe()
  setRandomRecipe(result)
  setIsModalOpen(true)
}

const onClose = () => {
  setIsModalOpen(false)
  }

  return (
    <Fragment>
      <div className='max-w-5xl mx-auto px-4 py-8'>
        <RandomRecipeModal isModalOpen={isModalOpen} onClose={onClose} recipe={randomRecipe}/>
      <h1 className='text-2xl font-bold mb-4'>Recipe Search</h1>

      <div className='grid md:grid-cols-3 gap-4 mb-6'>
       <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
        <FilterDropdown 
        label='Filter by Category'
        options={categories}
        selected={category}
        onChange={(val) =>{
          setCategory(val)
          setSearchTerm('')
          setArea('')
        }}
        
        />
        <FilterDropdown
        label='Filter by Area'
        options={areas}
        selected={area}
        onChange={(val) => {
          setArea(val)
          setSearchTerm('')
          setCategory('')
        }}
        />
      </div>

<button 
onClick={handalRandomClick }
className='bg-blue-500 text-white px-4 py-2 rounded-md mb-4 hover:bg-blue-600 transition-colors'
>
  Recipes
</button>

     
        {
        isLoading ? (<p>Loading ....</p>) 
        :  recipes.length === 0 ? (<p className='text-red-200 bg-blue-200'>No Recipe Found</p>)
        : (
          <div className='grid sm:grid-cols-1 gap-5 md:grid-cols-3 xl:grid-cols-4 gap'>
            {
              recipes.map(item => <RecipeCard key={item.idMeal} item={item} />)
            }
          </div>
        )
      }
      </div>
    </Fragment>
  )
}

export default Home
