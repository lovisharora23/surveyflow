import { Request, Response } from 'express';
import pool from '../db/connection';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export const submitResponse = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params; // survey_id
  const { answers } = req.body; // array of { question_id, answer_value }

  if (!answers || !Array.isArray(answers) || answers.length === 0) {
    res.status(400).json({ error: 'Answers are required' });
    return;
  }

  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [responseResult] = await connection.execute<ResultSetHeader>(
      'INSERT INTO responses (survey_id) VALUES (?)',
      [id]
    );

    const responseId = responseResult.insertId;

    for (const ans of answers) {
      if (!ans.question_id || ans.answer_value === undefined) {
         throw new Error('Question ID and answer value are required for each answer');
      }

      await connection.execute(
        'INSERT INTO answers (response_id, question_id, answer_value) VALUES (?, ?, ?)',
        [responseId, ans.question_id, typeof ans.answer_value === 'string' ? ans.answer_value : JSON.stringify(ans.answer_value)]
      );
    }

    await connection.commit();
    res.status(201).json({ message: 'Response submitted successfully', responseId });
  } catch (error: any) {
    if (connection) await connection.rollback();
    console.error('SUBMIT RESPONSE ERROR:', error);
    res.status(400).json({ error: error.message || 'Failed to submit response' });
  } finally {
    if (connection) connection.release();
  }
};

export const getAnalytics = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  
  try {
    const [responseCountResult] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as total FROM responses WHERE survey_id = ?', [id]);
    const totalResponses = responseCountResult[0].total;

    const [questions] = await pool.query<RowDataPacket[]>('SELECT * FROM questions WHERE survey_id = ? ORDER BY order_index ASC', [id]);
    
    const perQuestionBreakdown = await Promise.all(questions.map(async (q: any) => {
      const [answers] = await pool.query<RowDataPacket[]>('SELECT answer_value FROM answers WHERE question_id = ?', [q.id]);
      
      let breakdown: any = {};
      
      if (q.question_type === 'mcq') {
        answers.forEach((ans: any) => {
          breakdown[ans.answer_value] = (breakdown[ans.answer_value] || 0) + 1;
        });
      } else if (q.question_type === 'rating') {
        const scores = answers.map((a: any) => parseFloat(a.answer_value)).filter((n: number) => !isNaN(n));
        const sum = scores.reduce((acc: number, val: number) => acc + val, 0);
        breakdown.average = scores.length > 0 ? (sum / scores.length).toFixed(1) : 0;
        
        let distribution: any = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 };
        scores.forEach((s: number) => {
            distribution[s.toString()] = (distribution[s.toString()] || 0) + 1;
        });
        breakdown.distribution = distribution;
      } else if (q.question_type === 'text') {
        breakdown.answers = answers.map((ans: any) => ans.answer_value);
      }

      return {
        question_id: q.id,
        question_text: q.question_text,
        question_type: q.question_type,
        options: typeof q.options === 'string' ? JSON.parse(q.options) : q.options,
        breakdown
      };
    }));

    const [responsesPerDay] = await pool.query<RowDataPacket[]>(`
      SELECT DATE(submitted_at) as date, COUNT(*) as count 
      FROM responses 
      WHERE survey_id = ? AND submitted_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
      GROUP BY DATE(submitted_at)
      ORDER BY date ASC
    `, [id]);

    const dateArray: { date: string, count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        dateArray.push({
            date: d.toISOString().split('T')[0],
            count: 0
        });
    }

    responsesPerDay.forEach((row: any) => {
        const dstr = new Date(row.date);
        dstr.setMinutes(dstr.getMinutes() - dstr.getTimezoneOffset());
        const dateStr = dstr.toISOString().split('T')[0];
        const match = dateArray.find(d => d.date === dateStr);
        if (match) {
            match.count = row.count;
        }
    });

    res.status(200).json({
      totalResponses,
      perQuestionBreakdown,
      responsesPerDay: dateArray
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
};
