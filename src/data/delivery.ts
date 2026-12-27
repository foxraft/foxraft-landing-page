import type { DeliveryModel } from '@/types'

export const deliveryModels: DeliveryModel[] = [
  {
    id: 'product', name: 'Product', short: 'Product', carries: 1,
    summary: 'You buy a ready-made solution and use it yourself.',
    youBuy: 'Software', youPayFor: 'Access, usually per month',
    bestWhen: 'You have a team with time to run it.',
  },
  {
    id: 'service', name: 'Service', short: 'Service', carries: 4,
    summary: 'We use our expertise, tools and integrations to do the work for you.',
    youBuy: 'Work done', youPayFor: 'Our time and running costs',
    bestWhen: 'You know what needs doing and need the hands.',
  },
  {
    id: 'results', name: 'Results as a Service', short: 'Results', carries: 5,
    summary: 'We take responsibility for a measurable outcome, using whatever mix of technology and people it takes.',
    youBuy: 'An outcome', youPayFor: 'Each result that meets the agreed standard',
    bestWhen: 'You can say exactly what “done” looks like.',
  },
]

export const deliveryById = (id: DeliveryModel['id']) => deliveryModels.find((model) => model.id === id)!
