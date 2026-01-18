import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        {/* Section 1: Hero Section */}
        <section className="bg-linear-to-r from-green-600 to-green-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Welcome to Tree Paradise
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-green-100">
                🌳 Trees & 🪴 Plants - Nurture Nature, Grow Green
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/items"
                  className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Browse Trees & Plants
                </Link>
                <Link
                  href="/login"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: About Us */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">About Tree Paradise</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Tree Paradise is your ultimate destination for trees and plants. We believe in 
                nurturing the environment through quality trees, plants, and gardening supplies.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 mb-6">
                  To create a greener future by providing high-quality trees and plants for 
                  homes, gardens, and communities. Every tree you plant contributes to a 
                  healthier planet and a sustainable future.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>✅ Premium quality trees and plants</li>
                  <li>✅ Expert care instructions and support</li>
                  <li>✅ Supporting local nurseries and growers</li>
                  <li>✅ Promoting environmental conservation</li>
                </ul>
              </div>
              <div className="text-center">
                <div className="text-6xl mb-4">🌱</div>
                <p className="text-gray-600 italic">
                  "A society grows great when old men plant trees whose shade they know they shall never sit in."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Featured Categories */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Categories</h2>
              <p className="text-lg text-gray-600">
                Explore our diverse collection of trees, plants, and gardening supplies
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🌳</div>
                <h3 className="text-xl font-semibold mb-2">Trees</h3>
                <p className="text-gray-600">Fruit trees, Shade trees, Ornamental trees</p>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🪴</div>
                <h3 className="text-xl font-semibold mb-2">Plants</h3>
                <p className="text-gray-600">Indoor plants, Flowering plants, Herbs</p>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="text-xl font-semibold mb-2">Gardening</h3>
                <p className="text-gray-600">Tools, Seeds, Fertilizers, Accessories</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Why Choose Us */}
        <section className="py-16 bg-green-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Tree Paradise?</h2>
              <p className="text-lg text-gray-600">
                We're more than just a nursery - we're your partners in creating a greener world
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Quality Assured</h3>
                <p className="text-gray-600">
                  Every tree and plant is carefully selected for quality and health
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🚚</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                <p className="text-gray-600">
                  Quick and safe delivery to your doorstep with proper packaging
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💚</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Eco-Friendly</h3>
                <p className="text-gray-600">
                  Supporting sustainable practices and environmental conservation
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Popular Items Preview */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Items</h2>
              <p className="text-lg text-gray-600">
                Discover what our customers love most
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 bg-linear-to-br from-green-100 to-green-200 flex items-center justify-center">
                  <span className="text-4xl">🥭</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">Mango Tree Collection</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Premium mango tree saplings including Himsagar, Langra, and more varieties
                  </p>
                  <div className="text-green-600 font-semibold">From ৳450</div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 bg-linear-to-br from-green-100 to-green-200 flex items-center justify-center">
                  <span className="text-4xl">🌿</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">Medicinal Plants</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Neem, Tulsi, Aloe Vera and other medicinal plants for natural healing
                  </p>
                  <div className="text-green-600 font-semibold">From ৳120</div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 bg-linear-to-br from-purple-100 to-purple-200 flex items-center justify-center">
                  <span className="text-4xl">🌸</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">Flowering Plants</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Beautiful roses, jasmine and other flowering plants for your garden
                  </p>
                  <div className="text-green-600 font-semibold">From ৳180</div>
                </div>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link
                href="/items"
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                View All Items
              </Link>
            </div>
          </div>
        </section>

        {/* Section 6: Customer Testimonials */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
              <p className="text-lg text-gray-600">
                Real experiences from our valued customers
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
                </div>
                <p className="text-gray-600 mb-4">
                  "Amazing collection of fruit trees! The mango sapling I bought is growing beautifully. 
                  Great quality plants and excellent customer service."
                </p>
                <div className="font-semibold text-gray-900">- Rashida Begum</div>
                <div className="text-sm text-gray-500">Gardening Enthusiast, Dhaka</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
                </div>
                <p className="text-gray-600 mb-4">
                  "The mango tree I bought is growing beautifully in my garden. Great quality plants 
                  and excellent customer service. Highly recommended!"
                </p>
                <div className="font-semibold text-gray-900">- Karim Ahmed</div>
                <div className="text-sm text-gray-500">Gardening Enthusiast, Chittagong</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
                </div>
                <p className="text-gray-600 mb-4">
                  "Love the variety of indoor plants! My money plant and aloe vera from Tree Paradise 
                  have transformed my home into a green oasis. Highly recommended!"
                </p>
                <div className="font-semibold text-gray-900">- Fatima Khan</div>
                <div className="text-sm text-gray-500">Interior Designer, Sylhet</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Call to Action */}
        <section className="py-16 bg-green-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl mb-8 text-green-100">
              Join thousands of satisfied customers who trust Boi Poka for their books and plants
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/items"
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Shopping Now
              </Link>
              <Link
                href="/login"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors"
              >
                Create Account
              </Link>
            </div>
            <div className="mt-8 text-green-100">
              <p>📞 Need help? Call us at +880-1234-567890</p>
              <p>📧 Email: support@boipoka.com</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
