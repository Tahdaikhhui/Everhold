// Calendar dates use the user's local day, not a UTC date conversion.
export interface Task {
    id: string;
    title: string;
    dueDate?: string;
    reviewDate?: string;
    lastReviewedAt?: string;
    completedAt?: string;
    blockedReason?: string;
    checklist?: { label: string; done: boolean }[];
}
export function calendarDay(now: Date = new Date()): string {
    return String(now.getFullYear()).padStart(4, '0') + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
}
export function validDay(value: unknown): value is string {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
        return false;
    const date = new Date(value + 'T00:00:00Z');
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
export function taskTiming(task: Task, now: Date = new Date()): 'completed' | 'overdue' | 'today' | 'upcoming' | 'unscheduled' {
    if (task.completedAt)
        return 'completed';
    if (!validDay(task.dueDate))
        return 'unscheduled';
    const today = calendarDay(now);
    return task.dueDate < today ? 'overdue' : task.dueDate === today ? 'today' : 'upcoming';
}
export function reviewDue(task: Task, now: Date = new Date()): boolean {
    if (task.completedAt || !validDay(task.reviewDate) || task.reviewDate > calendarDay(now))
        return false;
    const reviewed = new Date(task.lastReviewedAt || '');
    return !Number.isFinite(reviewed.getTime()) || calendarDay(reviewed) < task.reviewDate;
}
export function taskSummary(tasks: readonly Task[], now: Date = new Date()) {
    const completed = tasks.filter(task => !!task.completedAt).length;
    return {
        total: tasks.length,
        completed,
        open: tasks.length - completed,
        overdue: tasks.filter(task => taskTiming(task, now) === 'overdue').length,
        today: tasks.filter(task => taskTiming(task, now) === 'today').length,
        review: tasks.filter(task => reviewDue(task, now)).length,
        blocked: tasks.filter(task => !task.completedAt && !!task.blockedReason).length,
        percent: tasks.length ? Math.round(completed * 100 / tasks.length) : 0
    };
}
export function mergeChecklist(previous: readonly { label: string; done: boolean }[], labels: readonly string[]) {
    const unused = previous.map(item => ({ ...item }));
    return labels.map(label => {
        const index = unused.findIndex(item => item.label === label);
        const matched = index >= 0 ? unused.splice(index, 1)[0] : undefined;
        return { label, done: matched?.done === true };
    });
}
