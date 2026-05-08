import './globals.css'

export const metadata = {
  title: 'Premium Gadget Store',
  description: 'Modern luxury ecommerce UI'
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}