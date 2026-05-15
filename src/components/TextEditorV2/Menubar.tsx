import {Level} from '@tiptap/extension-heading'
import {useEditor} from '@tiptap/react'
import {useState} from 'react'
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Palette,
  Type,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  Heading6,
  Pilcrow,
  Minus,
  RotateCcw,
  ChevronDown,
  Link as LinkIcon,
  Unlink,
} from 'lucide-react'

import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog'

import {Button} from '../ui/button'
import {Input} from '../ui/input'
import {Popover, PopoverContent, PopoverTrigger} from '../ui/popover'
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from '../ui/tooltip'

export const MenuBar = ({
  editor,
  isFloating = false,
}: {
  editor: ReturnType<typeof useEditor>
  isFloating?: boolean
}) => {
  const [linkUrl, setLinkUrl] = useState('')
  if (!editor) {
    return null
  }

  const headingOptions = [
    {level: 'paragraph', label: 'Paragraph', icon: Pilcrow},
    {level: 1, label: 'Heading 1', icon: Heading1},
    {level: 2, label: 'Heading 2', icon: Heading2},
    {level: 3, label: 'Heading 3', icon: Heading3},
    {level: 4, label: 'Heading 4', icon: Heading4},
    {level: 5, label: 'Heading 5', icon: Heading5},
    {level: 6, label: 'Heading 6', icon: Heading6},
  ]

  const fontOptions = [
    {value: 'Hind Siliguri', label: 'Hind Siliguri'},
    {value: 'Ubuntu', label: 'Ubuntu'},
  ]

  const listOptions = [
    {
      type: 'bulletList',
      label: 'Bullet List',
      icon: List,
      action: () => editor.chain().focus().toggleBulletList().run(),
    },
    {
      type: 'orderedList',
      label: 'Numbered List',
      icon: ListOrdered,
      action: () => editor.chain().focus().toggleOrderedList().run(),
    },
  ]

  const getCurrentHeading = () => {
    if (editor.isActive('paragraph')) return headingOptions[0]
    for (let i = 1; i <= 6; i++) {
      if (editor.isActive('heading', {level: i})) {
        return headingOptions[i]
      }
    }
    return headingOptions[0]
  }

  const HeadingIcon = ({option}: {option: (typeof headingOptions)[0]}) => {
    const IconComponent = option.icon
    return <IconComponent size={16} />
  }

  const getCurrentFont = () => {
    const currentFont = editor.getAttributes('textStyle').fontFamily
    return (
      fontOptions.find(font => font.value === currentFont) || {
        value: '',
        label: 'Font',
      }
    )
  }

  return (
    <TooltipProvider>
      <div
        className={`flex items-center flex-wrap gap-1 p-2 z-40 ${
          isFloating
            ? 'bg-white border border-gray-200 rounded-lg'
            : 'border-b border-gray-200 bg-white'
        }`}
      >
        {/* Heading Selection */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant='ghost'
              size='sm'
              type='button'
              className={`flex items-center gap-1 px-3 py-2 ${
                isFloating ? 'h-8 text-xs' : 'h-9 border border-solid border-slate-300 rounded-lg'
              }`}
            >
              <HeadingIcon option={getCurrentHeading()} />
              <ChevronDown size={isFloating ? 12 : 16} />
            </Button>
          </PopoverTrigger>
          <PopoverContent align='start' className={`p-1 m-2 ${isFloating ? 'w-28' : 'w-32'}`}>
            {headingOptions.map(option => (
              <Button
                key={option.level}
                variant='ghost'
                onClick={() => {
                  if (option.level === 'paragraph') {
                    editor.chain().focus().setParagraph().run()
                  } else {
                    editor
                      .chain()
                      .focus()
                      .toggleHeading({level: option.level as Level})
                      .run()
                  }
                }}
                className={`w-full justify-start flex items-center gap-3 ${
                  isFloating ? 'px-2 py-1 text-xs h-auto' : 'px-3 py-2 h-auto'
                }`}
              >
                <HeadingIcon option={option} />
                <span>
                  {isFloating && option.level !== 'paragraph' ? `H${option.level}` : option.label}
                </span>
              </Button>
            ))}
          </PopoverContent>
        </Popover>

        {/* Font Family */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant='ghost'
              type='button'
              size='sm'
              className={`flex items-center gap-2 px-3 py-2 ${
                isFloating ? 'h-8' : 'h-9 border border-solid border-slate-300 rounded-lg'
              }`}
            >
              <Type size={isFloating ? 14 : 16} />
              <span>{getCurrentFont().label}</span>
              <ChevronDown size={isFloating ? 12 : 16} />
            </Button>
          </PopoverTrigger>
          <PopoverContent align='start' className='w-32 p-1 m-2'>
            {fontOptions.map(font => (
              <Button
                key={font.value}
                variant='ghost'
                onClick={() => editor.chain().focus().setFontFamily(font.value).run()}
                className={`w-full justify-start ${
                  isFloating ? 'px-2 py-1 text-xs h-auto' : 'px-3 py-2 h-auto'
                } ${editor.isActive('textStyle', {fontFamily: font.value}) ? 'bg-gray-100' : ''}`}
                style={{fontFamily: font.value}}
              >
                {font.label}
              </Button>
            ))}
          </PopoverContent>
        </Popover>

        <div className={`w-px bg-gray-300 mx-1 ${isFloating ? 'h-5' : 'h-6'}`} />

        {/* Bold / Italic / Underline */}
        {[
          {
            icon: Bold,
            label: 'Bold',
            action: () => editor.chain().focus().toggleBold().run(),
            active: editor.isActive('bold'),
            canRun: editor.can().chain().focus().toggleBold().run(),
          },
          {
            icon: Italic,
            label: 'Italic',
            action: () => editor.chain().focus().toggleItalic().run(),
            active: editor.isActive('italic'),
            canRun: editor.can().chain().focus().toggleItalic().run(),
          },
          {
            icon: Underline,
            label: 'Underline',
            action: () => editor.chain().focus().toggleUnderline().run(),
            active: editor.isActive('underline'),
            canRun: editor.can().chain().focus().toggleUnderline().run(),
          },
        ].map(({icon: Icon, label, action, active, canRun}) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <Button
                variant='ghost'
                size='sm'
                type='button'
                onClick={action}
                disabled={!canRun}
                className={`p-0 ${
                  isFloating ? 'h-8 w-8' : 'h-9 w-9'
                } ${active ? 'bg-gray-100' : ''}`}
              >
                <Icon size={isFloating ? 14 : 16} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{label}</p>
            </TooltipContent>
          </Tooltip>
        ))}

        <div className={`w-px bg-gray-300 mx-1 ${isFloating ? 'h-5' : 'h-6'}`} />

        {/* Text Color */}
        <Tooltip>
          <TooltipTrigger asChild>
            <div className='relative'>
              <Button
                variant='ghost'
                type='button'
                size='sm'
                className={`p-0 relative overflow-hidden ${isFloating ? 'h-8 w-8' : 'h-9 w-9'}`}
              >
                <Palette size={isFloating ? 14 : 16} />
                <Input
                  type='color'
                  onInput={event =>
                    editor.chain().focus().setColor(event.currentTarget.value).run()
                  }
                  value={editor.getAttributes('textStyle').color || '#000000'}
                  className='absolute inset-0 opacity-0 cursor-pointer border-0 p-0 h-full w-full'
                />
              </Button>
              <div
                className={`absolute left-1/2 transform -translate-x-1/2 rounded-sm ${
                  isFloating ? 'bottom-0.5 w-3 h-0.5' : 'bottom-1 w-4 h-1'
                }`}
                style={{
                  backgroundColor: editor.getAttributes('textStyle').color || '#000000',
                }}
              />
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Text Color</p>
          </TooltipContent>
        </Tooltip>

        <div className={`w-px bg-gray-300 mx-1 ${isFloating ? 'h-5' : 'h-6'}`} />

        {/* Lists */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant='ghost'
              size='sm'
              type='button'
              className={`p-0 ${isFloating ? 'h-8 w-8' : 'h-9 w-9'} ${
                editor.isActive('bulletList') || editor.isActive('orderedList') ? 'bg-gray-100' : ''
              }`}
            >
              {editor.isActive('orderedList') ? (
                <ListOrdered size={isFloating ? 14 : 16} />
              ) : (
                <List size={isFloating ? 14 : 16} />
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align='start' className='w-44 p-1 m-2'>
            {listOptions.map(option => {
              const IconComponent = option.icon
              return (
                <Button
                  key={option.type}
                  variant='ghost'
                  type='button'
                  onClick={option.action}
                  className={`w-full justify-start flex items-center gap-3 ${
                    isFloating ? 'px-2 py-1 text-xs h-auto' : 'px-3 py-2 h-auto'
                  } ${editor.isActive(option.type) ? 'bg-gray-100' : ''}`}
                >
                  <IconComponent size={isFloating ? 14 : 16} />
                  <span>{option.label}</span>
                </Button>
              )
            })}
          </PopoverContent>
        </Popover>

        <div className={`w-px bg-gray-300 mx-1 ${isFloating ? 'h-5' : 'h-6'}`} />

        {/* Line Break */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='ghost'
              type='button'
              size='sm'
              onClick={() => editor.chain().focus().setHardBreak().run()}
              className={`p-0 ${isFloating ? 'h-8 w-8' : 'h-9 w-9'}`}
            >
              <Minus size={isFloating ? 14 : 16} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Line Break</p>
          </TooltipContent>
        </Tooltip>

        {/* Reset Color */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='ghost'
              size='sm'
              type='button'
              onClick={() => editor.chain().focus().unsetColor().run()}
              className={`p-0 ${isFloating ? 'h-8 w-8' : 'h-9 w-9'}`}
            >
              <RotateCcw size={isFloating ? 14 : 16} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Reset Color</p>
          </TooltipContent>
        </Tooltip>

        <div className={`w-px bg-gray-300 mx-1 ${isFloating ? 'h-5' : 'h-6'}`} />

        {/* Add / Remove Link */}
        <AlertDialog>
          <Tooltip>
            <AlertDialogTrigger asChild>
              <TooltipTrigger asChild>
                <Button
                  variant='ghost'
                  type='button'
                  size='sm'
                  className={`p-0 ${isFloating ? 'h-8 w-8' : 'h-9 w-9'} ${
                    editor.isActive('link') ? 'bg-gray-100' : ''
                  }`}
                >
                  <LinkIcon size={isFloating ? 14 : 16} />
                </Button>
              </TooltipTrigger>
            </AlertDialogTrigger>
          </Tooltip>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Insert a Link</AlertDialogTitle>
            </AlertDialogHeader>
            <div className='mt-2'>
              <Input
                placeholder='https://example.com'
                value={linkUrl}
                onChange={e => setLinkUrl(e.target.value)}
              />
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setLinkUrl('')}>Cancel</AlertDialogCancel>

              <AlertDialogAction
                onClick={() => {
                  if (linkUrl.trim()) {
                    editor
                      .chain()
                      .focus()
                      .extendMarkRange('link')
                      .unsetColor()
                      .setLink({href: linkUrl})
                      .run()
                    setLinkUrl('')
                  }
                }}
              >
                Insert
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='ghost'
              type='button'
              size='sm'
              onClick={() => editor.chain().focus().unsetLink().run()}
              disabled={!editor.isActive('link')}
              className={`p-0 ${isFloating ? 'h-8 w-8' : 'h-9 w-9'}`}
            >
              <Unlink size={isFloating ? 14 : 16} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Remove Link</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}
