import {createRoot} from 'react-dom/client';import App from './App'
import '@fontsource/libre-caslon-display';import '@fontsource/instrument-sans';import '@fontsource/instrument-sans/500.css';import '@fontsource/ibm-plex-mono';import 'lenis/dist/lenis.css';import './style.css'
createRoot(document.getElementById('root')!).render(<App/>)
