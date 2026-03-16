import Footer from "@/components/sections/footer";
import Header from "@/components/sections/header";
import { LightRays } from "@/components/ui/light-rays";
import PageContent from "@/components/page-content";

export default function PrivacyPage() {
  return (
    <div>
      <Header />
      <PageContent>
        <section className="relative w-full px-4">
          <div className="relative w-full">
            <LightRays />
            <div className="relative container mx-auto px-4 py-16 max-w-4xl">
              {/* Title block */}
              <div className="border-t border-b border-border py-8 mb-12">
                <h1 className="text-4xl font-bold text-center">Privacy Policy — ProwPlus</h1>
                <p className="text-muted-foreground text-center mt-2">Last updated: 09/01/2026</p>
              </div>

              <div className="space-y-10 text-foreground">
                <p className="text-muted-foreground leading-relaxed">
                  ProwPlus (&quot;us&quot;, &quot;we&quot;, or &quot;our&quot;) operates the websites (the &quot;Service&quot;). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We use your data to provide and improve the Service. By using the Service, you agree to the collection and use of information in accordance with this policy. Unless otherwise defined in this Privacy Policy, terms used here have the same meanings as in our Terms and Conditions.
                </p>

                {/* Article 1 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 1: Definitions</h2>
                  <ul className="list-none space-y-3 text-muted-foreground">
                    <li><strong className="text-foreground">Service</strong> — The website operated by ProwPlus.</li>
                    <li><strong className="text-foreground">Personal Data</strong> — Data about a living individual who can be identified from those data (or from those and other information in our possession or likely to come into our possession).</li>
                    <li><strong className="text-foreground">Usage Data</strong> — Data collected automatically from the use of the Service or its infrastructure (e.g. duration of a page visit).</li>
                    <li><strong className="text-foreground">Cookies</strong> — Small pieces of data stored on your device.</li>
                    <li><strong className="text-foreground">Data Controller</strong> — The natural or legal person who determines the purposes and manner of processing. For this policy, we are the Data Controller of your Personal Data.</li>
                    <li><strong className="text-foreground">Data Processors (Service Providers)</strong> — Any natural or legal person who processes data on behalf of the Data Controller.</li>
                    <li><strong className="text-foreground">Data Subject (User)</strong> — Any living individual using our Service and who is the subject of Personal Data.</li>
                  </ul>
                </section>

                {/* Information Collection and Use */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Information Collection and Use</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We collect several types of information for various purposes to provide and improve our Service.
                  </p>
                  <div className="space-y-4 pl-0">
                    <div>
                      <h3 className="font-medium text-foreground mb-1">Email</h3>
                      <p className="text-muted-foreground text-sm">Customers: for login, system emails (reset password, account issues), news and promotions, and support. Basis: performance of contract and legitimate interest. Visitors (optional): for newsletters; basis: consent.</p>
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">IP</h3>
                      <p className="text-muted-foreground text-sm">Customers: for login and security. Visitors: for logging visits and personalizing content by country. Basis: legitimate interest.</p>
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">Full Name</h3>
                      <p className="text-muted-foreground text-sm">Customers: for communication and performance of services. Visitors (optional): if you contact us. Basis: contract or consent.</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    We keep personally identifiable data for anti-fraud reasons for up to one year. We may use your Personal Data to contact you with newsletters and marketing; you may opt out via the unsubscribe link in our emails or by contacting us.
                  </p>
                </section>

                {/* Article 2 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 2: Usage Data</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may collect information on how the Service is accessed and used (&quot;Usage Data&quot;), including your IP address, browser type and version, pages visited, time and date of visit, time spent on pages, unique device identifiers, and other diagnostic data.
                  </p>
                </section>

                {/* Article 3 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 3: Tracking &amp; Cookies Data</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We use cookies and similar technologies to track activity and hold certain information. Cookies are small data files sent to your browser and stored on your device. We also use beacons, tags, and scripts to collect and track information and to improve our Service.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    You can instruct your browser to refuse all cookies or to indicate when a cookie is sent. If you do not accept cookies, some parts of our Service may not work.
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li><strong className="text-foreground">Session Cookies</strong> — To operate our Service.</li>
                    <li><strong className="text-foreground">Preference Cookies</strong> — To remember your preferences and settings.</li>
                    <li><strong className="text-foreground">Security Cookies</strong> — For security purposes.</li>
                  </ul>
                </section>

                {/* Article 4 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 4: Use of Data</h2>
                  <p className="text-muted-foreground leading-relaxed">ProwPlus uses the collected data to:</p>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>Provide and maintain our Service</li>
                    <li>Notify you about changes to our Service</li>
                    <li>Allow you to participate in interactive features when you choose</li>
                    <li>Provide customer support</li>
                    <li>Gather analysis to improve our Service</li>
                    <li>Monitor usage and detect, prevent, and address technical issues</li>
                    <li>Provide news, offers, and information about similar goods and services unless you have opted out</li>
                  </ul>
                  <h3 className="text-lg font-medium pt-2">Legal basis under GDPR (EEA)</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our legal basis depends on the data and context. We may process your Personal Data because: we need to perform a contract with you; you have given permission; processing is in our legitimate interests and not overridden by your rights; for payment processing; or to comply with the law.
                  </p>
                </section>

                {/* Article 5 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 5: Retention of Data</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    ProwPlus retains your Personal Data only as long as necessary for the purposes in this policy, to comply with legal obligations, resolve disputes, and enforce our agreements. Usage Data may be retained for internal analysis, or longer when used for security or when we are legally obligated to retain it.
                  </p>
                </section>

                {/* Article 6 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 6: Transfer of Data</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Your information, including Personal Data, may be transferred to and maintained on computers outside your jurisdiction where data protection laws may differ. If you are outside Germany and provide information to us, we transfer and process it in Germany. Your consent to this policy represents your agreement to that transfer. We will take reasonable steps to ensure your data is treated securely and in accordance with this policy.
                  </p>
                </section>

                {/* Article 7 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 7: Disclosure of Data</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Under certain circumstances, ProwPlus may be required to disclose your Personal Data if required by law or in response to valid requests by public authorities (e.g. a court or government agency).
                  </p>
                </section>

                {/* Article 8 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 8: Legal Requirements</h2>
                  <p className="text-muted-foreground leading-relaxed">ProwPlus may disclose your Personal Data when necessary to:</p>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>Comply with a legal obligation</li>
                    <li>Protect and defend the rights or property of ProwPlus</li>
                    <li>Prevent or investigate wrongdoing in connection with the Service</li>
                    <li>Protect the personal safety of users or the public</li>
                    <li>Protect against legal liability</li>
                  </ul>
                </section>

                {/* Article 9 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 9: Security of Data</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    The security of your data is important to us, but no method of transmission or electronic storage is 100% secure. While we use commercially acceptable means to protect your Personal Data, we cannot guarantee absolute security.
                  </p>
                  <h3 className="text-lg font-medium pt-2">Your rights under GDPR (EEA)</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    If you are in the EEA, you have certain data protection rights. We aim to allow you to correct, amend, delete, or limit the use of your Personal Data. Contact us to know what we hold or to request removal. You have the right to access, update, or delete your data; to rectification; to data portability (copy in a structured, machine-readable format); and to withdraw consent. We may verify your identity before responding. You may complain to a Data Protection Authority in the EEA.
                  </p>
                </section>

                {/* Article 10 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 10: Service Providers</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may use third-party companies and individuals to facilitate our Service. They have access to your Personal Data only to perform tasks on our behalf and must not disclose or use it for any other purpose.
                  </p>
                  <ul className="list-none space-y-2 text-muted-foreground">
                    <li><strong className="text-foreground">Google Analytics</strong> — Analytics for tracking visitors and improving content and experience. Privacy Shield certified.</li>
                    <li><strong className="text-foreground">Microsoft Azure</strong> — We use Microsoft Azure to host our services. Privacy Shield certified.</li>
                  </ul>
                </section>

                {/* Article 11 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 11: Links to Other Sites</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our Service may contain links to other sites not operated by us. We advise you to review the Privacy Policy of every site you visit. We have no control over and assume no responsibility for the content or privacy practices of third-party sites or services.
                  </p>
                </section>

                {/* Article 12 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 12: Children&apos;s Privacy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our Service does not address anyone under 18. We do not knowingly collect personally identifiable information from anyone under 18. If you are a parent or guardian and your child has provided us with Personal Data, please contact us. If we learn we have collected Personal Data from children without parental consent, we will take steps to remove that information from our servers.
                  </p>
                </section>

                {/* Article 13 */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold">Article 13: Changes to This Privacy Policy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may update this Privacy Policy from time to time. We will notify you by posting the new policy on this page and, where appropriate, by email or a prominent notice on our Service before changes take effect. We will update the effective date at the top. Please review this policy periodically. Changes are effective when posted on this page.
                  </p>
                </section>

                {/* Contact */}
                <section className="border-t border-border pt-8 mt-10">
                  <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have any questions about this Privacy Policy or our Terms of Service, please contact us.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </section>
      </PageContent>
      <Footer />
    </div>
  );
}
