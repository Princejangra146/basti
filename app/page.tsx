import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, GraduationCap, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-orange-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-50 via-cream-50 to-yellow-50">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_300px] lg:gap-8 xl:grid-cols-[1fr_400px] xl:gap-12 2xl:grid-cols-[1fr_600px] items-center">
            <div className="flex flex-col justify-center space-y-8 animate-fade-in-up">
              <div className="space-y-4">
                <Badge className="w-fit bg-orange-100 text-orange-800 hover:bg-orange-200 transition-colors duration-300">
                  📚 Education for All
                </Badge>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none text-gray-900">
                  Empowering Communities Through Education
                </h1>
                <p className="max-w-[600px] text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
                  Basti Ki Pathshala Foundation is dedicated to providing quality education and learning opportunities
                  to underprivileged children and communities across India.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <Button
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg group"
                >
                  Support Education
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Link href="/volunteer">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50 transition-all duration-300 transform hover:scale-105 group bg-transparent"
                  >
                    Volunteer With Us
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 sm:pt-8 border-t border-orange-200">
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="text-xl sm:text-2xl font-bold text-orange-600">5000+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Students Educated</div>
                </div>
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="text-2xl font-bold text-orange-600">50+</div>
                  <div className="text-sm text-gray-600">Learning Centers</div>
                </div>
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="text-2xl font-bold text-orange-600">15+</div>
                  <div className="text-sm text-gray-600">Years of Service</div>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-in-right">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
              <Image
                src="/background.jpg"
                width={500}
                height={600}
                alt="Children learning in classroom"
                className="relative rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4 text-gray-900">
              Our Mission
            </h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              We believe every child deserves access to quality education, regardless of their socio-economic
              background.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Quality Education",
                description:
                  "Providing comprehensive learning programs that focus on both academic excellence and character development.",
                color: "text-orange-500",
              },
              {
                icon: Users,
                title: "Community Engagement",
                description:
                  "Working closely with local communities to understand their needs and create sustainable educational solutions.",
                color: "text-orange-500",
              },
              {
                icon: GraduationCap,
                title: "Skill Development",
                description:
                  "Offering vocational training and life skills programs to help students build successful futures.",
                color: "text-orange-500",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-orange-50/50"
              >
                <CardContent className="p-6 sm:p-8 text-center">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 mb-6 group-hover:scale-110 transition-transform duration-300 ${item.color}`}
                  >
                    <item.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Preview */}
      <section className="py-24 bg-orange-50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-6 text-gray-900">Our Impact</h2>
              <p className="text-gray-600 md:text-lg mb-8 leading-relaxed">
                Through our dedicated efforts, we have transformed the lives of thousands of children and families
                across various communities, providing them with the tools they need for a brighter future.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "50+ learning centers established",
                  "5000+ children educated annually",
                  "200+ teachers trained and employed",
                  "15+ years of continuous service",
                ].map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3 group">
                    <CheckCircle className="h-5 w-5 text-orange-500 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>

              <Link href="/impact">
                <Button className="bg-orange-600 hover:bg-orange-700 transition-all duration-300 transform hover:scale-105 group">
                  View Our Impact
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>

            <div className="relative animate-fade-in-right">
              <Image
                src="/mission.jpg"
                width={600}
                height={500}
                alt="Students learning in classroom"
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-orange-600 text-white">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in-up">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6">
              Join Our Mission
            </h2>
            <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-orange-100">
              Help us continue our work in providing quality education to underprivileged children. Every contribution
              makes a difference.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/donate">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-orange-600 hover:bg-orange-50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  Donate Now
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
