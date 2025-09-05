import localFont from "next/font/local";

export const yekanweb = localFont({
  src: [
    {
      path: "../../public/fonts/yekan/IRANSansWeb_UltraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/fonts/yekan/IRANSansWeb_Light.woff2",
      weight: "300",
      style: "normal",
    },

    {
      path: "../../public/fonts/yekan/IRANSansWeb_Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/yekan/IRANSansWeb.woff2",
      weight: "normal",
      style: "normal",
    },
    {
      path: "../../public/fonts/yekan/IRANSansWeb_Bold.woff2",
      weight: "bold",
      style: "normal",
    },
  ],
  variable: "--font-yekanweb",
});
