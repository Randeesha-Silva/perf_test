import { open } from 'k6/fs';

export function getRandomId(filePath) {
  const data = JSON.parse(open(filePath));
  const ids = data.ids;
  return ids[Math.floor(Math.random() * ids.length)];
}
