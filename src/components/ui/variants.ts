import { cva } from 'class-variance-authority'

export const buttonVariants = cva('', {
  variants: {
    variant: {
      dark: 'btn dark',
      line: 'btn line',
      gold: 'btn gold',
      light: 'btn light',
      chip: 'chip',
      page: 'pg',
      order: 'wa',
    },
  },
  defaultVariants: { variant: 'dark' },
})

export const badgeVariants = cva('', {
  variants: {
    variant: {
      exclusive: 'badge',
      tag: 'tag',
      seal: 'seal',
    },
  },
  defaultVariants: { variant: 'exclusive' },
})
