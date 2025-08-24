const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-200 bg-white py-4 text-center text-sm text-gray-500 select-none">
      <p>&copy; {year} Khan Corporation. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
