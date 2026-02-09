import './globals.css'

export const metadata = {
  title: 'Pizzeria Mikelandjelo | Najbolja Pizza - Avala i Okolina',
  description: 'Pizzeria Mikelandjelo - Autentična italijanska pizza sa besplatnom dostavom za Avalu i okolinu. Naručite odmah na 061-15-85-001',
  keywords: 'pizza, pizzeria, dostava, Avala, Mikelandjelo, pizza dostava, najbolja pizza',
}

export default function RootLayout({ children }) {
  return (
    <html lang="sr">
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
