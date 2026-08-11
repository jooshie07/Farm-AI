"use client";

import { useEffect, useRef } from "react";

/**
 * LeafletMap — client-only interactive map.
 * Dynamically imports Leaflet so it never runs on the server.
 * Includes proper cleanup to prevent "Map container is already initialized" crashes.
 *
 * @param {{
 *   center: [number, number],
 *   markers: Array<{ lat: number, lon: number, name: string, type: "shop"|"office" }>,
 *   zoom?: number,
 * }} props
 */
export default function LeafletMap({ center, markers = [], zoom = 13 }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !mapRef.current) return;

    let isSubscribed = true;

    import("leaflet").then((L) => {
      if (!isSubscribed || !mapRef.current) return;

      // Fix default icon paths broken by bundlers
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      // Clean up previous instance if container changed or re-initialized
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      // Ensure container element is clear of _leaflet_id
      if (mapRef.current._leaflet_id) {
        delete mapRef.current._leaflet_id;
      }

      try {
        const map = L.map(mapRef.current, {
          center,
          zoom,
          scrollWheelZoom: false,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(map);

        const layerGroup = L.layerGroup().addTo(map);

        // Add centre pin (farmer location)
        const centreIcon = L.divIcon({
          html: `<div style="width:14px;height:14px;background:#2D6A4F;border:2px solid white;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>`,
          className: "",
          iconSize: [14, 14],
          iconAnchor: [7, 7],
        });
        L.marker(center, { icon: centreIcon, title: "Your location" })
          .addTo(layerGroup)
          .bindPopup("Your location");

        // Add place markers
        markers.forEach((m) => {
          const color = m.type === "shop" ? "#40916C" : "#D4A017";
          const icon = L.divIcon({
            html: `<div style="width:12px;height:12px;background:${color};border:2px solid white;border-radius:3px;box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>`,
            className: "",
            iconSize: [12, 12],
            iconAnchor: [6, 6],
          });
          L.marker([m.lat, m.lon], { icon, title: m.name })
            .addTo(layerGroup)
            .bindPopup(`<strong>${m.name}</strong><br/>${m.type === "shop" ? "Agri Shop" : "Govt. Office"}`);
        });

        mapInstanceRef.current = map;
      } catch (err) {
        console.warn("Leaflet initialization warning:", err);
      }
    });

    return () => {
      isSubscribed = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [center?.[0], center?.[1], JSON.stringify(markers), zoom]);

  return (
    <div
      ref={mapRef}
      id="leaflet-map"
      className="relative z-0 h-64 w-full rounded-xl bg-gray-100"
    />
  );
}
