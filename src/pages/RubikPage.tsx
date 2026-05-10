import { Navigate, useSearchParams } from 'react-router-dom'
import { parseBtype } from '../constants/btype'
import { ElementaryLanding } from './elementary/ElementaryLanding'
import { SecondaryLanding } from './secondary/SecondaryLanding'

export function RubikPage() {
  const [searchParams] = useSearchParams()
  const btype = parseBtype(searchParams.get('btype'))

  if (!btype) {
    return <Navigate to="/" replace />
  }

  const isElementary = btype === 'tieu_hoc'

  return (
    <main className="flex w-full flex-1 flex-col p-0">
      {isElementary ? <ElementaryLanding /> : <SecondaryLanding />}
    </main>
  )
}
