export const SopLink = ({ href, children }) => (
  <a
    href={href}
    className="block transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(26,54,34,0.15)]"
  >
    {children}
  </a>
);
