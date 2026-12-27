import {Box} from '../stage/iso.jsx';
import {OBJECTS} from '../stage/objects.jsx';

// One machine for lists and cards, on its platform or cut out (bare).
export default function Thing({kind, bare}) {
  const Object3d = OBJECTS[kind];
  return <svg className="thing" viewBox="-70 -78 140 124" aria-hidden="true">{!bare && <Box w={66} d={66} h={10} />}<Object3d /></svg>;
}
