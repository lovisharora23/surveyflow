import { Link } from 'react-router-dom';
import { Survey } from '../types';
import { BarChart2, Link as LinkIcon, Trash2 } from 'lucide-react';

interface Props {
  surveys: Survey[];
  onDelete: (id: number) => void;
}

export default function SurveyTable({ surveys, onDelete }: Props) {
  const copyLink = (id: number) => {
    const url = `${window.location.origin}/s/${id}`;
    navigator.clipboard.writeText(url);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Responses</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {surveys.map((survey) => (
            <tr key={survey.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{survey.title}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-500">{survey.response_count || 0}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                  {survey.is_active ? 'Active' : 'Closed'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(survey.created_at).toLocaleDateString()}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex justify-end space-x-3">
                  <Link to={`/surveys/${survey.id}/analytics`} className="text-indigo-600 hover:text-indigo-900" title="View Analytics">
                    <BarChart2 size={18} />
                  </Link>
                  <button onClick={() => copyLink(survey.id)} className="text-green-600 hover:text-green-900" title="Copy Link">
                    <LinkIcon size={18} />
                  </button>
                  <button onClick={() => onDelete(survey.id)} className="text-red-600 hover:text-red-900" title="Delete">
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {surveys.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                No surveys found. Create one to get started!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
