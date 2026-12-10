"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key) {
      router.replace("/");
      return;
    }

    const client = createClient(url, key);
    client.auth.getSession().finally(() => router.replace("/"));
  }, [router]);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#0A192F",
        color: "#F7F4EB",
        fontFamily: "sans-serif",
      }}
    >
      Completing secure sign-in…
    </main>
  );
}
