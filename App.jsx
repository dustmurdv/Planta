import { useState } from 'react'

function App() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'New', 'Outdoor', 'Indoor']

  const plants = [
    {
      id: 1,
      name: 'Spider Plant',
      category: 'Outdoor',
      price: 250,
      image: '/28d9bffb22f7b1d90b3a956129c0034bc73180a5.png'
    },
    {
      id: 2,
      name: 'Spider Plant',
      category: 'Outdoor',
      price: 250,
      image: '/79db7216eefbefecedce13e3099111346323ae5a.png'
    },
    {
      id: 3,
      name: 'Spider Plant',
      category: 'New',
      price: 250,
      image: '/80474753f6b77c65cf58c788b93c40679bded54f.png'
    },
    {
      id: 4,
      name: 'Spider Plant',
      category: 'New',
      price: 250,
      image: '/8dc1c3fd4c79faa42e885c9a92c6e6b29666fdf3.png'
    },
    {
      id: 5,
      name: 'Grey Star Calarthea',
      category: 'Indoor',
      price: 280,
      image: '/9535a10447ad12d663100e872d9e3244b91407a8.png'
    },
    {
      id: 6,
      name: 'Banana Plant',
      category: 'Indoor',
      price: 320,
      image: '/c09f33fdb43f93e237e85807ef2954921d8acda1.png'
    }
  ]

  const filteredPlants = activeFilter === 'All' 
    ? plants 
    : plants.filter(plant => plant.category === activeFilter)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <i class='bxr  bx-chevron-left text-2xl'></i> 
          </button>
          
          <h1 className="text-2xl font-bold text-black">PLANTS</h1>
          
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <i class='bxr bx-cart text-2xl'></i> 
          </button>
        </div>
      </header>

      {/* Filter Bar */}
      <div className="bg-white px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center space-x-8">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-green-500 text-white'
                    : 'text-black hover:text-green-500'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <main className="px-6 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPlants.map((plant) => (
              <div key={plant.id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-square bg-gray-50 flex items-center justify-center p-4">
                  <img 
                    src={plant.image} 
                    alt={plant.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-semibold text-black text-lg mb-1">{plant.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{plant.category}</p>
                  <p className="text-green-500 font-semibold text-lg">${plant.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
