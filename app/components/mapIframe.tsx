export function MapIframe() {
  return (
    <div className="flex justify-center rounded-lg w-full overflow-hidden">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d894.8610674622824!2d6.702586191086314!3d62.50207377162107!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4616b7419f423eb7%3A0x98c9a4c6e7eaff4f!2sLervik%20Print!5e0!3m2!1sen!2sph!4v1773847019388!5m2!1sen!2sph"
        width="90%"
        height="600"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Office Location"
      />
    </div>
  );
}
