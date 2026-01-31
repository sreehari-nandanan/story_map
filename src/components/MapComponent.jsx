import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// Using a public Mapbox token for demo purposes. 
// In a real app, this should be in an environment variable.
mapboxgl.accessToken = 'pk.eyJ1IjoicHJhYmhhbnNodSIsImEiOiJjbTZnZzZ6ZzAwMHBpMmtzYmZ6ZzZ6ZzAwIn0.placeholder';

const MapComponent = ({ mapState, activeLayer }) => {
    const mapContainer = useRef(null);
    const map = useRef(null);

    useEffect(() => {
        if (map.current) return; // initialize map only once
        map.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: 'mapbox://styles/mapbox/light-v11',
            center: mapState.center,
            zoom: mapState.zoom,
            pitch: mapState.pitch,
            bearing: mapState.bearing,
            attributionControl: false,
            interactive: false // Disable all map interactions to prevent scroll hijacking
        });

        map.current.on('load', () => {
            // Add heat source
            map.current.addSource('heat-data', {
                type: 'geojson',
                data: {
                    type: 'FeatureCollection',
                    features: [
                        { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.975, 40.78] }, properties: { temp: 95 } },
                        { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.98, 40.77] }, properties: { temp: 98 } },
                        { type: 'Feature', geometry: { type: 'Point', coordinates: [-73.97, 40.79] }, properties: { temp: 92 } },
                    ]
                }
            });

            // Add vegetation source
            map.current.addSource('veg-data', {
                type: 'geojson',
                data: {
                    type: 'FeatureCollection',
                    features: [{
                        type: 'Feature',
                        geometry: { type: 'Polygon', coordinates: [[[-73.973, 40.764], [-73.981, 40.768], [-73.958, 40.800], [-73.949, 40.796], [-73.973, 40.764]]] }
                    }]
                }
            });
        });
    }, []);

    useEffect(() => {
        if (map.current) {
            map.current.flyTo({
                ...mapState,
                duration: 2000,
                essential: true
            });
        }
    }, [mapState]);

    useEffect(() => {
        if (!map.current || !map.current.isStyleLoaded()) return;

        // Toggle layers
        if (activeLayer === 'heat-layer') {
            if (!map.current.getLayer('heat-heat')) {
                map.current.addLayer({
                    id: 'heat-heat',
                    type: 'heatmap',
                    source: 'heat-data',
                    paint: {
                        'heatmap-weight': ['interpolate', ['linear'], ['get', 'temp'], 90, 0, 100, 1],
                        'heatmap-intensity': 3,
                        'heatmap-color': [
                            'interpolate', ['linear'], ['heatmap-density'],
                            0, 'rgba(0,0,255,0)',
                            0.2, 'rgb(0,255,255)',
                            0.4, 'rgb(0,255,0)',
                            0.6, 'rgb(255,255,0)',
                            0.8, 'rgb(255,0,0)'
                        ],
                        'heatmap-radius': 50,
                        'heatmap-opacity': 0.6
                    }
                });
            }
            if (map.current.getLayer('veg-fill')) map.current.setLayoutProperty('veg-fill', 'visibility', 'none');
            map.current.setLayoutProperty('heat-heat', 'visibility', 'visible');
        } else if (activeLayer === 'vegetation-layer') {
            if (!map.current.getLayer('veg-fill')) {
                map.current.addLayer({
                    id: 'veg-fill',
                    type: 'fill',
                    source: 'veg-data',
                    paint: {
                        'fill-color': '#10b981',
                        'fill-opacity': 0.4,
                        'fill-outline-color': '#059669'
                    }
                });
            }
            if (map.current.getLayer('heat-heat')) map.current.setLayoutProperty('heat-heat', 'visibility', 'none');
            map.current.setLayoutProperty('veg-fill', 'visibility', 'visible');
        } else {
            if (map.current.getLayer('heat-heat')) map.current.setLayoutProperty('heat-heat', 'visibility', 'none');
            if (map.current.getLayer('veg-fill')) map.current.setLayoutProperty('veg-fill', 'visibility', 'none');
        }
    }, [activeLayer]);

    return (
        <div className="map-viewport" ref={mapContainer} />
    );
};

export default MapComponent;
