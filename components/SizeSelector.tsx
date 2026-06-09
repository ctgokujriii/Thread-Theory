'use client'

import { Size } from '@/lib/types'

interface SizeSelectorProps {
  sizes: Size[]
  selected: Size | null
  onSelect: (size: Size) => void
}

export const SizeSelector = ({ sizes, selected, onSelect }: SizeSelectorProps) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-foreground mb-3">Size</label>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onSelect(size)}
            className={`py-2 px-3 text-sm font-medium rounded-lg transition-all border-2 ${
              selected === size
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-white text-foreground hover:border-primary'
            }`}
            aria-pressed={selected === size}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  )
}
