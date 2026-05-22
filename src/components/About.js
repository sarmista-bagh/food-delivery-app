import React from 'react'

import User from '../classcomponents/User'
import "../../index.css"
import UserClass from '../classcomponents/UserClass'
const About = () => {
    return (
        <div className='user-card'>
            <h1>About us page</h1>
            <User name="Tuni" location="Koraput - Malicheme" />

            <UserClass name="Ankita" location="Hyderabad" contact="@ankita" />

        </div>
    )
}

export default About
