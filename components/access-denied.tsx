"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export default function AccessDenied() {
  return (
    <div className="flex flex-col flex-auto justify-center items-center">
      <DotLottieReact
        src="/lotties/error.lottie"
        loop={false}
        autoplay={true}
      />
      <h1 className="text-lg font-semibold -mt-12">
        Access Denied
      </h1>
    </div>
  );
};