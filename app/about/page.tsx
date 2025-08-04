import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Heart, Award, BookOpen, Globe } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-orange-50">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-orange-50 via-cream-50 to-yellow-50">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <Badge className="mb-4 bg-orange-100 text-orange-800 hover:bg-orange-200 transition-colors duration-300">
              📖 Our Story
            </Badge>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 text-gray-900">
              About Basti Ki Pathshala Foundation
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Founded with a vision to make quality education accessible to every child, regardless of their
              socio-economic background. We believe education is the key to breaking the cycle of poverty.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 sm:gap-12 lg:grid-cols-2 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-6 text-gray-900">Our Journey</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Basti Ki Pathshala Foundation was established in 2008 with a simple yet powerful mission: to provide
                  quality education to children in underserved communities across India. What started as a small
                  initiative in the slums of Delhi has now grown into a nationwide movement.
                </p>
                <p>
                  Our founder, inspired by the sight of children playing in the streets instead of attending school,
                  decided to take action. Starting with just a few volunteers and basic teaching materials, we began
                  conducting classes under trees and in community centers.
                </p>
                <p>
                  Today, we operate 50+ learning centers across multiple states, have educated over 5,000 children, and
                  continue to expand our reach to touch more lives every day.
                </p>
              </div>
            </div>

            <div className="relative animate-fade-in-right">
              <Image
                src="/about.jpg"
                width={600}
                height={500}
                alt="Our journey timeline"
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-24 bg-orange-50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4 text-gray-900">Our Foundation</h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              Our mission, vision, and values guide everything we do.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Our Mission",
                description:
                  "To provide quality education and learning opportunities to underprivileged children, empowering them to break the cycle of poverty and build a better future.",
                color: "text-orange-500",
                bgColor: "bg-orange-100",
              },
              {
                icon: Globe,
                title: "Our Vision",
                description:
                  "A world where every child, regardless of their background, has access to quality education and the opportunity to reach their full potential.",
                color: "text-orange-500",
                bgColor: "bg-orange-100",
              },
              {
                icon: Heart,
                title: "Our Values",
                description:
                  "Compassion, integrity, excellence, and inclusivity. We believe in treating every child with dignity and providing them with the best possible education.",
                color: "text-orange-500",
                bgColor: "bg-orange-100",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-white"
              >
                <CardContent className="p-6 sm:p-8 text-center">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${item.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon className={`h-8 w-8 ${item.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

     
      {/* Achievements */}
      <section className="py-24 bg-orange-50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4 text-gray-900">Our Achievements</h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              Milestones that mark our journey of impact and growth.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BookOpen,
                number: "5000+",
                label: "Students Educated",
                description: "Children who have received quality education through our programs",
              },
              {
                icon: Users,
                number: "50+",
                label: "Learning Centers",
                description: "Active centers providing education across multiple states",
              },
              {
                icon: Award,
                number: "15+",
                label: "Years of Service",
                description: "Dedicated years of serving underprivileged communities",
              },
              {
                icon: Globe,
                number: "200+",
                label: "Volunteers",
                description: "Passionate individuals contributing to our mission",
              },
            ].map((achievement, index) => (
              <Card
                key={index}
                className="text-center group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-white"
              >
                <CardContent className="p-6 sm:p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <achievement.icon className="h-8 w-8 text-orange-500" />
                  </div>
                  <div className="text-3xl font-bold text-orange-600 mb-2">{achievement.number}</div>
                  <div className="text-lg font-semibold text-gray-900 mb-3">{achievement.label}</div>
                  <p className="text-gray-600 text-sm leading-relaxed">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-orange-600 text-white">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6">Join Our Mission</h2>
            <p className="text-xl mb-8 text-orange-100">
              Be part of our journey to transform lives through education. Every contribution, big or small, makes a
              difference.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/donate">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-orange-600 hover:bg-orange-50 transition-all duration-300 transform hover:scale-105"
                >
                  Support Our Cause
                </Button>
              </Link>
              <Link href="/volunteer">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-orange-600 transition-all duration-300 transform hover:scale-105 bg-transparent"
                >
                  Become a Volunteer
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
