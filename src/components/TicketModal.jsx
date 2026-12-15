import { useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import styles from './TicketModal.module.css';

export function TicketModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState('1');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setGuests('1');
    setNote('');
    onClose();
  };

  const whatsappText = encodeURIComponent(
    `¡Hola Equipo para Dios! Soy ${name} (${guests} ${
      guests === '1' ? 'persona' : 'personas'
    }) y quiero confirmar mi pase gratuito para el evento.${
      note ? ` Pedido/Mensaje: ${note}` : ''
    }`
  );

  const whatsappUrl = `https://wa.me/${EVENT_CONFIG.whatsapp.phoneNumber}?text=${whatsappText}`;

  return (
    <div className={styles.modal__backdrop} role="dialog" aria-modal="true">
      <div className={styles.modal__dialog}>
        <div className={styles.modal__header}>
          <div>
            <h2 className={styles.modal__title}>
              {submitted ? '¡Pase Reservado!' : 'Reservar Pase Gratuito'}
            </h2>
            <p className={styles.modal__subtitle}>
              {submitted
                ? 'Guardá esta captura o avisanos por WhatsApp.'
                : 'Entrada libre y gratuita · Ayudanos a saber cuántos vamos a ser.'}
            </p>
          </div>
          <button
            type="button"
            className={styles.modal__close}
            onClick={resetAndClose}
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>
        </div>

        {!submitted ? (
          <form className={styles.modal__form} onSubmit={handleSubmit}>
            <div className={styles.modal__field}>
              <label htmlFor="ticket-name" className={styles.modal__label}>
                Tu Nombre y Apellido
              </label>
              <input
                id="ticket-name"
                type="text"
                required
                placeholder="Ej: Juan Pérez"
                className={styles.modal__input}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className={styles.modal__field}>
              <label htmlFor="ticket-guests" className={styles.modal__label}>
                Cantidad de personas
              </label>
              <select
                id="ticket-guests"
                className={styles.modal__select}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                <option value="1">1 persona (Solo yo)</option>
                <option value="2">2 personas</option>
                <option value="3">3 personas</option>
                <option value="4">4 personas (Familia)</option>
                <option value="5+">5 o más personas</option>
              </select>
            </div>

            <div className={styles.modal__field}>
              <label htmlFor="ticket-note" className={styles.modal__label}>
                Pedido de oración o mensaje (Opcional)
              </label>
              <textarea
                id="ticket-note"
                placeholder="Si querés que oremos por vos o tu familia, escribinos acá..."
                className={styles.modal__textarea}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <button type="submit" className={styles.modal__submit}>
              Generar mi Pase Gratis
            </button>
          </form>
        ) : (
          <div className={styles.modal__ticket}>
            <span className={styles.modal__ticketBadge}>
              <CheckCircle2 size={14} />
              PASE CONFIRMADO · ENTRADA LIBRE
            </span>
            <div className={styles.modal__ticketName}>{name}</div>
            <div className={styles.modal__ticketMeta}>
              <strong>Evento:</strong> {EVENT_CONFIG.brandName}
              <br />
              <strong>Personas:</strong> {guests}
              <br />
              <strong>Lugar:</strong> {EVENT_CONFIG.logistics.venueName}
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.modal__waBtn}
            >
              <MessageCircle size={18} />
              <span>Enviar confirmación por WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
