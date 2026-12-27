import { notFound } from "next/navigation"
import { SITE_URL } from "@/data/site"
import { chapters } from "@/mamak/menu"
import ChapterPage from "@/mamak/ChapterPage"
import Projects from "@/mamak/Projects"
import Journey from "@/mamak/Journey"
import Passes from "@/mamak/Passes"
import AfterHours from "@/mamak/AfterHours"
import Contact from "@/mamak/Contact"

export const dynamic = "force-dynamic"

type Props = { params: Promise<{ chapter: string }> }

async function getChapter({ params }: Props) {
  const { chapter } = await params
  return chapters.find((c) => c.id === chapter) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const chapter = await getChapter(props)
  return {
    title: chapter.title,
    ...(SITE_URL ? { alternates: { canonical: "/" + chapter.id } } : {}),
  }
}

const sections = {
  projects: Projects,
  journey: Journey,
  passes: Passes,
  "after-hours": AfterHours,
  contact: Contact,
}

export default async function ChapterRoute(props: Props) {
  const chapter = await getChapter(props)
  const Content = sections[chapter.id]
  return (
    <ChapterPage chapter={chapter} key={chapter.id}>
      <Content />
    </ChapterPage>
  )
}
