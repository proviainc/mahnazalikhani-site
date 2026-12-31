'use client';

type SaveContactButtonProps = {
  vcard: string;
  filename: string;
};

export function SaveContactButton({ vcard, filename }: SaveContactButtonProps) {
  function downloadVcard() {
    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <button type="button" className="ny-btn ny-btn-primary" onClick={downloadVcard}>
      Save My Contact
    </button>
  );
}
