import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import { LocateFixed, Maximize } from 'lucide-react';
import { mockVolunteers, mockTasks } from '../../mockData';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

// Custom pulsing icons
const createIcon = (colorClass: string) => L.divIcon({
  className: 'custom-leaflet-icon',
  html: `<div class="relative flex h-6 w-6">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full ${colorClass} opacity-75"></span>
          <span class="relative inline-flex rounded-full h-6 w-6 ${colorClass} border-2 border-white"></span>
        </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

const volunteerIcon = createIcon('bg-green-500');
const openTaskIcon = createIcon('bg-red-500');
const inProgressTaskIcon = createIcon('bg-yellow-500');

function MapControls() {
  const map = useMap();
  
  return (
    <div className="absolute bottom-6 right-6 z-[1000] flex flex-col space-y-2">
      <button 
        onClick={() => map.setView([40.7128, -74.0060], 13)}
        className="glass-card p-3 hover:bg-slate-100 dark:hover:bg-white/20 transition-colors text-slate-700 dark:text-white rounded-xl shadow-lg border border-slate-200 dark:border-white/10 backdrop-blur-xl bg-white dark:bg-white/10"
        title="Center on My Location"
      >
        <LocateFixed size={20} />
      </button>
      <button 
        className="glass-card p-3 hover:bg-slate-100 dark:hover:bg-white/20 transition-colors text-slate-700 dark:text-white rounded-xl shadow-lg border border-slate-200 dark:border-white/10 backdrop-blur-xl bg-white dark:bg-white/10"
        title="Fullscreen"
      >
        <Maximize size={20} />
      </button>
    </div>
  );
}

export function DashboardMap() {
  return (
    <Card className="h-[500px] w-full p-0 overflow-hidden relative border border-white/5 shadow-2xl">
      <MapContainer 
        center={[40.7128, -74.0060]} 
        zoom={13} 
        className="h-full w-full z-0"
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; CARTO'
        />
        
        <MarkerClusterGroup chunkedLoading maxClusterRadius={40}>
          {mockVolunteers.map(vol => (
            <Marker key={`vol-${vol.id}`} position={[vol.lat, vol.lng]} icon={volunteerIcon}>
              <Popup className="glass-popup">
                <div className="text-gray-900 dark:text-white p-1">
                  <h4 className="font-bold text-lg mb-1 text-gradient">{vol.name}</h4>
                  <p className="text-gray-500 dark:text-white/60 text-sm mb-3">Skill: {vol.skill}</p>
                  <Button variant="primary" className="w-full py-1.5 text-sm">View Details</Button>
                </div>
              </Popup>
            </Marker>
          ))}
          
          {mockTasks.map(task => (
            <Marker 
              key={`task-${task.id}`} 
              position={[task.lat, task.lng]} 
              icon={task.status === 'open' ? openTaskIcon : inProgressTaskIcon}
            >
              <Popup className="glass-popup">
                <div className="text-gray-900 dark:text-white p-1">
                  <h4 className="font-bold text-lg mb-1 text-gradient-secondary">{task.title}</h4>
                  <p className="text-gray-500 dark:text-white/60 text-sm mb-3 uppercase tracking-wider">Status: {task.status.replace('_', ' ')}</p>
                  <Button variant="secondary" className="w-full py-1.5 text-sm">View Details</Button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
        
        <MapControls />
      </MapContainer>
      
      {/* Custom styles for Leaflet popups to achieve glassmorphism */}
      <style>{`
        .glass-popup .leaflet-popup-content-wrapper,
        .glass-popup .leaflet-popup-tip {
          background: rgba(15, 23, 42, 0.7) !important;
          backdrop-filter: blur(16px) !important;
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
          color: white !important;
          border-radius: 12px !important;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.2) !important;
        }
        .glass-popup .leaflet-popup-close-button {
          color: rgba(255, 255, 255, 0.6) !important;
          top: 12px !important;
          right: 12px !important;
        }
        .custom-leaflet-icon {
          background: none;
          border: none;
        }
      `}</style>
    </Card>
  );
}
