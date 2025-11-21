// app/api/download/[id]/route.js
import { NextResponse } from 'next/server'
import { neon } from '@neondatabase/serverless'
import fs from 'fs'
import path from 'path'

const sql = neon(process.env.DATABASE_URL)

export async function GET(request, { params }) {
  try {
    const { id } = params

    // Get track info from database
    const tracks = await sql`
      SELECT file_path, title, artist 
      FROM tracks 
      WHERE id = ${id} AND is_active = true
    `

    if (tracks.length === 0) {
      return NextResponse.json(
        { error: 'Track not found' },
        { status: 404 }
      )
    }

    const track = tracks[0]
    const filePath = path.join(process.cwd(), 'public', track.file_path)

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: 'File not found' },
        { status: 404 }
      )
    }

    // Increment download count
    await sql`
      UPDATE tracks 
      SET download_count = download_count + 1 
      WHERE id = ${id}
    `

    // Read file and return as blob
    const fileBuffer = fs.readFileSync(filePath)
    const fileName = `${track.artist} - ${track.title}.mp3`

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Content-Length': fileBuffer.length.toString(),
      },
    })
  } catch (error) {
    console.error('Error downloading track:', error)
    return NextResponse.json(
      { error: 'Failed to download track' },
      { status: 500 }
    )
  }
}