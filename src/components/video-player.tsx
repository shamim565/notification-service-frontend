import React from 'react'
import {CirclePlay} from 'lucide-react'

import {Dialog, DialogContent, DialogTrigger} from '@/components/ui/dialog'

type VideoPlayerProps = {
  videoUrl: string
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({videoUrl}) => {
  if (!videoUrl) {
    return null
  }

  const isYouTube = videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className='text-blue-500'>
          <CirclePlay className='h-6 w-6' />
        </button>
      </DialogTrigger>
      <DialogContent className='max-w-2xl'>
        <div className='relative w-full h-0 pb-[56.25%] mt-4'>
          {isYouTube ? (
            <iframe
              src={`https://www.youtube.com/embed/${new URL(videoUrl).searchParams.get('v')}`}
              className='absolute top-0 left-0 w-full h-full rounded-md'
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
              allowFullScreen
            />
          ) : (
            <iframe
              src={videoUrl}
              className='absolute top-0 left-0 w-full h-full rounded-md'
              allow='autoplay; fullscreen'
              allowFullScreen
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default VideoPlayer
