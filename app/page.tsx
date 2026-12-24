import { Portfolio } from '@/components/portfolio'
import { listImages } from '@/lib/assets'

export default function Page() {
  // Images are picked up from these folders under public/, in filename order.
  return <Portfolio photos={listImages('photos')} achievementImages={listImages('achievements')} />
}
