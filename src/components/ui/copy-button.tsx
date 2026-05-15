import React from 'react'
import {CheckIcon, Copy} from 'lucide-react'

import {ButtonProps} from './button'

interface CopyButtonProps extends ButtonProps {
  value: string | number
  className?: string
}

const CopyButton = ({value, className, ...props}: CopyButtonProps) => {
  const [hasCopied, setHasCopied] = React.useState(false)

  React.useEffect(() => {
    setTimeout(() => {
      setHasCopied(false)
    }, 2000)
  }, [hasCopied])

  const copyToClipboard = (value: string | number) => {
    navigator.clipboard.writeText(value as string)
  }
  return (
    <button
      className={`relative z-10 [&_svg]:h-5 [&_svg]:w-5 ${className}`}
      onClick={() => {
        copyToClipboard(value)
        setHasCopied(true)
        setTimeout(() => setHasCopied(false), 1500)
      }}
      {...props}
    >
      {hasCopied ? <CheckIcon /> : <Copy />}
    </button>
  )
}

export default CopyButton
