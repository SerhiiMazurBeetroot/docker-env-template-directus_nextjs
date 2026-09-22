import StaticPage from "@/components/Layouts/StaticPage"
import DirectusStatus from "@/components/DirectusStatus"

export const metadata = {
  title: 'Home | Directus + Next.js',
}

export default function Home({ params }) {
  return (
    <>
      <StaticPage params={params} />
      <DirectusStatus />
    </>
  )
}
