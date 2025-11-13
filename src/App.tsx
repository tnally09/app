import './App.css';
import { useRoutes } from 'react-router-dom';
import Home from './routes/home/home.component'
import Sample from './routes/sample/sample.component'

function App() {
  const routes = useRoutes([
    {
      path: '/',
      element: (
        <Home />
      ),
    },
    {
      path: '/sample',
      element: (
        <Sample />
      ),
    },
  ]);

  return routes;
}

export default App;
