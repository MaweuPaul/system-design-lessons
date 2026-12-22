const PATHS = {
  folder: 'M3 6h6l2 2h10v11H3z', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5', tools: 'M4 20l8-8M14 4l6 6-4 4-6-6zM4 20h5', clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4l3 2',
  replay: 'M4 5v6h6M4.5 11a8 8 0 1 1 1 6', pause: 'M8 5v14M16 5v14', play: 'M7 4l12 8-12 8z', menu: 'M4 7h16M4 12h16M4 17h10', close: 'M6 6l12 12M18 6L6 18', next: 'M5 12h14M13 6l6 6-6 6', tip: 'M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0v0h-7z', done: 'M5 12l5 5 9-10',
};
export default function Icon({name}) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[name]} /></svg>;
}
