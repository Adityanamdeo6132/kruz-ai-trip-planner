"use client";

import { useEffect, useRef, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

type SavedTrip = {
  _id: string;
  destination: string;
  duration: string;
};

type GeocodedDestination = {
  name: string;
  duration: string;
  coordinates: [number, number];
};

function GlobalMap() {
  const trips = useQuery(api.trips.getMyTrips);

  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);

  const [mapLoaded, setMapLoaded] = useState(false);

  // Initialize Mapbox
  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return;

    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

    if (!token) {
      console.error("Mapbox token is missing.");
      return;
    }

    mapboxgl.accessToken = token;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/standard",
      center: [78.9629, 20.5937],
      zoom: 3,
      projection: "globe",
      pitch: 45,
      antialias: true,
    });

    mapInstance.current = map;

    map.addControl(
      new mapboxgl.NavigationControl(),
      "top-right"
    );

    map.on("style.load", () => {
      map.setConfigProperty("basemap", "lightPreset", "dusk");
    });

    map.once("load", () => {
      setMapLoaded(true);
    });

    return () => {
      markers.current.forEach((marker) => marker.remove());
      markers.current = [];

      map.remove();
      mapInstance.current = null;
    };
  }, []);

  // Automatically find coordinates for saved destinations
  useEffect(() => {
    if (!mapLoaded || !trips || !mapInstance.current) return;

    let cancelled = false;

    const loadDestinations = async () => {
      const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

      if (!token) return;

      // Remove previously displayed markers
      markers.current.forEach((marker) => marker.remove());
      markers.current = [];

      // Avoid geocoding the same destination multiple times
      const uniqueDestinations = [
        ...new Set(
          trips
            .map((trip) => trip.destination.trim())
            .filter(Boolean)
        ),
      ];

      const results = await Promise.all(
        uniqueDestinations.map(async (destination) => {
          try {
            const params = new URLSearchParams({
              q: destination,
              access_token: token,
              limit: "1",
              autocomplete: "false",
              types: "place,locality,region,country",
              language: "en",
            });

            const response = await fetch(
              `https://api.mapbox.com/search/geocode/v6/forward?${params}`
            );

            if (!response.ok) {
              console.error(
                `Geocoding failed for ${destination}:`,
                response.status
              );
              return null;
            }

            const data = await response.json();

            const feature = data.features?.[0];

            if (!feature) return null;

            const coordinates = feature.geometry.coordinates;

            return {
              name: destination,
              coordinates: [
                coordinates[0],
                coordinates[1],
              ] as [number, number],
            };
          } catch (error) {
            console.error(
              `Could not locate ${destination}:`,
              error
            );

            return null;
          }
        })
      );

      if (cancelled) return;

      const map = mapInstance.current;

      if (!map) return;

      const bounds = new mapboxgl.LngLatBounds();
      let markerCount = 0;

      results.forEach((result) => {
        if (!result) return;

        // Find the saved trips for this destination
        const matchingTrips = (trips as SavedTrip[]).filter(
          (trip) =>
            trip.destination.trim().toLowerCase() ===
            result.name.toLowerCase()
        );

        const duration = matchingTrips
          .map((trip) => trip.duration)
          .join(", ");

        const popupContent = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = result.name;

        const details = document.createElement("p");
        details.textContent = duration
          ? `Trip duration: ${duration}`
          : "Saved destination";

        popupContent.append(title, details);

        const marker = new mapboxgl.Marker({
          color: "#2563eb",
        })
          .setLngLat(result.coordinates)
          .setPopup(
            new mapboxgl.Popup({ offset: 25 }).setDOMContent(
              popupContent
            )
          )
          .addTo(map);

        markers.current.push(marker);

        bounds.extend(result.coordinates);
        markerCount++;
      });

      if (markerCount > 0) {
        map.fitBounds(bounds, {
          padding: 80,
          maxZoom: 5,
          duration: 1500,
        });
      }
    };

    loadDestinations();

    return () => {
      cancelled = true;
    };
  }, [trips, mapLoaded]);

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
      <div
        ref={mapContainer}
        className="h-112.5 w-full md:h-137.5"
      />
    </div>
  );
}

export default GlobalMap;