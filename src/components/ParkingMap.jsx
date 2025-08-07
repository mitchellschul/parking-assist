// src/components/ParkingMap.jsx
import React, { useState } from 'react';
import {
    GoogleMap,
    useLoadScript,
    Marker,
    Circle,
    Autocomplete
} from '@react-google-maps/api';

const mapContainerStyle = {
    width: '100%',
    height: '100%'
};

// Where the map defaults centers to -- currently LA
const center = {
    lat: 34.0522,
    lng: -118.2437 // 
};

const libraries = ['places'];

const ParkingMap = () => {
    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
        libraries,
    });

    const [mapCenter, setMapCenter] = useState(center);
    const [autocomplete, setAutocomplete] = useState(null);

    const onLoad = (autocompleteInstance) => {
        setAutocomplete(autocompleteInstance);
    };

    const onPlaceChanged = () => {
        if (autocomplete) {
            const place = autocomplete.getPlace();
            if (place.geometry && place.geometry.location) {
                setMapCenter({
                    lat: place.geometry.location.lat(),
                    lng: place.geometry.location.lng(),
                });
            }
        }
    };

    if (loadError) return <div>Error loading maps</div>;
    if (!isLoaded) return <div>Loading...</div>;

    return (
        <div className="w-full h-full relative">
            {/* Input for Address */}
            <div className="absolute z-10 top-4 left-1/2 transform -translate-x-1/2 w-full max-w-xl px-4">
                <Autocomplete onLoad={onLoad} onPlaceChanged={onPlaceChanged}>
                    <input
                        type="text"
                        placeholder="Enter an address"
                        className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md bg-white"
                    />
                </Autocomplete>
            </div>

            {/* Da Map */}
            <GoogleMap
                mapContainerStyle={mapContainerStyle}
                zoom={15}
                center={mapCenter}
            >
                <Marker position={mapCenter} />

                {/* This adds a circle around the map for parking areas with in 1 mile */}
                <Circle
                    center={mapCenter}
                    radius={1609.34} // 1 mile in meters
                    options={{
                        strokeColor: 'blue',
                        strokeWidth: 0.3,
                        fillColor: 'blue',
                        fillOpacity: 0.1,
                    }}
                />
            </GoogleMap>
        </div>
    );
};

export default ParkingMap;
