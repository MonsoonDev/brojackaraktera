import React from "react";


function ProgressBar({ value, max = 100}) {
    const percent = Math.min(( value / max) * 100, 100)

    return (
        <div style={{ backgroundColor: '#e0e0e0', borderRadius: 8, height: 16, width: '100%' }}>
           <div style={{
        background: '#4caf50',
        width: `${percent}%`,
        height: '100%',
        borderRadius: 8,
        transition: 'width 0.3s ease'
      }} /> 
        </div>
    )
}
export default ProgressBar;