import { readContacts } from '../utils/readContacts.js';

export const getAllContacts = async () => {
  const DBdata = await readContacts();
  return DBdata;
};

console.log(await getAllContacts());
