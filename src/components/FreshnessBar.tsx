import { useEffect, useState } from 'react'
import { loadIngestStatus } from '../loadData'
import { ARCHIVED_DATE } from '../archive'

interface Status {
  last_run: string
  sources_ok: number
  sources_failed: number
  news_count: number
  case_count: number
}

/** Retired project: shows the final ingest instead of a live countdown. */
export function FreshnessBar() {
  const [status, setStatus] = useState<Status | null>(null)

  useEffect(() => {
    loadIngestStatus().then(setStatus).catch(() => {})
  }, [])

  if (!status) return null

  const lastRun = new Date(status.last_run).toUTCString().slice(5, 22) + ' UTC'

  return (
    <div className="freshness-bar" title="This dashboard is retired; data no longer updates.">
      <span className="fresh-dot fresh-archived" />
      <span className="fresh-label">
        <strong>Archived {ARCHIVED_DATE}</strong> · final ingest {lastRun}
      </span>
      <span className="fresh-sep">|</span>
      <span className="fresh-label">{status.sources_ok} sources</span>
      <span className="fresh-sep">|</span>
      <span className="fresh-label">{status.news_count} headlines | {status.case_count} cases</span>
    </div>
  )
}
