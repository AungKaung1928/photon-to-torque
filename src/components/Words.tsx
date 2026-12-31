import { WORDS, WORDS_OF } from '../content/words'
import { useLang } from '../i18n'

const T = {
  en: (n: number) => `New to this? ${n} words used in this chapter`,
  ja: (n: number) => `はじめての方へ: この章で使う言葉 ${n} 個`,
}

/** The chapter's terms in plain words, closed until asked for. */
export function Words({ route }: { route: string }) {
  const lang = useLang()
  const ids = WORDS_OF[route]
  return (
    <details className="words">
      <summary id="words-open">{T[lang](ids.length)}</summary>
      <dl>
        {ids.map((w) => (
          <div key={w}>
            <dt>{WORDS[w][lang][0]}</dt>
            <dd>{WORDS[w][lang][1]}</dd>
          </div>
        ))}
      </dl>
    </details>
  )
}
