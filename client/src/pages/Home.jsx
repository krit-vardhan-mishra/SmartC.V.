import { Atom, Edit, Share2 } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 20 
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const buttonVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2,
      ease: "easeInOut"
    }
  },
  tap: {
    scale: 0.95
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.9 
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  },
  hover: {
    y: -5,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeInOut"
    }
  }
};

function Home() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";
    if (isAuthenticated) {
      navigate("/resumedashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="py-16 px-4 mx-auto max-w-screen-xl text-center lg:py-24"
      >
        <motion.h1 
          variants={itemVariants}
          className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl"
        >
          Build Your Resume <motion.span 
            className='text-blue-600'
            animate={{ 
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              background: 'linear-gradient(45deg, #3b82f6, #60a5fa, #3b82f6)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            With AI
          </motion.span>
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="mb-8 text-lg font-normal text-gray-600 lg:text-xl sm:px-16 xl:px-48"
        >
          Effortlessly Craft a Standout Resume with Our AI-Powered Builder
        </motion.p>
        
        <motion.div 
          variants={containerVariants}
          className="flex flex-col mb-8 space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4"
        >
          <motion.button 
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={handleGetStarted}
            className="inline-flex justify-center items-center py-3 px-6 text-base font-medium text-white bg-blue-600 rounded-lg focus:ring-4 focus:ring-blue-300 transition-colors"
          >
            Get Started
            <motion.svg 
              className="ml-2 -mr-1 w-5 h-5"
              fill="currentColor" 
              viewBox="0 0 20 20"
              whileHover={{ x: 5 }}
              transition={{ duration: 0.2 }}
            >
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"></path>
            </motion.svg>
          </motion.button>
          
          <motion.a 
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            href="https://github.com/AbhinavDhiman34/SmartC.V." 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center py-3 px-6 text-base font-medium text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 transition-colors"
          >
            View on GitHub
          </motion.a>
        </motion.div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="py-16 bg-white px-4 mx-auto max-w-screen-xl text-center"
      >
        <motion.h2 
          variants={itemVariants}
          className="font-bold text-3xl text-gray-900 mb-2"
        >
          How it Works
        </motion.h2>
        
        <motion.p 
          variants={itemVariants}
          className="text-gray-600 mb-12"
        >
          Create your resume in just 3 simple steps
        </motion.p>

        <motion.div 
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {[
            {
              icon: Atom,
              title: "Generate Content",
              description: "Use AI to generate professional resume content tailored to your experience and target role."
            },
            {
              icon: Edit,
              title: "Customize & Edit",
              description: "Edit and customize your resume with our intuitive editor to match your personal style."
            },
            {
              icon: Share2,
              title: "Export & Share",
              description: "Download your resume as PDF or share it directly with potential employers."
            }
          ].map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover="hover"
              className="p-8 bg-gray-50 rounded-xl border border-gray-200 cursor-pointer"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <step.icon className='h-8 w-8 text-blue-600 mb-4 mx-auto'/>
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Open Source Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="py-16 bg-gray-50 px-4 mx-auto max-w-screen-xl text-center"
      >
        <motion.h2 
          variants={itemVariants}
          className="font-bold text-3xl text-gray-900 mb-4"
        >
          Open Source & Community Driven
        </motion.h2>
        
        <motion.p 
          variants={itemVariants}
          className="text-gray-600 mb-8 max-w-2xl mx-auto"
        >
          This project is part of GirlScript Summer of Code and welcomes contributions from developers worldwide. 
          Help us build the best AI-powered resume builder for everyone.
        </motion.p>
        
        <motion.div 
          variants={containerVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a 
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            href="https://github.com/AbhinavDhiman34/SmartC.V." 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex justify-center items-center py-3 px-6 text-base font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Contribute on GitHub
          </motion.a>
          
          <motion.a 
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            href="/docs" 
            className="inline-flex justify-center items-center py-3 px-6 text-base font-medium text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
          >
            View Documentation
          </motion.a>
        </motion.div>
      </motion.section>

      {/* Floating background elements */}
      <motion.div
        className="fixed top-20 left-10 w-4 h-4 bg-blue-300 rounded-full opacity-20"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="fixed bottom-40 right-20 w-6 h-6 bg-purple-300 rounded-full opacity-20"
        animate={{
          y: [0, 30, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
      
      <motion.div
        className="fixed top-1/2 left-1/4 w-3 h-3 bg-green-300 rounded-full opacity-20"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
    </div>
  )
}

export default Home;