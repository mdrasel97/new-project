import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card"; // adjust path if needed

export default function Welcome() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-gray-100 px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl w-full"
      >
        <Card className="backdrop-blur-md border shadow-xl rounded-2xl bg-white/80 dark:bg-gray-800/80">
          <CardContent className="p-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
              Welcome to University of South Asia
            </h1>

            <p className="text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              University of South Asia is the University for Generation
              Bangladesh who aspires for an inclusive Bangladesh. It’s the only
              private university that connects all the dots and lets your
              network that you build here take care of your career.
            </p>

            <p className="text-base md:text-lg leading-relaxed mt-4 text-gray-700 dark:text-gray-300">
              For its outstanding central location in Amin Bazar, Savar, Dhaka,
              the University attracts students and staff from various
              backgrounds through its reputation and commitment to innovation
              and excellence in all activities. The campus offers an idyllic
              environment for an academic institution.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
