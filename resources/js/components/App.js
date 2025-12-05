import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import ProductList from './ProductList';
import { FiBox } from 'react-icons/fi';
import api from '../api';

function App() {
    const [productCount, setProductCount] = useState(0);

    const updateProductCount = (count) => {
        setProductCount(count);
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Top Bar */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-teal-500 rounded-lg">
                            <FiBox className="text-white text-lg" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900">Inventory Manager</h1>
                            <p className="text-sm text-gray-500">{productCount} products in stock</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-6 py-6">
                <ProductList onProductCountChange={updateProductCount} />
            </div>
        </div>
    );
}

export default App;

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
