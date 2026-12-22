import { useState } from 'react'

/**
 * Renders `/assets/swiggy-icon.svg` with a clean inline SVG fallback
 * if the local asset is ever unavailable.
 */
export default function SwiggyMark({
  className = 'w-9 h-9',
  imgClassName = 'w-full h-full object-contain',
  alt = 'Swiggy',
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <svg
        viewBox="0 0 61 61"
        className={className}
        role="img"
        aria-label={alt}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="0.5" y="0.5" width="60" height="60" rx="16" fill="#FF5200" />
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          d="M32.3 24.1v-6.2a.73.73 0 1 0-1.46 0v7.3c0 .41.33.74.74.74h.72c10.37 0 11.45.54 10.8 2.73l-.11.39c-2.72 8.21-10.09 18.49-12.27 21.43a.76.76 0 0 1-1.23 0c-1.31-1.78-4.53-6.24-7.46-11.3-.2-.46-.29-1.54 2.96-1.54h3.99c.22 0 .4.18.4.4v3.22c0 .38.28.74.66.77a.73.73 0 0 0 .8-.73v-4.36a.76.76 0 0 0-.76-.76h-8.05c-1.4 0-2.26-1.2-2.81-2.29-1.75-3.67-3.01-7.3-3.01-10.15 0-7.31 5.83-13.9 13.88-13.9 7.17 0 12.6 5.21 13.7 11.52l.06.34c.29 3.1-7.79 2.74-11.18 2.76a.36.36 0 0 1-.36-.36Z"
        />
      </svg>
    )
  }

  return (
    <div className={`${className} shrink-0 flex items-center justify-center`}>
      <img
        src="/assets/swiggy-icon.svg"
        alt={alt}
        className={imgClassName}
        draggable="false"
        onError={() => setFailed(true)}
      />
    </div>
  )
}
