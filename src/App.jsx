import React, { useState } from 'react'
import "./App.css"

const App = () => {

  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();
    let apikey = "b397e53e";
    let url = `https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;

    try{
      setLoading(true);
     setError("");      // Clear previous errors
      setResult(null);   // Clear previous results
      const res = await fetch(url);
      if(!res.ok) throw new Error("Network response failed");
      const data = await res.json();
      // OMDb returns Response: "False" when no movies match
      if(data.Response==="False"){
        throw new Error(data.Error||"Movie Not Found")
      }
      setResult(data);
      console.log(data);

    }
    
    catch(err) {
      setError(err.message);
    }

    finally {
      setLoading(false);
    }
  }

  return (<>
      <div className='container'>
        <h1>Movie Search App</h1>
          <form onSubmit={searchMovie}>
            <input type="search" value = {search}
            onChange={(e) => setSearch(e.target.value)}/>
            <button>Search</button>
          </form>
{error && 
    <div>{error}</div>
}
          <div className="movie-list">
            {result && (
              <div>
                {
                  result.Search.map((val)=>(
                    <div className="movie" key={val.imdbID}>

                      <img src={val.Poster} alt="" />
                      <h2>{val.Title}</h2>
                    </div>
                  ))
                }
              </div>
            )

            }
          </div>
      </div>
  </>)
}

export default App