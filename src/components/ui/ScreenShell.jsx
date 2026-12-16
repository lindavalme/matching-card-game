import { ArrowLeftIcon } from '@phosphor-icons/react'
import IconButton from './IconButton.jsx'

export default function ScreenShell({ title, onBack, rightAction, children }) {
  return (
    <div
      className="min-h-full flex flex-col"
      style={{ backgroundColor: 'var(--bg-app)' }}
    >
      {/* Header */}
      <header
        className="flex items-center gap-3 shrink-0"
        style={{
          padding: 'var(--screen-padding-top) var(--screen-padding-x) 16px',
        }}
      >
        {onBack && (
          <IconButton
            icon={<ArrowLeftIcon weight="bold" />}
            onClick={onBack}
            aria-label="Go back"
          />
        )}
        <h1
          className="flex-1 text-heading"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-primary)',
          }}
        >
          {title}
        </h1>
        {rightAction && (
          <div className="shrink-0">{rightAction}</div>
        )}
      </header>

      <main
        className="flex-1 flex flex-col"
        style={{ padding: '0 var(--screen-padding-x) var(--screen-padding-bottom)' }}
      >
        {children}
      </main>
    </div>
  )
}
