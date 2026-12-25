import { Portfolio } from '@/components/portfolio'
import { listImages, publicFile } from '@/lib/assets'
import { site } from '@/lib/site'

export default function Page() {
  // Images are picked up from these folders under public/, in filename order,
  // and the resume button appears once the PDF is in public/.
  return (
    <Portfolio
      photos={listImages('photos')}
      achievementImages={listImages('achievements')}
      resume={publicFile(site.resumeFile)}
    />
  )
}
