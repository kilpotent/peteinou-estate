import { createContext } from 'react'

/** Οι φάσεις της εισαγωγής: done = η πόρτα έφυγε από τη μέση */
export type GatePhase = 'idle' | 'unlock' | 'open' | 'enter' | 'leave' | 'done'

/**
 * true μόλις ανοίξει η πόρτα (ή όταν δεν υπάρχει εισαγωγή): το site φαίνεται πια.
 * Τα εφέ της αρχικής (το σαλόνι που φωτίζεται, η φράση που ανεβαίνει) περιμένουν να γίνει true.
 */
export const GateContext = createContext(true)
