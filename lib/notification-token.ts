import { app } from "@/lib/firebase";

const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY || "";

/** Ask for notification permission and return the FCM token. Empty when denied or unavailable. */
export async function requestNotificationToken() {
  if (typeof window === "undefined" || !app || !vapidKey) return "";
  if (!("Notification" in window) || !("serviceWorker" in navigator)) return "";

  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") return "";

    const { isSupported, getMessaging, getToken } = await import("firebase/messaging");
    if (!(await isSupported())) return "";

    const params = new URLSearchParams({
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
    });
    const registration = await navigator.serviceWorker.register(`/firebase-messaging-sw.js?${params.toString()}`);
    const token = await getToken(getMessaging(app), {
      vapidKey,
      serviceWorkerRegistration: registration,
    });
    return token || "";
  } catch {
    return "";
  }
}
