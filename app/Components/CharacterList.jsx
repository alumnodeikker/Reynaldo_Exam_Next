"use client"
import { useEffect, useState } from "react";
import CharacterCard from "./CharacterCard";

const API_URL = "https://rickandmortyapi.com/api/character"

export default function CharacterList() {
  const [characters, setCharacters] = useState([]);
  

  useEffect(() => {
    const rickyMorty = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setCharacters(data.results);
      } catch (err) {
        setError(err.message);
      } 
    };

    rickyMorty();
  }, []);

  
  return (
    <div className="">

      {characters.map((personajes) => (
        <CharacterCard key={personajes.id} character={personajes} />
      ))}
    </div>
   );
}
 
