import { describe, expect, it } from 'vitest'
import { CONTENT } from './index'
import { WORDS, WORDS_OF } from './words'

describe('word lists', () => {
  it('every chapter has one, without repeats, and every word is shown somewhere', () => {
    expect(Object.keys(WORDS_OF).sort()).toEqual(Object.keys(CONTENT.en).sort())
    for (const ids of Object.values(WORDS_OF)) expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(Object.values(WORDS_OF).flat())).toEqual(new Set(Object.keys(WORDS)))
  })
})
