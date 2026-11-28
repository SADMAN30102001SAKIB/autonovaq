import Legal from "@/components/Legal";
import { site } from "@/lib/site";
import { tr, type Lang } from "@/lib/i18n";

export function Privacy({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <Legal title={t("Privacy policy", "প্রাইভেসি পলিসি")} updated={t("November 2026", "নভেম্বর ২০২৬")} lang={lang}>
      <p>
        {t(
          "This policy explains what information AutoNovaQ collects through this website and how we use it. We keep it short because we collect very little.",
          "এই পলিসিতে ব্যাখ্যা করা হয়েছে AutoNovaQ এই ওয়েবসাইটের মাধ্যমে কী তথ্য সংগ্রহ করে এবং কীভাবে ব্যবহার করে। আমরা খুব কম তথ্য নিই, তাই এটি ছোট।",
        )}
      </p>
      <div>
        <h2>{t("What we collect", "আমরা কী সংগ্রহ করি")}</h2>
        <ul className="mt-4">
          <li>{t("Details you submit in the contact form: your name, phone number, business name and message.", "কন্টাক্ট ফর্মে আপনার দেওয়া তথ্য: নাম, ফোন নম্বর, ব্যবসার নাম ও বার্তা।")}</li>
          <li>{t("Basic technical data sent with the form: your IP address and browser user agent, used to prevent spam and abuse.", "ফর্মের সাথে যাওয়া প্রাথমিক টেকনিক্যাল তথ্য: IP অ্যাড্রেস ও ব্রাউজারের ইউজার এজেন্ট—স্প্যাম ও অপব্যবহার ঠেকাতে।")}</li>
          <li>{t("Standard server and security logs kept by our hosting provider, Cloudflare.", "আমাদের হোস্টিং প্রোভাইডার Cloudflare-এর সাধারণ সার্ভার ও সিকিউরিটি লগ।")}</li>
        </ul>
      </div>
      <div>
        <h2>{t("How we use it", "কীভাবে ব্যবহার করি")}</h2>
        <p className="mt-4">
          {t(
            "We use your details only to reply to you, arrange a demo or trial, and prepare a quote. We do not sell or rent your information, and we do not add you to marketing lists without asking.",
            "আপনার তথ্য শুধু উত্তর দিতে, ডেমো বা ট্রায়ালের ব্যবস্থা করতে এবং কোটেশন তৈরিতে ব্যবহার করি। আপনার তথ্য বিক্রি বা ভাড়া দিই না, অনুমতি ছাড়া মার্কেটিং লিস্টে যোগ করি না।",
          )}
        </p>
      </div>
      <div>
        <h2>{t("Third party services", "থার্ড পার্টি সার্ভিস")}</h2>
        <p className="mt-4">
          {t(
            "Video guides are embedded from YouTube in privacy enhanced mode and only load when you press play. Messages you send us on WhatsApp are handled under WhatsApp's own privacy policy.",
            "ভিডিও গাইড YouTube-এর প্রাইভেসি এনহ্যান্সড মোডে এমবেড করা, প্লে চাপলেই শুধু লোড হয়। WhatsApp-এ পাঠানো মেসেজ WhatsApp-এর নিজস্ব প্রাইভেসি পলিসি অনুযায়ী পরিচালিত হয়।",
          )}
        </p>
      </div>
      <div>
        <h2>{t("Storage and retention", "সংরক্ষণ")}</h2>
        <p className="mt-4">
          {t(
            "Contact submissions are stored in an encrypted database and kept only as long as needed to serve you. You can ask us to delete your information at any time.",
            "কন্টাক্ট ফর্মের তথ্য এনক্রিপ্টেড ডাটাবেসে রাখা হয়, শুধু যতদিন দরকার ততদিন। যেকোনো সময় আপনার তথ্য মুছে ফেলতে বলতে পারেন।",
          )}
        </p>
      </div>
      <div>
        <h2>{t("Contact", "যোগাযোগ")}</h2>
        <p className="mt-4">
          {t("For any privacy request, email ", "প্রাইভেসি সংক্রান্ত যেকোনো অনুরোধে ইমেইল করুন ")}
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {t(` or call ${site.phone}.`, ` অথবা কল করুন ${site.phone}।`)}
        </p>
      </div>
    </Legal>
  );
}

