import dynamic from 'next/dynamic'
import React from 'react'

// Load the existing component client-side to avoid SSR/hydration mismatches
const TableDemo = dynamic(() => import('../tabel_demo'), { ssr: false })

export default function Home() {
  return <TableDemo />
}
