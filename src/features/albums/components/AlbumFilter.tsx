import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import InputLayout from '@/components/InputLayout'
import { useTranslation } from '@/i18n'

import { useAlbumsStore } from '../albumsStore'

const AlbumFilter = () => {
    const { t } = useTranslation()
    const filterText = useAlbumsStore((state) => state.filterText)
    const setFilterText = useAlbumsStore((state) => state.setFilterText)

    return (
        <form role="search" onSubmit={(event) => event.preventDefault()}>
            <InputLayout
                type="search"
                label={t('albums.filter.label')}
                icon={<FontAwesomeIcon icon={faSearch} />}
                value={filterText}
                onChange={(event) => setFilterText(event.target.value)}
                autoComplete="off"
                className="lg:max-w-sm"
            />
        </form>
    )
}

export default AlbumFilter
