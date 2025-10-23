// import { useState } from 'react'
import { motion } from "framer-motion";
import './App.css'
import Homework from './Homework'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <div className={"w-full h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-100 p-4"}>
        <div className={"w-full flex flex-row items-start center gap-8 justify-center"}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.6 }}
                 className="bg-white border border-gray-200 rounded-lg overflow-hidden max-w-sm w-full">
                <div className="relative">
                    <img
                        src="https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQTaWuzxVWou2PLQ3IlGzcGz-a2zmETg7Q7nYtsd4A24BmaepG2UUvT-JvvS4X71bp_dg2zQO5p1SI-aUg"
                        alt="Premium Laptop"
                        className="w-full h-60 object-cover"
                    />
                    <div className="absolute top-3 right-3">
                          <span className="bg-cyan-700 text-white px-3 py-1 rounded-full text-sm font-medium">
                            One of the richest people in the world
                          </span>
                    </div>
                </div>

                <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Bill Gates
                    </h3>
                    <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                        Bill Gates is an American entrepreneur, software developer, and philanthropist best known as the co-founder of Microsoft Corporation. Born on October 28, 1955, in Seattle, Washington, he helped revolutionize personal computing with the creation of the Windows operating system. Gates served as Microsoft’s CEO until 2000, later focusing on global health and education through the Bill & Melinda Gates Foundation. He remains one of the world’s most influential figures in technology and philanthropy.
                    </p>

                    <h1 className={"text-lg"}>Resources</h1>

                    <ul className={"list-disc list-inside space-y-2 text-blue-700"}>
                        <li>https://en.wikipedia.org/wiki/Bill_Gates</li>
                        <li>https://www.gatesfoundation.org/</li>
                        <li>https://www.gatesnotes.com/</li>
                        <li>https://twitter.com/billgates</li>
                    </ul>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden max-w-sm w-full">
                <div className="relative">
                    <img
                        src="https://yt3.googleusercontent.com/Lkdq6f24FLF4U0AnMrGXQ-qOfhCdF-SMblNC5rOtVvBGRT4SkUDBt_Gb1Wg5sICw6SSHl51INUk=s900-c-k-c0x00ffffff-no-rj"
                        alt="Premium Laptop"
                        className="w-full h-60 object-cover"
                    />
                    {/*<div className="absolute top-3 right-3">*/}
                    {/*      <span className="bg-cyan-700 text-white px-3 py-1 rounded-full text-sm font-medium">*/}
                    {/*        One of the richest people in the world*/}
                    {/*      </span>*/}
                    {/*</div>*/}
                </div>

                <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Famous Quotes
                    </h3>
                    {/*<p className="text-gray-600 text-sm mb-6 leading-relaxed">*/}
                    {/*    Bill Gates is an American entrepreneur, software developer, and philanthropist best known as the co-founder of Microsoft Corporation. Born on October 28, 1955, in Seattle, Washington, he helped revolutionize personal computing with the creation of the Windows operating system. Gates served as Microsoft’s CEO until 2000, later focusing on global health and education through the Bill & Melinda Gates Foundation. He remains one of the world’s most influential figures in technology and philanthropy.*/}
                    {/*</p>*/}

                    {/*<h1 className={"text-lg"}>Resources</h1>*/}

                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                        <li>“Your most unhappy customers are your greatest source of learning.”</li>
                        <li>“Success is a lousy teacher. It seduces smart people into thinking they can't lose.”</li>
                        <li>“It's fine to celebrate success, but it is more important to heed the lessons of failure.”
                        </li>
                        <li>“We all need people who will give us feedback. That's how we improve.”</li>
                    </ul>

                </div>
            </motion.div>
        </div>

        <div className={"my-16"}>

        </div>

        <Homework />


    </div>
      // ● https://en.wikipedia.org/wiki/Bill_Gates
      //   ● https://www.gatesfoundation.org/
      //   ● https://www.gatesnotes.com/
      //   ● https://twitter.com/billgates
  );
}

export default App
