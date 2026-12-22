import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import './styles/base.css';
import './styles/layout.css';
import './styles/guide.css';
import './styles/stage.css';
import './styles/objects.css';
import './styles/home.css';
import './styles/player.css';
import './styles/build.css';

const start = saved => createRoot(document.getElementById('root')).render(<App saved={saved} />);
const hot = window.claude?.hot;
hot?.ready ? hot.ready(start) : start(hot?.data);
