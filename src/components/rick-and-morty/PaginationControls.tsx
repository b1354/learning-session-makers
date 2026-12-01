import { Button } from '../ui/Button'

export interface PaginationControlsProps {
  page: number
  pages: number
  isFetching: boolean
  onPageChange: (page: number) => void
}

export const PaginationControls = ({
  page,
  pages,
  isFetching,
  onPageChange,
}: PaginationControlsProps) => (
  <nav className="flex items-center justify-between gap-3" aria-label="Pagination karakter">
    <Button
      variant="secondary"
      size="sm"
      disabled={page <= 1 || isFetching}
      onClick={() => onPageChange(page - 1)}
    >
      Sebelumnya
    </Button>

    <p className="text-body-sm text-surface-500">
      Halaman <span className="font-medium text-surface-900">{page}</span> dari {Math.max(pages, 1)}
    </p>

    <Button
      variant="secondary"
      size="sm"
      disabled={page >= pages || isFetching}
      onClick={() => onPageChange(page + 1)}
    >
      Berikutnya
    </Button>
  </nav>
)
