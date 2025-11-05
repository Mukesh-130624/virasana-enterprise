export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-6 px-4 mt-8">
            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4 text-center md:text-left">
                <div>
                    <h3 className="font-bold text-lg mb-2">Registered Office</h3>
                    <p>T3-007, New Heaven Compact CHS Ltd, Village Panchali , Boisar East, Tal & Dist. Palghar - 401501</p>
                </div>
                <div>
                    <h3 className="font-bold text-lg mb-2">Contact</h3>
                    <p>+91 9702229787</p>
                    <p>info@virasanaenterprise.com</p>
                </div>
                <div>
                    <p>© {new Date().getFullYear()} Virasana Enterprise. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
