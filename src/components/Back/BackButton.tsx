import {useRouter, Link} from '@tanstack/react-router'

import {Button} from '@/components/ui/button'

export function BackButton() {
  const router = useRouter()
  const search = router.state.location.search

  return (
    <Button variant='outline' className='px-8 mb-2' asChild>
      <Link to='..' search={search}>
        Go Back
      </Link>
    </Button>
  )
}
