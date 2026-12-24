export function ClinicalNote({ className = "" }: { className?: string }) {
  return (
    <p className={`t-small border-l-2 border-gold pl-5 ${className}`}>
      <strong className="font-semibold">Education, not treatment.</strong> Mind Sciences programmes teach. They do not diagnose or treat any condition, and they do not promise a psychological outcome. If you are struggling, please speak to a doctor or a qualified mental health professional. In an emergency, contact your local emergency service.
    </p>
  );
}
