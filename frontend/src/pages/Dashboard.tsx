import { useState, useEffect } from 'react';
import axios from 'axios';
import { Survey } from '../types';
import SurveyTable from '../components/SurveyTable';
import CreateSurveyModal from '../components/CreateSurveyModal';
import { Plus } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export default function Dashboard() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchSurveys = async () => {
    try {
      const res = await axios.get(`${API_URL}/surveys`);
      setSurveys(res.data);
    } catch (error) {
      console.error('Failed to fetch surveys');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this survey?')) return;
    try {
      await axios.delete(`${API_URL}/surveys/${id}`);
      fetchSurveys();
    } catch (error) {
      alert('Failed to delete survey');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 border-l-4 border-indigo-600 pl-3">SurveyFlow</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
          >
            <Plus size={18} className="mr-2" />
            Create Survey
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Your Surveys</h2>
          <p className="text-gray-600 text-sm mt-1">Manage, analyze, and share your created surveys.</p>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading surveys...</div>
        ) : (
          <SurveyTable surveys={surveys} onDelete={handleDelete} />
        )}
      </main>

      <CreateSurveyModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onCreated={fetchSurveys} 
      />
    </div>
  );
}
