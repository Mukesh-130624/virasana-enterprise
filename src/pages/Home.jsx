import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import emailjs from "emailjs-com";
import { useRef } from "react";

function NextArrow({ onClick }) {
    return (
        <div
            onClick={onClick}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white text-[70px] cursor-pointer select-none z-20 hover:scale-110 transition"
        >
            &gt;
        </div>
    );
}

function PrevArrow({ onClick }) {
    return (
        <div
            onClick={onClick}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white text-[70px] cursor-pointer select-none z-20 hover:scale-110 transition"
        >
            &lt;
        </div>
    );
}

const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    arrows: true,
    speed: 700,
    autoplaySpeed: 2000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
};

export default function Home() {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                "service_3yy2c0a",
                "template_1e5iz7p",
                form.current,
                "k3jqh9gsJfdvEMwVk"
            )
            .then(() => {
                alert("✅ Quote submitted successfully! We'll contact you shortly.");
                form.current.reset();
            })
            .catch((error) => {
                console.error("Email send error:", error);
                alert("❌ Something went wrong. Please try again.");
            });
    };

    return (
        <div className="text-gray-800 leading-relaxed text-xl">
            {/* Hero Slider */}
            <Slider {...settings}>
                {[
                    "images/christian-harb-76yzygeNLT0-unsplash.jpg",
                    "images/jgc-indonesia-X93Zk3BnFP0-unsplash.jpg",
                    "https://lirp.cdn-website.com/5936f11b/dms3rep/multi/opt/AdobeStock_283496421-640w.jpeg",
                    "https://coatingsystems.com/wp-content/uploads/2023/06/Persons-Hand-Painting-an-Industrial-Part-1200x900.jpg"
                ].map((src, i) => (
                    <div
                        key={i}
                        className="relative w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden"
                    >
                        <img
                            src={src}
                            alt={`slide-${i}`}
                            className="absolute top-0 left-0 w-full h-full object-cover"
                        />
                    </div>
                ))}
            </Slider>


            {/* About */}
            <section className="px-6 md:px-16 py-16 bg-gray-50 text-center">
                <div className="max-w-4xl mx-auto space-y-6">
                    <h2 className="text-5xl font-bold text-gray-900 mb-6 hover:text-blue-800 transition">
                        About <span className="text-blue-900">Virasana Enterprise</span>
                    </h2>
                    <p>
                        <strong>Virasana Enterprise</strong> delivers world-class <strong>industrial painting</strong> and
                        <strong> fabrication solutions</strong> for the demanding <strong>Oil & Gas sector</strong>.
                    </p>
                    <p>
                        Founded by <strong>Mr. Rakesh Shriram Panday</strong> and <strong>Ms. Anita Yadav</strong>, we
                        combine deep technical expertise with decades of hands-on experience to deliver reliable, high-quality, and standards-compliant results.
                    </p>
                </div>
            </section>

            {/* Founders */}
            <section className="px-8 py-12 bg-gray-50">
                <h2 className="text-4xl font-bold text-center mb-10">Founders</h2>

                {/* Founder 1 */}
                <div className="flex flex-col md:flex-row items-center mb-12 gap-8">
                    <img
                        src="https://www.kamdhenulimited.com/team-img/satish.jpg"
                        alt="Mr. Rakesh Panday"
                        className="w-60 h-60 object-cover rounded-xl shadow-lg hover:scale-110 transition"
                    />
                    <div className="md:w-2/3 border border-gray-300 rounded-xl p-6 hover:shadow-lg transition">
                        <h3 className="text-3xl font-semibold mb-2">Mr. Rakesh Shriram Panday</h3>
                        <p>
                            Brings <strong>30 years</strong> of Oil & Gas experience across Project Management,
                            Procurement, and EPC projects like <strong>LPG Terminals</strong> and <strong>Cross Country Pipelines</strong>.
                        </p>
                    </div>
                </div>

                {/* Founder 2 */}
                <div className="flex flex-col md:flex-row-reverse items-center gap-8">
                    <img
                        src="https://www.kamdhenulimited.com/team-img/Pravin-Tripathi.jpg"
                        alt="Miss Anita Yadav"
                        className="w-60 h-60 object-cover rounded-xl shadow-lg hover:scale-110 transition"
                    />
                    <div className="md:w-2/3 border border-gray-300 rounded-xl p-6 hover:shadow-lg transition">
                        <h3 className="text-3xl font-semibold mb-2">Ms. Anita Yadav</h3>
                        <p>
                            <strong>NACE Level II</strong> certified in Painting Inspection, with professional experience
                            at <strong>Asian Paints</strong> and <strong>Berger Paints</strong>, bringing strong coating QA expertise.
                        </p>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-white py-16 px-6 md:px-16">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
                    <div className="md:w-1/2 space-y-6 border-l-4 border-blue-800 pl-6 hover:shadow-lg rounded-lg transition p-4">
                        <h2 className="text-5xl font-bold text-blue-900">Why Choose Virasana Enterprise</h2>
                        <p>
                            We go beyond painting — delivering protection, performance, and reliability. Our coatings
                            safeguard critical assets in harsh Oil & Gas environments.
                        </p>

                        <h3 className="text-3xl font-semibold text-blue-800">Importance of Paint</h3>
                        <p>
                            Oil & Gas equipment faces extreme moisture, chemicals, and heat. Protective coatings prevent
                            corrosion, extend asset life, and enhance safety.
                        </p>

                        <ul className="list-disc ml-6 space-y-1">
                            <li>🛡️ Protection against corrosion and surface wear</li>
                            <li>💰 Reduced maintenance and replacement costs</li>
                            <li>🏭 Enhanced operational efficiency</li>
                            <li>♻️ Compliance with environmental standards</li>
                            <li>🧱 Long-term structural integrity</li>
                        </ul>

                        <h3 className="text-3xl font-semibold text-blue-800 mt-6">Commitment to Quality</h3>
                        <p>
                            We follow ISO, ASTM, SSPC, and NACE standards — with NACE-qualified inspectors ensuring the
                            best coating performance through rigorous testing and inspection.
                        </p>
                    </div>

                    <div className="md:w-1/2">
                        <img
                            src="https://coatingsystems.com/wp-content/uploads/2023/06/Persons-Hand-Painting-an-Industrial-Part-1200x900.jpg"
                            alt="Industrial Coating Inspection"
                            className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Quote Section */}
            <section className="bg-gray-100 py-16 px-6">
                <h2 className="text-4xl font-bold text-center mb-8 text-gray-900">Get a Quote</h2>
                <form
                    ref={form}
                    onSubmit={sendEmail}
                    className="max-w-2xl mx-auto bg-white p-10 rounded-2xl shadow-md grid gap-6 text-xl"
                >
                    <div className="grid md:grid-cols-2 gap-4">
                        <input
                            name="name"
                            placeholder="Full Name"
                            className="p-4 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            required
                        />
                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            className="p-4 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            required
                        />
                    </div>
                    <input
                        name="phone"
                        placeholder="Phone Number"
                        className="p-4 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Project Details"
                        rows="5"
                        className="p-4 border border-gray-300 rounded-md w-full focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-blue-800 text-white py-4 rounded-md hover:bg-blue-900 transition font-semibold"
                    >
                        Submit Quote Request
                    </button>
                </form>
            </section>
        </div>
    );
}
