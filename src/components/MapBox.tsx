'use client';

import React, { useState } from 'react';
import ReactMapGL, { Marker, NavigationControl } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { choisir, useChoixCarte } from '@/lib/consent';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

type ViewState = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export default function MapBox() {
  const choix = useChoixCarte();
  const [viewState, setViewState] = useState<ViewState>({
    latitude: 48.5249,
    longitude: 7.6824,
    zoom: 15
  });

  if (choix !== "oui") {
    return (
      <div className="min-h-[250px] w-full rounded-lg border border-gray-200 bg-gray-50 p-6 flex flex-col items-start justify-center gap-4">
        <p className="text-sm text-muted-foreground">
          La carte est fournie par Mapbox (États-Unis), qui reçoit alors votre adresse IP. Elle s'affiche seulement avec
          votre accord, que vous pouvez retirer en bas de page.
        </p>
        <button
          type="button"
          onClick={() => choisir("oui")}
          className="min-h-11 rounded-md bg-primary px-4 text-sm font-medium text-white hover:opacity-90 transition-opacity"
        >
          Accepter et afficher la carte
        </button>
      </div>
    );
  }

  return (
    <div className="h-[250px] w-full rounded-lg overflow-hidden border border-gray-200">
      <ReactMapGL
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={MAPBOX_TOKEN}
      >
        <Marker longitude={7.6824} latitude={48.5249}>
          <div className="text-red-500 text-2xl">📍</div>
        </Marker>
        <NavigationControl position="top-left" />
      </ReactMapGL>
    </div>
  );
}