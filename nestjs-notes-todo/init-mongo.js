db = db.getSiblingDB('notesdb');  // Ім'я бази з туториалу

db.createUser({
  user: 'notesuser',
  pwd: 'notespass',
  roles: [{ role: 'readWrite', db: 'notesdb' }]
});
