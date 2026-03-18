// app/about/page.tsx or pages/about.tsx

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <section className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">About SignBridge</h1>

          <div className="prose dark:prose-invert max-w-none">

            {/* Introduction */}
            <p className="text-xl mb-6">
              SignBridge is an innovative platform designed to bridge the communication gap between hearing individuals and the deaf or hard-of-hearing community through the power of technology.
            </p>

            {/* Mission */}
            <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
            <p>
              Our mission is to promote accessibility and inclusivity by providing a simple, visual, and interactive way to communicate using sign language. We believe that technology can break down communication barriers and foster a more inclusive society.
            </p>

            {/* How It Works */}
            <h2 className="text-2xl font-semibold mt-8 mb-4">How It Works</h2>
            <p>
              SignBridge uses advanced natural language processing (NLP) and machine learning to translate spoken or written language into sign language. It breaks down sentences into individual words or phrases and displays corresponding animated sign gestures.
            </p>

            {/* Supported Languages */}
            <h2 className="text-2xl font-semibold mt-8 mb-4">Supported Sign Languages</h2>
            <p>Currently, SignBridge supports:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>American Sign Language (ASL)</li>
              <li>Indian Sign Language (ISL)</li>
            </ul>
            <p>
              We are actively expanding support for more sign languages and continuously improving translation accuracy.
            </p>

            {/* Technology Stack */}
            <h2 className="text-2xl font-semibold mt-8 mb-4">Technology</h2>
            <p>SignBridge is built using the following technologies:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Next.js for frontend and API integration</li>
              <li>TensorFlow for natural language processing</li>
              <li>Web Speech API for real-time voice input</li>
              <li>A comprehensive database of sign language gestures</li>
            </ul>

            {/* Use Cases */}
            <h2 className="text-2xl font-semibold mt-8 mb-4">Use Cases</h2>
            <p>SignBridge is suitable for diverse real-world scenarios:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Educational institutions for inclusive classroom communication</li>
              <li>Customer service centers to assist deaf or hard-of-hearing clients</li>
              <li>Healthcare settings to enhance communication between patients and providers</li>
              <li>Personal use for individuals learning or communicating in sign language</li>
            </ul>

            {/* Contact Info */}
            <h2 className="text-2xl font-semibold mt-8 mb-4">Contact Us</h2>
            <p>
              Have questions, suggestions, or feedback? We'd love to hear from you at{" "}
              <a href="mailto:danishwork29@gmail.com" className="text-primary hover:underline"><br />

                danishwork29@gmail.com
              </a>
              .
            </p>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
