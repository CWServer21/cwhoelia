import 'server-only';
import path from 'node:path';
import { DATA_DIR } from './store';

export const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
