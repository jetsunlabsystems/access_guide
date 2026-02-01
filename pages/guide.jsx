import dynamic from 'next/dynamic'
import React from 'react'

const GuideDemo = dynamic(() => import('../guide_demo'), { ssr: false })

export default function Guide() {
  return <GuideDemo />
}
