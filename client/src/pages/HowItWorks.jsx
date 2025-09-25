import { Atom, Edit, Share2 } from 'lucide-react'
import React from 'react'
import { motion } from 'framer-motion'

function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.section
        className="py-16 px-4 mx-auto max-w-screen-xl text-center lg:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        transition={{ duration: 0.6 }}
      >
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl">
          Build Your Resume <span className='text-blue-600'>With AI</span>
        </h1>
        <p className="mb-8 text-lg font-normal text-gray-600 lg:text-xl sm:px-16 xl:px-48">
          Effortlessly Craft a Standout Resume with Our AI-Powered Builder
        </p>
        <div className="flex flex-col mb-8 space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
          <motion.a
            href="/register"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center py-3 px-6 text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
            <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path>
            </svg>
          </motion.a>
          <motion.a
            href="https://github.com/AbhinavDhiman34/SmartC.V."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center py-3 px-6 text-base font-medium text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View on GitHub
          </motion.a>
        </div>
      </motion.section>

      {/* How it Works Section */}
      <section className="py-16 bg-white px-4 mx-auto max-w-screen-xl text-center">
        <motion.h2
          className="font-bold text-3xl text-gray-900 mb-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          How it Works
        </motion.h2>
        <motion.p
          className="text-gray-600 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
        >
          Create your resume in just 3 simple steps
        </motion.p>

        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {[{
            icon: Atom,
            title: "Generate Content",
            desc: "Use AI to generate professional resume content tailored to your experience and target role."
          }, {
            icon: Edit,
            title: "Customize & Edit",
            desc: "Edit and customize your resume with our intuitive editor to match your personal style."
          }, {
            icon: Share2,
            title: "Export & Share",
            desc: "Download your resume as PDF or share it directly with potential employers."
          }].map((step, index) => (
            <motion.div
              key={index}
              className="p-8 bg-gray-50 rounded-xl border border-gray-200"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.97 }}
            >
              <step.icon className='h-8 w-8 text-blue-600 mb-4' />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Open Source Section */}
      <motion.section
        className="py-16 bg-gray-50 px-4 mx-auto max-w-screen-xl text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-bold text-3xl text-gray-900 mb-4">Open Source & Community Driven</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          This project is part of GirlScript Summer of Code and welcomes contributions from developers worldwide. 
          Help us build the best AI-powered resume builder for everyone.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href="https://github.com/AbhinavDhiman34/SmartC.V."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center py-3 px-6 text-base font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contribute on GitHub
          </motion.a>
          <motion.a
            href="/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center py-3 px-6 text-base font-medium text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Documentation
          </motion.a>
        </div>
      </motion.section>
    </div>
  )
}

export default Home