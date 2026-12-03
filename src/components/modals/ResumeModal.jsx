import { useEffect, useRef } from "preact/hooks";
import { ArrowUpRight, Check, X } from "lucide-preact";
import ModalTemplate from "../../assets/template/Modal.svg";
import ResumePdf from "../../assets/download/VALIMENTO_ISRAEL.pdf";
import Picture from "../Picture.jsx";

const contactEmail = "icvalimento@gmail.com";

export default function ResumeModal({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    return () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [open]);

  return (
    <dialog
      class="resume-modal"
      ref={dialogRef}
      aria-labelledby="resume-modal-title"
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <Picture
        className="resume-modal__template"
        src={ModalTemplate}
        alt=""
        aria-hidden="true"
        width={3419}
        height={2008}
      />
      <div class="resume-modal__content">
        <header class="resume-modal__heading">
          <div>
            <p>RESUME ACCESS</p>
            <h2 id="resume-modal-title">Unlock Premium Features</h2>
            <span>Choose a plan to access my resume.</span>
          </div>
          <button
            class="resume-modal__close"
            type="button"
            aria-label="Close premium options"
            onClick={onClose}
          >
            <X aria-hidden="true" />
          </button>
        </header>
        <div class="resume-modal__plans">
          <article class="resume-plan resume-plan--free">
            <p class="resume-plan__name">FREE</p>
            <p class="resume-plan__price">Free</p>
            <ul>
              <li>
                <Check aria-hidden="true" /> Direct email access
              </li>
              <li>
                <Check aria-hidden="true" /> Project inquiries
              </li>
            </ul>
            <a href={`mailto:${contactEmail}`}>
              Email Me <ArrowUpRight aria-hidden="true" />
            </a>
          </article>
          <article class="resume-plan resume-plan--pro">
            <p class="resume-plan__name">PRO</p>
            <p class="resume-plan__price">$999</p>
            <ul>
              <li>
                <Check aria-hidden="true" /> Download premium resume PDF
              </li>
              <li>
                <Check aria-hidden="true" /> Resume PDF after subscription
              </li>
            </ul>
            <a href={ResumePdf} download="VALIMENTO_ISRAEL.pdf">
              Subscribe to PRO <ArrowUpRight aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </dialog>
  );
}
