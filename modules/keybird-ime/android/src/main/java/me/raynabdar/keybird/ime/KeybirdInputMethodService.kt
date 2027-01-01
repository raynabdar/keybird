package me.raynabdar.keybird.ime

import android.inputmethodservice.InputMethodService
import android.inputmethodservice.Keyboard
import android.inputmethodservice.KeyboardView
import android.view.View
import android.view.inputmethod.EditorInfo

/**
 * Minimal Android IME so Keybird can type in other apps.
 * TODO: replace KeyboardView with a custom layout that shares the TypeScript engine
 * through a native bridge, then add clipboard, undo, and language switching.
 */
class KeybirdInputMethodService : InputMethodService(), KeyboardView.OnKeyboardActionListener {
  private var keyboardView: KeyboardView? = null
  private var qwerty: Keyboard? = null

  override fun onCreateInputView(): View {
    val view = layoutInflater.inflate(
      resources.getIdentifier("keybird_input", "layout", packageName),
      null,
    ) as KeyboardView
    qwerty = Keyboard(this, resources.getIdentifier("keybird_qwerty", "xml", packageName))
    view.keyboard = qwerty
    view.setOnKeyboardActionListener(this)
    keyboardView = view
    return view
  }

  override fun onStartInputView(info: EditorInfo?, restarting: Boolean) {
    super.onStartInputView(info, restarting)
    keyboardView?.keyboard = qwerty
  }

  override fun onKey(primaryCode: Int, keyCodes: IntArray?) {
    val connection = currentInputConnection ?: return
    when (primaryCode) {
      Keyboard.KEYCODE_DELETE -> connection.deleteSurroundingText(1, 0)
      Keyboard.KEYCODE_DONE -> connection.sendKeyEvent(
        android.view.KeyEvent(android.view.KeyEvent.ACTION_DOWN, android.view.KeyEvent.KEYCODE_ENTER),
      )
      else -> if (primaryCode > 0) {
        connection.commitText(primaryCode.toChar().toString(), 1)
      }
    }
  }

  override fun onPress(primaryCode: Int) = Unit
  override fun onRelease(primaryCode: Int) = Unit
  override fun onText(text: CharSequence?) {
    currentInputConnection?.commitText(text, 1)
  }
  override fun swipeLeft() = Unit
  override fun swipeRight() = Unit
  override fun swipeDown() = Unit
  override fun swipeUp() = Unit
}
