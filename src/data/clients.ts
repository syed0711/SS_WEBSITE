export type Client = {
  name: string
  location?: string
  /** Logo in public/clients. Without one, the name is shown on its own. */
  logo?: string
}

/** Institutions S & S AGENCIES has served, shown on the home and about pages. */
export const clients: Client[] = [
  { name: 'Tamil Nadu Agricultural University', location: 'Coimbatore', logo: '/clients/tnau.png' },
  { name: 'Bharathiar University', location: 'Coimbatore', logo: '/clients/bharathiar-university.png' },
  { name: 'Amrita Vishwa Vidyapeetham', logo: '/clients/amrita.png' },
]
