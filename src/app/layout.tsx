import './globals.css' // اضافه کردن این خط
export const metadata = {
  title: 'TakeTime',
  description: 'سفارش سریع قهوه در مترو',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  )
}