import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import './TextEditor.css'

const Quill = ReactQuill.Quill
let Font = Quill.import('formats/font')
Font.whitelist = ['Inter', 'Hind-Siliguri']

Quill.register(Font, true)

type TextEditorProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  [key: string]: unknown
}

const TextEditor = ({value, onChange, placeholder, ...rest}: TextEditorProps) => {
  const handleContentChange = (content: string) => {
    onChange(content)
  }

  const modules = {
    toolbar: [
      [{font: Font.whitelist}],
      [{header: [1, 2, 3, 4, 5, 6, false]}],
      ['bold', 'italic', 'underline', 'strike'],
      [{color: []}, {background: []}],
      [{script: 'sub'}, {script: 'super'}],
      [{list: 'ordered'}, {list: 'bullet'}],
      [{indent: '-1'}, {indent: '+1'}],
      [{align: []}],
      ['link', 'image', 'video'],
      ['clean'],
    ],
  }

  const formats = [
    'font',
    'header',
    'bold',
    'italic',
    'underline',
    'strike',
    'color',
    'background',
    'script',
    'list',
    'indent',
    'align',
    'link',
    'image',
    'video',
  ]

  const handleChange = (value: string) => {
    if (typeof onChange === 'function') {
      handleContentChange(value)
    }
  }

  return (
    <div>
      <ReactQuill
        value={value}
        onChange={handleChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        {...rest}
        style={{
          width: '100%',
          borderRadius: '8px',
        }}
      />
    </div>
  )
}

export default TextEditor
