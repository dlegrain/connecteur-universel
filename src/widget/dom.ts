/**
 * Petits outils du widget : réglages du thème, création d'éléments (jamais d'innerHTML sur des données),
 * liens ouverts par Claude, en-tête de marque, pied, tableau.
 */
import type { App } from '@modelcontextprotocol/ext-apps'

/** Réglages posés dans la page par scripts/generer-widget.mjs (depuis theme/theme.json). */
export interface Theme {
  nom_affiche: string
  nom_connecteur: string
  surtitre: string
  texte_logo: string
  pied: string
  lien_pied: string
  logo: string | null
}

export const THEME: Theme = JSON.parse(document.getElementById('theme')?.textContent || '{}')

let app: App | null = null
export const brancher = (a: App) => { app = a }

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', texte?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag)
  if (classe) e.className = classe
  if (texte !== undefined) e.textContent = texte
  return e
}

/** Le widget vit dans un bac à sable : c'est Claude qui ouvre les liens. */
export function ouvrir(url: string) {
  if (!app) return void window.open(url, '_blank', 'noopener')
  app.openLink({ url }).catch(() => window.open(url, '_blank', 'noopener'))
}

export function lien(texte: string, url: string): HTMLAnchorElement {
  const a = el('a', '', texte)
  a.href = url
  a.addEventListener('click', (e) => { e.preventDefault(); ouvrir(url) })
  return a
}

export const pluriel = (n: number, mot: string, motPluriel = `${mot}s`) => `${n} ${n > 1 ? motPluriel : mot}`

/** L'en-tête : logo (ou pastille de texte), surtitre, nom du connecteur, ce que montre la réponse. */
export function entete(nom: string, sousTitre: string) {
  const h = document.getElementById('marque')!
  h.replaceChildren()
  if (THEME.logo) {
    const img = el('img', 'logo')
    img.src = THEME.logo
    img.alt = THEME.texte_logo || 'Logo'
    h.append(img)
  } else if (THEME.texte_logo) {
    h.append(el('span', 'logo-texte', THEME.texte_logo))
  }
  const txt = el('div')
  if (THEME.surtitre) txt.append(el('p', 'surtitre', THEME.surtitre))
  txt.append(el('h1', '', THEME.nom_affiche || nom || THEME.nom_connecteur || 'Connecteur'))
  if (sousTitre) txt.append(el('p', 'sous-titre', sousTitre))
  h.append(txt)
}

export function pied(misAJour?: string) {
  const f = document.getElementById('pied')!
  f.replaceChildren(el('p', '', `Source : les fichiers du connecteur${misAJour ? `, mis à jour le ${misAJour}` : ''}`))
  if (THEME.pied) {
    const p = el('p')
    p.append(THEME.lien_pied ? lien(THEME.pied, THEME.lien_pied) : THEME.pied)
    f.append(p)
  }
}

const NOMBRE = /^[-+]?\d[\d\s  ]*([.,]\d+)?\s?(%|€|EUR)?$/

/** Un tableau dans un cadre qui défile ; colonnes de nombres alignées à droite. */
export function tableau(entetes: string[], lignes: string[][], avecRepere: boolean): HTMLDivElement {
  const numerique = entetes.map((_, j) => {
    const vals = lignes.map((l) => (l[j] ?? '').trim()).filter(Boolean)
    return vals.length > 0 && vals.every((v) => NOMBRE.test(v))
  })
  const table = el('table')
  const tr = el('tr')
  entetes.forEach((t, j) => tr.append(el('th', numerique[j] && !(avecRepere && j === 0) ? 'num' : '', t)))
  table.append(el('thead'))
  table.tHead!.append(tr)
  const corps = el('tbody')
  for (const l of lignes) {
    const r = el('tr')
    entetes.forEach((_, j) => r.append(el('td', avecRepere && j === 0 ? 'repere' : numerique[j] ? 'num' : '', l[j] ?? '')))
    corps.append(r)
  }
  table.append(corps)
  const cadre = el('div', 'defile')
  cadre.append(table)
  return cadre
}
