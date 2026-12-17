import { Dialog } from "@base-ui/react/dialog";
import { Button, type ButtonProps } from "~/app/_components/ui/button/button";
import type { ModalPayload } from "~/app/types/modalPayload";

interface ModalTriggerProps<Payload = ModalPayload> {
  handle: Dialog.Handle<Payload>;
  payload?: ModalPayload;
}

export function ModalTrigger({ handle, payload, ...props }: ButtonProps & ModalTriggerProps) {
  return (
    <Dialog.Trigger handle={handle} payload={payload} render={<Button {...props} />}>
      {props.label}
    </Dialog.Trigger>
  );
}
