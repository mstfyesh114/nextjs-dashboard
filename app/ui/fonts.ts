import localFont from 'next/font/local'
import { Inter, Lusitana } from 'next/font/google'

export const inter = Inter({ subsets: ['latin'], weight: '400'})

export const lusitana = Lusitana({
    weight: ['400', '700'],
    subsets: ['latin']
})

export const myFont = localFont({
    src: [
      {
        path: './BNazanin.woff2',
        weight: '800',
        style: 'normal',
      },
    ],
  })