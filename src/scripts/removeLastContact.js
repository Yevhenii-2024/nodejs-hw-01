import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  const DBdata = await readContacts();
  if (DBdata.length === 0) {
    return;
  }
  DBdata.pop();
  writeContacts(DBdata);
};

removeLastContact();
