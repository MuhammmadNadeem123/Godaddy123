import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import faqs from "../Api/faqs.json";

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-white">
            <h1 className="text-center md:text-5xl text-2xl max-w-5xl mx-auto md:font-bold font-semibold md:py-10 py-4">Millions of customers rely on our domains and web hosting to get their ideas online</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-center mb-8">
                    Frequently Asked Questions
                </h2>
            <div className="bg-white flex justify-center items-center max-w-3xl mx-auto px-4 py-10">
                
                <div className="space-y-8">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-gray-200 pb-4 cursor-pointer"
                            onClick={() => toggleFAQ(index)}
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-base md:text-2xl text-gray-900">
                                    {faq.question}
                                </h3>
                                {openIndex === index ? (<ChevronUp className="font-bold text-2xl" />) : (<ChevronDown className="font-bold text-2xl" />)}
                            </div>
                            <div
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <p className="text-gray-600 text-sm md:text-base">{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-4 md:pl-14 md:py-10 p-4">
                <h2 className="font-bold underline cursor-pointer">*, ***, **, ^ View product limitations and legal policies</h2>
                <p>Third-party logos and marks are registered trademarks of their respective owners. All rights reserved.</p>
            </div>
        </section>
    );
}
