import { fetchPosMenuForBuild } from '@/lib/posMenu'
import MenuClient from './MenuClient'

export default async function MenuPage() {
  return <MenuClient initialMenu={await fetchPosMenuForBuild()} />
}
