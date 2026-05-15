import '@tanstack/react-table'

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_APP_MODE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '@tanstack/react-table' {
  interface Row<TData extends RowData> {
    getValue: <TValue extends keyof TData>(columnId: TValue) => TData[TValue]
  }
}
