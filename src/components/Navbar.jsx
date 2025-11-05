import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-gray-800 text-white px-4 py-3 flex flex-wrap justify-between items-center">
            {/* Logo Section */}
            <Link to="/" className="flex items-center gap-3">
                <img
                    src="images/logo.jpeg"
                    alt="Virasana Enterprise Logo"
                    className="h-14 sm:h-16 md:h-20 w-auto object-contain rounded-lg"
                />

                {/* Optional text beside logo */}
                {/* <span className="text-xl font-semibold">Virasana Enterprise</span> */}
            </Link>

            {/* Navigation Links */}
            <ul className="flex gap-6 text-sm sm:text-base">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/capabilities">Capabilities</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
            </ul>
        </nav>

    );
}
