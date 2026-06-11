// components/dashboard/Pagination.tsx
interface Props {
  page: number
  total: number
  limit: number
  onPage: (p: number) => void
}

export function Pagination({ page, total, limit, onPage }: Props) {
  const totalPages = Math.ceil(total / limit)
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-between mt-4 text-sm">
      <span className="text-gray-400">
        {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total}
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => onPage(page - 1)}
          disabled={page === 1}
          className="px-3 py-1 rounded text-white disabled:opacity-40"
          style={{background:'#172542',border:'1px solid #1C2D4F'}}
        >
          ← Prev
        </button>
        <button
          onClick={() => onPage(page + 1)}
          disabled={page >= totalPages}
          className="px-3 py-1 rounded text-white disabled:opacity-40"
          style={{background:'#172542',border:'1px solid #1C2D4F'}}
        >
          Next →
        </button>
      </div>
    </div>
  )
}
