import { createContext, useCallback, useContext, useEffect, useId, useMemo, useState } from 'react'

const DataTableContext = createContext(null)

const DataTable = ({ data, rowKey = 'id', children }) => {
  const [columns, setColumns] = useState([])

  const registerColumn = useCallback((column) => {
    setColumns((prev) => [...prev, column])
    return () => {
      setColumns((prev) => prev.filter((col) => col.id !== column.id))
    }
  }, [])

  const contextValue = useMemo(() => ({ registerColumn }), [registerColumn])

  const resolvedColumns = useMemo(() => columns, [columns])

  return (
    <DataTableContext.Provider value={contextValue}>
      <div className="table-wrapper">
        <table className="inventory-table">
          <thead>
            <tr>
              {resolvedColumns.map((column) => (
                <th key={column.id}>{column.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => {
              const key = row[rowKey] ?? index
              return (
                <tr key={key}>
                  {resolvedColumns.map((column) => (
                    <td key={column.id}>
                      {column.render ? column.render(row) : row[column.field]}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {children}
    </DataTableContext.Provider>
  )
}

const Column = ({ header, field, render }) => {
  const context = useContext(DataTableContext)
  const id = useId()

  useEffect(() => {
    if (!context) return undefined
    const unregister = context.registerColumn({ id, header, field, render })
    return unregister
  }, [context, id, header, field, render])

  return null
}

DataTable.Column = Column

export default DataTable
