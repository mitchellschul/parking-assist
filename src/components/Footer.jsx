import React from 'react'

const footer = () => {
    return (
        <footer className="bg-gray-800 text-white text-center p-3 text-sm">
            © {new Date().getFullYear()} LA Street Parking. All rights reserved.
        </footer>
    )
}

export default footer