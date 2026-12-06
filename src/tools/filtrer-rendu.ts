/** Rendu des résultats de filtrer_tableau : lignes en tableau Markdown, agrégats simples ou groupés. */
import { tableMd } from '../lib/format.js'
import { agreger, colonne, grouper, type Fonction, type ResultatAgregat } from '../lib/tableau.js'
import type { Ligne, Tableau } from '../lib/types.js'

const NOMS: Record<Fonction, string> = { compte: 'Nombre', somme: 'Somme', moyenne: 'Moyenne', min: 'Minimum', max: 'Maximum' }

export function lignesMd(t: Tableau, lignes: Ligne[], indexes: number[]): string {
  const tete = [t.repere === 'ligne' ? 'Ligne' : 'Élément', ...indexes.map((i) => t.colonnes[i])]
  return tableMd(tete, lignes.map((l) => [String(l.numero), ...indexes.map((i) => l.valeurs[i] ?? '')]))
}

interface Agregat {
  fonction: Fonction
  colonne?: string
}

const fini = (v: number) => (Number.isFinite(v) ? v : -Number.MAX_VALUE)
const avecNote =(r: ResultatAgregat) => (r.note ? `${r.texte} (${r.note})` : r.texte)

export function resumeAgregats(
  t: Tableau,
  lignes: Ligne[],
  agregats: Agregat[],
  grouperPar: string | undefined,
  limite: number,
): { texte: string } | { erreur: string } {
  const calculs: { libelle: string; fonction: Fonction; index: number }[] = []
  for (const a of agregats) {
    const index = a.colonne ? colonne(t, a.colonne) : -1
    if (a.colonne && index < 0) return { erreur: a.colonne }
    if (a.fonction !== 'compte' && index < 0) return { erreur: a.colonne ?? '(colonne manquante pour ' + a.fonction + ')' }
    const libelle = index < 0 ? 'Nombre de lignes' : `${NOMS[a.fonction]} de « ${t.colonnes[index]} »`
    calculs.push({ libelle, fonction: a.fonction, index })
  }

  if (!grouperPar) {
    return { texte: calculs.map((c) => `- **${c.libelle}** : ${avecNote(agreger(lignes, c.fonction, c.index))}`).join('\n') }
  }

  const ig = colonne(t, grouperPar)
  if (ig < 0) return { erreur: grouperPar }
  const groupes = grouper(lignes, ig)
    .map((g) => ({ g, res: calculs.map((c) => agreger(g.lignes, c.fonction, c.index)) }))
    .sort((a, b) => fini(b.res[0].valeur) - fini(a.res[0].valeur))
  const vus = groupes.slice(0, limite)
  const table = tableMd(
    [t.colonnes[ig], ...calculs.map((c) => c.libelle)],
    vus.map(({ g, res }) => [g.valeur, ...res.map((r) => r.texte)]),
  )
  const notes = [...new Set(groupes.flatMap(({ res }) => res.map((r) => r.note).filter(Boolean)))]
  const total = calculs.map((c) => `${c.libelle} : ${agreger(lignes, c.fonction, c.index).texte}`).join(' · ')
  const reste = groupes.length > vus.length ? `\n${groupes.length - vus.length} autre(s) groupe(s) non affiché(s) (augmenter limite).` : ''
  return {
    texte: `${groupes.length} groupe(s) par « ${t.colonnes[ig]} », classés par « ${calculs[0].libelle} » décroissant :\n\n${table}${reste}\n\nEnsemble : ${total}.${notes.length ? `\nÀ noter : ${notes.join(' ; ')}.` : ''}`,
  }
}
