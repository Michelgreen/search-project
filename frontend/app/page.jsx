"use client";

import { useState, useRef } from "react";

export default function SearchPage() {

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [tags, setTags] = useState([]);
  const [sort, setSort] = useState("relevance");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const limit = 4;

  //  Referencia para hacer scroll
  const resultsRef = useRef(null);

  const handleTagChange = (tag) => {
    if (tags.includes(tag)) {
      setTags(tags.filter(t => t !== tag));
    } else {
      setTags([...tags, tag]);
    }
  };

  const buscar = async (newPage = 1) => {
    try {
      setLoading(true);
      setPage(newPage);

      const params = new URLSearchParams();

      if (q.trim()) params.append("q", q.trim());
      if (category) params.append("category", category);
      if (min !== "") params.append("min", min);
      if (max !== "") params.append("max", max);
      if (from) params.append("from", from);
      if (to) params.append("to", to);
      if (tags.length > 0) params.append("tags", tags.join(","));
      if (sort) params.append("sort", sort);

      params.append("page", newPage);
      params.append("limit", limit);

      const res = await fetch(`http://localhost:4000/api/search?${params.toString()}`);

      if (!res.ok) {
        const errorData = await res.json();
        alert(errorData.error || "Error en la búsqueda");
        setLoading(false);
        return;
      }

      const data = await res.json();

      setResults(data.items);
      setTotal(data.total);

      // Scroll automático a resultados
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);

    } catch (error) {
      alert("Error de conexión con el servidor");
    } finally {
      setLoading(false);
    }
  };

  const limpiarFiltros = () => {
    setQ("");
    setCategory("");
    setMin("");
    setMax("");
    setFrom("");
    setTo("");
    setTags([]);
    setSort("relevance");
    setResults([]);
    setTotal(0);
    setPage(1);
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="max-w-5xl mx-auto p-8 space-y-8">

      <h1 className="text-3xl font-bold">Buscador Académico</h1>

      {/* BÚSQUEDA SIMPLE */}
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Buscar por palabra clave..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 border p-3 rounded"
        />
        <button
          onClick={() => buscar(1)}
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Buscar
        </button>
      </div>

      {/*BÚSQUEDA AVANZADA */}
      <div className="bg-gray-100 p-6 rounded-xl space-y-4 text-black">
        <h2 className="font-semibold text-lg">Filtros avanzados</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-3 rounded"
          >
            <option value="">Todas las categorías</option>
            <option value="Electrónica">Electrónica</option>
            <option value="Educación">Educación</option>
            <option value="Robótica">Robótica</option>
            <option value="Programación">Programación</option>
          </select>

          <input
            type="number"
            placeholder="Precio mínimo"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            className="border p-3 rounded"
          />

          <input
            type="number"
            placeholder="Precio máximo"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            className="border p-3 rounded"
          />

          <input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="border p-3 rounded"
          />

          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="border p-3 rounded"
          />
        </div>

        {/*Tags */}
        <div className="flex gap-4 flex-wrap">
          {["arduino", "web", "iot", "frontend"].map(tag => (
            <label key={tag} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={tags.includes(tag)}
                onChange={() => handleTagChange(tag)}
              />
              {tag}
            </label>
          ))}
        </div>

        {/*Ordenamiento */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border p-3 rounded"
        >
          <option value="relevance">Relevancia</option>
          <option value="newest">Más recientes</option>
          <option value="price_asc">Precio menor a mayor</option>
          <option value="price_desc">Precio mayor a menor</option>
        </select>

        <div className="flex gap-4">
          <button
            onClick={() => buscar(1)}
            className="bg-green-600 text-white px-5 py-2 rounded"
          >
            Aplicar filtros
          </button>

          <button
            onClick={limpiarFiltros}
            className="bg-gray-300 px-5 py-2 rounded"
          >
            Limpiar filtros
          </button>
        </div>
      </div>

      {/*RESULTADOS */}
      <div ref={resultsRef}>

        {loading && <p>Buscando...</p>}

        {!loading && total === 0 && results.length === 0 && (
          <p>No se encontraron resultados</p>
        )}

        {!loading && total > 0 && (
          <>
            <p className="text-sm text-gray-500">
              {total} resultados encontrados — Página {page} de {totalPages}
            </p>

            {results.map(item => (
              <div
                key={item.id}
                className="bg-gray-900 border border-gray-700 p-6 rounded-xl mt-4 hover:border-blue-500 transition"
              >
                <div className="flex justify-between items-start">
                  <h2 className="font-bold text-xl text-white">
                    {item.title}
                  </h2>

                  <span className="bg-green-600 text-white font-semibold px-4 py-1 rounded-full text-sm shadow">
                    {item.price === 0 ? "GRATIS" : `$${item.price}`}
                  </span>
                </div>

                <p className="text-gray-300 mt-3">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-6 text-sm text-gray-400">
                  <span>
                    <strong className="text-gray-200">Categoría:</strong> {item.category}
                  </span>

                  <span>
                    <strong className="text-gray-200">Fecha:</strong>{" "}
                    {new Date(item.date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}

            {/*PAGINACIÓN */}
            <div className="flex justify-center gap-4 mt-6 text-black">
              <button
                disabled={page === 1}
                onClick={() => buscar(page - 1)}
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
              >
                Anterior
              </button>

              <button
                disabled={page === totalPages}
                onClick={() => buscar(page + 1)}
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
              >
                Siguiente
              </button>
            </div>
          </>
        )}
      </div>

    </div>
  );
}
