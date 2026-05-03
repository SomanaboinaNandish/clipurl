import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import View from './pages/View';
import Result from './pages/Result';
import Layout from './components/Layout';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/result/:id" element={<Result />} />
          <Route path="/v/:id" element={<View />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
