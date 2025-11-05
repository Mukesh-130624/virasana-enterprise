export default function Services() {
    return (
        <div className="px-6 md:px-16 py-16 bg-gray-50 text-gray-800">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
                Our <span className="text-blue-900">Services</span>
            </h2>

            {/* --- FABRICATION SECTION --- */}
            <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
                {/* Image */}
                <img
                    src="https://5.imimg.com/data5/SELLER/Default/2024/8/445358599/LU/CA/NU/9363447/industrial-structural-fabrication-service.jpg"
                    alt="Fabrication Services"
                    className="w-full md:w-1/2 h-80 object-cover rounded-xl shadow-lg transform transition-transform duration-300 hover:scale-105"
                />

                {/* Content */}
                <div className="md:w-1/2 text-left space-y-4">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                        Fabrication Services
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                        Our capabilities include precision fabrication for critical process equipment and
                        industrial structures, executed under strict quality standards.
                    </p>

                    <ul className="list-disc pl-5 space-y-2 text-gray-700">
                        <li>
                            <strong>Pressure Vessels & Spheres:</strong> Fabrication for high-pressure storage and
                            processing applications.
                        </li>
                        <li>
                            <strong>Columns & Towers:</strong> Essential components for distillation and separation
                            processes.
                        </li>
                        <li>
                            <strong>Circular Platforms & Structural Steel:</strong> Fabrication of supporting
                            structures, including Jetty installations and Marine Loading Arms.
                        </li>
                        <li>
                            <strong>Heat Exchangers & Equipment:</strong> Manufacturing and supply for varied
                            process needs.
                        </li>
                        <li>
                            <strong>Specialist Expertise:</strong> Deep experience with Mounded Storage Vessels,
                            Cryogenic Ethylene Tanks, and Marine Loading Arms.
                        </li>
                    </ul>
                </div>
            </div>

            {/* --- INDUSTRIAL PAINTING SECTION --- */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-10">
                {/* Image */}
                <img
                    src="https://coatingsystems.com/wp-content/uploads/2023/06/Persons-Hand-Painting-an-Industrial-Part-1200x900.jpg"
                    alt="Industrial Painting"
                    className="w-full md:w-1/2 h-80 object-cover rounded-xl shadow-lg transform transition-transform duration-300 hover:scale-105"
                />

                {/* Content */}
                <div className="md:w-1/2 text-left space-y-4">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                        Industrial Painting & Protective Coatings
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                        Our specialized coating services enhance surface protection, extend equipment life,
                        and ensure compliance with safety and environmental standards.
                    </p>

                    <ul className="list-disc pl-5 space-y-2 text-gray-700">
                        <li>
                            <strong>Storage Tanks:</strong> Including Cryogenic and Refrigerated systems.
                        </li>
                        <li>
                            <strong>Pressure Vessels, Spheres, and Columns:</strong> Coatings for durability and
                            corrosion protection.
                        </li>
                        <li>
                            <strong>Piping Systems:</strong> Both Plant and Cross-Country pipelines.
                        </li>
                        <li>
                            <strong>Structural Steel & Platforms:</strong> Industrial-grade coatings for long-term
                            performance.
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

