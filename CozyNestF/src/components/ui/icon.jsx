import React from 'react'
import icons from '@/lib/icons.jsx'


//Reusable component 
//it take name from props and give corresponding props from icons \.jsx which have all icons from jsx
const Icon=({icon,...props})=>{
        const IconComponent=icons[icon];
        return <IconComponent {...props}/>
    }

export default Icon;