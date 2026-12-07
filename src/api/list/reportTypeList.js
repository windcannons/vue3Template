import requests from '@/api/request.js'

/** @param {Record<string, unknown>} data */
export const reportTypeList = (data) => {
  return requests.get('/officialWebsite/reportTypeListPC', { params: data })
}
