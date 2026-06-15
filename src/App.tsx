import { useDispatch } from "react-redux";
import MoviePlaylist from "./components/MoviePlaylist";
import SongPlaylist from "./components/SongPlaylist";
import { Button } from "@/components/ui/button";
import { reset } from "./store";
import "./index.css";

export default function App() {
  const dispatch = useDispatch();

  const handleResetClick = () => {
    dispatch(reset());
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
