/**
 * This dashboard is retired. Its data stopped updating at the final ingest below.
 * Every "time ago" and staleness calculation uses this moment instead of the
 * viewer's clock, so the page always reads exactly as it did on its last live day.
 */
export const ARCHIVED_AT = '2026-11-30T22:49:32Z'
export const ARCHIVED_DATE = 'Nov 30, 2026'

export const archiveNow = (): number => Date.parse(ARCHIVED_AT)
