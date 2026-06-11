// lib/db.js
if (!global.users) {
    global.users = [];
}
if (!global.tasks) {
    global.tasks = [];
}

export const users = global.users;
export const tasks = global.tasks;