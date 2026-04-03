import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Survey } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

export default function PublicForm() {
  const { id } = useParams();
  const [survey, setSurvey] = useState<Survey | null>(null);
  const [answers, setAnswers] = useState<Record<number, string | number>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const res = await axios.get(`${API_URL}/surveys/${id}`);
        setSurvey(res.data);
      } catch (err) {
        setError('Survey not found or is inactive.');
      } finally {
        setLoading(false);
      }
    };
    fetchSurvey();
  }, [id]);

  const handleAnswerChange = (questionId: number, val: string | number) => {
    setAnswers({ ...answers, [questionId]: val });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!survey || !survey.questions) return;
    
    for (const q of survey.questions) {
      if (answers[q.id!] === undefined || answers[q.id!] === '') {
        setError('Please answer all questions before submitting.');
        return;
      }
    }
    
    setError('');
    setSubmitting(true);
    try {
      const formattedAnswers = Object.keys(answers).map(qId => ({
        question_id: parseInt(qId),
        answer_value: answers[parseInt(qId)]
      }));

      await axios.post(`${API_URL}/surveys/${id}/responses`, {
        answers: formattedAnswers
      });
      setSubmitted(true);
    } catch (err) {
      setError('Failed to submit response. Please try again.');
      setSubmitting(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="text-xl text-gray-500">Loading Survey...</div></div>;
  if (!survey && error) return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="text-xl text-red-500">{error}</div></div>;
  if (submitted) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-10 rounded-lg shadow-lg max-w-md w-full text-center">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank you!</h2>
        <p className="text-gray-600">Your response has been recorded successfully.</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="bg-indigo-600 py-8 px-8 text-white">
          <h1 className="text-3xl font-extrabold">{survey?.title}</h1>
          {survey?.description && <p className="mt-2 text-indigo-100">{survey.description}</p>}
        </div>

        <form onSubmit={handleSubmit} className="py-8 px-8 space-y-8">
          {error && <div className="p-4 bg-red-50 text-red-700 rounded-md">{error}</div>}

          {survey?.questions?.map((q, idx) => (
            <div key={q.id} className="space-y-3">
              <label className="block text-lg font-medium text-gray-900">
                <span className="text-indigo-600 mr-2">{idx + 1}.</span>
                {q.question_text}
              </label>

              {q.question_type === 'text' && (
                <textarea
                  required
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Your answer here..."
                  value={answers[q.id!] || ''}
                  onChange={(e) => handleAnswerChange(q.id!, e.target.value)}
                />
              )}

              {q.question_type === 'mcq' && (
                <div className="space-y-2">
                  {q.options?.map((opt) => (
                    <label key={opt} className="flex items-center p-3 border rounded border-gray-200 hover:bg-gray-50 cursor-pointer transition">
                      <input
                        type="radio"
                        required
                        name={`question-${q.id}`}
                        value={opt}
                        checked={answers[q.id!] === opt}
                        onChange={(e) => handleAnswerChange(q.id!, e.target.value)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                      />
                      <span className="ml-3 text-gray-900">{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {q.question_type === 'rating' && (
                <div className="flex justify-center space-x-2 py-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      className="focus:outline-none"
                      onClick={() => handleAnswerChange(q.id!, star)}
                    >
                      <svg
                        className={`w-12 h-12 transition ${
                          (answers[q.id!] as number) >= star ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-200'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-6 border-t">
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400"
            >
              {submitting ? 'Submitting...' : 'Submit Answers'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
