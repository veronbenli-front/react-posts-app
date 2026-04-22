import React from 'react'
import { getPageArray } from '../../utils/pages'

const Pagination = ({totalPages, changePage, page}) => {
  return (
    <div className='page__wrapper'>
      {getPageArray(totalPages).map(p => 
        <button key={p} onClick={() => changePage(p)} className={page === p ? 'page__current' : 'page__number'}>{p}</button>
      )}
    </div>
  )
}

export default Pagination