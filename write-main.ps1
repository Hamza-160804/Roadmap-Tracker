Set-Content -Path 'client/src/main.jsx' -Value @"
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')).render(<App />);
"@
