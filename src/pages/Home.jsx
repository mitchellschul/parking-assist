import React from 'react'
import ParkingMap from '../components/ParkingMap'

const Home = () => {
    return (
        <div className="flex flex-col h-screen w-screen">
            {/* Header */}
            <header className="bg-blue-600 text-white p-4 text-xl font-bold">
                Finn and Mitch's super cool parking app thingy
            </header>




            <div className="flex-1 bg-gray-200">
                <ParkingMap />
            </div>

            {/* Footer */}

        </div>
    )
}

export default Home