import './App.css'
import Header from './Components/Header'

function App() {


  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
        <div className="bg-blue-500 text-white p-4 rounded-lg">Box 1</div>
        <div className="bg-green-500 text-white p-4 rounded-lg">Box 2</div>
        <div className="bg-red-500 text-white p-4 rounded-lg">Box 3</div>
        <div className="bg-purple-500 text-white p-4 rounded-lg">Box 4</div>
      </div>
      <Header/>
    </>
  )
}

export default App
