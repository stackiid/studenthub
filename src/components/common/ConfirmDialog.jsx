import Modal from "./Modal";
import Button from "./Button";
import Icon from "./Icon";

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  description,
  confirmLabel = "Confirm",
  tone = "danger",
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title=""
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant={tone === "danger" ? "danger" : "primary"}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex flex-col items-center gap-3 py-2 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-clay-100 text-clay-600">
          <Icon name="warning" size={20} />
        </div>
        <h3 className="text-base font-semibold text-olive-950">{title}</h3>
        {description && (
          <p className="max-w-xs text-sm text-sand-500">{description}</p>
        )}
      </div>
    </Modal>
  );
}
