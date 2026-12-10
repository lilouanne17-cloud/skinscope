// Petite vibration quand on appuie sur un bouton.
// Android : navigator.vibrate. iPhone (iOS 18 et plus) : Safari ne permet pas de vibrer directement,
// mais basculer un interrupteur natif (<input type="checkbox" switch>) déclenche un léger retour haptique.

let iosSwitch: HTMLLabelElement | null = null;

export function haptic() {
  if (typeof window === "undefined") return;
  if (typeof navigator.vibrate === "function") {
    navigator.vibrate(8);
    return;
  }
  if (!iosSwitch) {
    iosSwitch = document.createElement("label");
    iosSwitch.setAttribute("aria-hidden", "true");
    iosSwitch.style.display = "none";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("switch", "");
    input.tabIndex = -1;
    iosSwitch.appendChild(input);
    document.body.appendChild(iosSwitch);
  }
  iosSwitch.click();
}
