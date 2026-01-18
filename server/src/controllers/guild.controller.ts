import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { query } from '../services/db';

export const createGuild = async (req: AuthRequest, res: Response) => {
    const { name } = req.body;
    const ownerId = req.user.id;

    try {
        const result = await query(
            'INSERT INTO guilds (name, owner_id) VALUES ($1, $2) RETURNING *',
            [name, ownerId]
        );
        const guild = result.rows[0];

        // Add owner as member
        await query(
            'INSERT INTO guild_members (guild_id, user_id) VALUES ($1, $2)',
            [guild.id, ownerId]
        );

        res.status(201).json(guild);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getGuilds = async (req: AuthRequest, res: Response) => {
    const userId = req.user.id;

    try {
        const result = await query(
            'SELECT g.* FROM guilds g JOIN guild_members gm ON g.id = gm.guild_id WHERE gm.user_id = $1',
            [userId]
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const createChannel = async (req: AuthRequest, res: Response) => {
    const { guildId, name, type } = req.body;

    try {
        // Check if user is member of guild
        const memberCheck = await query(
            'SELECT 1 FROM guild_members WHERE guild_id = $1 AND user_id = $2',
            [guildId, req.user.id]
        );

        if (memberCheck.rowCount === 0) {
            return res.status(403).json({ error: 'Not a member of this guild' });
        }

        const result = await query(
            'INSERT INTO channels (guild_id, name, type) VALUES ($1, $2, $3) RETURNING *',
            [guildId, name, type || 'text']
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getChannels = async (req: AuthRequest, res: Response) => {
    const { guildId } = req.params;

    try {
        const result = await query(
            'SELECT * FROM channels WHERE guild_id = $1',
            [guildId]
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
