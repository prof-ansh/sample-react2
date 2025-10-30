import React from 'react'
import {useParams}from "react-router-dom"
export default function Use() {
    const { x } = useParams()
  return (
    <div>
      <p>this is { x }</p>
    </div>
  )
}
