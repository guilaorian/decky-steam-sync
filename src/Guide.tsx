import { ConfirmModal, showModal } from "@decky/ui";
import { STEPS } from "./guideSteps";

/** Show the welcome guide; `done` runs when it is closed. */
export function showGuide(done: () => void = () => {}) {
  showModal(
    <ConfirmModal strTitle="Welcome to Steam Sync" strOKButtonText="Got it" bAlertDialog onOK={done} onCancel={done}>
      {STEPS.map(([title, text], i) => (
        <p key={title}><b>{i + 1}. {title}.</b> {text}</p>
      ))}
    </ConfirmModal>,
  );
}
