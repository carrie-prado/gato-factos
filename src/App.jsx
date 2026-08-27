import { useState, useEffect } from "react";
import useCatImage from "./hooks/useCatImage";
import Spinner from "./components/Spinner";

function App() {
  const [fact, setFact] = useState(null);
  const [isFactLoading, setIsFactLoading] = useState(false);
  const [viewCount, setViewCount] = useState(0);
  const [favorites, setFavorites] = useState([]);

  const [indicators, setIndicators] = useState(null);
  const [isIndicatorsLoading, setIsIndicatorsLoading] = useState(true);

  const { image, isImageLoading } = useCatImage(viewCount);

  // =========================
  // GATOS
  // =========================

  const fetchFact = async () => {
    setIsFactLoading(true);

    try {
      const response = await fetch("https://catfact.ninja/fact");
      const data = await response.json();

      setFact(data);
      setViewCount((prev) => prev + 1);
    } catch (error) {
      console.error("Error obteniendo el dato del gato:", error);
    } finally {
      setIsFactLoading(false);
    }
  };

  const addFavorite = () => {
    if (!fact) return;
    if (favorites.includes(fact.fact)) return;

    setFavorites((prev) => [...prev, fact.fact]);
  };

  // =========================
  // INDICADORES ECONÓMICOS
  // =========================

  const fetchIndicators = async () => {
    try {
      setIsIndicatorsLoading(true);

      const response = await fetch("https://ljoomcxwe4.execute-api.us-east-1.amazonaws.com/stage-test/datos");
      const data = await response.json();

      setIndicators(data);
    } catch (error) {
      console.error("Error obteniendo indicadores:", error);
    } finally {
      setIsIndicatorsLoading(false);
    }
  };

  useEffect(() => {
    fetchFact();
    fetchIndicators();
  }, []);

  // Formatea números como pesos chilenos
  const formatValue = (value) => {
    return new Intl.NumberFormat("es-CL", {
      maximumFractionDigits: 2,
    }).format(value);
  };

  // =========================
  // RENDER
  // =========================

  return (
    <div className="min-h-screen bg-pink-600 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        {/* ========================= */}
        {/* SECCIÓN GATOS */}
        {/* ========================= */}

        <div className="bg-white rounded-2xl p-6 text-center max-w-md mx-auto shadow-xl">
          
          {isImageLoading ? (
            <Spinner />
          ) : (
            <img
              src={image}
              alt="Random cat"
              className="rounded-lg mb-4 w-full h-48 object-cover"
            />
          )}

          <h1 className="font-medium mb-2 text-xl">
            🐱 Fun Cat Fact
          </h1>

          <p className="text-sm mb-4 min-h-[40px]">
            {!isFactLoading && fact == null
              ? "INICIO"
              : isFactLoading
              ? "Cargando..."
              : fact.fact}
          </p>

          <button
            onClick={fetchFact}
            className="bg-pink-600 hover:bg-pink-700 transition text-white text-sm px-4 py-2 rounded mr-2"
          >
            Next Fact
          </button>

          <button
            onClick={addFavorite}
            disabled={isFactLoading || !fact}
            className="bg-pink-100 hover:bg-pink-200 disabled:opacity-50 text-sm px-3 py-2 rounded"
          >
            ❤️
          </button>

          <p className="text-xs mt-3 text-gray-500">
            Seen: {viewCount} · Favorites: {favorites.length}
          </p>

          {favorites.length > 0 && (
            <ul className="text-xs text-left mt-3 space-y-2">
              {favorites.map((favoriteFact, index) => (
                <li
                  key={index}
                  className="bg-pink-50 p-2 rounded"
                >
                  🐱 {favoriteFact}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ========================= */}
        {/* INDICADORES ECONÓMICOS */}
        {/* ========================= */}

        <section className="mt-10">

          <div className="text-center text-white mb-6">
            <p className="text-sm uppercase tracking-widest opacity-80">
              Chile hoy
            </p>

            <h2 className="text-3xl font-bold">
              📊 Indicadores económicos
            </h2>

            <p className="text-sm mt-2 opacity-80">
              Valores obtenidos desde Mindicador.cl
            </p>
          </div>

          {isIndicatorsLoading ? (
            <div className="bg-white rounded-2xl p-10 text-center shadow-xl">
              <p className="text-gray-500">
                Cargando indicadores...
              </p>
            </div>
          ) : indicators ? (

            <>
              {/* PRINCIPALES */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* UF */}
                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-500">
                        UF
                      </p>

                      <h3 className="text-2xl font-bold text-gray-800">
                        ${formatValue(indicators.uf.valor)}
                      </h3>
                    </div>

                    <span className="text-2xl">
                      🏠
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mt-3">
                    Unidad de Fomento
                  </p>
                </div>

                {/* DÓLAR */}
                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-500">
                        Dólar
                      </p>

                      <h3 className="text-2xl font-bold text-green-600">
                        ${formatValue(indicators.dolar.valor)}
                      </h3>
                    </div>

                    <span className="text-2xl">
                      💵
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mt-3">
                    Dólar observado
                  </p>
                </div>

                {/* EURO */}
                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-500">
                        Euro
                      </p>

                      <h3 className="text-2xl font-bold text-blue-600">
                        ${formatValue(indicators.euro.valor)}
                      </h3>
                    </div>

                    <span className="text-2xl">
                      💶
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mt-3">
                    Valor en pesos chilenos
                  </p>
                </div>
              </div>

              {/* RESTO DE INDICADORES */}
              <div className="bg-white rounded-2xl shadow-xl mt-5 p-5">

                <h3 className="font-bold text-gray-800 mb-4">
                  Otros indicadores
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

                  <Indicator
                    name="UTM"
                    value={`$${formatValue(indicators.utm.valor)}`}
                    description="Unidad Tributaria Mensual"
                  />

                  <Indicator
                    name="IPC"
                    value={`${formatValue(indicators.ipc.valor)}%`}
                    description="Índice de precios"
                  />

                  <Indicator
                    name="TPM"
                    value={`${formatValue(indicators.tpm.valor)}%`}
                    description="Tasa de política monetaria"
                  />

                  <Indicator
                    name="IMACEC"
                    value={`${formatValue(indicators.imacec.valor)}%`}
                    description="Actividad económica"
                  />

                  <Indicator
                    name="Desempleo"
                    value={`${formatValue(indicators.tasa_desempleo.valor)}%`}
                    description="Tasa de desempleo"
                  />

                  <Indicator
                    name="Bitcoin"
                    value={`US$${formatValue(indicators.bitcoin.valor)}`}
                    description="Bitcoin"
                  />

                  <Indicator
                    name="Cobre"
                    value={`US$${formatValue(indicators.libra_cobre.valor)}`}
                    description="Libra de cobre"
                  />

                  <Indicator
                    name="IVP"
                    value={`$${formatValue(indicators.ivp.valor)}`}
                    description="Índice de valor promedio"
                  />

                </div>
              </div>

              {/* FECHA */}
              <p className="text-center text-white text-xs mt-4 opacity-70">
                Actualizado:{" "}
                {new Date(indicators.fecha).toLocaleString("es-CL")}
              </p>
            </>
          ) : (
            <div className="bg-white rounded-2xl p-6 text-center">
              <p className="text-red-500">
                No se pudieron cargar los indicadores.
              </p>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

// Componente para cada indicador pequeño
function Indicator({ name, value, description }) {
  return (
    <div className="bg-gray-50 hover:bg-gray-100 transition rounded-xl p-4">
      <p className="text-xs text-gray-500">
        {name}
      </p>

      <p className="text-lg font-bold text-gray-800 mt-1">
        {value}
      </p>

      <p className="text-[10px] text-gray-400 mt-1">
        {description}
      </p>
    </div>
  );
}

export default App;
