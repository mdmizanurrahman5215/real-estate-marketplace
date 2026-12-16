
const FloatingWhatsApp = () => {
  // Replace with your WhatsApp number.
  // Bangladesh country code: 880
  const phoneNumber = "8801828690876";

  const message = encodeURIComponent(
    "Hello jamanss city! I'm interested in your properties."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with EstateFlow on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/20 transition-all duration-300 hover:scale-110 hover:bg-[#20BA5A] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="h-8 w-8 sm:h-9 sm:w-9"
        aria-hidden="true"
      >
        <path d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.29.6 4.52 1.75 6.49L3 29l6.69-1.75A13 13 0 0 0 16.04 29C23.2 29 29.04 23.17 29.04 16S23.2 3 16.04 3Zm0 23.78c-2.06 0-4.08-.55-5.85-1.6l-.42-.25-3.98 1.04 1.06-3.88-.28-.44A10.74 10.74 0 0 1 5.9 16c0-5.59 4.55-10.14 10.14-10.14S26.18 10.41 26.18 16s-4.55 10.78-10.14 10.78Zm5.57-7.59c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.59-.49-.51-.68-.52h-.58c-.2 0-.53.07-.8.37-.28.3-1.06 1.03-1.06 2.51s1.09 2.91 1.24 3.11c.15.2 2.14 3.27 5.19 4.59.73.31 1.3.5 1.74.64.73.23 1.4.2 1.93.12.59-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
      </svg>

      {/* Online Indicator */}
      <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#65C9A5]" />
    </a>
  );
};

export default FloatingWhatsApp;
