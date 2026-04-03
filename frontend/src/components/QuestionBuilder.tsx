import { Question, QuestionType } from '../types';
import { Plus, X } from 'lucide-react';

interface Props {
  questions: Question[];
  onChange: (questions: Question[]) => void;
}

export default function QuestionBuilder({ questions, onChange }: Props) {
  const addQuestion = (type: QuestionType) => {
    onChange([...questions, { question_text: '', question_type: type, options: type === 'mcq' ? [''] : undefined }]);
  };

  const updateQuestion = (index: number, updates: Partial<Question>) => {
    const newQs = [...questions];
    newQs[index] = { ...newQs[index], ...updates };
    onChange(newQs);
  };

  const removeQuestion = (index: number) => {
    onChange(questions.filter((_, i) => i !== index));
  };

  const updateOption = (qIndex: number, optIndex: number, val: string) => {
    const newQs = [...questions];
    const opts = [...(newQs[qIndex].options || [])];
    opts[optIndex] = val;
    newQs[qIndex].options = opts;
    onChange(newQs);
  };

  const addOption = (qIndex: number) => {
    const newQs = [...questions];
    newQs[qIndex].options = [...(newQs[qIndex].options || []), ''];
    onChange(newQs);
  };

  const removeOption = (qIndex: number, optIndex: number) => {
    const newQs = [...questions];
    newQs[qIndex].options = (newQs[qIndex].options || []).filter((_, i) => i !== optIndex);
    onChange(newQs);
  };

  return (
    <div className="space-y-6">
      {questions.map((q, qIndex) => (
        <div key={qIndex} className="p-4 border border-gray-200 rounded-md relative bg-gray-50">
          <button 
            type="button"
            onClick={() => removeQuestion(qIndex)}
            className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
          >
            <X size={18} />
          </button>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Question ({q.question_type.toUpperCase()})
            </label>
            <input
              type="text"
              required
              value={q.question_text}
              onChange={(e) => updateQuestion(qIndex, { question_text: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g., What is your favorite color?"
            />
          </div>

          {q.question_type === 'mcq' && (
            <div className="ml-4 space-y-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Options</label>
              {q.options?.map((opt, optIndex) => (
                <div key={optIndex} className="flex items-center space-x-2">
                  <div className="w-4 h-4 rounded-full border border-gray-400 flex-shrink-0"></div>
                  <input
                    type="text"
                    required
                    value={opt}
                    onChange={(e) => updateOption(qIndex, optIndex, e.target.value)}
                    className="flex-1 px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder={`Option ${optIndex + 1}`}
                  />
                  {q.options!.length > 1 && (
                    <button type="button" onClick={() => removeOption(qIndex, optIndex)} className="text-gray-400 hover:text-red-500">
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addOption(qIndex)}
                className="mt-2 text-sm text-indigo-600 hover:text-indigo-800 flex items-center"
              >
                <Plus size={16} className="mr-1" /> Add Option
              </button>
            </div>
          )}
        </div>
      ))}

      <div className="flex space-x-3 pt-2">
        <button type="button" onClick={() => addQuestion('text')} className="px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 flex items-center">
          <Plus size={16} className="mr-1" /> Text Question
        </button>
        <button type="button" onClick={() => addQuestion('mcq')} className="px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 flex items-center">
          <Plus size={16} className="mr-1" /> MCQ Question
        </button>
        <button type="button" onClick={() => addQuestion('rating')} className="px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50 flex items-center">
          <Plus size={16} className="mr-1" /> Rating Question
        </button>
      </div>
    </div>
  );
}
