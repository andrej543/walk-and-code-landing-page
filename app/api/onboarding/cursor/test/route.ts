import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { apiKey } = await request.json()

    if (!apiKey) {
      return NextResponse.json({ success: false, error: 'API key is required' }, { status: 400 })
    }

    // Mock success
    await new Promise((resolve) => setTimeout(resolve, 1000))
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to validate API key' }, { status: 500 })
  }
}
