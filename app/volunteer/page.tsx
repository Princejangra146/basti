"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Users, Clock, MapPin, Heart, BookOpen, GraduationCap, Send, CheckCircle, Calendar, User } from "lucide-react"

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    experience: "",
    skills: [],
    availability: "",
    motivation: "",
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter((s) => s !== skill) : [...prev.skills, skill],
    }))
  }

  return (
    <div className="min-h-screen bg-orange-50">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-orange-50 via-cream-50 to-yellow-50">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <Badge className="mb-4 bg-orange-100 text-orange-800 hover:bg-orange-200 transition-colors duration-300">
              🤝 Join Our Team
            </Badge>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 text-gray-900">
              Volunteer with Us
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              Make a meaningful impact while gaining valuable experience. Join our community of dedicated volunteers and
              help us transform lives through education.
            </p>
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-16 bg-white">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4 text-gray-900">
              Volunteer Opportunities
            </h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              Choose how you'd like to contribute to our educational mission.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Teaching Volunteer",
                duration: "3-6 months",
                location: "Learning Centers",
                description: "Teach children in our learning centers and help them with their studies.",
                color: "text-orange-500",
                bgColor: "bg-orange-50",
              },
              {
                icon: Users,
                title: "Community Outreach",
                duration: "Flexible",
                location: "Field Work",
                description: "Help us connect with communities and spread awareness about education.",
                color: "text-orange-500",
                bgColor: "bg-orange-50",
              },
              {
                icon: GraduationCap,
                title: "Skill Development",
                duration: "2-4 months",
                location: "Training Centers",
                description: "Conduct skill development workshops for older students and adults.",
                color: "text-orange-500",
                bgColor: "bg-orange-50",
              },
            ].map((opportunity, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardContent className="p-6 sm:p-8">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${opportunity.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <opportunity.icon className={`h-8 w-8 ${opportunity.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">{opportunity.title}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      {opportunity.duration}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      {opportunity.location}
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{opportunity.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-24 bg-orange-50">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4 text-gray-900">
                Volunteer Application
              </h2>
              <p className="text-gray-600 md:text-lg">Fill out the form below to join our volunteer community.</p>
            </div>

            <Card className="shadow-xl border-0">
              <CardHeader className="pb-8">
                <CardTitle className="flex items-center text-gray-900">
                  <User className="h-5 w-5 mr-2" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isSubmitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center animate-fade-in">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-green-800">Application submitted successfully! We'll be in touch soon.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information */}
                  <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        required
                        className="transition-all duration-300 focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                        required
                        className="transition-all duration-300 focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                        className="transition-all duration-300 focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="transition-all duration-300 focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      required
                      className="transition-all duration-300 focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  {/* Experience & Skills */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold flex items-center text-gray-900">
                      <Heart className="h-5 w-5 mr-2 text-orange-500" />
                      Experience & Skills
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="experience">Previous Volunteer/Teaching Experience</Label>
                      <Textarea
                        id="experience"
                        value={formData.experience}
                        onChange={(e) => handleInputChange("experience", e.target.value)}
                        placeholder="Tell us about your relevant experience..."
                        className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-orange-500"
                      />
                    </div>

                    <div className="space-y-4">
                      <Label>Skills & Interests (Select all that apply)</Label>
                      <div className="grid gap-2 sm:gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                          "Teaching & Tutoring",
                          "Arts & Crafts",
                          "Sports & Games",
                          "Computer Skills",
                          "Language Skills",
                          "Music & Dance",
                          "Event Organization",
                          "Photography",
                          "Social Media",
                          "Administrative Work",
                          "Counseling",
                          "First Aid",
                        ].map((skill) => (
                          <div key={skill} className="flex items-center space-x-2">
                            <Checkbox
                              id={skill}
                              checked={formData.skills.includes(skill)}
                              onCheckedChange={() => handleSkillToggle(skill)}
                              className="transition-all duration-300"
                            />
                            <Label htmlFor={skill} className="text-sm cursor-pointer">
                              {skill}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Availability & Motivation */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold flex items-center text-gray-900">
                      <Calendar className="h-5 w-5 mr-2 text-orange-500" />
                      Availability & Motivation
                    </h3>

                    <div className="space-y-2">
                      <Label htmlFor="availability">Availability *</Label>
                      <Select onValueChange={(value) => handleInputChange("availability", value)}>
                        <SelectTrigger className="transition-all duration-300 focus:ring-2 focus:ring-orange-500">
                          <SelectValue placeholder="Select your availability" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weekdays">Weekdays (Morning/Afternoon)</SelectItem>
                          <SelectItem value="weekends">Weekends Only</SelectItem>
                          <SelectItem value="evenings">Evenings (After 5 PM)</SelectItem>
                          <SelectItem value="flexible">Flexible Schedule</SelectItem>
                          <SelectItem value="specific">Specific Days (Will specify)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="motivation">Why do you want to volunteer with us? *</Label>
                      <Textarea
                        id="motivation"
                        value={formData.motivation}
                        onChange={(e) => handleInputChange("motivation", e.target.value)}
                        placeholder="Share your motivation and what you hope to achieve..."
                        className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-orange-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="p-6 bg-orange-50 rounded-xl">
                    <h4 className="font-semibold text-orange-800 mb-2">What We Provide</h4>
                    <ul className="text-orange-700 text-sm space-y-1">
                      <li>• Orientation and training program</li>
                      <li>• Certificate of volunteer service</li>
                      <li>• Letter of recommendation</li>
                      <li>• Transportation reimbursement</li>
                      <li>• Community of like-minded volunteers</li>
                    </ul>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full text-sm sm:text-base bg-orange-600 hover:bg-orange-700 transition-all duration-300 transform hover:scale-105 group"
                    disabled={isSubmitted}
                  >
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="mr-2 h-5 w-5" />
                        Application Submitted
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        Submit Application
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4 text-gray-900">What to Expect</h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              Your volunteer journey with us from application to impact.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Application Review",
                description: "We review your application within 3-5 business days.",
                color: "text-orange-600",
              },
              {
                step: "02",
                title: "Interview & Orientation",
                description: "Brief interview followed by comprehensive orientation program.",
                color: "text-orange-600",
              },
              {
                step: "03",
                title: "Training & Placement",
                description: "Skill-based training and placement at suitable learning center.",
                color: "text-orange-600",
              },
              {
                step: "04",
                title: "Start Volunteering",
                description: "Begin your volunteer journey and start making an impact.",
                color: "text-orange-600",
              },
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full border-2 border-current ${item.color} mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <span className="text-xl font-bold">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
