import "./App.css"
import { useState } from "react"

const App=()=>{
 
const [search,setSearch]=useState(" ");
const [result,setResult] = useState(null);
const [error,setError]=useState("");
const [loading,setLoading]=useState(false);

    async function searchMovie(e){
      e.preventDefault();
      let apiKey="81716ebe";
      let url=`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(search)}`;
      try{
        const res = await fetch(url);
        if(!res.ok) throw new Error("Movie not found");
        const data = await res.json();
        setResult(data);
        console.log(data);
      }catch(err){
        setError(err.message);
      }finally{
        setLoading(false);
      }
    }
  return (<>
  <div className="coantainer">
    <h1>Movie Search App</h1>
    <form onSubmit={searchMovie}>
      <input type="search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
      <button>Search</button>
    </form>
    <div className="movie-list">
      {result && result.Search && (
        <div>
          {result.Search.map((movie)=>(
            <div className="movie">
              <img src={movie.Poster} alt={movie.Title}/>
              <h2>{movie.Title}</h2>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
  </>)
  }
export default App