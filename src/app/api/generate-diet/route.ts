import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { weight, height, age, goal, meals, gender } = body

    // Validate input data
    if (!weight || !height || !age || !goal || !meals || !gender) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Build the personalized prompt
    const prompt = `I am a ${gender === 'male' ? 'man' : 'woman'} weighing ${weight}kg, ${height}cm tall, and ${age} years old.
    My goal is to ${goal}.
    I want a diet with ${meals} meals per day.

    Please create a personalized diet for me with the following specifications:
    - ${meals} balanced meals
    - Include calories for each meal
    - Include total daily calories
    - Consider my goal to ${goal}
    - Provide varied and nutritious foods
    - Be specific with food quantities

    Return only the diet formatted clearly and organized.`

    // Call the Gemini API
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
    const result = await model.generateContent(prompt)
    const response = await result.response
    const diet = response.text()

    return NextResponse.json({ diet })
  } catch (error) {
    console.error('Error generating diet:', error)
    return NextResponse.json(
      { error: 'Internal server error. Please try again.' },
      { status: 500 }
    )
  }
}
