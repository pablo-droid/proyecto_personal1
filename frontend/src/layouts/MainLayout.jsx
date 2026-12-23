import { NavBar } from '../components/NavBar';
import { Outlet } from 'react-router'
import { SharedCanvas } from '../components/SharedCanvas';

export const MainLayout = () => {
    return (
        <>
          <header>
            <NavBar />
          </header>
          <main>
            <Outlet />
          </main>
          <footer>
            <p>&copy; 2026 Pablo Marcos.</p>
          </footer>
          <SharedCanvas/>
        </>
    );
}