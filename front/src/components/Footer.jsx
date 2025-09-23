const Footer = () => {
  return (
    <>
      <footer className="bg-gray-900 bg-opacity-90 backdrop-blur-md p-6 shadow-inner">
        <div className="max-w-4xl mx-auto text-center text-gray-400 space-y-4">
          <p className="text-sm">
            © {new Date().getFullYear()} UAE Legal Advisor GPT. All rights
            reserved.
          </p>
          <ul className="flex justify-center space-x-6 text-sm">
            {["Terms of Service", "Privacy Policy", "Contact Us"].map(
              (item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-blue-400 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>
      </footer>
    </>
  );
};

export default Footer;
