import ExpoModulesCore

// iOS placeholder. A real keyboard needs a separate App Extension target.
// Keep this module compiling so the iOS companion app can be added later.
public class KeybirdImeModule: Module {
  public func definition() -> ModuleDefinition {
    Name("KeybirdIme")

    AsyncFunction("isEnabled") { () -> Bool in
      return false
    }

    AsyncFunction("openSettings") { () -> Void in
    }

    AsyncFunction("showPicker") { () -> Void in
    }
  }
}
