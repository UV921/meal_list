import { useState, useEffect } from "react";
import "./App.css";
import { useActionState } from "react";


//make a component
function App(){
  //first we have to think about the state and effect 
  // usestate for storing the meal 
  //useeffect for fetching the meal 
  //then update the meal 
  //apply laoding state 
 let [Meal,setMeal]=useState([]);
 let[page,setPage]=useState(1)
 let [loading,setloading]=useState(false)
 function setpage(){
  setPage(page+1)
 }
 

 useEffect(() => {
  async function fetchdata() {
    setloading(true);
    const res = await fetch(`https://api.freeapi.app/api/v1/public/meals?page=${page}&limit=9`);
    const data = await res.json();
    console.log(data);
    setMeal(data.data.data);
    setloading(false);
  }
  fetchdata();
 }, [page]);

 return(
  <div className="app-shell">
    <h1 className="heading">Random meals</h1>
  <div className="recipe-grid">
    {loading && (
      <div className="loading-overlay">
        <div className="loading-spinner" aria-hidden="true"></div>
        <p>Loading recipes...</p>
      </div>
    )}
    {Meal.map((meal) => (
      <div key={meal.idMeal ?? meal.strMeal} className="recipe">
        <h1>Recipes</h1>
        <h2>{meal.strMeal}</h2>
        <h3>{meal.strCategory}</h3>
        <h4>{meal.strArea}</h4>
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <h1>Instructions</h1>
        <p>{meal.strInstructions}</p>
        <button className="recipe-button" onClick={() => window.open(meal.strYoutube)}>
          Watch Video
        </button>
      </div>
    ))}
    <div className="load-more-wrap">
      <button className="load-more" onClick={setpage} disabled={loading}>
        {loading ? "Loading..." : "More recipes"}
      </button>
    </div>
  </div>
  </div>
 )



  
}

export default App