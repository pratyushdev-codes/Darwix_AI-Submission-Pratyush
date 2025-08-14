import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';

import { Toaster } from 'react-hot-toast';
import { CodeProvider } from './hooks/CodeContext.jsx';
import TalktoCode from './pages/TalktoCode.jsx';

function AppRouter() {
  return (
    <CodeProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '20px',
            background: '#242323',
            color: '#fff',
          },
          success: {
            theme: {
              primary: '#65A0FB',
            },
          },
        }}
      />
      <RouterProvider 
        router={createBrowserRouter(
          createRoutesFromElements(
            <Route>
              <Route path="/" element={<TalktoCode />} />
            </Route>
          )
        )} 
      />
    </CodeProvider>
  );
}

function App() {
  return (
    <AppRouter />
  );
}

export default App;