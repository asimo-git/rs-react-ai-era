import type { Dispatch } from 'react';

import type { SavedLocation } from '../types';
import { SavedLocationItem } from './SavedLocationItem';
import type { SavedLocationsAction } from '../utils/savedLocationsReducer';

interface SavedLocationsProps {
  locations: SavedLocation[];
  dispatch: Dispatch<SavedLocationsAction>;
}

export function SavedLocations({ locations, dispatch }: SavedLocationsProps) {
  return (
    <section className="flex-column" aria-label="Saved locations">
      <h2>Saved Locations</h2>
      {locations.length === 0 ? (
        <p>No saved locations yet.</p>
      ) : (
        <ul className="saved-list flex-column">
          {locations.map((location) => (
            <SavedLocationItem key={location.id} location={location} dispatch={dispatch} />
          ))}
        </ul>
      )}
    </section>
  );
}
