export type Photo = {
  src: string
  width: number
  height: number
  alt: string
  title: string
  caption: string
}

export type Ministry = {
  name: string
  audience?: string
  description: string
}

export type NavItem = {
  href: string
  label: string
}
