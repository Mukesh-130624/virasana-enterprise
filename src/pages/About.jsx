export default function About() {
    return (
        <div className="px-6 md:px-16 py-16 bg-gray-50 text-gray-800">


            {/* Intro Section */}
            <div className="mt-12 bg-white p-8 rounded-3xl shadow-lg border border-gray-300 hover:shadow-2xl transition duration-300 ease-in-out">
                {/* Title */}
                <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-gray-900">
                    About <span className="text-blue-900">Us</span>
                </h2>
                <p className="mt-2 text-lg md:text-xl leading-relaxed">
                    We are a team of professional engineers engaged in the manufacturing and fabrication
                    of <strong>pressure vessels, structural platforms,</strong> and other general fabrication works.
                    Our expertise spans across design, engineering, and execution — ensuring that every project
                    meets the highest standards of <strong>safety, quality, and precision.</strong>
                    We are fully aware of industry standards and requirements, and our approach emphasizes
                    <strong> safety, efficiency, and reliability</strong> at every stage of execution.
                    We are committed to delivering <strong>high-quality, timely services</strong> that ensure complete
                    customer satisfaction across all our projects.
                </p>
            </div>

            {/* 🧑‍🤝‍🧑 Our Team Section */}
            <div className="mt-12 bg-white p-8 rounded-3xl shadow-lg border border-gray-300 hover:shadow-2xl transition duration-300 ease-in-out">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
                    Our Team
                </h3>

                <div className="space-y-10">
                    {/* Rakesh Panday */}
                    <div className="border-l-4 border-blue-500 pl-6 hover:bg-gray-50 transition duration-200 rounded-md p-2">
                        <h3 className="text-2xl md:text-3xl font-semibold text-gray-900">
                            Mr. Rakesh Shriram Panday
                        </h3>
                        <p className="mt-2 text-lg md:text-xl leading-relaxed">
                            With over <strong>30 years of experience</strong> in the Oil &amp; Gas sector,
                            Mr. Panday has specialized in the fabrication and construction of
                            <strong> Pressure Vessels, Heat Exchangers, Columns, Reactors, Agitators, Spheres, MSVs, Tanks,</strong>
                            and <strong>Piping Systems.</strong>
                        </p>
                    </div>

                    {/* Anita Yadav */}
                    <div className="border-l-4 border-blue-500 pl-6 hover:bg-gray-50 transition duration-200 rounded-md p-2">
                        <h3 className="text-2xl md:text-3xl font-semibold text-gray-900">Ms. Anita Yadav</h3>
                        <p className="mt-2 text-lg md:text-xl leading-relaxed">
                            Qualified with <strong>NACE Level II</strong> in Painting Inspection, Ms. Yadav brings valuable
                            experience from working with renowned industry leaders such as
                            <strong> Asian Paints</strong> and <strong>Berger Paints</strong>.
                        </p>
                    </div>
                </div>
            </div>

            {/* Experience & Commitment Section */}
            <div className="mt-12 bg-white p-8 rounded-3xl shadow-lg border border-gray-300 hover:shadow-2xl transition duration-300 ease-in-out">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
                    Experience &amp; Commitment
                </h3>
                <p className="mb-4 text-lg md:text-xl leading-relaxed">
                    Our foundation is built on a track record of successfully executing challenging and high-value projects.
                    Mr. Panday's background includes technical roles in <strong>Procurement, Contracts, and Site Management </strong>
                    for major clients like <strong>Reliance Industries Ltd. (RIL)</strong>,
                    <strong> Kuwait Oil Company (KOC)</strong>, and various domestic PSUs such as
                    <strong> IOCL, BPCL,</strong> and <strong>HPCL</strong>.
                </p>

                <div className="space-y-3 text-lg md:text-xl">
                    <p>
                        <strong>• Quality Assurance:</strong> Utilizing extensive experience in inspection and quality management,
                        including <strong>NDT Level II certifications</strong> (Liquid Penetrant, Radiographic, Ultrasonic Testing).
                    </p>
                    <p>
                        <strong>• Safety &amp; Compliance:</strong> Adhering strictly to project specifications,
                        statutory inspection requirements, and best practices in safety management.
                    </p>
                    <p>
                        <strong>• Project Delivery:</strong> Focused on complete EPC project lifecycles, from
                        design coordination to successful commissioning and contract settlement.
                    </p>
                </div>
            </div>

            {/* Mission & Vision Side by Side */}
            <div className="mt-12 flex flex-col md:flex-row gap-6">
                {/* Vision */}
                <div className="flex-1 bg-white p-8 rounded-3xl shadow-lg border border-gray-300 hover:shadow-2xl transition duration-300 ease-in-out">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">Our Vision</h3>
                    <p className="text-center text-lg md:text-xl leading-relaxed">
                        To be a trusted leader in industrial painting and fabrication, recognized for
                        <strong> world-class quality, safety, and innovation</strong> — empowering industries with
                        durable, precise, and sustainable engineering solutions.
                    </p>
                </div>

                {/* Mission */}
                <div className="flex-1 bg-white p-8 rounded-3xl shadow-lg border border-gray-300 hover:shadow-2xl transition duration-300 ease-in-out">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">Our Mission</h3>
                    <ul className="list-disc list-inside space-y-2 text-lg md:text-xl">
                        <li>
                            <strong>Technical Expertise &amp; Experience:</strong> Applying proven engineering knowledge
                            to achieve superior performance and reliability.
                        </li>
                        <li>
                            <strong>Quality &amp; Compliance:</strong> Meeting international standards in surface protection,
                            safety, and fabrication integrity.
                        </li>
                    </ul>
                </div>
            </div>

            {/* Quality Policy Section */}
            <div className="mt-12 bg-white p-8 rounded-3xl shadow-lg border border-gray-300 hover:shadow-2xl transition duration-300 ease-in-out">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">Quality Policy</h3>
                <p className="leading-relaxed text-lg md:text-xl text-justify">
                    At Virasana Enterprises, quality is the foundation of everything we do.
                    We are committed to continuous improvement and maintaining compliance with
                    all applicable standards and client requirements. Every project is executed
                    with attention to detail, professionalism, and a zero-defect mindset — ensuring
                    customer satisfaction and long-term reliability of our engineering solutions.
                </p>
            </div>

        </div>
    );
}
