/**
 * Privacy Policy Page
 * Design: Clean, readable document layout
 * - Full-width content area
 * - Clear typography hierarchy
 * - Back to home navigation
 */

import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function PrivacyPolicy() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Header with back button */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Privacy Policy</h1>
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
        <div className="prose prose-lg max-w-none text-gray-700">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-600 italic mb-8">(Last update March 28, 2024)</p>

          <p className="leading-relaxed mb-6">
            We at Poplar Games Inc have created this Privacy Policy to describe how information is collected, used, and disclosed when you visit or use a Poplar Games Inc Offering. By accessing and/or using any Poplar Games Inc Offering, you are accepting the practices described in this Privacy Policy. If you reside in the European Economic Area ("EEA"), United Kingdom ("UK") or Brazil the <a href="/privacy-policy" className="text-blue-600 hover:text-blue-800 underline">【SECTION FOR USERS RESIDING IN THE EEA, UK AND BRAZIL】</a>applies to you and has specific rules on consent and details of our EU representative, as required by EEA, UK and Brazilian data protection requirements.
          </p>

          <p className="leading-relaxed mb-6">
            You must be at least thirteen (13) years of age, or sixteen (16) years of age if you are located in the EEA, to access or use most Poplar Games Inc Offerings. You must be at least eighteen (18) years of age to access or use Poplar Games Inc Offerings involving social casino-style game play. If you are younger than eighteen (18) (or the age of legal majority where you live): (1) you may not access or use Restricted Offerings, and (2) you may use the Poplar Games Inc Offerings (other than Restricted Offerings) only under the supervision of a parent or legal guardian who agrees to be bound by our Terms of Use. If you are a parent or legal guardian of a user under the age of eighteen (18), you agree to be fully responsible for the acts or omissions of such user in relation to any Poplar Games Inc Offering. For additional policies pertaining to children, please see the section on <a href="/privacy-policy" className="text-blue-600 hover:text-blue-800 underline">【CHILDREN】</a> below.
          </p>

          <p className="leading-relaxed mb-6">
            The term "Poplar Games Inc". and/or its Affiliates. The term "Affiliate" means, with respect to any party, any person or entity which controls, is controlled by, or is under common control with, such party. The term "Poplar Games Inc Offering" means the websites of Poplar Games Inc, including <a href="/"className="text-blue-600 hover:text-blue-800 underline">【https://poplargames.app8king.com/】</a> any other sites on which this Privacy Policy is posted, and any other Poplar Games Inc application, service or product licensed, downloaded or otherwise accessed by you through third party sites or sources, including the products and services available through any of the foregoing.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">INFORMATION THAT WE MAY COLLECT</h2>
          <p className="leading-relaxed mb-4">We may collect the following categories of personal information in the ways described below:</p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Personally Identifiable Information:</h3>
          <p className="leading-relaxed mb-4">We may collect the following information when you sign up with or use a Poplar Games Inc Offering:</p>
          <ul className="list-disc list-inside space-y-2 mb-6 ml-2">
            <li>Identifiers such as first name, last name, date of birth, email address, mailing address, and phone number;</li>
            <li>Payment and commercial information, such as credit or debit card information or other payment details, depending on your form of payment, and information about your transactions with us;</li>
            <li>Demographic information, such as your gender and age; and</li>
            <li>Inferences based on the information described above and other information described in this Privacy Policy.</li>
          </ul>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Technical Information:</h3>
          <p className="leading-relaxed mb-6">
            When a user accesses a Poplar Games Inc Offering, we may collect technical information about the user's device, such as the IP address that requested the display of the Poplar Games Inc Offering, whether you are connected to Wi-Fi or to mobile data, name of the Internet service provider, the operating system type, the battery status of your device, the resolution of your device's screen and the identifiers associated with the device.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Sign Up and Survey Information:</h3>
          <p className="leading-relaxed mb-6">
            Any information you provide to us, and any information you choose to share about yourself as part of your use of any Poplar Games Inc Offering, may be stored as entered, such as your authentication method and information.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Cookies and Web Beacons:</h3>
          <p className="leading-relaxed mb-4">
            Cookies are text files that we and our service providers may place on your device's browser to enable our systems to recognize your browser and to provide features such as storage of items in your shopping cart between visits, personalized Poplar Games Inc advertisements on third party websites and mobile applications, and personalized third party advertisements within certain Poplar Games Inc Offerings. We may use Adobe Flash cookies to remember your settings, preferences and usage within a Poplar Games Inc Offering. Web beacons, clear gifs or similar technologies are small pieces of code that we and our service providers may place on a Poplar Games Inc Offering to monitor and collect data about visitor behavior within the Poplar Games Inc Offering.
          </p>

          <p className="leading-relaxed mb-6">
            We may receive a confirmation when you open email from Poplar Games Inc, if your computer supports such capabilities. We may also track other types of information, including commercial information and internet or other electronic network activity information, such as what games users download and install, any download errors, what games users purchase, how long our users have been participating in any Poplar Games Inc Offerings, the last time a user accessed a Poplar Games Inc Offering, user behavior and gameplay (e.g., which options you choose, your progress in the game, how long you play), whether a user has won any of our games, sweepstakes, contests or other promotions featured on a Poplar Games Inc Offering, ad response measurement and other Poplar Games Inc Offerings analytics.
          </p>

          <p className="leading-relaxed mb-6">
            We use cookies for a variety of reasons, including to: (i) analyze the usage of Poplar Games Inc Offerings; (ii) provide a more personalized experience; (iii) manage advertising; (iv) allow you to more easily log in to Poplar Games Inc Offerings; (v) help make your use of Poplar Games Inc Offerings more efficient and more valuable by providing you with a customized experience and recognizing you when you return. We may also employ web beacons or other technology for a variety of reasons such as: (i) allowing us to know if a certain page was visited or whether an email was opened; and (ii) tracking pixels, which allow us to advertise more efficiently by excluding our current users from certain promotional messages or identifying the source of a new installation.
          </p>

          <p className="leading-relaxed mb-6">
            Please consult your browser settings for information about whether you can set your web browser to warn you about attempts to place cookies on your computer, limit the type of cookies you allow or refuse cookies all together. You may need to take additional steps to refuse or disable other types of technologies, such as Adobe Flash cookies. We invite you to visit the support websites of the various browsers you may use to learn on how to block the use of cookies. However, you may not be able to use some or all of the features of Poplar Games Inc Offerings if you refuse/disable cookies.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Social Networking Sites:</h3>
          <p className="leading-relaxed mb-6">
            If you access an Poplar Games Inc Offering via a third-party social networking site (a "Social Game"), Poplar Games Inc may receive information about your social networking site profile, including without limitation the information you make publicly available, your social networking site user ID, your first, last and user names, profile and cover photos. If you invite new members into your Social Games network or send messages through Social Games, we may collect the information associated with those messages, including your friends' social networking site user IDs, email addresses and content.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Mobile:</h3>
          <p className="leading-relaxed mb-4">
            When you download or access Poplar Games Inc Offerings via a mobile device, we and our service providers may receive information about your geolocation (based on your IP address) and your mobile device, including various identifiers associated with your device (such as an advertising identifier and other identifiers that directly or indirectly identify your device), hardware type, the version of your operating system and your in-game activity. We and our service providers may use this information to provide you with personalized advertising and other content, including advertising and content based on your location.
          </p>

          <p className="leading-relaxed mb-6">
            When you download or access a Poplar Games Inc Offering, we may ask permission to track your activity. If you ask the app not to track, we will not collect the advertising identifier associated with your device nor will we use information collected to deliver targeted advertising to you. We may still collect and/or use other information about your device to, among other things, analyze and measure marketing performance. If you initially consent to tracking, you may later disable that permission in your device settings or may withdraw your consent for specific apps.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Aggregated, Deidentified, or Anonymous Information:</h3>
          <p className="leading-relaxed mb-6">
            We may collect aggregated, deidentified, or anonymized information via Poplar Games Inc Offerings that does not identify any single user or device. Information that has been aggregated, deidentified, or anonymized is not subject to this Privacy Policy.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">USE OF COLLECTED INFORMATION</h2>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">To Provide Services to You:</h3>
          <p className="leading-relaxed mb-6">
            We may use your information to provide you the Poplar Games Inc Offerings and our other services. We may use your username, email address, and password to uniquely identify you as a user of a Poplar Games Inc Offering, to provide you with services and to process transactions. We may use or display your username and icon or profile photo, if applicable, for the purposes of rankings, competitions or sweepstakes, chat identification, and/or game high scores. If you choose to provide a username within a Poplar Games Inc Offering, please do not provide as your username any information that identifies you in real life, such as your real name. We may use your date of birth to confirm your eligibility to participate in Poplar Games Inc Offerings.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Advertising Purposes:</h3>
          <p className="leading-relaxed mb-4">
            Subject to the terms of this Privacy Policy, we may use your contact information to process our promotional newsletters and/or email campaigns and to send you updates, security alerts, or administrative messages relating to Poplar Games Inc Offerings. Your contact information will allow us to notify you about new features, enhancements, resolution of Poplar Games Inc Offerings problems, handle and/or route your customer support questions and issues, and inform you of upgrade opportunities, sweepstakes, contests, prizes, and/or special events.
          </p>

          <p className="leading-relaxed mb-4">
            If our "Tell a friend" feature is available within a particular Poplar Games Inc Offering and you choose to participate in it, your email will be shared with the person to whom you send the Poplar Games Inc Offering using this feature. We may use an IP address to surface the appropriate country-based version of a Poplar Games Inc Offering to a user, or to exercise our ability to restrict access to the site by users who have violated our <a href="/terms-of-use" className="text-blue-600 hover:text-blue-800 underline">Terms of Use</a>.
          </p>

          <p className="leading-relaxed mb-6">
            We and our third-party service providers use cookies and other technologies, such as mobile device identifiers, to enhance your experience with Poplar Games Inc Offerings. These technologies enable us and our service providers to run our affiliate programs and provide you with customized content or offerings, such as personalized Poplar Games Inc advertisements on other websites, devices and mobile applications and personalized third-party advertisements within certain Poplar Games Inc Offerings. Cookies also enable you to automatically sign in when you access a Poplar Games Inc Offering, and offer other operational activities within a Poplar Games Inc Offering. We and our third-party service providers may also use cookies and other technologies to manage and measure the performance of third-party advertisements within certain Poplar Games Inc Offerings, and Poplar Games Inc advertisements on third party sites and mobile applications. This helps us and our service providers provide more relevant advertising to you. We and our third-party service providers may also use web beacons and other technologies to monitor user behavior and collect information about visitors viewing a web page.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Product Improvement and Security:</h3>
          <p className="leading-relaxed mb-6">
            We may use information collected to compile statistics and conduct analysis about our user community for the purpose of enhancing our Poplar Games Inc Offerings, or for security purposes.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Linking with Social Networks:</h3>
          <p className="leading-relaxed mb-4">
            If you access a Social Game, we may use your social networking site profile ID to link your social networking site account with your activities within the Social Game or offer personalized Poplar Games Inc advertisements on the social networking site. We may use your social networking site first, last and user names and icon to identify you to the social networking site account you've linked to your activities within the Social Game, as well as for the purposes of rankings, competitions, sweepstakes, game high scores and/or identification to your social network.
          </p>

          <p className="leading-relaxed mb-6">
            If you access a Social Game and provide us with another person's contact information for purposes of delivering information through a Social Game, we may use this information to contact and, if necessary, remind that person that she or he has been invited to join a Social Game or received content through a Social Game. All invitees are provided with the option not to receive further invitations from Poplar Games Inc.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">SECURITY</h2>
          <p className="leading-relaxed mb-6">
            We at Poplar Games Inc take reasonable measures to help protect the information we collect from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction. While we have employed security technologies and procedures to assist in safeguarding your personal data, no system or network can be guaranteed to be 100% secure.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">SHARING INFORMATION</h2>
          <p className="leading-relaxed mb-6">
            We may share the categories of information described above with Poplar Games Inc Affiliates, other companies of the Aristocrat Group to which Poplar Games Inc belongs, and as described below.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Third Party Marketplaces and Service Providers:</h3>
          <p className="leading-relaxed mb-6">
            We may disclose your personal information to third party business partners, marketplaces, and third parties who perform services for us, such as credit card processing, prize fulfillment, delivering packages, sending postal mail, collecting and analyzing data, providing search results and links (including paid listings and links), and providing advertising and marketing assistance, including serving ads on our behalf on third party websites and mobile applications and serving ads on behalf of third parties within certain Poplar Games Inc Offerings.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Business Transfers:</h3>
          <p className="leading-relaxed mb-6">
            As Poplar Games Inc continues to grow, we might sell or buy certain subsidiaries and/or business units. In such transactions, customer information is generally one of the transferred assets. Also, in the unlikely event that Poplar Games Inc or substantially all of its assets are acquired, customer information would in most cases be one of the transferred assets.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Protection of Poplar Games Inc and Others:</h3>
          <p className="leading-relaxed mb-6">
            We may also disclose your information if there is a violation of the 【<a href="/terms-of-use" className="text-blue-600 hover:text-blue-800 underline">Terms of Use</a>】 or other agreements; if we have a good faith belief that the law requires it; or if needed to protect the rights, property or safety of Poplar Games Inc, our customers or others. This includes exchanging information with entities for fraud detection and protection, and credit risk reduction as well as in response to lawful requests by public authorities, including to meet national security or law enforcement requirements.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">California Consumer Privacy Act and Additional Legal Disclosures:</h3>
          <p className="leading-relaxed mb-6">
            As described above, Poplar Games Inc shares information for the business purposes that are described and allows third parties to access information about your use of the Poplar Games Inc Offerings through cookies and other tracking technologies. To learn about how Google processes your information and what choices you may have, visit their site <a href="/privacy-policy" className="text-blue-600 hover:text-blue-800 underline">here</a>.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">ACCESSING YOUR INFORMATION AND YOUR RIGHTS AND CHOICES</h2>
          <p className="leading-relaxed mb-4">
            Depending on where you live, you also may have rights to request that we delete personal information that Poplar Games Inc holds about you, to request that we provide such information to you in a portable format, or to request additional information about how we collect or disclose your personal information.
          </p>

          <p className="leading-relaxed mb-4">
            We will not discriminate against you for exercising your rights and choices except where permitted by law. For example, some of the functionality and features available on the Poplar Games Inc Offerings may change or no longer be available to you if you have requested that we delete your information.
          </p>

          <p className="leading-relaxed mb-6">
            Once we receive your request, we may verify it through your account or by requesting information sufficient to confirm your identity. If you would like to use an authorized agent registered with the California Secretary of State to exercise your rights, we may request evidence that you have provided such agent with power of attorney or that the agent otherwise has valid written authority to exercise rights on your behalf.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Promotional Email Communications:</h3>
          <p className="leading-relaxed mb-4">
            Unless you are located in the EEA or certain other jurisdictions, when you create a customer account or provide access to your email address via a Poplar Games Inc Offering, you may be automatically registered to receive one or more of our promotional e-newsletters.
          </p>

          <p className="leading-relaxed mb-4">
            Note that when you provide an email address through a Poplar Games Inc Offering, we treat that as a request to be enrolled in one of our promotional e-newsletter lists, even if you previously opted out of receiving newsletters from us. If you change your mind and wish to opt out again, you may do so at any time by clicking the "unsubscribe" link at the bottom of any newsletter and then following the instructions provided. If you express interest in a Poplar Games Inc Offering by clicking on a banner within a newsletter, you may be automatically registered to receive newsletters relating to the Poplar Games Inc Offering that appeared in the banner.
          </p>

          <p className="leading-relaxed mb-6">
            At any time, you may opt-out of receiving a newsletter by selecting the "unsubscribe" link at the bottom of any newsletter. We treat each Poplar Games Inc Offering individually, so if you are receiving mailings from more than one Poplar Games Inc Offering, if you want to unsubscribe you must do so with respect to each individually or you can unsubscribe universally by contacting us at Offering" means the websites of Poplar Games Inc, including <a href="/" className="text-blue-600 hover:text-blue-800 underline">https://poplargames.app8king.com/</a> Please note that we reserve the right to send you non-promotional, account or administrative emails even if you opt out of receiving promotional e-newsletters.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Mobile Advertising:</h3>
          <p className="leading-relaxed mb-6">
            Most mobile devices provide the ability to opt out of the collection and use of information from the apps you use for purposes of serving ads targeted to your interests. For more information, and to exercise these choices, consult the settings on your device.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Social Games:</h3>
          <p className="leading-relaxed mb-6">
            With respect to Social Games, you may manage your own social network privacy preferences through your social networking site account.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Do-Not-Track Signals and Similar Mechanisms:</h3>
          <p className="leading-relaxed mb-6">
            Some web browsers transmit "do-not-track" signals to websites. Because of differences in how web browsers incorporate and activate this feature, it is not always clear whether users intend for these signals to be transmitted, or whether they even are aware of them. We currently do not take action in response to these signals.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">THIRD-PARTIES</h2>
          <p className="leading-relaxed mb-6">
            Poplar Games Inc Offerings may allow you to play or direct Poplar Games Inc to share information through social media (such as by logging in through a social media account or using a "Like" button") or contain links to social media services or other third parties. The use of these features and links are subject to the privacy policies of those companies and your settings on those services. Poplar Games Inc has no control over, and is not responsible for, the information submitted to or collected by social networks or other third parties. We encourage you to review those third-party privacy policies to understand the way your information may be collected and handled by such third parties.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">CHAT & MESSAGING</h2>
          <p className="leading-relaxed mb-6">
            Poplar Games Inc Offerings may operate message boards and/or chat areas where users can exchange ideas and communicate with each other. When posting to a message board or chat area, the information is being made publicly available in an online environment. Any information posted is the sole responsibility of the individual user.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">CHILDREN</h2>
          <p className="leading-relaxed mb-4">
            Poplar Games Inc Offerings are generally designed for users who are at least 13 years of age and older and therefore such Offerings generally do not knowingly collect or make use of "personal information" as defined in the Children's Online Privacy Protection Act ("COPPA") from children under 13, except as consistent with applicable law.
          </p>

          <p className="leading-relaxed mb-4">
            Some Poplar Games Inc Offerings may allow children under 13 to participate in certain activities or gain access to limited gameplay or features within an application, but these offerings are designed to collect only certain device identifiers from children under 13 and use those identifiers solely for purposes that support the internal operations of those offerings or as otherwise permitted by law. We do not knowingly allow children under 13 (16 in the EEA) years old to register for an account or otherwise provide any personal information to us, and we do not collect or use personal information from children under 13 for targeted advertising purposes.
          </p>

          <p className="leading-relaxed mb-6">
            Poplar Games Inc respects the privacy of parents and children and is committed to complying with COPPA. If a parent believes that his or her child has submitted personal information to Poplar Games Inc, he or she can contact us via email. We will take steps to promptly delete the information upon learning that it relates to a child under the age of 13 (16 in the EEA). We recognize the importance of safeguarding the privacy of children and encourage parents to check and monitor their children's use of online activities regularly.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">CHANGES TO THIS PRIVACY POLICY</h2>
          <p className="leading-relaxed mb-6">
            We may modify this Privacy Policy from time to time. When we post changes to this Privacy Policy, we will revise the "last modified" date at the top of this page. We encourage you to periodically review this Privacy Policy to be informed of how Poplar Games Inc protects your information. If we make a change that we deem material, we may provide you additional notice.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">USE OF COLLECTED INFORMATION</h2>
          <p className="leading-relaxed mb-4">
            Poplar Games Inc collects, stores, uses and discloses personal information about you as described above. We do so:
          </p>
          <ul className="list-disc list-inside space-y-2 mb-6 ml-2">
            <li>to provide you with the service you request, pursuant to our 【<a href="/terms-of-use" className="text-blue-600 hover:text-blue-800 underline">Terms of Use</a>】;</li>
            <li>based on our legitimate business interest, and subject to your right of objection, to: (i) improve our services and your gaming experience, (ii) ensure the security of our games, (iii) send you newsletters with the latest information on our products and company as well as other advertising for our products, (iv) conclude corporate transactions (e.g., corporate restructuring, sale or assignment of assets, merger);</li>
            <li>subject to your explicit consent, share data about you for ad personalization and measurement by our partners. We will present you with a consent form when you access our offerings.</li>
            <li>to comply with our legal obligations, any court order or binding decision;</li>
            <li>to protect our rights and property, enforce our 【<a href="/terms-of-use" className="text-blue-600 hover:text-blue-800 underline">Terms of Use</a>】and legal notices and for the establishment, exercise and defense of legal claims; and</li>
            <li>for purposes unrelated to those described in this Privacy Policy by first notifying you and, where required, offering you a choice as to whether or not we may use your personal information in this different manner.</li>
          </ul>

          <p className="leading-relaxed mb-6">
            To the extent you provide information about friends and family members, you will present them this Privacy Policy and obtain their consent to provide their information. If you do not have their consent, do not send us their personal information.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">CHILDREN (EEA, UK AND BRAZILIAN USERS)</h2>
          <p className="leading-relaxed mb-6">
            Other than in the limited instances noted above, we do not accept personal data of children under the age of 13 (16 in the EEA).
          </p>

          <p className="leading-relaxed mb-6">
            If you become aware of an account belonging to someone under 13 (16 in the EEA), please contact us at the contact details provided at the end of this Privacy Policy.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">YOUR RIGHTS (EEA, UK AND BRAZILIAN USERS)</h2>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Withdraw Your Consent:</h3>
          <p className="leading-relaxed mb-6">
            If you have given us your consent for a particular processing operation, you can withdraw it at all times by contacting us at the contact details provided at the end of this Privacy Policy.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Object / Opt-Out</h3>
          <p className="leading-relaxed mb-4">
            If we are using your personal information pursuant to our legitimate interest, you have the right, subject to certain conditions, at any time to oppose to our use of your personal information by:
          </p>
          <ul className="list-disc list-inside space-y-2 mb-6 ml-2">
            <li>selecting the "unsubscribe" link at the bottom of any newsletter to no longer receive that newsletter or contact Poplar Games Inc customer service to universally unsubscribe;</li>
            <li>requesting permanent deletion of your account. To exercise this right, please contact Poplar Games Inc customer service. Once you request to permanently delete your account, we will require certain information to verify you are the account holder.</li>
          </ul>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Access, Modification, and Deletion</h3>
          <p className="leading-relaxed mb-6">
            You may make changes to the information you provided in conjunction with your account by logging in to your account and changing the applicable information. If you are not able to do so by logging into your account, or if you wish to terminate and delete your account, you may contact. Following receipt of a request from you, we will take reasonable steps to make changes or delete your information as required under the applicable law.
          </p>

          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-3">Other Rights</h3>
          <p className="leading-relaxed mb-4">
            You may also be entitled to ask us to restrict how we use and disclose your information, and to request access to, a copy, correction, erasure, and portability of your information. Please send any such requests to the contact details provided at the end of this Privacy Policy.
          </p>

          <p className="leading-relaxed mb-4">
            If you are aware of changes or inaccuracies in your information, and you are unable to update such information yourself through our offerings, you should inform us of such changes so that your information may be updated.
          </p>

          <p className="leading-relaxed mb-6">
            If you reside in the EEA or UK, you also have the right to lodge a complaint with a data protection authority.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">RETENTION OF INFORMATION (EEA, UK AND BRAZILIAN USERS)</h2>
          <p className="leading-relaxed mb-6">
            Poplar Games Inc may retain copies of your information for so long as reasonably necessary for the purposes set out above, in accordance with applicable laws or delete it earlier (either in whole or in part) if Poplar Games Inc determines, in its sole discretion, that the same constitutes a violation of Poplar Games Inc's 【<a href="/terms-of-use" className="text-blue-600 hover:text-blue-800 underline">Terms of Use</a>】, this Privacy Policy, or for any or no reason.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">ADDITIONAL QUESTIONS</h2>
          <p className="leading-relaxed mb-6">
            If you have additional questions regarding this privacy policy or our handling of your personal information please contact us.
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
