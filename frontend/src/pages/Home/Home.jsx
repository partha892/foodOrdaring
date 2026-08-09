import React from 'react'
import HeaderSlider from './HeaderSlider.jsx'
import FoodCategory from './FoodCategory.jsx'
import Restaurant from './Restaurant.jsx'
import PopularFood from './PopularFood.jsx'

function Home() {
  return (
    <div>
        <HeaderSlider />
        <FoodCategory />
        <Restaurant />
        <PopularFood/>
    </div>
  )
}

export default Home