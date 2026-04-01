import CharacterList from "./Components/CharacterList";

export default function Home() {
  return (
    <main>
      <h1 className="text-4xl font-bold text-center py-8">Personajes de Rick y Morty</h1>
      
      <CharacterList />
    </main>
  );
}
