"use client";

import { Toaster } from "react-hot-toast";

export function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      gutter={12}
      containerStyle={{ margin: "8px" }}
      toastOptions={{
        success: {
          duration: 3000,
        },
        error: {
          duration: 5000,
        },
        style: {
          fontSize: "16px",
          maxWidth: "500px",
          padding: "16px 24px",
        },
      }}
    />
    // <Toaster
    //   position="top-right"
    //   reverseOrder={false}
    //   toastOptions={{
    //     style: {
    //       background: "#333",
    //       color: "#fff",
    //     },
    //     success: {
    //       style: {
    //         background: "green",
    //         color: "#fff",
    //       },
    //     },
    //     error: {
    //       style: {
    //         background: "red",
    //         color: "#fff",
    //       },
    //     },
    //   }}
    // />
  );
}
