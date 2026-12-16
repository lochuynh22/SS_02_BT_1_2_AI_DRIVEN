const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(file)) return { nextId: 1, tasks: [] };
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!Array.isArray(data?.tasks) || !Number.isSafeInteger(data.nextId) || data.nextId < 1) {
    throw new Error('Cấu trúc todos.json không hợp lệ.');
  }
  return data;
}

function save(data) {
  const temp = file + '.' + process.pid + '.tmp';
  fs.writeFileSync(temp, JSON.stringify(data, null, 2) + '\n', 'utf8');
  fs.renameSync(temp, file);
}

function taskName(value) {
  if (!value?.trim()) throw new Error('Tên việc không được rỗng.');
  if (/[\r\n]/.test(value)) throw new Error('Tên việc phải nằm trên một dòng.');
  return value.trim();
}

function findTask(tasks, value) {
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) {
    throw new Error('Số việc phải là số nguyên dương.');
  }
  const task = tasks.find(t => t.id === Number(value));
  if (!task) throw new Error(`Không có việc #${value}.`);
  return task;
}

function parseDue(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error('Hạn phải có dạng YYYY-MM-DD.');
  }
  // Đối chiếu ngày UTC để phát hiện ngày bị tự chuyển sang tháng sau.
  const date = new Date(value + 'T00:00:00Z');
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error('Ngày không tồn tại.');
  }
  return value;
}

function format(task) {
  const due = task.due ? ` (hạn ${task.due})` : '';
  return `#${task.id} [${task.done ? 'x' : ' '}] ${task.name}${due}`;
}

function run(command, ...args) {
  const data = load();
  const { tasks } = data;

  switch (command) {
    case 'list':
      if (args.length) throw new Error('Lệnh list không cần tham số.');
      return tasks.map(format).join('\n') || 'Chưa có việc nào.';
    case 'add': {
      if (args.length !== 1 && !(args.length === 3 && args[1] === '--due')) {
        throw new Error('Cách dùng: add "<tên việc>" [--due YYYY-MM-DD]');
      }
      const name = taskName(args[0]);
      const due = args.length === 3 ? parseDue(args[2]) : null;
      const id = data.nextId++;
      tasks.push({ id, name, done: false, due });
      save(data);
      return `Đã thêm #${id}: ${name}`;
    }
    case 'done': {
      if (args.length !== 1) throw new Error('Cách dùng: done <số>');
      const task = findTask(tasks, args[0]);
      task.done = true;
      save(data);
      return `Đã xong #${task.id}: ${task.name}`;
    }
    case 'rename': {
      if (args.length !== 2) throw new Error('Cách dùng: rename <số> "<tên mới>"');
      const task = findTask(tasks, args[0]);
      task.name = taskName(args[1]);
      save(data);
      return `Đã đổi tên #${task.id}: ${task.name}`;
    }
    case 'delete': {
      if (args.length !== 1) throw new Error('Cách dùng: delete <số>');
      const task = findTask(tasks, args[0]);
      data.tasks = tasks.filter(t => t.id !== task.id);
      save(data);
      return `Đã xóa #${task.id}: ${task.name}`;
    }
    default:
      throw new Error('Cách dùng: node todo.js add | list | done | rename | delete');
  }
}

try {
  console.log(run(...process.argv.slice(2)));
} catch (error) {
  console.error(error instanceof SyntaxError ? 'Không đọc được JSON trong todos.json.' : error.message);
  process.exitCode = 1;
}
