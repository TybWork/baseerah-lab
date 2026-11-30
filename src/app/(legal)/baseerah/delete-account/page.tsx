import type { Metadata } from "next";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Delete Your Baseerah Account",
  description:
    "Learn how to delete your Baseerah account and request account deletion if you cannot access the app.",
};

const deletionSteps = [
  "Open the Baseerah mobile application.",
  "Navigate to Settings.",
  "Select the Delete Account option.",
  "Review the deletion information and confirm your request.",
];

export default function DeleteAccountPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="page-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>ACCOUNT &amp; PRIVACY</p>
          <h1 id="page-title">Delete Your Baseerah Account</h1>
          <p className={styles.heroDescription}>
            We&apos;re sorry to see you go. If you no longer wish to use
            Baseerah, you can request permanent deletion of your account and
            associated personal data.
          </p>
        </div>
        <div className={styles.heroIcon} aria-hidden="true">
          <svg
            viewBox="0 0 160 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="80" cy="80" r="74" fill="white" fillOpacity=".72" />
            <circle cx="80" cy="80" r="61" fill="#E6F0ED" />
            <path
              d="M56 59h48m-42 0 3 52a7 7 0 0 0 7 7h16a7 7 0 0 0 7-7l3-52M69 59v-8a5 5 0 0 1 5-5h12a5 5 0 0 1 5 5v8"
              stroke="#00674E"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M73 73v29m14-29v29"
              stroke="#549988"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="122" cy="42" r="12" fill="#FEDF89" />
            <path
              d="m117 42 3 3 6-7"
              stroke="#7A2E0E"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.section} aria-labelledby="in-app-heading">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>THE QUICKEST WAY</p>
            <h2 id="in-app-heading">How to Delete Your Account</h2>
            <p>
              You can delete your account directly from within the Baseerah
              mobile application:
            </p>
          </div>
          <ol className={styles.steps}>
            {deletionSteps.map((step, index) => (
              <li key={step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="data-heading">
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>YOUR DATA</p>
            <h2 id="data-heading">
              What Happens When You Delete Your Account?
            </h2>
          </div>
          <ul className={styles.dataList}>
            <li>
              After deletion is completed, your account and associated personal
              information are deleted from Baseerah&apos;s backend systems.
            </li>
            <li>
              Associated saved data, such as favorites and account preferences,
              is also deleted where applicable.
            </li>
            <li>You will lose access to your existing account.</li>
            <li>
              Some information may be retained where required by applicable laws
              or legitimate legal obligations.
            </li>
            <li>
              Uninstalling the application does not automatically delete your
              account.
            </li>
          </ul>
        </section>

        <section className={styles.support} aria-labelledby="support-heading">
          <div>
            <p className={styles.eyebrow}>WE&apos;RE HERE TO HELP</p>
            <h2 id="support-heading">Need Help?</h2>
            <p>
              For questions or issues regarding account deletion, contact our
              support team.
            </p>
          </div>
          <a className={styles.supportLink} href="mailto:hi@tybwork.com">
            hi@tybwork.com
          </a>
        </section>

        <section
          className={styles.section}
          aria-labelledby="deletion-request-heading"
        >
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>ALTERNATIVE METHOD</p>
            <h2 id="deletion-request-heading">Account Deletion Request</h2>
            <p>
              To ensure the safety and privacy of your data, you can request the
              deletion of your Baseerah account by sending an email to our
              support team. Please follow the steps below:
            </p>
          </div>

          <ol className={styles.dataList}>
            <li>
              <strong>Email Address:</strong> Send your account deletion request
              to <a href="mailto:hi@tybwork.com">hi@tybwork.com</a>.
            </li>
            <li>
              <strong>Subject Line:</strong> Use the subject line &quot;Account
              Deletion Request&quot;.
            </li>
            <li>
              <strong>Information to Include:</strong>
              <ul>
                <li>Your full name</li>
                <li>Your registered email address</li>
                <li>Reason for account deletion (optional)</li>
              </ul>
            </li>
            <li>
              Our support team will process your request within 15 business
              days. You will receive a confirmation email once your account has
              been successfully deleted.
            </li>
          </ol>

          <div className={styles.support}>
            <div>
              <p className={styles.eyebrow}>IMPORTANT NOTICE</p>
              <h2>Account Deletion & Data Removal</h2>
              <p>
                By requesting account deletion, all data associated with your
                account will also be permanently deleted. This includes, but is
                not limited to, your profile information, activity history,
                favourites, and saved preferences. This action is irreversible
                and cannot be undone.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
