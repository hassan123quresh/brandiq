import React from 'react';
import { Shield, FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from './ui/Reveal';

const LegalLayout: React.FC<{
    title: string;
    lastUpdated: string;
    icon: React.ReactNode;
    children: React.ReactNode;
}> = ({ title, lastUpdated, icon, children }) => (
    <div className="pt-32 pb-24 min-h-screen bg-dark relative">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/5 rounded-full filter blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
         
         <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
            <Link 
                to="/"
                className="group flex items-center gap-2 text-gray-500 hover:text-brand transition-colors mb-8 w-fit"
            >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Home
            </Link>

            <Reveal width="100%">
                <div className="bg-dark-card border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
                    <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
                        <div className="w-16 h-16 rounded-2xl bg-brand/10 text-brand flex items-center justify-center shrink-0">
                            {icon}
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-serif text-white mb-2">{title}</h1>
                            <p className="text-gray-400 text-sm">Last Updated: {lastUpdated}</p>
                        </div>
                    </div>

                    <div className="prose prose-invert prose-lg max-w-none text-gray-300">
                        {children}
                    </div>
                </div>
            </Reveal>
         </div>
    </div>
);

export const PrivacyPolicy: React.FC = () => {
  return (
    <LegalLayout 
        title="Privacy Policy" 
        lastUpdated="January 15, 2025" 
        icon={<Shield className="w-8 h-8" />}
    >
        <h3 className="text-xl font-bold text-white mt-8 mb-4">1. Introduction</h3>
        <p className="mb-4">
            At BrandIQDev ("we", "our", or "us"), we value your privacy and are committed to protecting your personal data. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website 
            or use our services.
        </p>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Information We Collect</h3>
        <p className="mb-4">
            We collect information that you voluntarily provide to us when you express an interest in obtaining information 
            about us or our products and services, when you participate in activities on the Website, or otherwise when you contact us.
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-400">
            <li><strong>Personal Data:</strong> Name, email address, phone number, and other contact data.</li>
            <li><strong>Business Data:</strong> Company name, project requirements, budget ranges, and timeline expectations.</li>
            <li><strong>Technical Data:</strong> IP address, browser type, device information, and usage data collected via cookies.</li>
        </ul>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">3. How We Use Your Information</h3>
        <p className="mb-4">
            We use the information we collect or receive for the following purposes:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-400">
            <li>To provide and deliver the services you request.</li>
            <li>To send you administrative information, such as product, service, and new feature information.</li>
            <li>To respond to your inquiries and offer support.</li>
            <li>To improve our website layout and content based on user behavior.</li>
        </ul>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">4. Sharing Your Information</h3>
        <p className="mb-4">
            We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated 
            demographic information not linked to any personal identification information regarding visitors and users with our 
            business partners, trusted affiliates, and advertisers.
        </p>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">5. Security of Your Information</h3>
        <p className="mb-4">
            We use administrative, technical, and physical security measures to help protect your personal information. 
            While we have taken reasonable steps to secure the personal information you provide to us, please be aware that 
            despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be 
            guaranteed against any interception or other type of misuse.
        </p>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">6. Contact Us</h3>
        <p>
            If you have questions or comments about this policy, you may email us at <a href="mailto:privacy@brandiqdev.agency" className="text-brand hover:underline">privacy@brandiqdev.agency</a>.
        </p>
    </LegalLayout>
  );
};

export const TermsOfService: React.FC = () => {
  return (
    <LegalLayout 
        title="Terms of Service" 
        lastUpdated="January 15, 2025" 
        icon={<FileText className="w-8 h-8" />}
    >
        <h3 className="text-xl font-bold text-white mt-8 mb-4">1. Agreement to Terms</h3>
        <p className="mb-4">
            These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity 
            ("you") and BrandIQDev ("we," "us" or "our"), concerning your access to and use of our website and services.
        </p>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">2. Intellectual Property Rights</h3>
        <p className="mb-4">
            Unless otherwise indicated, the Site and our services are our proprietary property and all source code, databases, 
            functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") 
            and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us.
        </p>
        <p className="mb-4">
            <strong>Client Deliverables:</strong> Upon full payment of all fees, the developed website, software, or design assets 
            (the "Deliverables") become the property of the Client, excluding any of our background technology, pre-existing code, 
            or open-source components.
        </p>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">3. User Representations</h3>
        <p className="mb-4">
            By using the Site or our Services, you represent and warrant that:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-4 text-gray-400">
            <li>All registration information you submit will be true, accurate, current, and complete.</li>
            <li>You have the legal capacity and you agree to comply with these Terms of Service.</li>
            <li>You will not use the Site for any illegal or unauthorized purpose.</li>
        </ul>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">4. Payment and Fees</h3>
        <p className="mb-4">
            Fees for our services are set forth in individual project proposals or agreements. We reserve the right to correct any errors 
            or mistakes in pricing, even if we have already requested or received payment. All payments are non-refundable unless 
            expressly stated otherwise in your specific service agreement.
        </p>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">5. Limitation of Liability</h3>
        <p className="mb-4">
            In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, 
            consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, 
            or other damages arising from your use of the site or services, even if we have been advised of the possibility of such damages.
        </p>

        <h3 className="text-xl font-bold text-white mt-8 mb-4">6. Governing Law</h3>
        <p>
            These Terms shall be governed by and defined following the laws of the State of Texas. BrandIQDev and yourself irrevocably 
            consent that the courts of Texas shall have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms.
        </p>
    </LegalLayout>
  );
};
