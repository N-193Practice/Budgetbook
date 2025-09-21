import './main.css';
import { RouterProvider, createBrowserRouter } from 'react-router';
import { MonthContextProvider } from './providers/MonthContextProvider';
import routes from './routes';
const router = createBrowserRouter(routes);
function App() {
  return (
    <MonthContextProvider>
      <RouterProvider router={router} />
    </MonthContextProvider>
  );
}

export default App;
