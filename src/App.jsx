/**
 * React TV is an web streaming platform that allows users to browse
 * through the episodes of a variety of different shows.
 */

import {tvShows} from "./shows/data.js";
import {useState} from "react";
import ShowSelection from "./shows/ShowSelection"
import ShowDetails from "./shows/ShowDetails"

export default function App() {
  const [shows, setShows] = useState(tvShows);
  const [selectedShow, setSelectedShow] = useState(null);

  return (
    <>
      <header>
        <p>React TV</p>
        <ShowSelection
        shows={shows}
        setSelectedShows={setSelectedShow}
        />
      </header>
      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </>
  );
}
