import { useState } from "react";

import GuestDetails from "./guests/GuestDetails";
import GuestList from "./guests/GuestList";

const BASE_URL = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2609-Keagen";
export const API = BASE_URL + COHORT;

/** Users can toggle between a list of guests and the details of a single guest */
export default function App() {
  const [guestId, setGuestId] = useState(null);
  return (
    <main>
      {guestId ? (
        <GuestDetails guestId={guestId} setGuestId={setGuestId} />
      ) : (
        <GuestList setGuestId={setGuestId} />
      )}
    </main>
  );
}
