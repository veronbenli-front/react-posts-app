import React from 'react'
import classes from './MySelect.module.css'


const MySelect = ({ options, defaultOption, value, onChange }) => {
    return (
        <select
            value={value}
            onChange={event => onChange(event.target.value)} 
            className={classes.select}
        >
            <option disabled>{defaultOption}</option>
            {options.map(option => (
                <option key={option.value} value={option.value}>
                    {option.name}
                </option>
            ))}
        </select>
    )
}

export default MySelect