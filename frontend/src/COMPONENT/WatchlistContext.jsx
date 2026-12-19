import React, { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { getWatchlist, toggleWatchlist } from './movieService'

const WatchlistContext = createContext(null)

export function WatchlistProvider({ children }) {
  const { user } = useAuth()
  const [ids, setIds] = useState([])

  useEffect(() => {
    if (!user) {
      setIds([])
      return
    }
    getWatchlist()
      .then((list) => setIds(list.map((m) => m._id)))
      .catch(() => {})
  }, [user])

  const toggle = async (id) => {
    const res = await toggleWatchlist(id)
    setIds(res.ids)
    return res.saved
  }

  const has = (id) => ids.includes(id)

  return (
    <WatchlistContext.Provider value={{ ids, has, toggle }}>
      {children}
    </WatchlistContext.Provider>
  )
}

export const useWatchlist = () => useContext(WatchlistContext)