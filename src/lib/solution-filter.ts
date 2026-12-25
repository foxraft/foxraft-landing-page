import { deliveryModels } from '@/data/delivery'
import { industries } from '@/data/industries'
import { solutionCategories, solutions } from '@/data/solutions'
import { toolById } from '@/data/tools'
import type { Solution } from '@/types'

export type FilterKey = 'category' | 'industry' | 'delivery'
export type SortKey = 'suggested' | 'name' | 'category'
export type Selection = Record<FilterKey, string[]>

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z]+/g, '-')

export const filterGroups: { key: FilterKey; label: string; options: { value: string; label: string }[] }[] = [
  { key: 'category', label: 'Category', options: solutionCategories.map((name) => ({ value: slugify(name), label: name })) },
  { key: 'delivery', label: 'Delivery model', options: deliveryModels.map((model) => ({ value: model.id, label: model.name })) },
  { key: 'industry', label: 'Industry', options: industries.map((industry) => ({ value: industry.id, label: industry.name })) },
]

export const emptySelection: Selection = { category: [], industry: [], delivery: [] }

/** Reads filters from the address and drops anything that isn't a real option. */
export function selectionFrom(params: URLSearchParams): Selection {
  const read = (key: FilterKey) => {
    const allowed = filterGroups.find((group) => group.key === key)!.options.map((option) => option.value)
    return (params.get(key) ?? '').split(',').filter((value) => allowed.includes(value))
  }
  return { category: read('category'), industry: read('industry'), delivery: read('delivery') }
}

const valuesOf = (solution: Solution): Selection => ({ category: [slugify(solution.category)], industry: solution.industries, delivery: solution.delivery })

const searchText = new Map(
  solutions.map((solution) => [
    solution.slug,
    [solution.name, solution.category, solution.summary, solution.problem, solution.approach, ...solution.outcomes, ...solution.tools.map((id) => toolById(id).name), ...industries.filter((i) => solution.industries.includes(i.id)).map((i) => i.name)].join(' ').toLowerCase().replaceAll('\u2011', '-'),
  ]),
)

export function findSolutions(query: string, selection: Selection, sort: SortKey = 'suggested') {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = solutions.filter((solution) => {
    const values = valuesOf(solution)
    return (
      words.every((word) => searchText.get(solution.slug)!.includes(word)) &&
      (Object.keys(selection) as FilterKey[]).every((key) => !selection[key].length || selection[key].some((value) => values[key].includes(value)))
    )
  })
  return found.sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : sort === 'category' ? a.category.localeCompare(b.category) || b.weight - a.weight : b.weight - a.weight))
}

/** How many results one option would leave, given everything else that's chosen. */
export const countFor = (query: string, selection: Selection, key: FilterKey, value: string) => findSolutions(query, { ...selection, [key]: [value] }).length
