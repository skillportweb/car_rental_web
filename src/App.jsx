import './App.css'
import { Routes, Route } from 'react-router-dom'
import Banner from './Components/Banner/Banner';
import Header from './Components/Header/Header';
import Services from './Components/Services/Services';
import Footer from './Components/Footer/Footer';
import BlogList from './Components/Blog/BlogList';
import BlogDetail from './Components/Blog/BlogDetail';
import About from './Components/About/About';
import Contact from './Components/Contact/Contact';
import CarsPage from './Components/Cars/CarsPage';

function Home() {
  return (
    <>
      <Header />
      <div className="home-fonts text-white">
        <Banner />
      </div>
      <div className="text-gray-900">
        <Services />
      </div>
      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route 
        path="/blog" 
        element={
          <>
            <Header />
            <BlogList />
            <Footer />
          </>
        } 
      />
      <Route
        path="/cars"
        element={
          <>
            <Header />
            <CarsPage />
            <Footer />
          </>
        }
      />
      <Route
        path="/about"
        element={
          <>
            <Header />
            <About />
            <Footer />
          </>
        }
      />
      <Route 
        path="/blog/:id" 
        element={
          <>
            <Header />
            <BlogDetail />
            <Footer />
          </>
        } 
      />
      <Route
        path="/contact"
        element={
          <>
            <Header />
            <Contact />
            <Footer />
          </>
        }
      />
    </Routes>
  )
}

export default App
