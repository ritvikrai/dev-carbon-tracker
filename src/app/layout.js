import './globals.css'
export const metadata = { title: 'Dev Carbon Tracker', description: 'Track your code carbon footprint' }
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
