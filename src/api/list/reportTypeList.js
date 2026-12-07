import requests from '@/api/request.js'

export const reportTypeList = (data) => {
  return requests.get('/officialWebsite/reportTypeListPC', { params: data })
}
