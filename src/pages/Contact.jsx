import { useRef } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                "service_3yy2c0a",     // 🔹 Replace with your EmailJS service ID
                "template_1e5iz7p",    // 🔹 Replace with your EmailJS template ID
                form.current,
                "k3jqh9gsJfdvEMwVk"   // 🔹 Replace with your EmailJS public key
            )
            .then(
                () => {
                    alert("Message sent successfully!");
                    e.target.reset();
                },
                () => {
                    alert("Something went wrong. Please try again.");
                }
            );
    };

    return (
        <div className="max-w-4xl mx-auto p-8">
            {/* Page Heading */}
            <h1 className="text-4xl font-bold text-center mb-8">
                Contact <span className="text-blue-900">Us</span>
            </h1>

            {/* Contact Info */}
            <div className="grid md:grid-cols-3 gap-8 text-center mb-12">
                <div>
                    <h3 className="text-xl font-semibold mb-2">Phone</h3>
                    <p className="text-gray-700">+91 9702229787</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2">Email</h3>
                    <p className="text-gray-700">info@virasanaenterprise.com</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2">Address</h3>
                    <p className="text-gray-700">
                        T3-007, New Heaven Compact CHS Ltd, Village Panchali, Boisar East,
                        Tal & Dist. Palghar - 401501, Maharashtra, India
                    </p>
                </div>
            </div>

            {/* Contact Form */}
            <form ref={form} onSubmit={sendEmail} className="bg-gray-50 p-8 rounded-xl shadow-md grid gap-6">
                <div className="grid md:grid-cols-2 gap-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        className="p-3 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-600 focus:outline-none"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="p-3 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-600 focus:outline-none"
                        required
                    />
                </div>

                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    className="p-3 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />

                <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="5"
                    className="p-3 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-600 focus:outline-none resize-none"
                    required
                />

                <button
                    type="submit"
                    className="bg-blue-800 text-white py-3 rounded-md hover:bg-blue-900 transition font-semibold"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
}
