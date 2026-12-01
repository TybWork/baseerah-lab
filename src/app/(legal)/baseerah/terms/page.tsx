import Link from "next/link";
import { LegalContent } from "../../components";
import styles from "../../legalPages.module.scss";

const TermsOfService = () => {
  return (
    <>
      <LegalContent>
        <LegalContent.MainHeader
          heading="Terms of Service"
          operatedBy="baseerah labs & Tybwork"
          effectiveDate="December 2026"
          lastReviewed="December 2026"
        />
      </LegalContent>

      <div className={styles.mainWrapper}>
        <LegalContent>
          <LegalContent.P>
            Welcome to Baseerah. These Terms of Service explain the rules and
            conditions that apply when you access or use the Baseerah mobile
            application and related services. Please read them carefully before
            using the app.
          </LegalContent.P>

          <LegalContent.P>
            By downloading, accessing, or using Baseerah, you agree to these
            Terms. If you do not agree with them, please do not use the app.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">1. Who We Are</LegalContent.Heading>

          <LegalContent.P>
            Baseerah is a Quran and Islamic lifestyle application developed and
            operated by baseerah labs & Tybwork (&quot;we&quot;, &quot;us&quot;,
            or &quot;our&quot;).
          </LegalContent.P>

          <LegalContent.P>
            If you have questions about these Terms, you can contact us:
          </LegalContent.P>

          <LegalContent.P>
            <strong>Company:</strong> baseerah labs & Tybwork
          </LegalContent.P>

          <LegalContent.P>
            <strong>Website:</strong>{" "}
            <a href={process.env.NEXT_PUBLIC_CLIENT_URL}>baseerahlabs.com</a>
          </LegalContent.P>

          <LegalContent.P>
            <strong>Contact Email:</strong>{" "}
            <a href="mailto:hi@tybwork.com">hi@tybwork.com</a>
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            2. Eligibility and Accounts
          </LegalContent.Heading>

          <LegalContent.P>
            You may use Baseerah features that are available without signing in.
            Certain features, such as syncing saved Quran content, may require
            you to create or access a Baseerah account using the sign-in methods
            made available in the app, including Google Sign-In.
          </LegalContent.P>

          <LegalContent.P>
            When creating or accessing an account, you agree to provide accurate
            information and to use the account only for lawful purposes. You are
            responsible for maintaining the security of your account and for
            activity carried out through it.
          </LegalContent.P>

          <LegalContent.P>
            Please contact us if you believe your account has been accessed or
            used without your permission.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            3. Permitted Use of Baseerah
          </LegalContent.Heading>

          <LegalContent.P>
            Baseerah is intended to support Quran reading, learning, and
            worship-related routines. You agree to use the app respectfully and
            in accordance with applicable laws and these Terms.
          </LegalContent.P>

          <LegalContent.P>You must not:</LegalContent.P>

          <LegalContent.Ul>
            <LegalContent.Li>
              Use the app for unlawful, fraudulent, or harmful purposes.
            </LegalContent.Li>
            <LegalContent.Li>
              Attempt to gain unauthorized access to the app, its backend,
              accounts, or related systems.
            </LegalContent.Li>
            <LegalContent.Li>
              Interfere with, disrupt, or impair the security or operation of
              Baseerah.
            </LegalContent.Li>
            <LegalContent.Li>
              Use automated means to access or misuse the app or its services in
              a way that places unreasonable demand on our systems.
            </LegalContent.Li>
            <LegalContent.Li>
              Upload or submit content that is unlawful, abusive, threatening,
              or infringes another person&apos;s rights.
            </LegalContent.Li>
            <LegalContent.Li>
              Copy, modify, distribute, or commercially exploit parts of the app
              except where permitted by us or applicable law.
            </LegalContent.Li>
          </LegalContent.Ul>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            4. Quranic and Religious Content
          </LegalContent.Heading>

          <LegalContent.P>
            Baseerah may provide Quranic Arabic text, translations, Tafsir,
            footnotes, recitations, and other Quran-related or educational
            resources. Some content may be supplied by third-party content
            providers.
          </LegalContent.P>

          <LegalContent.P>
            Translations and explanations may vary between translators,
            publishers, and scholarly sources. Such material is provided to
            support reading and learning and should not be treated as a
            substitute for qualified religious guidance or a personal religious
            ruling. For specific religious questions, please consult a qualified
            and trusted scholar.
          </LegalContent.P>

          <LegalContent.P>
            We make reasonable efforts to provide useful and reliable content,
            but we do not guarantee that all content, translations, references,
            or metadata will always be complete, current, error-free, or
            continuously available.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            5. Location-Based Features
          </LegalContent.Heading>

          <LegalContent.P>
            Baseerah may request access to your device location to provide
            location-dependent features, including local prayer timings and the
            in-app compass feature. Location permission is optional for creating
            a Baseerah account, but features that depend on location may not
            work correctly if permission is denied or disabled.
          </LegalContent.P>

          <LegalContent.P>
            You can manage or revoke location permission through your device
            settings. Your use of location-based features is also subject to the
            information described in our{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            6. Prayer Timings, Qibla, and Notifications
          </LegalContent.Heading>

          <LegalContent.P>
            Prayer timings and Qibla guidance may depend on your location,
            device settings, calculation methods, and information or services
            provided by third parties. Results may vary depending on these
            factors. You should verify important timings with a trusted local
            source where appropriate.
          </LegalContent.P>

          <LegalContent.P>
            If you grant notification permission, Baseerah may schedule or
            deliver features such as prayer-time reminders, alarms, Verse of the
            Day, and other reminders you enable. Notification delivery may be
            affected by your device settings, operating-system restrictions,
            battery settings, connectivity, or other factors.
          </LegalContent.P>

          <LegalContent.P>
            You can manage notification permissions and preferences through your
            device and app settings. Disabling notifications may prevent you
            from receiving reminders.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            7. Favorites, Synchronization, and Offline Access
          </LegalContent.Heading>

          <LegalContent.P>
            Baseerah may store Quran-related content and app information locally
            on your device to support offline access. If you sign in, selected
            information, including favorite Ayahs, Surahs, and Duas, may be
            synchronized with our backend and associated with your account.
          </LegalContent.P>

          <LegalContent.P>
            Synchronization features may require an internet connection and may
            not always be immediately available. Local data may be removed if
            you uninstall the app or clear its storage. Information already
            synchronized with your account may remain on our backend until you
            delete your account in accordance with the account-deletion process.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            8. Feedback and User Submissions
          </LegalContent.Heading>

          <LegalContent.P>
            If you submit feedback, suggestions, or other information through
            Baseerah, you confirm that your submission does not violate
            applicable law or another person&apos;s rights.
          </LegalContent.P>

          <LegalContent.P>
            You allow us to review and use submitted feedback for purposes
            related to responding to you, maintaining the app, and improving
            Baseerah. Please avoid including sensitive personal information in
            feedback unless it is necessary for us to address your request.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            9. Third-Party Services
          </LegalContent.Heading>

          <LegalContent.P>
            Baseerah may use or connect with third-party services to support
            features such as authentication, Quran content delivery, hosting,
            databases, and infrastructure. Your use of a third-party service may
            also be subject to that provider&apos;s own terms and privacy
            policies.
          </LegalContent.P>

          <LegalContent.P>
            We do not control independent third-party services and are not
            responsible for their availability, content, terms, or practices.
            Third-party services may change or become unavailable from time to
            time.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            10. Intellectual Property
          </LegalContent.Heading>

          <LegalContent.P>
            The Baseerah name, branding, app design, software, and original
            materials are owned by or licensed to baseerah labs & Tybwork,
            unless otherwise stated. These Terms do not transfer ownership of
            those materials to you.
          </LegalContent.P>

          <LegalContent.P>
            Quranic text, translations, recitations, and other third-party
            materials may be owned by or licensed to their respective
            publishers, contributors, or rights holders. Their use may be
            subject to separate terms or licenses.
          </LegalContent.P>

          <LegalContent.P>
            You may use Baseerah for your personal, non-commercial use in
            accordance with these Terms and applicable law.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            11. App Availability and Updates
          </LegalContent.Heading>

          <LegalContent.P>
            We may update, modify, suspend, or discontinue parts of Baseerah
            when reasonably necessary to maintain, improve, or protect the app
            and its services. We do not guarantee uninterrupted access,
            compatibility with every device, or continuous availability of every
            feature.
          </LegalContent.P>

          <LegalContent.P>
            App features may change over time. We may also update these Terms to
            reflect changes to Baseerah, our services, or applicable legal
            requirements.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">12. Disclaimer</LegalContent.Heading>

          <LegalContent.P>
            To the extent permitted by applicable law, Baseerah is provided on
            an &quot;as is&quot; and &quot;as available&quot; basis. We do not
            guarantee that the app will always be uninterrupted, secure,
            error-free, or available on every device.
          </LegalContent.P>

          <LegalContent.P>
            Information and tools in Baseerah, including prayer timings, Qibla
            guidance, translations, and other third-party content, are provided
            to support your use of the app. You remain responsible for
            exercising your own judgment and verifying information where
            appropriate.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            13. Limitation of Liability
          </LegalContent.Heading>

          <LegalContent.P>
            To the extent permitted by applicable law, baseerah labs & Tybwork
            will not be liable for indirect, incidental, special, consequential,
            or punitive losses, or for loss of data, profits, or goodwill
            arising from or related to your use of Baseerah.
          </LegalContent.P>

          <LegalContent.P>
            Nothing in these Terms excludes or limits any liability that cannot
            be excluded or limited under applicable law.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            14. Account Deletion and Termination
          </LegalContent.Heading>

          <LegalContent.P>
            You may stop using Baseerah at any time. If you have a Baseerah
            account, you can use the Delete Account option available in the app
            settings to request deletion of your account and associated personal
            information from our backend, subject to applicable legal
            obligations and retention requirements.
          </LegalContent.P>

          <LegalContent.P>
            Uninstalling the app from your device does not automatically delete
            information that has already been synchronized with our backend.
            Please use the in-app Delete Account option to request account
            deletion.
          </LegalContent.P>

          <LegalContent.P>
            We may restrict or suspend access to Baseerah where reasonably
            necessary to protect the app, its users, or our services, or where
            there is a material breach of these Terms or applicable law.
          </LegalContent.P>

          <LegalContent.P>
            If you experience an issue with account deletion, contact us at{" "}
            <a href="mailto:hi@tybwork.com">hi@tybwork.com</a>.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">15. Privacy</LegalContent.Heading>

          <LegalContent.P>
            Your use of Baseerah is also governed by our Privacy Policy. It
            explains what information may be processed when you use the app, how
            that information is used, and the choices available to you.
          </LegalContent.P>

          <LegalContent.P>
            Please read our <Link href="/privacy-policy">Privacy Policy</Link>{" "}
            for more information.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">
            16. Changes to These Terms
          </LegalContent.Heading>

          <LegalContent.P>
            We may revise these Terms from time to time. When we do, we will
            update the effective date and last reviewed date at the beginning of
            this page. Where required, we will provide notice through the app or
            another appropriate channel.
          </LegalContent.P>

          <LegalContent.P>
            Your continued use of Baseerah after revised Terms take effect means
            you accept the updated Terms. If you do not agree to the revised
            Terms, you should stop using the app.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">17. Governing Law</LegalContent.Heading>

          <LegalContent.P>
            These Terms are subject to applicable laws. Any dispute relating to
            these Terms or your use of Baseerah will be handled by the competent
            courts or authorities with jurisdiction, subject to any mandatory
            rights or protections available to you under applicable law.
          </LegalContent.P>
        </LegalContent>

        <LegalContent>
          <LegalContent.Heading as="h2">18. Contact Us</LegalContent.Heading>

          <LegalContent.P>
            If you have questions, concerns, or requests about these Terms,
            please contact us:
          </LegalContent.P>

          <LegalContent.P>
            <strong>Company:</strong> baseerah labs & Tybwork
          </LegalContent.P>

          <LegalContent.P>
            <strong>Website:</strong>{" "}
            <Link href={process.env.NEXT_PUBLIC_CLIENT_URL ?? ""}>
              baseerahlabs.com
            </Link>
          </LegalContent.P>

          <LegalContent.P>
            <strong>Email:</strong>{" "}
            <a href="mailto:hi@tybwork.com">hi@tybwork.com</a>
          </LegalContent.P>
        </LegalContent>
      </div>

      <LegalContent.Hr />
    </>
  );
};

export default TermsOfService;
