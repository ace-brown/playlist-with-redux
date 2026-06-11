import { createRandomMovie } from "../data";
import { Button } from "@/components/ui/button";

function MoviePlaylist() {
  // To Do:
  // Get list of movies
  const moviePlaylist: string[] = [];

  const handleMovieAdd = (_movie: string) => {
    // To Do:
    // Add movie to list of movies
  };
  const handleMovieRemove = (_movie: string) => {
    // To Do:
    // Remove movie from list of movies
  };

  const renderedMovies = moviePlaylist.map((movie) => {
    return (
      <li key={movie} className="flex justify-between items-center py-2 border-b border-border">
        <span>{movie}</span>
        <Button variant="destructive" size="sm" onClick={() => handleMovieRemove(movie)}>
          X
        </Button>
      </li>
    );
  });

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-semibold">Movie Playlist</h3>
        <Button onClick={() => handleMovieAdd(createRandomMovie())}>
          + Add Movie to Playlist
        </Button>
      </div>
      <ul className="list-none p-0">{renderedMovies}</ul>
    </div>
  );
}

export default MoviePlaylist;
