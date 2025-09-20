"use client"; // needed if you’re using Next.js 13+ with the App Router

import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import React from "react";

const containerStyle: React.CSSProperties = {
  width: "100%",
  height: "170px",
  borderRadius: "16px",
};

const center = {
  lat: 40.748817, // Example: NYC
  lng: -73.985428,
};

export default function Map() {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "", // 🔑 must be set in .env.local
  });

  if (!isLoaded) return <div>Loading Map...</div>;

  
  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={15}
      options={{
        disableDefaultUI: true, // removes ALL controls
        zoomControl: false,
        fullscreenControl: false,
        streetViewControl: false,
        mapTypeControl: false,
      }}
    >
      <Marker position={center} />
    </GoogleMap>
  );
}
