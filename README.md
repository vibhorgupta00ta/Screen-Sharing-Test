# Screen Share Test App

A React (Vite) based frontend application that demonstrates browser screen-sharing capability, permission handling, media stream lifecycle management, and robust UI state validation.

This project focuses on correctness, resource cleanup, and proper handling of edge cases using native Web APIs.

---

## 🚀 Tech Stack

- React (Vite)
- JavaScript (No TypeScript)
- Tailwind CSS v4
- React Router
- Native Browser Media APIs

No third-party screen-sharing libraries were used.

---

## 📦 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd screen-share-test
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Run Development Server

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

## 🔐 Important

Screen sharing works only on:

- `localhost`
- HTTPS environments (e.g. Vercel, Netlify)

It will not work on plain HTTP deployments.

---

# 🧠 Screen Sharing Flow Explanation

The screen sharing implementation is built around a controlled state-driven architecture.

---

## 1️⃣ Capability Check (Homepage)

Before navigation:

```js
navigator.mediaDevices?.getDisplayMedia
```

If unsupported:
- The user is notified that the browser does not support screen sharing.

---

## 2️⃣ Permission Request

When "Start Sharing" is clicked:

```js
navigator.mediaDevices.getDisplayMedia({
  video: { frameRate: { ideal: 30 } },
  audio: false
})
```

Distinct states handled:

- Requesting permission
- Permission granted
- User cancelled picker
- Permission denied
- Unsupported browser
- Unknown error

Each state updates the UI independently.

---

## 3️⃣ Live Preview & Metadata

After successful permission:

- Stream attached to `<video>` using `srcObject`
- No recording
- No backend streaming
- Local preview only

Metadata extracted using:

```js
track.getSettings()
```

Displayed information:
- Resolution (width × height)
- Frame rate
- Display surface (tab / window / monitor if available)

---

## 4️⃣ Stream Lifecycle Management

The app listens to:

```js
track.onended
```

This detects:

- User manually stopping sharing from browser UI
- Browser unexpectedly ending the stream

On detection:

- All tracks are stopped
- Video element is cleared
- UI updates immediately
- State transitions to "ended"

---

## 5️⃣ Retry Handling

Retry flow:

- Always calls a fresh `getDisplayMedia`
- Never reuses old stream
- Ensures previous tracks are stopped
- No memory leaks

---

## 🧹 Cleanup Strategy

Media tracks are stopped:

- When stream ends
- When retrying
- On component unmount

```js
useEffect(() => {
  return () => {
    stream?.getTracks().forEach(track => track.stop());
  };
}, [stream]);
```

This prevents media resource leaks.

---

# 📸 Screenshots

(Add screenshots here)

## Homepage
![Homepage Screenshot](./screenshots/home.png)

## Permission Request
![Permission Screenshot](./screenshots/request.png)

## Active Stream
![Active Screenshot](./screenshots/active.png)

## Stream Ended
![Ended Screenshot](./screenshots/ended.png)

---

# ⚠️ Known Limitations & Browser Quirks

1. Safari has limited or partial support for `getDisplayMedia`.
2. `displaySurface` is not supported consistently across all browsers.
3. Screen sharing requires HTTPS (except localhost).
4. Some browsers may return limited metadata depending on OS permissions.
5. Mobile browsers generally do not support screen sharing.
6. Permission errors may differ slightly across Chrome and Edge.

---

# 🎯 Engineering Highlights

- Screen sharing logic isolated in custom hook
- Deterministic state-driven UI
- Proper media track cleanup
- Graceful cancellation handling
- Retry logic without stream reuse
- No third-party screen libraries
- Mobile-safe layout

---

# 🌐 Supported Browsers

- Google Chrome
- Microsoft Edge

---

# 🏁 Deployment

The app can be deployed on:

- Vercel
- Netlify

Ensure HTTPS is enabled for screen sharing to function.

---

# 📌 Final Notes

This project was built to demonstrate:

- Browser permission lifecycle handling
- Media stream lifecycle management
- Clean React state architecture
- Edge-case handling
- Resource cleanup discipline
