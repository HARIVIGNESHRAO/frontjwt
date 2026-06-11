import { NextResponse } from 'next/server';
import { tasks } from '@/lib/db';
import { verifyAuthToken } from '@/lib/auth';

// DELETE: Role-restricted mutation
export async function DELETE(req, { params }) {
    const userContext = verifyAuthToken(req);
    if (!userContext) {
        return NextResponse.json({ message: 'Unauthorized access' }, { status: 401 });
    }

    // Explicit Role-Based Access Control Rule
    if (userContext.role !== 'admin') {
        return NextResponse.json({ message: 'Forbidden: Admin clearance required.' }, { status: 403 });
    }

    const taskId = parseInt(params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return NextResponse.json({ message: 'Asset not found' }, { status: 404 });
    }

    tasks.splice(taskIndex, 1);
    return NextResponse.json({ message: 'Asset permanently deleted by Admin.' }, { status: 200 });
}