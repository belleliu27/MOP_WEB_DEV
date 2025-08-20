export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-sm text-neutral-600 flex flex-col sm:flex-row gap-3 sm:gap-6">
        <span>© {new Date().getFullYear()} City Portal</span>
        <a className="hover:underline" href="#">
          Contact Us
        </a>
        <a className="hover:underline" href="#">
          Privacy Policy
        </a>
        <a className="hover:underline" href="#">
          Terms
        </a>
      </div>
    </footer>
  );
}
