import React from 'react'
import Triloe from './Triloe/Triloe'
import Marketting from './Marketting/Marketting'
import Pricing from './Pricing/Pricing'
import Creators from './Creators/Creators'
import Solutions from './Solutions/Solutions'
import DemoSection from './Demo/Demo'


const App = () => {
  return (
    <div>
      <Triloe />
      <Marketting />
      <Pricing />
      <Creators />
      <Solutions />
      <DemoSection />
    </div>
  )
}

export default App