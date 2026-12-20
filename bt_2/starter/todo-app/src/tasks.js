const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  if (trimmedTitle === '') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if ([...trimmedTitle].length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }

  if (due !== null) {
    const hasFormat = typeof due === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(due);
    const date = hasFormat ? new Date(due) : null;
    // So sánh lại vì Date có thể chuyển ngày dư sang tháng sau.
    const valid = date && date.getUTCFullYear() > 0 && date.toISOString().slice(0, 10) === due;
    if (!valid) {
      throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
    }
  }

  let maxId = 0;
  for (const task of list) {
    maxId = Math.max(maxId, Number(task.id.slice(1)));
  }
  const task = { id: 'T' + (maxId + 1), title: trimmedTitle, due, done: false };
  return [...list, task];
}
module.exports = { tasks, markDone, addTask };
