import { Capacitor } from '@capacitor/core'
import { Clipboard } from '@capacitor/clipboard'
import { SplashScreen } from '@capacitor/splash-screen'
import { StatusBar, Style } from '@capacitor/status-bar'

export const isNativeApp = () => Capacitor.isNativePlatform()

export const initNativeShell = async () => {
  if (!isNativeApp()) return

  try {
    await StatusBar.setStyle({ style: Style.Dark })
    await StatusBar.setBackgroundColor({ color: '#070510' })
  } catch {
    // Status bar APIs are unavailable on some WebView builds.
  }

  try {
    await SplashScreen.hide()
  } catch {
    // Splash may already be hidden.
  }
}

export const copyToClipboard = async (text) => {
  if (isNativeApp()) {
    await Clipboard.write({ string: text })
    return
  }

  await navigator.clipboard.writeText(text)
}

export const exitApplication = async () => {
  if (isNativeApp()) {
    const { App } = await import('@capacitor/app')
    await App.exitApp()
    return
  }

  window.close()
}
