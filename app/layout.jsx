// import CommonNavbar from "@/components/commonNavbar/commonNavbar";
// import "./globals.css";

// import Footer from "@/components/footer/Footer";
// import Commoncookies from "@/components/commoncookies/CommonCookies";
// export const metadata = {
//   title: "Forecasting Expertise | Life Sciences - Viscadia",
//   description: "Viscadia empowers the life sciences industry pioneers with custom forecasting models and market research. Visit www.viscadia.com to learn more.",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>
//         <link
//           rel="stylesheet"
//           href="https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.6.0/remixicon.css"
//           integrity="sha512-kJlvECunwXftkPwyvHbclArO8wszgBGisiLeuDFwNM8ws+wKIw0sv1os3ClWZOcrEB2eRXULYUsm8OVRGJKwGA=="
//           crossOrigin="anonymous"
//           referrerPolicy="no-referrer"
//         />

//         <div>
//           <CommonNavbar />
//           {children}
//           <Commoncookies />
//           <Footer />
//         </div>
//       </body>
//     </html>
//   );
// }

import CommonNavbar from "@/components/commonNavbar/commonNavbar";
import "./globals.css";

import Footer from "@/components/footer/Footer";
import Commoncookies from "@/components/commoncookies/CommonCookies";
import RecaptchaWidget from "@/components/recaptchawidget/page";

export const metadata = {
  title: "Forecasting Expertise | Life Sciences - Viscadia",
  description:
    "Viscadia empowers the life sciences industry pioneers with custom forecasting models and market research. Visit www.viscadia.com to learn more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.6.0/remixicon.css"
          integrity="sha512-kJlvECunwXftkPwyvHbclArO8wszgBGisiLeuDFwNM8ws+wKIw0sv1os3ClWZOcrEB2eRXULYUsm8OVRGJKwGA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />

        <div>
          <CommonNavbar />
          {children}
          <Commoncookies />
          <Footer />

          <RecaptchaWidget />
        </div>
      </body>
    </html>
  );
}
