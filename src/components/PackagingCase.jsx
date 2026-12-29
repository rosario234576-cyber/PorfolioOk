import { useMemo, useState } from 'react'
import CaseSplit from './CaseSplit.jsx'
import BeforeAfter from './BeforeAfter.jsx'
import { Viewer, factsFor, slugify } from './ProjectPage.jsx'
import { brandColor } from '../projects/brandColors.js'
import { storyFor } from '../projects/stories.js'
import './PackagingCase.css'

/*
  Caso de Packaging contado como los de Branding (datos en src/projects/packaging.js):
  la caja elegida grande, las opciones que se probaron, por qué los cambios
  cara por cara, el archivo para imprenta, mockups, paleta, tipografías,
  y recursos en variantes de tono.
*/
const pad = (n) => String(n).padStart(2, '0')

export default function PackagingCase({ group, data: d, index }) {
  const name = group.brand
  const story = storyFor('packaging-carteleria', name)
  const img = (piece) => `${d.base}${piece}.webp`
  const full = (piece) => `${d.base}${piece}-full.webp`

  // Todas las imágenes del caso en el orden en que se ven, para el visor
  const gallery = useMemo(() => {
    const list = []
    const add = (piece, label) => {
      if (!list.some((g) => g.full === full(piece))) list.push({ full: full(piece), brand: `${name} · ${label}` })
    }
    add(d.hero.piece, d.hero.tag ? 'Principal' : 'Elegida')
    d.options?.forEach((o) => add(o.piece, o.label))
    d.changes?.forEach((c) => {
      add(c.before, `${c.eyebrow} · antes`)
      add(c.after, `${c.eyebrow} · después`)
    })
    d.parts?.forEach((p) => add(p.piece, p.label))
    if (d.print) {
      add(d.print.before, 'Archivo para imprenta · versión clara')
      add(d.print.after, 'Archivo para imprenta · elegido')
    }
    d.mockups.forEach((p) => add(p, 'Mockup'))
    return list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d, name])
  const [open, setOpen] = useState(-1)
  const show = (piece) => setOpen(Math.max(0, gallery.findIndex((g) => g.full === full(piece))))

  const Thumb = ({ piece, label, className }) => (
    <button type="button" className={className} onClick={() => show(piece)} aria-label={`Ver en grande: ${label}`}>
      <img src={img(piece)} alt="" loading="lazy" decoding="async" />
    </button>
  )

  return (
    <>
    <CaseSplit
      id={slugify(name)}
      index={index}
      name={name}
      accent={brandColor(name)}
      eyebrow={story.eyebrow || 'Packaging'}
      tagline={d.tagline}
      className="brand-case pack-case"
      facts={factsFor(story)}
      story={story}
    >
      {/* La caja elegida */}
      <button
        type="button"
        className="case-hero pack-hero"
        style={{ '--hero-bg': d.hero.bg }}
        onClick={() => show(d.hero.piece)}
        aria-label={`Ver en grande: ${name}`}
        data-reveal
      >
        <img src={full(d.hero.piece)} alt={`${name}: pieza principal`} loading="lazy" decoding="async" />
        {d.hero.tag !== false && <span className="pack-hero__tag">{d.hero.tag || '✓ Versión elegida'}</span>}
      </button>

      {/* Opciones que se probaron */}
      {d.options && (
      <div className="brand-case__block">
        <h3 className="brand-case__label" data-reveal>
          Opciones <span>{d.options.length} propuestas sobre el mismo troquel</span>
        </h3>
        <div className="brand-compare" data-reveal>
          <BeforeAfter
            before={full(d.compare.before)}
            after={full(d.compare.after)}
            beforeLabel="Versión clara"
            afterLabel="Elegida"
            alt={`Caja de ${name}`}
          />
          <p className="brand-compare__hint">Arrastrá la barra para comparar la versión clara con la elegida.</p>
        </div>
        <ol className="brand-process" style={{ '--n': d.options.length - 1 }}>
          {d.options.map((o, j) => (
            <li key={o.piece} className={o.chosen ? 'brand-process__final' : undefined} data-reveal style={{ '--d': `${j * 90}ms` }}>
              <Thumb piece={o.piece} label={o.label} className="brand-process__img" />
              <span className="brand-process__step">
                {o.chosen ? '✓' : `Opción ${pad(j + 1)} ·`} {o.label}
                <small>{o.note}</small>
              </span>
            </li>
          ))}
        </ol>
      </div>
      )}

      {/* Por qué los cambios, cara por cara */}
      {d.changes && (
      <div className="brand-case__block">
        <h3 className="brand-case__label" data-reveal>
          Por qué los cambios <span>Antes y después</span>
        </h3>
        <ol className="pack-changes">
          {d.changes.map((c) => (
            <li key={c.eyebrow} className="pack-change" data-reveal>
              <div className="pack-change__pair">
                <figure>
                  <Thumb piece={c.before} label={`${c.eyebrow}, antes`} />
                  <figcaption>Antes</figcaption>
                </figure>
                <figure className="is-after">
                  <Thumb piece={c.after} label={`${c.eyebrow}, después`} />
                  <figcaption>Después</figcaption>
                </figure>
              </div>
              <div className="pack-change__text">
                <p className="pack-change__eyebrow">{c.eyebrow}</p>
                <h4 className="pack-change__title">{c.title}</h4>
                <ul>
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
      )}

      {/* Piezas del sistema (etiqueta, dorso, tapa...) con lo que resuelve cada una */}
      {d.parts && (
        <div className="brand-case__block">
          <h3 className="brand-case__label" data-reveal>
            Piezas <span>{d.parts.length} {d.parts.length === 1 ? 'pieza impresa' : 'piezas impresas'}</span>
          </h3>
          <ul className={`pack-parts${d.partsWide ? ' pack-parts--wide' : ''}`}>
            {d.parts.map((p, j) => (
              <li key={p.piece} data-reveal style={{ '--d': `${j * 70}ms` }}>
                <Thumb piece={p.piece} label={p.label} />
                <p className="pack-change__eyebrow">{p.label}</p>
                <p className="pack-parts__note">{p.note}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Archivo para imprenta */}
      {d.print && (
      <div className="brand-case__block">
        <h3 className="brand-case__label" data-reveal>
          Archivo para imprenta <span>Troquel</span>
        </h3>
        <div className="pack-print" data-reveal>
          <div className="pack-print__compare">
            <BeforeAfter
              before={full(d.print.before)}
              after={full(d.print.after)}
              beforeLabel="Versión clara"
              afterLabel="Elegida"
              alt={`Troquel de ${name}`}
            />
          </div>
          <ul className="pack-print__notes">
            {d.print.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
      )}

      {/* Mockups de la elegida */}
      <div className="brand-case__block">
        <h3 className="brand-case__label" data-reveal>
          Mockups <span>{d.options ? 'Versión elegida' : `${d.mockups.length} vistas`}</span>
        </h3>
        <ul className="brand-apps pack-mockups" style={{ '--cols': d.mockups.length, '--ratio': d.mockupRatio || '3 / 4' }}>
          {d.mockups.map((p, j) => (
            <li key={p} data-reveal style={{ '--d': `${j * 60}ms` }}>
              <Thumb piece={p} label={`Mockup ${j + 1}`} />
            </li>
          ))}
        </ul>
      </div>

      {/* Paleta y tipografía */}
      <div className={`brand-case__system${d.fonts?.length ? '' : ' pack-system--solo'}`}>
        <div data-reveal>
          <h3 className="brand-case__label">Paleta</h3>
          <ul className="brand-palette pack-palette">
            {d.palette.map((c) => (
              <li key={c.hex} style={{ '--c': c.hex }}>
                <span className="brand-palette__chip" />
                <span className="brand-palette__name">{c.name}</span>
                <span className="brand-palette__hex">{c.hex}</span>
              </li>
            ))}
          </ul>
        </div>
        {d.fonts?.length > 0 && (
        <div data-reveal>
          <h3 className="brand-case__label">Tipografía</h3>
          <ul className="brand-fonts">
            {d.fonts.map((f) => (
              <li key={f.name}>
                <span className="brand-fonts__aa" aria-hidden="true">
                  Aa
                </span>
                <span>
                  <strong>{f.name}</strong>
                  <span>{f.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        )}
      </div>

      {/* Recursos en variantes de tono */}
      {d.resources && (
      <div className="brand-case__block">
        <h3 className="brand-case__label" data-reveal>
          Recursos <span>Variantes de tono sobre distintos fondos</span>
        </h3>
        <ul className="pack-tones">
          {d.tones.map((t, j) => (
            <li key={t.name} data-reveal style={{ '--d': `${j * 70}ms` }}>
              <div className="pack-tones__card" style={{ '--bg': t.bg, '--fg': t.fg }}>
                {d.resources.map((r) => (
                  <span
                    key={r.src}
                    className={`pack-tones__res${r.icon ? ' is-icon' : ''}`}
                    role="img"
                    aria-label={`${r.label}, ${t.name}`}
                    style={{ '--mask': `url("${d.base}${r.src}")`, '--ratio': r.ratio }}
                  />
                ))}
              </div>
              <span className="pack-tones__name">{t.name}</span>
              <span className="pack-tones__hex">
                {t.fg} sobre {t.bg}
              </span>
            </li>
          ))}
        </ul>
      </div>
      )}
    </CaseSplit>
    {open >= 0 && <Viewer items={gallery} index={open} onChange={setOpen} onClose={() => setOpen(-1)} />}
    </>
  )
}
