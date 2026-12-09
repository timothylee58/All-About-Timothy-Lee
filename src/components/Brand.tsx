import Image from "next/image"

export default function Brand() {
  return (
    <span className="brand">
      <Image
        className="monogram"
        src="/mission/avatar.webp"
        alt=""
        width={96}
        height={96}
        aria-hidden="true"
        unoptimized
      />
      <span>Timothy Lee</span>
    </span>
  )
}
