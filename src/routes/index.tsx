import { createFileRoute} from '@tanstack/react-router'
import { Home } from '@/pages/home'

export const Route = createFileRoute('/')({ component: App })

function App() {
 
  return (
    <div >
      <Home />
    </div>
  )
}
