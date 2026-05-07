'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    console.log('Dashboard carregado');
    // Aqui vai buscar as tasks do backend
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-gray-700 hover:text-gray-900">
                Home
              </Link>
              <button className="text-red-600 hover:text-red-800">
                Sair
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg p-4">
            <h2 className="text-2xl font-bold mb-4">Suas Tasks</h2>
            <div className="space-y-4">
              {/* Lista de tasks virá aqui */}
              <p className="text-gray-500">Nenhuma task ainda.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
