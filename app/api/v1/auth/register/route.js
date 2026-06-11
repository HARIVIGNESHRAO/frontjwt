import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { users } from '@/lib/db';

export async function POST(req) {
    try {
        const { email, password, role } = await req.json();
        if (!email || !password) {
            return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
        }

        const userExists = users.find(u => u.email === email);
        if (userExists) {
            return NextResponse.json({ message: 'User already exists' }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = {
            id: users.length + 1,
            email,
            password: hashedPassword,
            role: role || 'user'
        };

        users.push(newUser);
        return NextResponse.json({ message: 'User registered successfully!' }, { status: 201 });
    } catch (err) {
        return NextResponse.json({ message: 'Registration failed' }, { status: 500 });
    }
}