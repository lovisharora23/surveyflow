import { Request, Response } from 'express';
import pool from '../db/connection';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface QuestionInput {
  question_text: string;
  question_type: 'mcq' | 'text' | 'rating';
  options?: any;
  order_index?: number;
}

export const createSurvey = async (req: Request, res: Response): Promise<void> => {
  const { title, description, questions } = req.body;

  if (!title) {
    res.status(400).json({ error: 'Title is required' });
    return;
  }

  if (!questions || !Array.isArray(questions) || questions.length === 0) {
    res.status(400).json({ error: 'At least one question is required' });
    return;
  }

  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [surveyResult] = await connection.execute<ResultSetHeader>(
      'INSERT INTO surveys (title, description) VALUES (?, ?)',
      [title, description || null]
    );

    const surveyId = surveyResult.insertId;

    for (let i = 0; i < questions.length; i++) {
      const q: QuestionInput = questions[i];
      if (!q.question_text || !q.question_type) {
        throw new Error('Question text and type are required for all questions');
      }

      await connection.execute(
        'INSERT INTO questions (survey_id, question_text, question_type, options, order_index) VALUES (?, ?, ?, ?, ?)',
        [
          surveyId,
          q.question_text,
          q.question_type,
          q.options ? JSON.stringify(q.options) : null,
          q.order_index || i
        ]
      );
    }

    await connection.commit();
    res.status(201).json({ message: 'Survey created successfully', surveyId });
  } catch (error: any) {
    if (connection) await connection.rollback();
    console.error('CREATE SURVEY ERROR:', error);
    res.status(400).json({ error: error.message || 'Failed to create survey' });
  } finally {
    if (connection) connection.release();
  }
};

export const listSurveys = async (req: Request, res: Response): Promise<void> => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT s.*, COUNT(r.id) as response_count 
      FROM surveys s 
      LEFT JOIN responses r ON s.id = r.survey_id 
      GROUP BY s.id
      ORDER BY s.created_at DESC
    `);
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch surveys' });
  }
};

export const getSurvey = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const [surveys] = await pool.query<RowDataPacket[]>('SELECT * FROM surveys WHERE id = ?', [id]);
    
    if (surveys.length === 0) {
      res.status(404).json({ error: 'Survey not found' });
      return;
    }

    const survey = surveys[0];
    const [questions] = await pool.query<RowDataPacket[]>('SELECT * FROM questions WHERE survey_id = ? ORDER BY order_index ASC', [id]);
    
    survey.questions = questions.map((q: any) => ({
      ...q,
      options: typeof q.options === 'string' ? JSON.parse(q.options) : q.options
    }));

    res.status(200).json(survey);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch survey' });
  }
};

export const deleteSurvey = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const [result] = await pool.execute<ResultSetHeader>('DELETE FROM surveys WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      res.status(404).json({ error: 'Survey not found' });
      return;
    }
    res.status(200).json({ message: 'Survey deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete survey' });
  }
};
