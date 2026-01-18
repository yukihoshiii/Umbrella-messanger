import { Request, Response } from 'express';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { query } from '../services/db';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export const register = async (req: Request, res: Response) => {
    const { email, password, recovery_key, public_key } = req.body;

    try {
        const hashedPassword = await argon2.hash(password);

        const result = await query(
            'INSERT INTO users (email, password_hash, recovery_hash, public_key) VALUES ($1, $2, $3, $4) RETURNING id, email',
            [email, hashedPassword, recovery_key, public_key]
        );

        const user = result.rows[0];
        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);

        res.status(201).json({ user, token });
    } catch (error: any) {
        console.error(error);
        if (error.code === '23505') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        const result = await query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user || !(await argon2.verify(user.password_hash, password))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
        res.json({
            user: { id: user.id, email: user.email, public_key: user.public_key },
            token
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const recoverPassword = async (req: Request, res: Response) => {
    // Simplistic recovery for now: verify email and recovery_key
    // In a real crypto app, this would involve a challenge-response signature verification
    const { email, recovery_key, new_password } = req.body;

    try {
        const result = await query('SELECT * FROM users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user || user.recovery_hash !== recovery_key) {
            return res.status(401).json({ error: 'Invalid recovery key' });
        }

        const hashedPassword = await argon2.hash(new_password);
        await query('UPDATE users SET password_hash = $1 WHERE id = $2', [hashedPassword, user.id]);

        res.json({ message: 'Password updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
