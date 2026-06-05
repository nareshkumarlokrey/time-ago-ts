import * as ds from '../dist/index.mjs'

const now = new Date()
console.log('ESM run - now:', now.toString())
console.log('toTimeAgo(12 minutes ago):', ds.toTimeAgo(new Date(Date.now() - 1000 * 60 * 12)))
console.log('toIsoDateString(now):', ds.toIsoDateString(now))
