import { NextRequest, NextResponse } from 'next/server';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite'

// Função para abrir o banco de dados
async function openDb() {
   return open({
      filename: './todos.db',
      driver: sqlite3.Database,
   });
}

// Função para adicionar um todo
export async function POST(req: NextRequest) {
   const { title } = await req.json();

   if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
   }

   const db = await openDb();
   await db.run(
      'CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, done INTEGER NOT NULL CHECK (done IN (0, 1)))'
   );
   const result = await db.run('INSERT INTO todos (title) VALUES (?)', title);

   return NextResponse.json({ id: result.lastID, title });
}

export async function GET() {
   const db = await openDb();
   await db.run(
      'CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, done INTEGER NOT NULL CHECK (done IN (0, 1)))'
   );
   const todos = await db.all('SELECT id, text AS title, done FROM todos');
   return NextResponse.json(todos);
}

export async function PUT(req: NextRequest) {
   const { id, title, done } = await req.json();

   if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
   }

   const db = await openDb();
   await db.run(
      'CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, done INTEGER NOT NULL CHECK (done IN (0, 1)))'
   );

   const fields: string[] = [];
   const values: any[] = [];

   if (title !== undefined) {
      fields.push('text = ?');
      values.push(title);
   }
   if (done !== undefined) {
      fields.push('done = ?');
      values.push(done ? 1 : 0);
   }

   if (fields.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
   }

   values.push(id);

   const result = await db.run(
      `UPDATE todos SET ${fields.join(', ')} WHERE id = ?`,
      ...values
   );

   if (result.changes === 0) {
      return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
   }

   return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
   const { id } = await req.json();

   if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
   }

   const db = await openDb();
   await db.run(
      'CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, done INTEGER NOT NULL CHECK (done IN (0, 1)))'
   );
   const result = await db.run('DELETE FROM todos WHERE id = ?', id);

   if (result.changes === 0) {
      return NextResponse.json({ error: 'Todo not found' }, { status: 404 });
   }

   return NextResponse.json({ success: true });
}