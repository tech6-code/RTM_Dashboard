// src/components/Footer.jsx

const Footer = () => {
    return (
        <footer className="w-full bg-white border-t border-gray-200 px-4 sm:px-6 py-3 text-center text-sm text-gray-500">
            <div className="flex flex-col sm:flex-row justify-between items-center">
                <p>© {new Date().getFullYear()} RightTrademark. All rights reserved.</p>
                <div className="mt-2 sm:mt-0 flex gap-4 text-sm">
                    <p className="hover:underline">
                        Privacy Policy
                    </p>
                    <p className="hover:underline">
                        Terms of Service
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
