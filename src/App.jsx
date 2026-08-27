import { useState, useEffect } from "react";
import useCatImage from "./hooks/useCatImage";
import Spinner from "./components/Spinner";

function App() {
  const [fact, setFact] = useState(null);
  const [isFactLoading, setIsFactLoading] = useState(false);
  const [viewCount, setViewCount] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const { image, isImageLoading } = useCatImage(viewCount);

  const fetchFact = async () => {
    setIsFactLoading(true);
    const response = await fetch("https://catfact.ninja/fact");
    const data = await response.json();
    setFact(data);
    setIsFactLoading(false);
    setViewCount((prev) => prev + 1);
  };

  // retorna:
  // {
  //    "fact": "Los gatos duermen entre 12 y 16 horas al día.",
  //    "length": 47
  // } 

  const addFavorite = () => {
    if (favorites.includes(fact.fact)) return;
    setFavorites((prev) => [...prev, fact.fact]);
  };

  // "prev" es la lista existente, si es que existe, y se le agrega el dato nuevo en un array.

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div className="flex justify-center p-10 bg-pink-600 min-h-screen">
      <div className="bg-white rounded-xl p-6 max-w-md text-center">
        {isImageLoading ? (
          <Spinner />
        ) : (
          <img src={image} alt="Random cat" className="rounded-lg mb-4 w-full h-48 object-cover" />
        )}

        <h1 className="font-medium mb-2">Fun Cat Fact</h1>

        <p className="text-sm mb-4">{!isFactLoading && fact == null ? "INICIO" : isFactLoading ? "Cargando..." : fact.fact}</p>

        <button onClick={fetchFact} className="bg-pink-600 text-white text-sm px-4 py-2 rounded mr-2">
          Next Fact
        </button>
        <button onClick={addFavorite} disabled={isFactLoading} className="bg-pink-100 text-sm px-3 py-2 rounded">
          ❤️
        </button>

        <p className="text-xs mt-3">
          Seen: {viewCount} · Favorites: {favorites.length}
        </p>

        {favorites.length > 0 && (
          <ul className="text-xs text-left mt-3">
            {favorites.map((favoriteFact, index) => (
              <li key={index}>🐱 {favoriteFact}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;