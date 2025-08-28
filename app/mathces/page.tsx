'use client'
import Matches from '@/components/Matches';
import { useState } from 'react'

const MatchesPage = () => {

    const [loading, setLoading] = useState(true);
  return (
    <>
      <Matches />
    </>
  )
}

export default MatchesPage