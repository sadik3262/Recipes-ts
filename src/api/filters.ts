export const getCategories = async() => {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
    const data = await res.json();
    return data.meals.map((mdata:any) => mdata.strCategory)
}

export const getAreas = async() => {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list")
    const data = await res.json();
    return data.meals.map((mdata:any) => mdata.strArea )
}

export const getRecipesByCategory = async(category:string) => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
    const data = await res.json();
    return data.meals || [];
}

export const getRecipesByAreas = async(area:string) => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
    const data = await res.json();
    return data.meals || [];
}

export const getRecipe = async(search:string) => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
    if (!res.ok) {
        throw new Error (`Error fetching recipe: ${res.statusText}`);
    }
    const data = await res.json();
    return data.meals || [];
}

export const getRandomRecipe = async() => {
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php") 
    const data = await res.json();
    return data.meals[0]; 
}