import React from "react";

export default function LayoutAuth({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-[400px] mx-auto mt-8 bg-primary p-6 rounded-2xl">
      {children}
    </div>
  );
}
