
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { NURSERY_PHOTOS, type NurseryPhoto } from '../../data/nursery-media'

type SanityImage = {
  alt?: string
  asset?: {
    _ref?: string
    _type: 'reference'
  }
  crop?: {
    top?: number
    bottom?: number
    left?: number
    right?: number
  }
  hotspot?: {
    x?: number
    y?: number
    width?: number
    height?: number
  }
}

type NurseryLocation = {
  slug: string
  photos?: SanityImage[]
}

export async function getNurseryPhotos(): Promise<Record<string, NurseryPhoto[]>> {
  const docs: NurseryLocation[] = await client.fetch(
    `*[_type == "nurseryLocation"]{ "slug": slug.current, photos[]{ alt, asset, crop, hotspot } }`
  )

  const result: Record<string, NurseryPhoto[]> = { ...NURSERY_PHOTOS }

  for (const doc of docs) {
    if (!doc.photos?.length) continue

    result[doc.slug] = doc.photos.map((photo) => ({
      src: urlFor(photo).width(1200).height(810).fit('crop').auto('format').url(),
      alt: photo.alt ?? `Eden ${doc.slug} nursery`,
    }))
  }

  return result
}
