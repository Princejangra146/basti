import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Users, Globe, TrendingUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ImpactPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200 transition-colors duration-300">
              📊 Impact Report 2024
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-6 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Measuring Our Global Impact
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Discover how your support has transformed lives and communities across the globe. Every number represents
              a life changed, a dream fulfilled, and hope restored.
            </p>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Users,
                number: "52,847",
                label: "Lives Directly Impacted",
                color: "text-blue-600",
                bgColor: "bg-blue-50",
              },
              {
                icon: Globe,
                number: "28",
                label: "Countries Reached",
                color: "text-green-600",
                bgColor: "bg-green-50",
              },
              {
                icon: Heart,
                number: "156",
                label: "Active Projects",
                color: "text-red-600",
                bgColor: "bg-red-50",
              },
              {
                icon: TrendingUp,
                number: "$2.4M",
                label: "Funds Deployed",
                color: "text-purple-600",
                bgColor: "bg-purple-50",
              },
            ].map((metric, index) => (
              <Card
                key={index}
                className="text-center group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardContent className="p-8">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${metric.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <metric.icon className={`h-8 w-8 ${metric.color}`} />
                  </div>
                  <div className={`text-3xl font-bold ${metric.color} mb-2`}>{metric.number}</div>
                  <div className="text-gray-600 font-medium">{metric.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Categories */}
      <section className="py-24 bg-gray-50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">Impact by Category</h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              Our comprehensive approach addresses multiple aspects of community development.
            </p>
          </div>

          <Tabs defaultValue="education" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12 bg-white shadow-lg rounded-xl p-2">
              <TabsTrigger
                value="education"
                className="data-[state=active]:bg-blue-600 data-[state=active]:text-white transition-all duration-300"
              >
                Education
              </TabsTrigger>
              <TabsTrigger
                value="healthcare"
                className="data-[state=active]:bg-red-600 data-[state=active]:text-white transition-all duration-300"
              >
                Healthcare
              </TabsTrigger>
              <TabsTrigger
                value="water"
                className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white transition-all duration-300"
              >
                Clean Water
              </TabsTrigger>
              <TabsTrigger
                value="housing"
                className="data-[state=active]:bg-green-600 data-[state=active]:text-white transition-all duration-300"
              >
                Housing
              </TabsTrigger>
            </TabsList>

            <TabsContent value="education" className="animate-fade-in">
              <div className="grid gap-8 lg:grid-cols-2 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Education Initiatives</h3>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Schools Built</span>
                        <span className="text-blue-600 font-bold">47/50</span>
                      </div>
                      <Progress value={94} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Students Enrolled</span>
                        <span className="text-blue-600 font-bold">12,450</span>
                      </div>
                      <Progress value={87} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Teachers Trained</span>
                        <span className="text-blue-600 font-bold">890</span>
                      </div>
                      <Progress value={92} className="h-3" />
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                    <h4 className="font-semibold text-blue-800 mb-2">Success Story</h4>
                    <p className="text-blue-700 text-sm">
                      "Thanks to the new school in our village, my daughter can now pursue her dreams of becoming a
                      doctor." - Maria, Parent from Guatemala
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=400&width=500"
                    width={500}
                    height={400}
                    alt="Children in classroom"
                    className="rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="healthcare" className="animate-fade-in">
              <div className="grid gap-8 lg:grid-cols-2 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Healthcare Programs</h3>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Medical Clinics</span>
                        <span className="text-red-600 font-bold">23/25</span>
                      </div>
                      <Progress value={92} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Patients Treated</span>
                        <span className="text-red-600 font-bold">18,750</span>
                      </div>
                      <Progress value={95} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Vaccinations Given</span>
                        <span className="text-red-600 font-bold">35,200</span>
                      </div>
                      <Progress value={88} className="h-3" />
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-red-50 rounded-xl">
                    <h4 className="font-semibold text-red-800 mb-2">Impact Highlight</h4>
                    <p className="text-red-700 text-sm">
                      Our mobile health clinics have reduced infant mortality rates by 40% in remote areas of Kenya.
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=400&width=500"
                    width={500}
                    height={400}
                    alt="Healthcare clinic"
                    className="rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="water" className="animate-fade-in">
              <div className="grid gap-8 lg:grid-cols-2 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Clean Water Access</h3>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Wells Constructed</span>
                        <span className="text-cyan-600 font-bold">156/160</span>
                      </div>
                      <Progress value={97} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">People with Clean Water</span>
                        <span className="text-cyan-600 font-bold">28,900</span>
                      </div>
                      <Progress value={91} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Water Systems Maintained</span>
                        <span className="text-cyan-600 font-bold">134</span>
                      </div>
                      <Progress value={89} className="h-3" />
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-cyan-50 rounded-xl">
                    <h4 className="font-semibold text-cyan-800 mb-2">Community Impact</h4>
                    <p className="text-cyan-700 text-sm">
                      Clean water access has reduced waterborne diseases by 75% in our target communities.
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=400&width=500"
                    width={500}
                    height={400}
                    alt="Community water well"
                    className="rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="housing" className="animate-fade-in">
              <div className="grid gap-8 lg:grid-cols-2 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Housing Development</h3>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Homes Built</span>
                        <span className="text-green-600 font-bold">342/400</span>
                      </div>
                      <Progress value={85} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Families Housed</span>
                        <span className="text-green-600 font-bold">1,890</span>
                      </div>
                      <Progress value={78} className="h-3" />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Communities Developed</span>
                        <span className="text-green-600 font-bold">12</span>
                      </div>
                      <Progress value={92} className="h-3" />
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-green-50 rounded-xl">
                    <h4 className="font-semibold text-green-800 mb-2">Sustainable Building</h4>
                    <p className="text-green-700 text-sm">
                      All our housing projects use eco-friendly materials and renewable energy sources.
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=400&width=500"
                    width={500}
                    height={400}
                    alt="Sustainable housing community"
                    className="rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Geographic Impact */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-4">Global Reach</h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              Our impact spans across continents, bringing hope and change to communities worldwide.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                region: "Africa",
                countries: 12,
                projects: 68,
                beneficiaries: "23,450",
                image: "/placeholder.svg?height=300&width=400",
              },
              {
                region: "Asia",
                countries: 9,
                projects: 52,
                beneficiaries: "18,920",
                image: "/placeholder.svg?height=300&width=400",
              },
              {
                region: "Latin America",
                countries: 7,
                projects: 36,
                beneficiaries: "10,477",
                image: "/placeholder.svg?height=300&width=400",
              },
            ].map((region, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative">
                  <Image
                    src={region.image || "/placeholder.svg"}
                    width={400}
                    height={300}
                    alt={`${region.region} projects`}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{region.region}</h3>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">{region.countries}</div>
                      <div className="text-sm text-gray-600">Countries</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">{region.projects}</div>
                      <div className="text-sm text-gray-600">Projects</div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <div className="text-lg font-semibold text-purple-600">{region.beneficiaries}</div>
                    <div className="text-sm text-gray-600">People Impacted</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6">
              Be Part of Our Next Impact Report
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Your contribution can help us reach even more communities and create lasting change.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/volunteer">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-white text-blue-600 hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                >
                  Join Our Mission
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105 bg-transparent"
              >
                Download Full Report
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
