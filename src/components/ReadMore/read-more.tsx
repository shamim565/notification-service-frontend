import React, {useState} from 'react'

interface ReadMoreProps {
  description: string
  maxLength?: number
}

const ReadMore: React.FC<ReadMoreProps> = ({description, maxLength = 100}) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const toggleReadMore = () => {
    setIsExpanded(!isExpanded)
  }

  const truncatedDescription =
    !isExpanded && description?.length > maxLength
      ? description?.slice(0, maxLength) + '...'
      : description

  return (
    <div className='my-3'>
      <div dangerouslySetInnerHTML={{__html: truncatedDescription}} />
      {description?.length > maxLength && (
        <button onClick={toggleReadMore} className='text-blue-500 underline'>
          {isExpanded ? 'Read Less' : 'Read More'}
        </button>
      )}
    </div>
  )
}

export default ReadMore
