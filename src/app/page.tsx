'use client'

import { useState } from 'react'
import { User, Target, Scale, Calendar, Utensils, Sparkles, ArrowRight } from 'lucide-react'

interface FormData {
  weight: string
  height: string
  age: string
  goal: string
  meals: string
  gender: string
}

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    weight: '',
    height: '',
    age: '',
    goal: '',
    meals: '',
    gender: ''
  })
  const [diet, setDiet] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await fetch('/api/generate-diet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })
      
      const data = await response.json()
      setDiet(data.diet)
    } catch (error) {
      console.error('Error generating diet:', error)
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = formData.weight && formData.height && formData.age && formData.goal && formData.meals && formData.gender

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              DAIET
            </h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Your Personalized Diet with
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> AI</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Enter your data and goals to receive a personalized diet created especially for you
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Formulário */}
            <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 p-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <User className="w-6 h-6 text-purple-500" />
                Your Information
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Gênero */}
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-purple-500" />
                    Gender
                  </label>
                  <div className="flex gap-6">
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={formData.gender === 'male'}
                        onChange={handleInputChange}
                        className="text-purple-500 focus:ring-2 focus:ring-purple-500"
                      />
                      <span>Male</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={formData.gender === 'female'}
                        onChange={handleInputChange}
                        className="text-purple-500 focus:ring-2 focus:ring-purple-500"
                      />
                      <span>Female</span>
                    </label>
                  </div>
                </div>

                {/* Peso */}
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-purple-500" />
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/50"
                    placeholder="Ex: 70"
                    required
                  />
                </div>

                {/* Altura */}
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-purple-500" />
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/50"
                    placeholder="Ex: 175"
                    required
                  />
                </div>

                {/* Idade */}
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-purple-500" />
                    Age (years)
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/50"
                    placeholder="Ex: 25"
                    required
                  />
                </div>

                {/* Objetivo */}
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Target className="w-4 h-4 text-purple-500" />
                    Goal
                  </label>
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/50"
                    required
                  >
                    <option value="">Select your goal</option>
                    <option value="lose weight">Lose Weight</option>
                    <option value="gain weight">Gain Weight</option>
                    <option value="maintain weight">Maintain Weight</option>
                  </select>
                </div>

                {/* Refeições por dia */}
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-purple-500" />
                    Meals per day
                  </label>
                  <select
                    name="meals"
                    value={formData.meals}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/50"
                    required
                  >
                    <option value="">How many meals?</option>
                    <option value="3">3 meals</option>
                    <option value="4">4 meals</option>
                    <option value="5">5 meals</option>
                    <option value="6">6 meals</option>
                  </select>
                </div>

                {/* Botão Submit */}
                <button
                  type="submit"
                  disabled={!isFormValid || loading}
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 px-6 rounded-lg font-semibold text-lg transition-all duration-200 hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Generating your diet...
                    </>
                  ) : (
                    <>
                      Generate My Diet
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Resultado */}
            <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 p-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-blue-500" />
                Your Personalized Diet
              </h3>
              
              {diet ? (
                <div className="prose prose-sm max-w-none">
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border border-green-200">
                    <pre className="whitespace-pre-wrap text-gray-700 font-sans leading-relaxed">
                      {diet}
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
                    <Utensils className="w-12 h-12 text-purple-400" />
                  </div>
                  <p className="text-gray-500 text-lg">
                    Fill out the form to the left to generate your personalized diet
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-md border-t border-white/20 mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-gray-600">
            Made by Lucas Monte using Next.js, Tailwind CSS and Gemini AI integration
          </p>
        </div>
      </footer>
    </div>
  )
}