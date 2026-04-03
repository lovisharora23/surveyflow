import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { AnalyticsResult, Survey } from '../types';
import { McqChart, RatingChart, TrendChart } from '../components/Charts';
import { ArrowLeft } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export default function Analytics() {
  const { id } = useParams();
  const [analytics, setAnalytics] = useState<AnalyticsResult | null>(null);
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [surveyRes, analyticsRes] = await Promise.all([
          axios.get(`${API_URL}/surveys/${id}`),
          axios.get(`${API_URL}/surveys/${id}/analytics`)
        ]);
        setSurvey(surveyRes.data);
        setAnalytics(analyticsRes.data);
      } catch (error) {
        console.error('Failed to fetch analytics');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="p-10 text-center text-gray-500">Loading analytics...</div>;
  if (!survey || !analytics) return <div className="p-10 text-center text-red-500">Failed to load analytics.</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-6">
          <ArrowLeft size={16} className="mr-1" /> Back to Dashboard
        </Link>
        
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{survey.title}</h1>
              <p className="text-gray-600">{survey.description}</p>
            </div>
            <div className="text-center bg-indigo-50 rounded-lg p-4 min-w-[120px]">
              <div className="text-3xl font-bold text-indigo-600">{analytics.totalResponses}</div>
              <div className="text-sm font-medium text-indigo-800 uppercase tracking-wide">Total Responses</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 border-b pb-3 mb-4">Response Trend (Last 7 Days)</h2>
          <TrendChart data={analytics.responsesPerDay} />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6">Question Breakdown</h2>
        
        <div className="space-y-8">
          {analytics.perQuestionBreakdown.map((q, idx) => (
            <div key={q.question_id} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b">
                <h3 className="text-lg font-medium text-gray-900">
                  <span className="text-gray-500 mr-2">{idx + 1}.</span>
                  {q.question_text}
                </h3>
              </div>
              <div className="p-6">
                {q.question_type === 'mcq' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div>
                      <McqChart data={q.breakdown} />
                    </div>
                    <div>
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead>
                          <tr>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Option</th>
                            <th className="px-4 py-2 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Count</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {q.options?.map((opt: string) => (
                            <tr key={opt}>
                              <td className="px-4 py-2 text-sm text-gray-900">{opt}</td>
                              <td className="px-4 py-2 text-right text-sm font-medium text-gray-900">{q.breakdown[opt] || 0}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {q.question_type === 'rating' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-indigo-600 mb-2">{q.breakdown.average}</div>
                      <div className="text-sm font-medium text-gray-500 uppercase">Average Score</div>
                    </div>
                    <div className="md:col-span-2">
                       <RatingChart data={q.breakdown.distribution} />
                    </div>
                  </div>
                )}

                {q.question_type === 'text' && (
                  <div className="max-h-64 overflow-y-auto space-y-3 pr-2">
                    {q.breakdown.answers && q.breakdown.answers.length > 0 ? (
                      q.breakdown.answers.map((ans: string, i: number) => (
                        <div key={i} className="p-3 bg-gray-50 rounded text-gray-700 text-sm italic">
                          "{ans}"
                        </div>
                      ))
                    ) : (
                      <div className="text-gray-500 italic">No responses yet.</div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
