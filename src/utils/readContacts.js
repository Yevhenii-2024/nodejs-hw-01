import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs/promises';

export const readContacts = async () => {
  const text = await fs.readFile(PATH_DB, { encoding: 'utf8', flag: 'r' });
  return JSON.parse(text);
};
