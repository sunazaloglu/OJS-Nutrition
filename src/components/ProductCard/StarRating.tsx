import { toFiniteNumber } from '../../utils/format'

type StarRatingProps = {
  averageStar: number
}

export function StarRating({ averageStar }: StarRatingProps) {
  const rating = toFiniteNumber(averageStar, 0)
  const filledCount = Math.round(rating)

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-[2px]">
        {Array.from({ length: 5 }).map((_, idx) => {
          const filled = idx < filledCount
          return (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              className={filled ? 'h-4 w-4 text-amber-300' : 'h-4 w-4 text-white/15'}
              fill={filled ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth={filled ? 0 : 1.6}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 17.27L18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21z"
              />
            </svg>
          )
        })}
      </div>

      <span className="text-xs text-white/70">{rating.toFixed(1)}</span>
    </div>
  )
}

