import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
  const DBdata = await readContacts();
  return DBdata.length;
};

console.log(await countContacts());
