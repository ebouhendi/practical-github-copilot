interface Props { message: string; }

export default function ToastNotification({ message }: Props) {
  return (
    <div className="mob-toast" role="status" aria-live="polite">
      {message}
    </div>
  );
}
