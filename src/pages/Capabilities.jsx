export default function Capabilities() {
    return (
        <div className="p-8 md:p-16 bg-gray-50 text-gray-800">
            {/* Title */}
            <h2 className="text-4xl font-bold text-center mb-10 text-gray-900">
                Our <span className="text-blue-900">Capabilities</span>
            </h2>
            <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
                Our facility is equipped with advanced tools and instruments to ensure quality, safety,
                and precision in every stage — from surface preparation to coating inspection.
            </p>

            {/* Phase 1: Machinery & Manpower Equipment */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                    I. Machinery &amp; Manpower Equipment
                </h3>
                <p className="text-gray-700 text-center mb-6">
                    Used for execution of <strong>Surface Preparation (Blasting)</strong> and
                    <strong> Coating Application (Painting)</strong>.
                </p>

                <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-200 text-left text-sm md:text-base">
                        <thead className="bg-blue-900 text-white">
                            <tr>
                                <th className="py-3 px-4">Category</th>
                                <th className="py-3 px-4">Equipment / Machinery</th>
                                <th className="py-3 px-4">Purpose</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4 font-semibold">Surface Preparation (Blasting)</td>
                                <td className="py-3 px-4">Air Compressor (Diesel/Electric)</td>
                                <td className="py-3 px-4">
                                    Provides high-pressure air for abrasives, power tools, and air-fed respirators.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Abrasive Blasting Pot (Blast Generator)</td>
                                <td className="py-3 px-4">
                                    Pressurized vessel that meters abrasive media (Garnet, Copper Slag) into the air stream.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Blast Hoses &amp; Nozzles (Venturi/Long-Venturi)</td>
                                <td className="py-3 px-4">
                                    Delivers the abrasive-air mixture to the surface, controlling pattern and speed.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4 font-semibold">Coating Application</td>
                                <td className="py-3 px-4">Airless Spray Pump (Pneumatic/Electric)</td>
                                <td className="py-3 px-4">
                                    Applies coatings at high pressure for uniform, thick industrial finishes.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Conventional Spray Equipment</td>
                                <td className="py-3 px-4">
                                    Used for fine finishes, touch-ups, or coatings requiring atomization.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Paint Mixing Equipment</td>
                                <td className="py-3 px-4">
                                    Mixes two-component or multi-component coatings for uniform composition.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Brushes &amp; Rollers</td>
                                <td className="py-3 px-4">
                                    Used for edges, corners, striping, and small-area applications.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4 font-semibold">Safety &amp; Environment</td>
                                <td className="py-3 px-4">Dehumidifiers / Climate Control</td>
                                <td className="py-3 px-4">
                                    Controls humidity and dew point in confined spaces for coating quality.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Personal Protective Equipment (PPE)</td>
                                <td className="py-3 px-4">
                                    Includes blast hoods, respirators, harnesses, lighting, and ventilation fans.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Phase 2: Measuring & Inspection Instruments */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                    II. Measuring &amp; Inspection Instruments
                </h3>
                <p className="text-gray-700 text-center mb-6">
                    Used by our <strong>NACE Level II Inspector (Ms. Anita Yadav)</strong> to ensure compliance
                    with <strong>SSPC</strong> and <strong>ISO</strong> standards.
                </p>

                <div className="overflow-x-auto">
                    <table className="min-w-full border border-gray-200 text-left text-sm md:text-base">
                        <thead className="bg-blue-900 text-white">
                            <tr>
                                <th className="py-3 px-4">Category</th>
                                <th className="py-3 px-4">Instrument Name</th>
                                <th className="py-3 px-4">Purpose / Measured Parameter</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4 font-semibold">Climatic / Environmental</td>
                                <td className="py-3 px-4">Digital Psychrometer / Dew Point Meter</td>
                                <td className="py-3 px-4">
                                    Measures air temperature, humidity, and dew point to prevent condensation.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Magnetic Surface Thermometer</td>
                                <td className="py-3 px-4">
                                    Measures steel surface temperature and compares with dew point.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4 font-semibold">Surface Profile &amp; Cleanliness</td>
                                <td className="py-3 px-4">Digital Surface Profile Gauge / Testex Tape Reader</td>
                                <td className="py-3 px-4">
                                    Measures surface profile (anchor pattern) critical for coating adhesion.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Bresle Salt Test Kit</td>
                                <td className="py-3 px-4">
                                    Detects soluble salts (chlorides/sulfates) that cause coating failures.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Dust Test Kit (ISO 8502-3)</td>
                                <td className="py-3 px-4">
                                    Assesses dust quantity and size on surfaces before coating.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4 font-semibold">Coating Thickness</td>
                                <td className="py-3 px-4">Digital Dry Film Thickness (DFT) Gauge</td>
                                <td className="py-3 px-4">
                                    Measures cured coating thickness to meet project specifications.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Wet Film Thickness (WFT) Gauge (Comb)</td>
                                <td className="py-3 px-4">
                                    Measures wet coating thickness to ensure correct spread rate.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4 font-semibold">Coating Integrity</td>
                                <td className="py-3 px-4">Holiday Detector (High &amp; Low Voltage)</td>
                                <td className="py-3 px-4">
                                    Detects pinholes and discontinuities in cured coatings.
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="py-3 px-4"></td>
                                <td className="py-3 px-4">Adhesion Tester (Pull-Off / Cross-Hatch Cutter)</td>
                                <td className="py-3 px-4">
                                    Measures bond strength between coatings or between coating and substrate.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
