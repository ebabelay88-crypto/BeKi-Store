import React from 'react'
import "./TopBar.css"
const TopBar = () => {
  return (
    <div className='topbar'>
        <div className="topbar-container">
            <div className="topbar-right">
                <p>Free shipping on all orders over $50</p>
            </div>
            <div className="topbar-left">
                <p>Today’s deal </p>
                <span>|</span>
                <p>Gift certificates</p>
            </div>
        </div>
      
    </div>
  )
}

export default TopBar
