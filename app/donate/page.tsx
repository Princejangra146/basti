import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, CreditCard, Banknote, Smartphone, Shield, CheckCircle } from "lucide-react"
import Image from "next/image"

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-orange-50">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-orange-50 via-cream-50 to-yellow-50">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <Badge className="mb-4 bg-orange-100 text-orange-800 hover:bg-orange-200 transition-colors duration-300">
              💝 Make a Difference
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-6 text-gray-900">
              Support Education for All
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Your donation helps us provide quality education to underprivileged children. Every contribution, no
              matter the size, creates a lasting impact on a child's future.
            </p>
          </div>
        </div>
      </section>

      {/* Donation Impact */}
      <section className="py-16 bg-white">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4 text-gray-900">Your Impact</h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              See how your donation directly transforms lives and communities.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                amount: "₹500",
                impact: "Provides school supplies for 1 child for a month",
                icon: "📚",
                color: "bg-orange-100 text-orange-800",
              },
              {
                amount: "₹2,000",
                impact: "Sponsors education for 1 child for 3 months",
                icon: "🎓",
                color: "bg-orange-100 text-orange-800",
              },
              {
                amount: "₹10,000",
                impact: "Supports a learning center for 1 month",
                icon: "🏫",
                color: "bg-orange-100 text-orange-800",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg text-center"
              >
                <CardContent className="p-6 sm:p-8 text-center">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <div className="text-2xl font-bold text-orange-600 mb-3">{item.amount}</div>
                  <p className="text-gray-600 leading-relaxed">{item.impact}</p>
                  <Button className="mt-6 w-full bg-orange-600 hover:bg-orange-700 transition-all duration-300 transform hover:scale-105">
                    Donate {item.amount}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Methods */}
      <section className="py-24 bg-orange-50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4 text-gray-900">Ways to Donate</h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              Choose the most convenient way for you to contribute to our cause.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: CreditCard,
                title: "Online Payment",
                description: "Secure online donations via credit/debit cards",
                features: ["Instant receipt", "Tax exemption", "Secure payment"],
              },
              {
                icon: Banknote,
                title: "Bank Transfer",
                description: "Direct bank transfer to our verified account",
                features: ["NEFT/RTGS", "Account details", "Manual receipt"],
              },
              {
                icon: Smartphone,
                title: "UPI Payment",
                description: "Quick payments via UPI apps like GPay, PhonePe",
                features: ["Instant transfer", "QR code scan", "Mobile friendly"],
              },
              {
                icon: Heart,
                title: "Monthly Giving",
                description: "Set up recurring donations for sustained impact",
                features: ["Auto-debit", "Flexible amount", "Cancel anytime"],
              },
            ].map((method, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardHeader className="text-center pb-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <method.icon className="h-8 w-8 text-orange-500" />
                  </div>
                  <CardTitle className="text-lg text-gray-900">{method.title}</CardTitle>
                  <p className="text-gray-600 text-sm">{method.description}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-6">
                    {method.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-orange-600 hover:bg-orange-700 transition-all duration-300">
                    Choose This Method
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tax Benefits */}
      <section className="py-16 bg-white">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4 text-gray-900">Tax Benefits</h2>
              <p className="text-gray-600 md:text-xl">
                Your donations are eligible for tax exemption under Section 80G of the Income Tax Act.
              </p>
            </div>

            <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 items-center">
              <div>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100">
                      <Shield className="h-4 w-4 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">80G Tax Exemption</h3>
                      <p className="text-gray-600 text-sm">
                        Get 50% tax deduction on your donations under Section 80G of the Income Tax Act.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100">
                      <CheckCircle className="h-4 w-4 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Instant Receipt</h3>
                      <p className="text-gray-600 text-sm">
                        Receive your 80G receipt immediately via email for tax filing purposes.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100">
                      <CreditCard className="h-4 w-4 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Secure Transactions</h3>
                      <p className="text-gray-600 text-sm">
                        All donations are processed through secure, encrypted payment gateways.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <Image
                  src="/donate.jpg"
                  width={500}
                  height={400}
                  alt="Tax benefits illustration"
                  className="rounded-2xl shadow-xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="mt-12 p-8 bg-orange-50 rounded-xl text-center">
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Ready to Make a Difference?</h3>
              <p className="text-gray-600 mb-6">
                Join thousands of donors who are helping us transform lives through education.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 transition-all duration-300 transform hover:scale-105"
                >
                  Donate Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="hover:bg-orange-50 hover:border-orange-600 hover:text-orange-600 transition-all duration-300 bg-transparent"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="py-24 bg-orange-50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl mb-4 text-gray-900">
              Our Commitment to Transparency
            </h2>
            <p className="max-w-[700px] mx-auto text-gray-600 md:text-xl">
              We believe in complete transparency about how your donations are utilized.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                percentage: "85%",
                category: "Program Expenses",
                description: "Directly spent on education programs and student support",
                color: "text-green-600",
              },
              {
                percentage: "10%",
                category: "Administrative Costs",
                description: "Office operations, staff salaries, and infrastructure",
                color: "text-blue-600",
              },
              {
                percentage: "5%",
                category: "Fundraising",
                description: "Marketing and fundraising activities to expand our reach",
                color: "text-orange-600",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="text-center group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-0 shadow-lg bg-white"
              >
                <CardContent className="p-6 sm:p-8 text-center">
                  <div className={`text-4xl font-bold ${item.color} mb-3`}>{item.percentage}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.category}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button
              variant="outline"
              className="hover:bg-orange-50 hover:border-orange-600 hover:text-orange-600 transition-all duration-300 bg-transparent"
            >
              View Annual Report
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
