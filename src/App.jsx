import { useEffect, useState } from "react";

function App() {
  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to fetch a random cat
  async function fetchCat() {
    setLoading(true);
    const url = "https://api.freeapi.app/api/v1/public/cats/cat/random";
    const option = { method: "GET", headers: { accepts: "application/json" } };

    try {
      const response = await fetch(url, option);
      const data = await response.json();
      console.log(data.data);
      setCat(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  // Load one cat when the page starts
  useEffect(() => {
    fetchCat();
  }, []);
  return (
    <div>
      <div className="">
        <h1>🐱 Random Cat Viewer</h1>
      </div>
      {loading ? (
        <p>Finding a cute cat...</p>
      ) : (
        cat && (
          <>
            <div>
              {/* Image from data.image */}
              <img src={cat.image} alt={cat.name} />
              <div className="">
                <h2>{cat.name}</h2>
                <p>{cat.origin}</p>
              </div>
            </div>
            <div className="">
              {/* Show Description */}
              <p>{cat.description}</p>
            </div>

            <div className="">
              {/* Temperament Badges */}
              {cat.temperament.split(",").map((trait, i) => (
                <span key={i}>{trait.trim()}</span>
              ))}
            </div>
            {/* The refresh button */}
            <button onClick={fetchCat}>Next Random Cat</button>
          </>
        )
      )}
    </div>
  );
}

export default App;
