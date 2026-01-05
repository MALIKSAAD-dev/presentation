import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-[#05081c] border-t border-white/5 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                <div className="col-span-1 md:col-span-2">
                    <h3 className="text-2xl font-bold font-poppins mb-4">PILLS<span className="text-green-400">AI</span></h3>
                    <p className="text-gray-400 max-w-sm mb-6">
                        The first Government of Pakistan patent-protected AI health assistant.
                        Democratizing personalized healthcare for 240 million people.
                    </p>
                    <div className="flex gap-4">
                        <SocialIcon icon={<Twitter />} />
                        <SocialIcon icon={<Linkedin />} />
                        <SocialIcon icon={<Github />} />
                        <SocialIcon icon={<Mail />} />
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-white">Platform</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-green-400">Features</a></li>
                        <li><a href="#" className="hover:text-green-400">Technology</a></li>
                        <li><a href="#" className="hover:text-green-400">Security</a></li>
                        <li><a href="#" className="hover:text-green-400">Roadmap</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-white">Legal</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-green-400">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-green-400">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-green-400">Patent Info</a></li>
                        <li className="text-green-500/80 pt-2">★ Patent Pending</li>
                    </ul>
                </div>
            </div>

            <div className="text-center text-gray-600 text-sm pt-8 border-t border-white/5">
                &copy; 2026 Pills AI Technologies. Made with ❤️ in Pakistan.
            </div>
        </footer>
    );
};

const SocialIcon = ({ icon }: { icon: React.ReactNode }) => (
    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition-all">
        {icon}
    </a>
);
