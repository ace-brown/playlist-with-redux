import { createRandomSong } from "../data";
import { Button } from "@/components/ui/button";

function SongPlaylist() {
  // To Do:
  // Get list of songs
  const songPlaylist: string[] = [];

  const handleSongAdd = (_song: string) => {
    // To Do:
    // Add song to list of songs
  };
  const handleSongRemove = (_song: string) => {
    // To Do:
    // Remove song from list of songs
  };

  const renderedSongs = songPlaylist.map((song) => {
    return (
      <li key={song} className="flex justify-between items-center py-2 border-b border-border">
        <span>{song}</span>
        <Button variant="destructive" size="sm" onClick={() => handleSongRemove(song)}>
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
