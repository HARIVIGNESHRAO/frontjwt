import { NextResponse } from 'next/server';
import { tasks } from '@/lib/db';
import { verifyAuthToken } from '@/lib/auth';

// GET: Fetch context-aware lists
export async function GET(req) {
    const userContext = verifyAuthToken(req);
    if (!userContext) {
        return NextResponse.json({ message: 'Unauthorized access' }, { status: 401 });
    }

    if (userContext.role === 'admin') {
        return NextResponse.json(tasks, { status: 200 });
    }

    const userTasks = tasks.filter(t => t.userId === userContext.id);
    return NextResponse.json(userTasks, { status: 200 });
}

// POST: Add new entry
export async function POST(req) {
    const userContext = verifyAuthToken(req);
    if (!userContext) {
        return NextResponse.json({ message: 'Unauthorized access' }, { status: 401 });
    }

    try {
        const { title, description } = await req.json();
        if (!title) {
            return NextResponse.json({ message: 'Title is required' }, { status: 400 });
        }

        const newTask = {
            id: tasks.length + 1,
            title,
            description: description || '',
            userId: userContext.id,
            createdBy: userContext.email
        };

        tasks.push(newTask);
        return NextResponse.json(newTask, { status: 201 });
    } catch (err) {
        return NextResponse.json({ message: 'Error processing request' }, { status: 500 });
    }
}