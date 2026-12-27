import HomeScene from "@/mamak/HomeScene"
import { print } from "@/mamak/menu"

export const dynamic = "force-dynamic"

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href={print} fetchPriority="high" />
      <HomeScene />
    </>
  )
}
