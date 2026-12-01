import axios from 'axios'

// Keep HTTP configuration centralized until an approved API endpoint is available.
export const http = axios.create({
  headers: { Accept: 'application/json' },
  timeout: 15_000,
})
