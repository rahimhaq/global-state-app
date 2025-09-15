import { Routes, Route, Link } from 'react-router-dom';
import TodoPage from './pages/TodoPage';
import CartPage from './pages/CartPage';
import { Button } from '@/components/ui/button';

function App() {
  return (
    <>
      <header className="bg-background border-b sticky top-0 z-50">
        <nav className="container mx-auto p-4 flex items-center gap-4">
          <Button variant="ghost" asChild><Link to="/todos">To-Do App</Link></Button>
          <Button variant="ghost" asChild><Link to="/cart">Cart Management</Link></Button>
        </nav>
      </header>

      <main className="container mx-auto p-6">
        <Routes>
          <Route path="/todos" element={<TodoPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/" element={<TodoPage />} /> {/* Default route */}
        </Routes>
      </main>
    </>
  );
}

export default App;