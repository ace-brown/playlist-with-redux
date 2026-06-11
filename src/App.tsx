import MoviePlaylist from "./components/MoviePlaylist";
import SongPlaylist from "./components/SongPlaylist";
import "./index.css";
import { Button } from "@/components/ui/button";

export default function App() {
  const handleResetClick = () => {
    //
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Button variant="destructive" onClick={() => handleResetClick()}>
        Reset Both Playlists
      </Button>
      <hr className="my-6 border-border" />
      <MoviePlaylist />
      <hr className="my-6 border-border" />
      <SongPlaylist />
    </div>
  );
}
