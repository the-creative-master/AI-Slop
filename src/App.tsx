import { useEffect, type ComponentType } from 'react'
import { useRoute } from './lib/router'
import { isChestId, type ChestId } from './lib/chests'
import Sides from './scenes/Sides'
import Intro from './scenes/Intro'
import NotSlop from './scenes/NotSlop'
import Vault from './scenes/Vault'
import Finale from './scenes/Finale'
import Stories from './chests/stories/Stories'
import Images from './chests/images/Images'
import Games from './chests/games/Games'
import Tools from './chests/tools/Tools'
import Music from './chests/music/Music'
import Discoveries from './chests/discoveries/Discoveries'

const CHEST_SCREENS: Record<ChestId, ComponentType> = {
  stories: Stories,
  images: Images,
  games: Games,
  tools: Tools,
  music: Music,
  discoveries: Discoveries,
}

export default function App() {
  const route = useRoute()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  if (route === '/') return <Sides />
  if (route === '/slop') return <Intro />
  if (route === '/not-slop') return <NotSlop />
  if (route === '/vault') return <Vault />
  if (route === '/finale') return <Finale />

  const match = route.match(/^\/chest\/([a-z]+)$/)
  if (match && isChestId(match[1])) {
    const Screen = CHEST_SCREENS[match[1]]
    return <Screen key={match[1]} />
  }
  return <Sides />
}
