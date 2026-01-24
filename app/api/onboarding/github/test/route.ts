import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { apiKey } = await request.json()

    if (!apiKey) {
      return NextResponse.json({ success: false, error: 'API key is required' }, { status: 400 })
    }

    if (apiKey.startsWith('gh')) {
        // Mock success
        await new Promise((resolve) => setTimeout(resolve, 1000))
        return NextResponse.json({ success: true })
    }
    
    // Allow any key for testing if it's not obviously wrong, but let's enforce a length check or something
    if (apiKey.length < 10) {
         return NextResponse.json({ success: false, error: 'Invalid API key format' }, { status: 400 })
    }

    // Mock success
    await new Promise((resolve) => setTimeout(resolve, 1000))
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to validate API key' }, { status: 500 })
  }
}
