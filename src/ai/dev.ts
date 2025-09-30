import { config } from 'dotenv';
config();

import '@/ai/flows/extract-sql-from-text.ts';
import '@/ai/flows/auto-name-sql-files.ts';