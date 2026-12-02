import AlbumsPage from '@/features/albums/pages/AlbumsPage'
import { useSystemColorScheme } from '@/hooks/useSystemColorScheme'

const App = () => {
    useSystemColorScheme()

    return <AlbumsPage />
}

export default App
