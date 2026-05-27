export function includesText(value, keyword) {
  return String(value ?? '').includes(String(keyword ?? ''))
}

export function filterByTextFields(list, keyword, fields) {
  if (!keyword) return [...list]

  return list.filter((item) =>
    fields.some((field) => includesText(item[field], keyword))
  )
}

export function filterByEqualField(list, field, value) {
  if (value === '' || value === undefined || value === null) {
    return [...list]
  }

  return list.filter((item) => String(item[field]) === String(value))
}

export function paginateList(list, pageNum = 1, pageSize = 10) {
  const total = list.length
  const start = (pageNum - 1) * pageSize

  return {
    rows: list.slice(start, start + pageSize),
    total
  }
}

export function queryList(list, options = {}) {
  const {
    pageNum = 1,
    pageSize = 10,
    textFilters = [],
    equalFilters = [],
    sort
  } = options

  let nextList = [...list]

  textFilters.forEach(({ keyword, fields }) => {
    nextList = filterByTextFields(nextList, keyword, fields)
  })

  equalFilters.forEach(({ field, value }) => {
    nextList = filterByEqualField(nextList, field, value)
  })

  if (sort) {
    nextList.sort(sort)
  }

  return paginateList(nextList, pageNum, pageSize)
}
