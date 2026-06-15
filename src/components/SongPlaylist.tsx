import { useDispatch, useSelector } from "react-redux";
import { createRandomSong } from "../data";
import { Button } from "@/components/ui/button";
import { addSong, removeSong, type RootState } from "@/store";

function SongPlaylist() {
  const dispatch = useDispatch();

  const songPlaylist = useSelector((state: RootState) => state.songs);

  const handleSongAdd = (song: string) => {
    dispatch(addSong(song));
  };
  const handleSongRemove = (song: string) => {
    dispatch(removeSong(song));
  };

  const renderedSongs = songPlaylist.map((song) => {
    return (
      <li
        key={song}
        className="flex justify-between items-center py-2 border-b border-border"
      >
        <span>{song}</span>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => handleSongRemove(song)}
        >
          X
        </Button>
      </li>
    );
  });

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-semibold">Song Playlist</h3>
        <Button onClick={() => handleSongAdd(createRandomSong())}>
          + Add Song to Playlist
        </Button>
      </div>
      <ul className="list-none p-0">{renderedSongs}</ul>
    </div>
  );
}

export default SongPlaylist;
