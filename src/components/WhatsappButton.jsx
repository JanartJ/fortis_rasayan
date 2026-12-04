import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  const phoneNumber = "919941924488";
  const message = "Hi, I would like to make an enquiry.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="WhatsApp Enquiry"
    >
      <FaWhatsapp size={32} />
      <span className="whatsapp-tooltip">WhatsApp Enquiry</span>
    </a>
  );
};

export default WhatsAppButton;