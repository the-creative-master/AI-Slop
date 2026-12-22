import { useState } from 'react'
import ChestPage from '../../components/ChestPage'
import Moonbeam from './Moonbeam'
import OrbitHopper from './OrbitHopper'
import './games.css'

export default function Games() {
  const [game, setGame] = useState<'moonbeam' | 'orbit'>('moonbeam')

  return (
    <ChestPage id="games" lede="Two small games, designed and coded by AI. One makes you think. One makes you say “just one more”.">
      <div className="tabs" role="tablist" aria-label="Choose a game">
        <button type="button" role="tab" aria-selected={game === 'moonbeam'} className="tab" onClick={() => setGame('moonbeam')}>
          Moonbeam · puzzle
        </button>
        <button type="button" role="tab" aria-selected={game === 'orbit'} className="tab" onClick={() => setGame('orbit')}>
          Orbit Hopper · flight
        </button>
      </div>
      {game === 'moonbeam' ? <Moonbeam /> : <OrbitHopper />}
    </ChestPage>
  )
}
