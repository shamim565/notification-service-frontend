import {Color} from '@tiptap/extension-color'
import ListItem from '@tiptap/extension-list-item'
import TextStyle from '@tiptap/extension-text-style'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import FontFamily from '@tiptap/extension-font-family'
import {useEditor, EditorContent, BubbleMenu} from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'

import {MenuBar} from './Menubar'

type TextEditorProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  floating?: boolean
  [key: string]: unknown
}

const extensions = [
  Color.configure({types: [TextStyle.name, ListItem.name]}),
  TextStyle.configure(),
  FontFamily,
  Underline,
  Link.configure({
    openOnClick: false,
    HTMLAttributes: {
      class: 'text-blue-600 underline',
    },
  }),

  StarterKit.configure({
    bulletList: {keepMarks: true, keepAttributes: false, HTMLAttributes: {class: 'list-disc pl-4'}},
    orderedList: {
      keepMarks: true,
      keepAttributes: false,
      HTMLAttributes: {class: 'list-decimal pl-4'},
    },
    heading: {levels: [1, 2, 3, 4, 5, 6]},
  }),
]

export const TextEditor = ({
  value,
  onChange,
  placeholder,
  floating = false,
  ...rest
}: TextEditorProps) => {
  const editor = useEditor({
    extensions,
    content: value,
    onUpdate: ({editor}) => {
      const html = editor.getHTML()
      onChange(html)
    },
    editorProps: {
      attributes: {
        class: `prose focus:outline-none min-h-[100px] p-4 ${floating ? 'pt-2' : ''}`,
        placeholder: placeholder || 'Write something...',
      },
    },
  })

  return (
    <div
      className={`tiptap-editor border border-gray-200 rounded-lg overflow-hidden  ${
        floating ? 'relative z-40' : ''
      }`}
      {...rest}
    >
      {!floating && <MenuBar editor={editor} />}

      {floating && editor && (
        <BubbleMenu className='bubble-menu z-40' tippyOptions={{duration: 100}} editor={editor}>
          <MenuBar editor={editor} isFloating={true} />
        </BubbleMenu>
      )}

      <EditorContent editor={editor} />
    </div>
  )
}

export default TextEditor
