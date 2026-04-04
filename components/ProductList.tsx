'use client';

import { useEffect, useState } from 'react';
import { getProducts, getAssetUrl } from '@/lib/api';
import Image from 'next/image';

interface Product {
  id_p: number;
  nom: string;
  desc_: string;
  price: number;
  icon: string;
  rating?: number;
}

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data.items || []);
      } catch (err) {
        console.error('Failed to load products:', err);
        setError('Impossible de charger les produits');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Chargement des produits...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-600">{error}</div>;
  }

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">Nos Produits</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id_p}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
          >
            <div className="relative h-48 w-full bg-gray-200">
              <img
                src={getAssetUrl(product.icon)}
                alt={product.nom}
                className="w-full h-full object-cover rounded-t-lg"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{product.nom}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {product.desc_}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-blue-600">
                  {product.price ? `${product.price} TND` : 'N/A'}
                </span>
                {product.rating && (
                  <span className="text-yellow-500">★ {product.rating}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
