import { Suspense } from 'react';
import { Await, Link, useLoaderData, useLocation, useParams } from 'react-router';
import { SafeImage } from '../../components/SafeImage';
import type { DetailsResult } from './types';
import type { detailLoader } from './catalogApi';

export function Details() {
  const { result } = useLoaderData<typeof detailLoader>();
  const { id } = useParams();
  const { search } = useLocation();

  return (
    <aside className="details">
      <Link to={{ pathname: '/', search }} className="details-close" aria-label="Close">
        ✕
      </Link>

      <Suspense key={id} fallback={<output className="loader" aria-label="Loading characters" />}>
        <Await resolve={result}>
          {({ character, error }: DetailsResult) => {
            if (error) return <div role="alert">{error}</div>;
            if (!character) return <output>Character not found</output>;
            return (
              <>
                <h2>{character.name}</h2>
                <SafeImage src={character.image} alt={character.name} />
                <p>
                  {character.status} · {character.species} · {character.gender}
                </p>

                <p>
                  <b>Location: </b>
                  {character.location.name}
                </p>
              </>
            );
          }}
        </Await>
      </Suspense>
    </aside>
  );
}
