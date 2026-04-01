"use client";

export default function CharacterCard({ character }) {
  return (
    <div className="flex flex-col items-center bg-white shadow-md">
      <img 
        className="w-[200px] h-[200px]   object-cover"
        src={character.image} 
        alt={character.name}
      />
      <div className="p-4">
        <h2 className="font-bold text-lg mb-2">{character.name}</h2>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Estado:</span> {character.status}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Especie:</span> {character.species}
        </p>
      
      </div>
    </div>



  );
}