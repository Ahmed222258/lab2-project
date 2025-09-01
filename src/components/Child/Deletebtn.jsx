import React from 'react'

export default function Deletebtn({ deletefun, id }) {
  return (
    <button onClick={() => { deletefun(id); }}>
        delete
    </button>
  )
}
