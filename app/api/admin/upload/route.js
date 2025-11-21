// app/api/admin/upload/route.js
import { NextResponse } from 'next/server'
import { neon } from '@neondatabase/serverless'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

const sql = neon(process.env.DATABASE_URL)

export async function POST(request) {
  try {
    const formData = await request.formData()
    
    const title = formData.get('title')
    const artist = formData.get('artist')
    const category = formData.get('category')
    const audioFile = formData.get('audioFile')
    const coverImage = formData.get('coverImage')

    // Validate required fields
    if (!title || !artist || !category || !audioFile) {
      return NextResponse.json(
        { error: 'Title, artist, category, and audio file are required' },
        { status: 400 }
      )
    }

    // Create unique filenames
    const audioId = uuidv4()
    const audioExtension = audioFile.name.split('.').pop()
    const audioFileName = `${audioId}.${audioExtension}`
    
    let coverFileName = null
    if (coverImage) {
      const coverExtension = coverImage.name.split('.').pop()
      coverFileName = `${audioId}_cover.${coverExtension}`
    }

    // Create upload directories if they don't exist
    const uploadsDir = path.join(process.cwd(), 'public/uploads')
    const categoryDir = path.join(uploadsDir, category)
    const coversDir = path.join(uploadsDir, 'covers')

    await mkdir(uploadsDir, { recursive: true })
    await mkdir(categoryDir, { recursive: true })
    await mkdir(coversDir, { recursive: true })

    // Save audio file
    const audioBytes = await audioFile.arrayBuffer()
    const audioBuffer = Buffer.from(audioBytes)
    const audioPath = path.join(categoryDir, audioFileName)
    await writeFile(audioPath, audioBuffer)

    // Save cover image if provided
    let coverPath = null
    if (coverImage) {
      const coverBytes = await coverImage.arrayBuffer()
      const coverBuffer = Buffer.from(coverBytes)
      coverPath = path.join(coversDir, coverFileName)
      await writeFile(coverPath, coverBuffer)
    }

    // Get audio duration (you might want to use a library like node-ffprobe for this)
    // For now, we'll set it to null and update it later if needed
    const duration = null

    // Save to database
    const result = await sql`
      INSERT INTO tracks (
        title,
        artist,
        category,
        file_path,
        cover_image_path,
        duration,
        file_size,
        metadata,
        is_active
      )
      VALUES (
        ${title},
        ${artist},
        ${category},
        ${`/uploads/${category}/${audioFileName}`},
        ${coverFileName ? `/uploads/covers/${coverFileName}` : null},
        ${duration},
        ${audioBuffer.length},
        ${JSON.stringify({ original_name: audioFile.name })},
        true
      )
      RETURNING *
    `

    return NextResponse.json({
      success: true,
      message: 'Track uploaded successfully',
      track: result[0]
    }, { status: 201 })

  } catch (error) {
    console.error('Error uploading track:', error)
    return NextResponse.json(
      { error: 'Failed to upload track' },
      { status: 500 }
    )
  }
}

// Configure for file uploads
export const runtime = 'nodejs'
export const maxDuration = 30