import express from 'express';
import { authenticateToken } from '../middleware/auth.middleware';
import { createGuild, getGuilds, createChannel, getChannels } from '../controllers/guild.controller';

const router = express.Router();

router.use(authenticateToken);

router.post('/', createGuild);
router.get('/', getGuilds);
router.post('/channels', createChannel);
router.get('/:guildId/channels', getChannels);

export default router;