export function Terms({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <Legal title={t("Terms of service", "শর্তাবলি")} updated={t("November 2026", "নভেম্বর ২০২৬")} lang={lang}>
      <p>
        {t(
          "These terms cover your use of this website. The specific scope, price and support terms for any plan or custom work are confirmed with you in writing before work begins, and those written terms take priority.",
          "এই শর্তাবলি এই ওয়েবসাইট ব্যবহারের ক্ষেত্রে প্রযোজ্য। যেকোনো প্ল্যান বা কাস্টম কাজের নির্দিষ্ট স্কোপ, দাম ও সাপোর্টের শর্ত কাজ শুরুর আগে লিখিতভাবে নিশ্চিত করা হয়, এবং সেই লিখিত শর্তই অগ্রাধিকার পায়।",
        )}
      </p>
      <div>
        <h2>{t("Plans and payment", "প্ল্যান ও পেমেন্ট")}</h2>
        <ul className="mt-4">
          <li>{t("Starter is billed monthly and can be cancelled before the next billing date.", "Starter মাসিক বিল হয়, পরের বিলিং তারিখের আগে বাতিল করা যায়।")}</li>
          <li>{t("Advanced Growth is a one time payment. A yearly maintenance fee covers updates, monitoring and technical support.", "Advanced Growth এককালীন পেমেন্ট। বার্ষিক মেইনটেন্যান্স ফিতে আপডেট, মনিটরিং ও টেকনিক্যাল সাপোর্ট থাকে।")}</li>
          <li>{t("Custom Development is priced per feature, with each feature's price and timeline agreed in writing first.", "কাস্টম ডেভেলপমেন্টের দাম ফিচার অনুযায়ী, প্রতিটি ফিচারের দাম ও সময় আগে লিখিতভাবে ঠিক হয়।")}</li>
        </ul>
      </div>
      <div>
        <h2>{t("Free trial", "ফ্রি ট্রায়াল")}</h2>
        <p className="mt-4">
          {t(
            "The seven day trial lets you test a store we set up for you. There is no charge for the trial, and you decide whether to continue at the end of it.",
            "৭ দিনের ট্রায়ালে আমাদের সেটআপ করা স্টোর পরীক্ষা করতে পারবেন। ট্রায়ালের জন্য কোনো চার্জ নেই, শেষে চালিয়ে যাবেন কিনা আপনিই ঠিক করবেন।",
          )}
        </p>
      </div>
      <div>
        <h2>{t("Your content and data", "আপনার কনটেন্ট ও ডাটা")}</h2>
        <p className="mt-4">
          {t(
            "You own your products, customer data and content. You are responsible for having the right to sell what you list. You can request a full export of your data at any time.",
            "আপনার প্রোডাক্ট, কাস্টমার ডাটা ও কনটেন্টের মালিক আপনি। যা বিক্রি করছেন তার বৈধ অধিকার থাকার দায় আপনার। যেকোনো সময় পুরো ডাটা এক্সপোর্ট চাইতে পারেন।",
          )}
        </p>
      </div>
      <div>
        <h2>{t("Acceptable use", "গ্রহণযোগ্য ব্যবহার")}</h2>
        <p className="mt-4">
          {t(
            "Do not use AutoNovaQ for illegal products, fraud, spam or attacks on other systems. We may suspend accounts that do.",
            "অবৈধ পণ্য, প্রতারণা, স্প্যাম বা অন্য সিস্টেমে আক্রমণের জন্য AutoNovaQ ব্যবহার করবেন না। এমন হলে অ্যাকাউন্ট স্থগিত করা হতে পারে।",
          )}
        </p>
      </div>
      <div>
        <h2>{t("Contact", "যোগাযোগ")}</h2>
        <p className="mt-4">
          {t("Questions about these terms? Email ", "শর্তাবলি নিয়ে প্রশ্ন? ইমেইল করুন ")}
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {t(".", "।")}
        </p>
      </div>
    </Legal>
  );
}
