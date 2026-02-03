/**
 * Terms of Use Page
 * Design: Clean, readable document layout
 * - Full-width content area
 * - Clear typography hierarchy
 * - Back to home navigation
 */

import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function TermsOfUse() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Header with back button */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Terms of Use</h1>
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="text-blue-600 border-blue-600 hover:bg-blue-50"
          >
            ← Back to Home
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          {/* Introduction */}
          <p className="text-gray-700 leading-relaxed mb-6">
            Thank you for visiting our website or using our app. This website is owned and operated by us. By accessing and/or using this website and apps and related services, you agree to these Terms and Conditions, which include our <a href="/privacy-policy" className="text-blue-600 hover:text-blue-800 ">Privacy Policy</a>. You should review our Privacy Policy and these Terms carefully and immediately cease using our website if you do not agree to these Terms. In these Terms, 'us', 'we' and 'our' means apps made our team and our related bodies corporate.
          </p>

          {/* Consent */}
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Consent</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            By visiting the Site, downloading the App, or otherwise using the Service, you indicate your agreement to be bound by these Terms. If you do not agree with these Terms, you must not use the Service, and uninstall the App if you have already downloaded it.
          </p>

          {/* In-app purchases */}
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Buying In-App Purchases (IAP) in Our App</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-3 mb-6">
            <li>All prices are subject to change without notification. We occasionally run promotion prices as incentives or limited time opportunities for qualifying purchases made during the promotional time period. Due to the time sensitive and promotional nature of these events, we are unable to offer price protection or retroactive discounts or refunds for previous purchases in the event of a price reduction or promotional offering.</li>
            <li>Payment will be charged to Google Account at confirmation of purchase.</li>
            <li>Subscription automatically renews for the same price and duration period as the original package unless auto-renew is turned off at least 24-hours before the end of the current period.</li>
            <li>Account will be charged for renewal within 24-hours prior to the end of the current period at the cost of the chosen package (weekly or monthly package).</li>
            <li>Subscriptions may be managed by the user and auto-renewal may be turned off by going to the user's Google Account Settings after purchase.</li>
            <li>No cancellation of the current subscription is allowed during active subscription period.</li>
            <li>You may cancel a subscription during its free trial period via the subscription setting through your Google account. This must be done 24 hours before the end of the subscription period to avoid being charged.</li>
            <li>You may turn off the auto-renewal of your subscription via your Google Account Settings. However, you are not able to cancel the current subscription during its active period.</li>
            <li>Any unused portion of a free-trial period, will be forfeited when the user purchases a Gallery Lock premium subscription.</li>
          </ul>

          {/* Updates to Terms */}
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Updates to These Terms</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            We may modify these Terms from time to time. We will notify you of material changes in accordance with applicable laws. If you do not agree with the proposed changes, you should discontinue your use of the Service and uninstall the App. If you continue using the Service after the new terms take effect, you will be bound by the modified Terms.
          </p>

          {/* Affirmative Representations */}
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Affirmative Representations</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            When you use the Service, you represent that:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
            <li>your use of the Service does not violate any applicable law or regulation;</li>
            <li>you are 13 years of age or older;</li>
            <li>you are of sufficient legal age or otherwise have legal capacity to legally enter into these Terms.</li>
          </ul>

          {/* Intellectual Property Rights */}
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Intellectual Property Rights</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Service and the trademarks, service marks, and logos contained on the Service, are owned by or licensed to us and are subject to copyright and other intellectual property rights under United States and foreign laws and international conventions. The Service is for your information and personal use only and not for commercial exploitation.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            We reserve all rights in and to the Service. If you download or print a copy of the Service for your own personal use, you must retain all trademark, copyright and other proprietary notices contained in and on the Service.
          </p>

          {/* Governing Law */}
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Governing Law</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            This Terms will in all respects be governed by and construed and enforced in accordance with the laws of the State of California (without giving effect to any choice or conflict of laws). The United Nations Convention on Contracts for the International Sale of Goods will not apply to this Agreement.
          </p>

          {/* Contact Us */}
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How to Contact Us</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            If you have any questions about these Terms, please contact us as follows at: <a href="mailto:idailyapps4fun@joyplaytec.com" className="text-blue-600 hover:text-blue-800 underline">idailyapps4fun@joyplaytec.com</a>
          </p>
        </div>

        {/* Back to home button */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <Button
            onClick={() => navigate("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold"
          >
            ← Back to Home
          </Button>
        </div>
      </main>
    </div>
  );
}
