// app/api/tracks/route.js
import { NextResponse } from 'next/server'
import { neon } from '@neondatabase/serverless'

const sql = neon(process.env.DATABASE_URL)

export async function GET() {
  try {
    const tracks = await sql`
      SELECT 
        id,
        title,
        artist,
        category,
        file_path,
        cover_image_path,
        duration,
        waveform_data,
        metadata,
        play_count,
        download_count,
        is_active,
        created_at
      FROM tracks 
      WHERE is_active = true 
      ORDER BY created_at DESC
    `

    return NextResponse.json(tracks)
  } catch (error) {
    console.error('Error fetching tracks:', error)
    return NextResponse.json(
      { error: 'Failed to fetch tracks' },
      { status: 500 }
    )
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const { title, artist, category, file_path, cover_image_path, duration, metadata } = body

    const result = await sql`
      INSERT INTO tracks (
        title, 
        artist, 
        category, 
        file_path, 
        cover_image_path, 
        duration, 
        metadata
      )
      VALUES (
        ${title}, 
        ${artist}, 
        ${category}, 
        ${file_path}, 
        ${cover_image_path}, 
        ${duration}, 
        ${JSON.stringify(metadata)}
      )
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error('Error creating track:', error)
    return NextResponse.json(
      { error: 'Failed to create track' },
      { status: 500 }
    )
  }
}