import { describe, expect, it } from 'vitest'

import { translate } from '@/i18n'

describe('translate', () => {
    it('fills in placeholders', () => {
        expect(translate('albums.detail.title', { album: 'Succession', year: 2015 })).toBe(
            'Succession (2015)',
        )
    })

    it('leaves unknown placeholders untouched', () => {
        expect(translate('genres.select')).toBe('Set genre to {genre}')
    })
})
