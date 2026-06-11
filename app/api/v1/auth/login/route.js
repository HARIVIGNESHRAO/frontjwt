import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { users } from '@/lib/db';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_crypto_key_123';

export async function POST(req) {
    try {
        const { email, password } = await req.json();
        const user = users.find(u => u.email === email);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return NextResponse.json({ message: 'Invalid email or password' }, { status: 400 });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        return NextResponse.json({ token, role: user.role, email: user.email }, { status: 200 });
    } catch (err) {
        return NextResponse.json({ message: 'Login failed' }, { status: 500 });
    }
}