import {Box} from '../stage/iso.jsx';
import {OBJECTS} from '../stage/objects.jsx';

// One machine on its platform, for lists and cards.
export default function Thing({kind}) {
  const Object3d = OBJECTS[kind];
  return <svg className="thing" viewBox="-70 -78 140 124" aria-hidden="true"><Box w={66} d={66} h={10} /><Object3d /></svg>;
}
